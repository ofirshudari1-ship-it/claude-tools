# אתרי גלילה ותנועה (הועבר מ-site-quality-gate.md סעיף 5) (04.12.2026; ממוזג מ-`scroll-craft` (פלאגין), `motionsites-web-builder` (הוצא ממעמד בעלים), web.dev/MDN; "לא אומת" עד אימות caniuse)
| נושא | כלל | בדיקה |
|---|---|---|
| בעלות | אתר גלילה/קולנועי: `scroll-craft` מתכנן (מסע, שיא רגשי, חתימה); `site-builder` בונה ופורס; `premium-3d` רק לאזור WebGL; `motionsites-web-builder` = ספריית דוגמאות/מדיה בלבד | `תיעוד-מערכת/PLUGIN-REGISTRY.md` סעיף 2 |
| סדר שכבות תנועה | 1) CSS בלבד: `animation-timeline: view()/scroll()` תחת `@supports (animation-timeline: view())` + `@media (prefers-reduced-motion: no-preference)`; 2) JS קל (IntersectionObserver / Web Animations) כגיבוי; 3) GSAP ScrollTrigger רק למה ש-CSS לא מכסה (pin, scrub מורכב) | grep ספריות בבנדל |
| מעברי עמוד | `@view-transition{navigation:auto}` (MPA) או `<ClientRouter />` של Astro; `view-transition-name` ייחודי; בלי מעבר ארוך מ-300ms; ניקוי listeners ב-`astro:before-swap` | ניווט בין 3 עמודים ב-Playwright |
| תקציב | LCP ≤ 2.5s גם עם הירו קולנועי: poster WebP + `fetchpriority=high`; וידאו גלילה: MP4/WebM עד ~2MB נייד, `preload=metadata`, `playsinline muted`, בלי autoplay כבד מתחת לקפל; JS תנועה עד ~30KB gzip; רק `transform`/`opacity`/`filter` קל; `will-change` נקודתי | Lighthouse נייד + Performance trace |
| וידאו נגלל | סדרת פריימים (WebP, canvas) או וידאו עם keyframes צפופים (`-g 1`); בנייד: הרכבה נפרדת (לא רק הקטנה) | צילום 390 בכל נקודת גלילה 0/25/50/75/100% |
| נגישות תנועה | `prefers-reduced-motion` = תוכן סטטי מלא; אין אנימציה מהבהבת; אין scroll-jacking; כל תוכן קיים ב-DOM ללא JS | כיבוי JS + emulate reduced motion |
| עברית RTL | `dir="rtl"` ב-`html`; תנועה אופקית הפוכה (כניסה מימין); `transform: translateX` ו-`inset-inline`; קרוסלות `scroll-snap` עם `direction:rtl`; מספרים/שעון `dir="ltr"` פנימי; לא `letter-spacing` על עברית; `text-wrap: balance` | צילום RTL בכל רוחב |
| פריסה Astro+Cloudflare | `astro build` סטטי; `wrangler.jsonc` `assets.directory=dist`; `_headers` עם cache `immutable` ל-`/_astro/*` ו-`/assets/*`, CSP שמתיר את מקור ה-3D/וידאו שבשימוש בלבד; וידאו כבד ב-R2/Stream ולא בריפו (תקרת נכס Workers ~25MiB לקובץ, לא אומת); תמונות WebP מראש | `curl -I` על נכסים |
| אסור | scroll-jacking, פרלקסה על טקסט גוף, אנימציה על כל אלמנט, 3D ללא poster, ספריית גלילה כש-CSS מכסה, דף שדורש GPU חזק לתוכן בסיסי | evaluator |

## כלים בתשלום ונכסי מדיה לאתר גלילה (הועבר מ-`system-upgrade` ו-`site-conversion`, 05.12.2026)
סקיל `scroll-craft`: קוראים לפני התחלה. סדר: `scripts/doctor.mjs`, החלטת תכנון, בנייה, `scripts/shoot.mjs` לאימות. כללי הבעלים גוברים: עברית RTL, ריתמוס טקסט, בלי נקודה/פסיק בטקסט מעוצב, נכסי המותג האמיתיים. סביבת עבודה: `ניסויים/scrollcraft/`.
`scripts/kie.mjs` (kie.ai): חשבון חינמי עם 80 קרדיטים בלבד (תמונה כ-28, קליפ 5 שניות כ-160: לא קליפים ועד 2 תמונות). רק לנכס מרכזי (הירו/שיא); לפני כל קריאה `kie.mjs probe` לבדיקת יתרה. נגמר או לא מספיק: נכסי המותג הקיימים, Unsplash, או רינדור מקומי (`local-designer`, hyperframes), בלי להוציא כסף.
MuAPI/open-generative-ai (`tools-external/open-generative-ai`, פורט 3100, המפתח רק בהגדרות האפליקציה): בתשלום ובלי קרדיטים חינמיים, כבוי כברירת מחדל. רק אחרי שהבעלים טען סכום ואישר תקרה מפורשת באותה הודעה; הגיעה התקרה = פתרון מקומי.
