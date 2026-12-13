---
name: premium-3d
description: "סצנת תלת-ממד בזמן אמת לאתר (three.js/WebGL) מהמותג: זכוכית, מתכת, ניאון, חלקיקים, טקסט בנפח, לוגו SVG, מודל GLB, סצנה מונעת-גלילה. מתי כן: סצנת 3D, הירו תלת-ממד, WebGL, /premium-3d. מתי לא: הירו קולנועי וידאו נגלל (scroll-craft), אתר שלם (site-builder), ליטוש (impeccable), נכס ב-API בתשלום."
---

# Premium 3D

Source: `Wazox/premium-3d` v1.16.0 (MIT, NexaHouse). Body and engine copied as is; do not edit `lib/` and `tools/` (update = recopy from source). Custom 3D scene per brand: no template page, two projects must not look alike. Body of the workflow is in `references/` (French source text).

## Local adaptations (CLAUDE BOTS, 17.11.2026 and 04.12.2026; override the French references)

| Topic | Rule |
|---|---|
| Ownership | Live three.js scene = this skill. Cinematic hero, scrolling video, depth layers = `scroll-craft` (sole owner; `motionsites-web-builder` = examples only). Whole site = `site-builder` (calls this only for the 3D zone). Polish = `impeccable`. |
| UI elements | Before any UI element read `ספריות/ui-elements/README.md` (skill `ui-elements`); copy variant and adapt to brand; none = build and add to the library in the same commit. Final report: table `element <- file/variant | new + why`. |
| Questions | Autonomy: never ask or `AskUserQuestion`. Pick the reasonable assumption, write it at the top of the direction, continue to the end. Ask only about money, irreversible deletion, new channel/account. |
| Spend | No paid model/asset generation by API (kie.mjs or any paid call) without explicit spend confirmation (items + cost). Default: client GLB or a model built with `lib/forms.js` / `props.js`. |
| Hebrew | All HTML text with `dir="rtl"` and the rhythm rules; brand Hebrew font. `text3d` in Hebrew: verify letter order on a screenshot; if reversed, reverse the string first or keep the title in HTML. |
| Brand | digi-transform: assets and colours from `digi-transform/brand`, not `brand.mjs` (`brand.mjs` only for an external client's site). |
| Windows | `python -I tools/serve.py 5180` (never `python3`); quote paths. |
| Checks | Headless only: `check.mjs` and `render.mjs` **always with `--cpu`** (Windows default `--gpu` opens a visible Chrome window). Never `record.mjs`. Playwright exists in `scripts/playwright-sanity/node_modules`: in a project without it use a junction (PowerShell `New-Item -ItemType Junction`, not `mklink` from Git Bash) instead of `npm i`. If Playwright wants a missing Chromium build: `$env:CHROMIUM_PATH` to `chrome-headless-shell.exe` under `%LOCALAPPDATA%\ms-playwright`. `--cpu` has no fps measurement; other checks valid. |
| Images | Poster and companion images WebP <= 100KB with Hebrew alt (`.claude/agent-refs/image-standard.md`). |
| Budgets | LCP <= 2.5s, INP <= 200ms, CLS <= 0.1; one or two 3D zones; poster and `prefers-reduced-motion` mandatory; mobile fallback (poster when tier "low" or no WebGL); three.js via `--vendor` on strict-CSP sites (digi-transform, geekzila). Details: `references/web-budgets.md`. |
| Code and motion | three.js code, GLB loading, compression (draco/webp/ktx2), common mistakes: `.claude/agent-refs/threejs-cookbook.md`. Motion direction before animating: `.claude/agent-refs/motion-direction.md`. Blender modelling from an image: skill `blender-image-to-3d`. |

## Golden rule
Everything visible comes from the request: concept, layout, colours, fonts, copy, rhythm. Demos show how to call the code, never what the result looks like: never reuse their layout, colours or text. Never fake numbers, clients or reviews; 3D in one or two strong zones only; every effect serves the signature or the message.

## Step 0: size the work
| Mode | When | Do |
|---|---|---|
| Advice | opinion, ideas, critique, no code | Steps 2-3 only, no files or tools |
| Light | one effect/small section on an existing site | reduced Step 1, one `lib/` module, no `new.mjs`, one `check.mjs --cpu` pass desktop + mobile, no scored jury |
| Full | page, landing, hero or scene to deliver | Steps 1-8 |
Vague request: lightest mode that answers it. If 3D adds nothing to the message, say so.

## Steps (full detail in references)
| # | What | Reference |
|---|---|---|
| 1 | Understand: read provided material; existing site: `node tools/brand.mjs <url> ./brand` (external clients) and reuse it; decide missing points yourself | `references/workflow.md` |
| 2 | Concept (2-3 ideas, keep one) + mandatory **signature** (one sentence, specific to this brand) + 6-line direction | `references/workflow.md`, `references/concepts.md` |
| 3 | Art direction: palette from logo, light/dark per brand, sector fonts, own layout | `references/art-direction.md` |
| 4 | Build: `node <skill>/tools/new.mjs <name> --modules story,particles` skeleton, then fill `[À ÉCRIRE]`; read `references/api.md` and `references/modeling.md`; text in HTML, pause button for loops > 5s, continuity via smooth `ss(P)` | `references/build.md` |
| 5 | Performance (mandatory): do not bypass warm-up, pause off-screen, adaptive pixel ratio; no material creation or layout reads in the loop | `references/build.md`, `references/performance.md` |
| 6 | Verify: `python -I tools/serve.py 5180 &`, then `node tools/check.mjs --cpu <url> ./captures --section "#x" --points 0,0.5,1` and `--full`; fix every alert; read the contact sheets | `references/verify-jury-deliver.md`, `references/tools.md` |
| 7 | Jury: list defects first, then score 6 criteria /10 into `jury.json`; below 8 = improve; max 3 rounds; blind agent review when Agent tool exists | `references/verify-jury-deliver.md` |
| 8 | Deliver: files, 2-line explanation, `[À REMPLACER]` list, integration (`references/integration.md`), only used `lib/` modules, icons and licenses; optional video via `node tools/render.mjs --cpu <url> video.mp4` | `references/verify-jury-deliver.md` |

## Never
Reuse a demo or previous project look; invent numbers/clients/reviews; 3D everywhere; pointer-chasing unless asked; deliver Full mode without viewing captures and the jury; impose the full path on advice/small-effect requests.

## References
`references/`: workflow.md · build.md · verify-jury-deliver.md · web-budgets.md · api.md · concepts.md · art-direction.md · modeling.md · performance.md · integration.md · tools.md. Folders: `lib/` (engine), `icons/` (78 Lucide), `demos/` (technical only), `tools/`, `licenses/`. Module map: `references/build.md`.
