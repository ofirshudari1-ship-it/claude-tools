# scroll-craft: budgets, accessibility, mobile fallback

| Budget | Limit | Check |
|---|---|---|
| LCP | <= 2.5s (hero poster is the LCP element, preload it, WebP <= 100KB) | Lighthouse / chrome-devtools trace |
| INP | <= 200ms (no layout reads or heavy JS in scroll handlers; rAF only) | trace on the real page |
| CLS | <= 0.1 (reserve space for media, pinned acts and fonts) | Lighthouse |
| Scrub video | encoded with `encode.sh`, mobile variant `-m`, no audio track | file sizes in report |

## prefers-reduced-motion
- No scrub, pin, parallax or autoplay: show the static composition (poster per act), depth kept in layers. Verified with `shoot.mjs --reduced-motion`.
- Any loop > 5s needs a pause control; it freezes time, never scroll.

## Mobile fallback
- Separate phone composition (portrait clips or posters), not a shrunk desktop.
- If video cannot autoplay or decode (iOS Low Power Mode), fall back to the poster frame; text stays real markup and readable.
- Touch targets >= 44px; lerp tuned for touch; no hover-only content.
- Headless cannot prove phone behaviour: deploy `device-diag.html` on the first mobile defect (see verify.md).

## Accessibility
Real `<h1>`/`<p>`/links, logical reading order, focus order tested by tabbing, contrast measured on the composited frame, Hebrew RTL with `dir="rtl"` and the rhythm rules.
