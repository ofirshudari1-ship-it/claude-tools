#!/usr/bin/env python3
"""Hebrew captions: transcribe -> (agent reviews text) -> build SRT/ASS -> burn in.

  python hecap.py transcribe VIDEO [--model ivrit-ai/whisper-large-v3-turbo-ct2]      -> transcript_raw.json, transcript_view.txt
  python hecap.py build VIDEO [--fixes fixes.json] [--style plain|highlight] [--font Arial] [--margin-v N (auto: 520 vertical / 90 horizontal)]
                                                                  -> captions.srt, captions_<style>.ass, final_<style>.mp4

fixes.json: {"<segment index>": "corrected Hebrew text"}  (indexes as in transcript_view.txt)
RTL: every line is wrapped in RLE..PDF (U+202B/U+202C) so ? and ! land at the LEFT end;
trailing . , ; : are dropped.
"""
import argparse, json, os, re, subprocess, sys

RLE, PDF, RLM = "‫", "‬", "‏"
MAXW = 5  # max words per caption line


def transcribe(video, model):
    from faster_whisper import WhisperModel
    m = WhisperModel(model, device="cpu", compute_type="int8")
    segs, info = m.transcribe(video, language="he", word_timestamps=True, vad_filter=True, beam_size=5)
    out = [{"start": s.start, "end": s.end, "text": s.text.strip(),
            "words": [{"w": w.word, "s": w.start, "e": w.end} for w in (s.words or [])]} for s in segs]
    json.dump(out, open("transcript_raw.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    open("transcript_view.txt", "w", encoding="utf-8").write(
        "\n".join(f"{i}\t{s['start']:.2f}-{s['end']:.2f}\t{s['text']}" for i, s in enumerate(out)))
    print("DONE", len(out), "segments; read transcript_view.txt (UTF-8) and fix obvious ASR slips")


def clean(t):
    t = re.sub(r"[,.;:]", "", t)          # no trailing/inner commas or periods
    return re.sub(r"\s+", " ", t).strip()


def chunks_from(d, fixes, maxc):
    """-> list of [start, end, [(word, start, end), ...]]. Real word times when the
    corrected text keeps the same word count, otherwise spread by word length."""
    flat = []  # (tok, s, e, first_in_segment)
    for i, seg in enumerate(d):
        if not seg["words"]:
            continue
        toks = clean(fixes.get(str(i), seg["text"])).split()
        if not toks:
            continue
        t0, t1 = seg["words"][0]["s"], seg["words"][-1]["e"]
        if len(toks) == len(seg["words"]):
            times = [(w["s"], w["e"]) for w in seg["words"]]
        else:
            tot = sum(len(t) for t in toks) or 1
            cur, times = t0, []
            for t in toks:
                dur = (t1 - t0) * len(t) / tot
                times.append((cur, cur + dur)); cur += dur
        flat += [(t, a, b, k == 0) for k, (t, (a, b)) in enumerate(zip(toks, times))]
    chunks, cur = [], []
    for tok, a, b, first in flat:
        if cur:
            chars = len(" ".join(w for w, _, _ in cur)) + 1 + len(tok)
            if (first or len(cur) >= MAXW or chars > maxc or a - cur[-1][2] > 0.6
                    or cur[-1][0][-1] in "?!"):
                chunks.append(cur); cur = []
        cur.append((tok, a, b))
    if cur:
        chunks.append(cur)
    merged = []  # no one-word orphans: glue to the previous caption when it still fits
    for c in chunks:
        if (len(c) == 1 and merged and c[0][1] - merged[-1][-1][2] <= 0.6 and merged[-1][-1][0][-1] not in "?!"
                and len(" ".join(w for w, _, _ in merged[-1] + c)) <= maxc + 6):
            merged[-1] = merged[-1] + c
        else:
            merged.append(c)
    chunks = merged
    out = [[c[0][1], c[-1][2], c] for c in chunks]
    for k, c in enumerate(out):  # min 0.5s, never overlap the next caption
        nxt = out[k + 1][0] if k + 1 < len(out) else c[1] + 0.3
        c[1] = min(max(c[1], c[0] + 0.5), nxt)
    return out


def srt_t(t):
    ms = round(t * 1000); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def ass_t(t):
    cs = round(t * 100); h, cs = divmod(cs, 360000); m, cs = divmod(cs, 6000); s, cs = divmod(cs, 100)
    return f"{h}:{m:02}:{s:02}.{cs:02}"


def build(video, fixes_path, style, font, margin_v):
    d = json.load(open("transcript_raw.json", encoding="utf-8"))
    fixes = json.load(open(fixes_path, encoding="utf-8")) if fixes_path else {}
    w, h = map(int, subprocess.check_output(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
         "-of", "csv=p=0:s=x", video], text=True).strip().split("x")[:2])
    vertical = h >= w
    res_x, res_y = (1080, 1920) if vertical else (1920, 1080)
    if margin_v is None:
        margin_v = 520 if vertical else 90
    chunks = chunks_from(d, fixes, 28 if vertical else 36)
    for a, b, c in chunks:  # reading speed check (Hebrew guideline ~17 chars/sec)
        cps = len(" ".join(x[0] for x in c)) / max(b - a, 0.1)
        if cps > 20:
            print(f"WARN fast caption {ass_t(a)} {cps:.0f} cps: {' '.join(x[0] for x in c)}")
    # SRT: RLE..PDF around each line forces RTL in any player, ?/! end up on the left
    open("captions.srt", "w", encoding="utf-8-sig").write("\n".join(
        f"{k + 1}\n{srt_t(a)} --> {srt_t(b)}\n{RLE}{' '.join(x[0] for x in p)}{PDF}\n" for k, (a, b, p) in enumerate(chunks)))
    hl = style == "highlight"
    size = (92 if hl else 78) if vertical else (62 if hl else 54)
    primary = "&H0000C8FF" if hl else "&H00FFFFFF"
    hdr = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {res_x}
PlayResY: {res_y}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: Default,{font},{size},{primary},&H00FFFFFF,&H00000000,&H99000000,-1,0,0,0,100,100,0,0,1,6,2,2,90,90,{margin_v},177

[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""
    lines = []
    for a, b, p in chunks:
        if hl:  # karaoke from real word times; gaps go to the previous word
            bounds = [x[1] for x in p] + [b]
            body = " ".join("{\\k%d}%s" % (max(1, round((bounds[i + 1] - bounds[i]) * 100)), x[0])
                            for i, x in enumerate(p))
        else:
            body = " ".join(x[0] for x in p)
        lines.append(f"Dialogue: 0,{ass_t(a)},{ass_t(b)},Default,,0,0,0,,{RLE}{body}{PDF}")
    ass = f"captions_{style}.ass"
    open(ass, "w", encoding="utf-8").write(hdr + "\n".join(lines) + "\n")
    out = f"final_{style}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf", f"ass={ass}", "-c:v", "libx264",
                    "-crf", "18", "-preset", "medium", "-c:a", "copy", "-movflags", "+faststart", out], check=True)
    print("DONE", out, ass, "captions.srt", len(chunks), "captions")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["transcribe", "build"])
    ap.add_argument("video")
    ap.add_argument("--model", default="ivrit-ai/whisper-large-v3-turbo-ct2")
    ap.add_argument("--fixes")
    ap.add_argument("--style", default="plain", choices=["plain", "highlight"])
    ap.add_argument("--font", default="Arial")
    ap.add_argument("--margin-v", type=int, default=None)
    a = ap.parse_args()
    os.environ.setdefault("PYTHONIOENCODING", "utf-8")
    transcribe(a.video, a.model) if a.cmd == "transcribe" else build(a.video, a.fixes, a.style, a.font, a.margin_v)
