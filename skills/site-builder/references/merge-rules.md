## רשימת מיזוג (Merge list) לסקיל `site-builder`

> מקורות: הכללים 1-4 מ-Hallmark (MIT) ו-taste-skill; 5-6 מ-emilkowalski/ibelick; 7-9 מ-web-quality-skills; כללי העברית (10) **נכתבו על ידי, ידע כללי, לא מקור פומבי**. לאמת בבדיקת דפדפן.

### 1. רצפה נגד מראה AI (בלתי מתפשרת)
- כל צבע וכל גופן עוברים דרך טוקן ב-`:root`; אין צבע/`font-family` מילולי מעבר לבלוק הטוקנים.
- בלי: eyebrow מעל כותרת, תוויות באותיות רישיות מרווחות, מילה אחת צבעונית/נטויה בתוך כותרת, גרדיאנט סגול-כחול, כרטיס בתוך כרטיס, אימוג'י כאייקון, חלון דפדפן מצויר ביד, נקודות סטטוס דקורטיביות, מחרוזות מטא עם נקודה אמצעית.
- בלי מספרים/המלצות/לוגואים/ספירת פרויקטים שהומצאו. חסר = חריץ ריק או בקשה מהבעלים.
- היירו: כותרת עד 7 מילים, משפט אחד עד 12 מילים, 1-2 פעולות, הכול נראה ב-1280x800 בלי גלילה. כ-80 מילים למסך; 6-9 סקשנים; עד 450 מילים נראות.
- קונטיינר מוגבל וממורכז; ב-1920 גדלים השוליים, לא הרשת. כפתור ראשי אחד, רדיוס אחד לכל רמת קינון.
- **שער:** `sloplint --render` (או סקריפט שלנו מקביל) לפני "סיימתי"; כל FAIL מתוקן.

### 2. תנועה (Emil / ibelick / Hallmark)
```css
:root{
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);      /* כניסה/יציאה */
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);  /* תנועה על המסך */
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}
.btn{ transition: transform 160ms var(--ease-out), background-color 160ms var(--ease-out); }
.btn:active{ transform: scale(0.97); }
/* אסור: transition: all; ease-in ב-UI; אנימציה של width/height/top/left */
@media (prefers-reduced-motion: reduce){ *,*::before,*::after{ animation: none !important; transition-duration: 0.01ms !important; } }
```
- משכים: לחיצת כפתור 100-160ms, tooltip/פופאובר 125-200ms, אנימציות UI עד 300ms. רק `transform` ו-`opacity`.
- שאלה לפני כל אנימציה: כמה פעמים המשתמש רואה אותה? אם עשרות בהיום, מוותרים. כל אנימציה חייבת סיבה (מצב, משוב, רציפות מרחבית, הסבר).
- אנימציות לולאה מושהות מחוץ למסך. התוכן נראה גם בלי JS.
- **ביקורת בפורמט טבלה:** `| Before | After | Why |`.

### 3. טיפוגרפיה (Hallmark craft)
```css
h1,h2,h3{ text-wrap: balance; }
p{ text-wrap: pretty; }
body{ font-synthesis: none; }
/* font-display: swap + גופן גיבוי באותו מבנה; tabular-nums על מספרים להשוואה; רווח קשיח בין שתי המילים האחרונות בכותרת */
html,body{ overflow-x: clip; }   /* לא hidden ולא 100vw */
.grid > *{ min-width: 0; }       /* grid-template-columns: repeat(n, minmax(0,1fr)) */
h1{ overflow-wrap: break-word; min-width: 0; }
```
תואם את כלל "ריתמוס טקסט" ב-CLAUDE.md.

### 4. סוג עסק קובע הכול (taste-skill)
מסווגים בשורה ראשונה: software / product / service / place. אפקטים כבדים (shader, גרדיאנט, דשבורד) רק ל-software/gaming/tech. עסק מקומי/שירות = צילומים אמיתיים, צבע שטוח, טיפוגרפיה. (רלוונטי ללקוחות your-company שהם עסקים קטנים.)

### 5. תהליך עבודה: Hero קודם
1. בונים nav + hero בלבד. 2. בדיקת Playwright ב-1440/1024/768/390. 3. תיקון. 4. רק אז שאר הסקשנים.
סיום: "material ask" = רשימת חריצים חסרים (תמונה, מספר, ציטוט) ומה הכי ישפר את העמוד. אסור לזייף "עבר".

### 6. אכיפת DESIGN.md
קובץ `DESIGN.md` בשורש כל אתר (טוקנים, גופנים, טון, "אסור"). מקדים כל כלל אחר. רשימת הסעיפים לפי `awesome-design-md`: צבעים, טיפוגרפיה, ריווח, רכיבים, תנועה, Do/Don't. לא להעתיק מותגים קיימים.

### 7. Core Web Vitals: מדוד לפני שמתקנים (web-quality-skills)
- ספים (p75): LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- סדר: CrUX לעמוד, אחרת origin (מסומן) → trace → ניתוח רק של המדד הכושל → תיקון → מדידה חוזרת. **בלי קוד-בלבד אין טענה ש-LCP נכשל.**
```html
<img src="/hero.webp" alt="..." width="1200" height="630" fetchpriority="high">  <!-- LCP: אל תשים lazy -->
<script type="speculationrules">{"prerender":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
```
- ב-Astro: `<Image>`/`<Picture>` עם `formats={['avif','webp']}`, `widths`, `sizes`; `loading="eager"` רק לתמונת ה-LCP.

### 8. שערי CI (Lighthouse CI + axe)
`lighthouserc.json`:
```json
{"ci":{"collect":{"url":["http://localhost:4321/","http://localhost:4321/contact"],"numberOfRuns":3},
 "assert":{"assertions":{
  "categories:performance":["error",{"minScore":0.9}],
  "categories:accessibility":["error",{"minScore":0.95}],
  "categories:seo":["error",{"minScore":0.95}],
  "largest-contentful-paint":["error",{"maxNumericValue":2500}],
  "cumulative-layout-shift":["error",{"maxNumericValue":0.1}]}}}}
```
בדיקת נגישות ב-Playwright:
```ts
import AxeBuilder from '@axe-core/playwright';
const r = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag22aa']).analyze();
expect(r.violations).toEqual([]);   // לכשל רק על חדשות מול baseline בקובץ
```
סיום: `npm run build && npx lhci autorun && npx playwright test` לפני `npm run deploy`.

### 9. בדיקות Playwright לכל עמוד חדש
- ויורפורטים 1440/1024/768/390. `emulateMedia({reducedMotion:'reduce'})`. JS כבוי = התוכן נראה.
- אין גלילה אופקית: `document.documentElement.scrollWidth <= innerWidth`.
- כל אלמנט אינטראקטיבי מקבל `:focus-visible` (בדיקת Tab).
- בדיקות לאחר פריסה: קישורים שבורים, `<title>` ו-meta description ייחודיים, canonical, JSON-LD תקין, `llms.txt` (לפי digi-seo-ultimate).

### 10. עברית / RTL (כללי בסיס; ידע כללי שלי, לא מקור פומבי)
```html
<html lang="he" dir="rtl">
```
```css
/* מאפיינים לוגיים בלבד */
.card{ margin-inline: auto; padding-inline: 1.25rem; border-inline-start: 3px solid var(--accent); text-align: start; }
body{ font-family: "Heebo","Assistant","Rubik",system-ui,sans-serif; line-height: 1.65; hyphens: none; letter-spacing: 0; }
[dir="rtl"] .icon-arrow{ transform: scaleX(-1); }       /* חצים וצ'בורונים */
bdi, .ltr{ unicode-bidi: isolate; }                      /* מותגים/מספרים לטיניים בתוך עברית */
a[href^="tel:"]{ direction: ltr; unicode-bidi: plaintext; }  /* טלפונים */
```
- בלי `letter-spacing` חיובי, `text-transform`, נטייה (italic) או ניקוד בכותרות. משקל גופן 400-700 בלבד.
- גופן: Google Fonts עם `subset=hebrew,latin`, `font-display: swap`, preload לגופן הכותרת בלבד.
- בדיקת ויזואל חובה ב-390px (מילים בודדות בסוף שורה; ראו "ריתמוס טקסט").

### 11. תמונות (תקן הבעלים + pipeline)
```bash
# sharp: WebP, עד 100KB, גובה מקסימלי לפי סלוט
npx sharp-cli -i src/assets/raw/*.jpg -o src/assets/ -f webp -q 78 resize 1600
find src/assets -name '*.webp' -size +100k   # חייב להיות ריק (חריגים: SVG, favicon, og:image)
```
alt בעברית על כל תמונה; width/height מפורשים (CLS).

---

