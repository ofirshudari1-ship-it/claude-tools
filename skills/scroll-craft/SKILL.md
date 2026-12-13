---
name: scroll-craft
description: "Build premium scroll-driven landing pages (cinematic hero, layered depth, scrub video, signature move, separate mobile composition) for service, product, food and drink brands. Not for: live three.js/WebGL scenes (premium-3d), a whole multi-page site (site-builder), pages without scroll choreography, polish only (impeccable)."
allowed-tools: Bash, Read, Write, Edit, Glob, Grep
---

> **UI elements (mandatory):** before any UI element (CTA, form, nav, FAQ, trust block, calculator, toggle, popup, hero/text effect, KPI, card, loading state) read `ספריות/ui-elements/README.md` (skill `ui-elements`). Match found: copy the variant and adapt to the brand (`:root`, Heebo, copy via `content`). None: build in the same style and add it to the library (file + README row) in the same commit. Final report: table `element <- file/variant | new + why`.

# scroll-craft

The wheel is a scrubber, the page is a film with real text on top, and every section behaves differently enough that the visitor keeps scrolling.

**Produces:** BRIEF.md, page grammar, journey map, feeling curve with one peak, scroll score, one signature move, assets, one real HTML page on a token-driven floor, and a screenshot strip proving every scroll position.

## When
| Yes | No |
|---|---|
| Premium landing/hero with scroll-driven story, depth planes, scrub clips | Live WebGL/three.js scene or 3D logo: `premium-3d` |
| Brand needs a signature interaction | Whole multi-page site: `site-builder` (calls this for the hero) |
| Hebrew RTL marketing page | Spec before build: `site-spec`; polish only: `impeccable` |

## Autonomy and spend (project rules, override anything in references)
- No interview, no approval stops. Missing answers: pick the most reasonable assumption, write it at the top of `BRIEF.md` (`Self-authored`), continue to the end. Ask only about money, irreversible deletion, new channel/account.
- Paid `scripts/kie.mjs` calls (`still`, `shot`) need explicit spend confirmation (items + estimated cost) first. User photos/footage + ffmpeg route is free and preferred.
- Python helpers: `python -I`. `shoot.mjs` is headless Playwright; it has no `--cpu` flag.
- Final report in Hebrew-first style: what was built, how to view it (local URL), what was not verified.

## Iron rules
1. **Variety is the product:** >= 4 device families, never the same device twice in a row, max 2 `scrub` acts. -> `references/devices.md`
2. **Photographic world** unless the brand is truly illustrated; no clay/low-poly diorama default. -> `references/worlds.md`
3. **No continuous chain** unless the brief is literally one continuous journey. -> `references/worldflight.md`
4. **Structure is a separate axis from look:** pick a grammar (1 of 8, or a new one with real structural difference) and pass the fingerprint gate (differ from every registry row on >= 4 of 6 dimensions). -> `references/uniqueness.md`
5. **One engineered peak** (largest span, quiet act before it) and a feeling curve written before the score. -> `references/feel.md`
6. **Dimensional hero:** independent background/subject/foreground/atmosphere planes. -> `references/hero-depth.md`, `references/approved-collection.md`
7. **One bespoke signature move**, coded in the page. The engine (`engine/`) is never edited.
8. Real markup always: real `<h1>`/`<p>`/links, no text baked into images, no invented statistics, no audio, no `transition: all`, animate only `transform`/`opacity`/`clip-path`.
9. Banned tells: scroll cue/arrow/mouse icon, `01 / 06` counters, eyebrow on every heading, em dash, centred copy in every act, full-frame dark overlay, gradient text/neon glow. Full table: `references/build-and-verify.md` (Hard rules).
10. Not shipped without Step 5 verification.

## Budgets (details: `references/budgets-a11y.md`)
LCP <= 2.5s (hero poster WebP <= 100KB, preloaded) · INP <= 200ms · CLS <= 0.1 · `prefers-reduced-motion`: static composition, no scrub/pin/parallax, depth kept in layers (verify with `shoot.mjs --reduced-motion`) · mobile fallback: separate portrait composition, poster instead of video when it cannot play, tap targets >= 44px.

## Steps
| # | What | Detail |
|---|---|---|
| 0 | Brief: 8 topics (vibe, journey, energy, feeling + remembered moment, signature seed, range, one world vs scenes, assets) written to `<workspace>/builds/<name>/BRIEF.md` with feeling curve, peak, "It's the site where ___" | `references/brief-and-bootstrap.md` |
| B | Bootstrap: `node <skill>/scripts/doctor.mjs`; `node <skill>/scripts/workspace.mjs --ensure`; copy `engine/scrollcraft.js|css` into the build | same |
| 1 | Journey: 4-7 beats, one belief, one next action, one CTA label, worlds choice | same |
| 2 | Grammar -> signature move -> fingerprint gate -> feeling curve -> device table (checks listed in the reference) | `references/grammar-and-score.md` |
| 3 | Assets: one reused style preamble, view every asset, encode for scrubbing (`encode.sh`, mobile variant), layered hero | `references/grammar-and-score.md`, `references/assets.md` |
| 4 | Build real HTML from `references/template.html`; read `references/taste.md` first; theme via 6 colour tokens + 2 fonts | `references/build-and-verify.md` |
| 5 | Verify by scrolling: serve + `shoot.mjs` desktop, `--width 390 --height 844`, `--reduced-motion`; read `sheet.png`; feel check; tab order; device-diag on phone defects | `references/build-and-verify.md`, `references/verify.md`, `references/device-diag.html` |
| 6 | Report (grammar and why the other 7 lost, signature, gate result, journey, curve, peak, score, verified/unverified), then append the row to `<workspace>/FINGERPRINTS.md` | `references/build-and-verify.md` |

Verification commands (headless, no visible window):
```bash
node <skill>/scripts/serve.mjs --root . --port 4500 &
node <skill>/scripts/shoot.mjs --url http://localhost:4500 --out lab/shots
node <skill>/scripts/shoot.mjs --url http://localhost:4500 --out lab/mobile --width 390 --height 844
node <skill>/scripts/shoot.mjs --url http://localhost:4500 --out lab/reduced --reduced-motion
```
`serve.mjs --lan` exposes the root to the local network; stop it when done.

## References
`references/`: brief-and-bootstrap.md · grammar-and-score.md · build-and-verify.md · budgets-a11y.md · devices.md · worlds.md · uniqueness.md · feel.md · hero-depth.md · approved-collection.md · assets.md · taste.md · verify.md · worldflight.md · template.html · device-diag.html. Skill changes log: `CHANGELOG.md`.
