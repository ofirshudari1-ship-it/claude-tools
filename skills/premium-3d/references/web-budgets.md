# premium-3d: web budgets, reduced motion, mobile fallback

| Budget | Limit |
|---|---|
| LCP | <= 2.5s: poster (WebP <= 100KB) is the LCP element, preload it; scene starts after first paint |
| INP | <= 200ms: no layout reads or material creation in the render loop |
| CLS | <= 0.1: canvas container has fixed aspect/height before init |
| 3D zones | one or two per page; adaptive by `stage.tier` ("low"/"mid"/"high") |

## prefers-reduced-motion
`stage.reduce` true: no scroll-driven motion or autoplay, render one still frame (poster), keep text and layout intact. Loops > 5s get `motionToggle` (freezes time, never scroll).

## Mobile fallback
- `stage.tier === "low"` or no WebGL (`createStage` returns null): show poster image, HTML text only.
- Fewer particles/subdivisions, no depth of field, optimized GLB mobile variant (`tools/optimize.mjs`).
- Verify at 390x844 with `check.mjs --cpu` (CPU run has no fps measurement; the rest is valid).

More: `performance.md`, `.claude/agent-refs/threejs-cookbook.md`.
