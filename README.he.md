<p align="center"><img src="assets/banner.svg" alt="Claude Tools"></p>

<div dir="rtl">

# Claude Tools

![Free](https://img.shields.io/badge/price-free-2EA44F) ![No installer](https://img.shields.io/badge/installer-not_needed-1D3A5E) ![No dependencies](https://img.shields.io/badge/dependencies-none-0B3A6F) ![Local only](https://img.shields.io/badge/runs-on_your_computer-9C3D00)

**שישה סקילים וארבעה סוכנים ל-Claude Code, שנלקחו משימוש יומיומי אמיתי.** קובצי Markdown פשוטים. בלי מתקין, בלי תלויות, שום דבר לא יוצא מהמחשב שלך.

[English](README.md)

## ב-30 שניות

| | |
|---|---|
| **מה זה?** | עוזרים מוכנים לעבודת תוכנה: בדיקת קוראים, סריקת סודות, שער שחרור, שדרוג אפליקציה, יצירת גרפיקה. |
| **מחיר** | **חינם.** בלי חשבון ובלי API בתשלום. Pixelhearth יוצר תמונות מקומית, אז אין עלות לתמונה. |
| **מה צריך** | [Claude Code](https://claude.com/claude-code) (עם תוכנית משלו אצל Anthropic). Python 3 רק בשביל Overhaul. |

<img src="assets/how-it-works.svg" alt="איך כל סקיל וסוכן עובד">

## התקנה (2 דקות)

**רוצים הכול בבת אחת** (גם הפלאגינים של [digi-plugins](https://github.com/ofirshudari1-ship-it/digi-plugins))? פקודה אחת: [התקנה מלאה](https://github.com/ofirshudari1-ship-it/digi-plugins#install-everything-in-one-command).

אחרת, אין מתקין. מעתיקים קבצים לתיקיית Claude Code. סקיל = תיקייה. סוכן = קובץ `.md` אחד.

**להתקין הכול (Windows PowerShell):**

```powershell
git clone https://github.com/ofirshudari1-ship-it/claude-tools
New-Item -ItemType Directory -Force "$HOME\.claude\skills","$HOME\.claude\agents" | Out-Null
Copy-Item claude-tools\skills\* "$HOME\.claude\skills" -Recurse -Force
Copy-Item claude-tools\agents\* "$HOME\.claude\agents" -Force
```

**להתקין הכול (Mac / Linux):**

```bash
git clone https://github.com/ofirshudari1-ship-it/claude-tools
mkdir -p ~/.claude/skills ~/.claude/agents
cp -r claude-tools/skills/* ~/.claude/skills/
cp claude-tools/agents/* ~/.claude/agents/
```

**רק פריט אחד?** מעתיקים רק את התיקייה או הקובץ שלו (כל כרטיס למטה מראה איזה). Overhaul צריך גם את Foreman ו-Skeptic. מעתיקים את כל התיקייה `system-upgrade`, לא רק את `SKILL.md`.

אחר כך פותחים סשן חדש של Claude Code. מקלידים את ה-`/שם` של הסקיל, או מבקשים מ-Claude להשתמש בסוכן לפי שמו.

## ששת הסקילים

### Dawnbrief

<img src="assets/cards/daily-project-brief.svg" alt="Dawnbrief card">

**מה זה עושה:** סטטוס של 5 שורות לכל פרויקט, הדחוף ראשון.

**מתי להשתמש:** בדיקת בוקר על הרבה כלים במקביל

**איך זה עובד**

1. קורא את ה-CHANGELOG, קובצי הגרסה ומסמך הסטנדרטים של כל פרויקט.
2. מסמן מה תקוע, ישן או דורש תשומת לב.
3. מדפיס תקציר קצר לכל פרויקט, הדחוף למעלה.

**מתחבר ל:** Your project folders, CHANGELOG.md, version files

**התקנה:** `copy skills/daily-project-brief to ~/.claude/skills/`

**הפעלה:** `/daily-project-brief`

### Callsweep

<img src="assets/cards/grep-audit-callers.svg" alt="Callsweep card">

**מה זה עושה:** מוצא כל מי שקורא לקוד משותף לפני שמשנים אותו.

**מתי להשתמש:** לפני שינוי של פונקציה, API או מודול

**איך זה עובד**

1. אומרים איזו פונקציה, API או טיפוס רוצים לשנות.
2. הוא מחפש בכל עץ הפרויקט, לא רק בקובץ שמגדיר אותו.
3. מקבלים כל קורא מסומן: אין צורך בשינוי, דורש עדכון, או קוד מת. לפני כל עריכה.

**מתחבר ל:** Your project files, grep (built in)

**התקנה:** `copy skills/grep-audit-callers to ~/.claude/skills/`

**הפעלה:** `/grep-audit-callers`

### Launchpad

<img src="assets/cards/release-checklist.svg" alt="Launchpad card">

**מה זה עושה:** שער שחרור: גרסאות, מתקין וקובצי עדכון נבדקים.

**מתי להשתמש:** לפני שמפיצים מתקין או גרסה

**איך זה עובד**

1. בודק שהגרסה זהה בכל מקום: חבילה, שם המתקין, מסך אודות, CHANGELOG.
2. בודק שהמתקין נבנה מחדש באמת ושקובצי העדכון הועלו.
3. מחזיר רשימת עבר/נכשל. משתמש ב-RELEASE-CHECKLIST.md שלך אם יש.

**מתחבר ל:** Your project files, electron-builder (optional)

**התקנה:** `copy skills/release-checklist to ~/.claude/skills/`

**הפעלה:** `/release-checklist`

### Vaultguard

<img src="assets/cards/secrets-hygiene-check.svg" alt="Vaultguard card">

**מה זה עושה:** סריקת "אפס סודות" לפני כל commit או שחרור.

**מתי להשתמש:** לפני כל commit או פרסום

**איך זה עובד**

1. סורק את הקוד אחרי מפתחות API, טוקנים, סיסמאות ומחרוזות חיבור.
2. בודק את .gitignore ושההגדרות מגיעות ממשתני סביבה.
3. עוצר ומדווח על כל ממצא אמיתי.

**מתחבר ל:** Your project files, Git (optional)

**התקנה:** `copy skills/secrets-hygiene-check to ~/.claude/skills/`

**הפעלה:** `/secrets-hygiene-check`

### Overhaul

<img src="assets/cards/system-upgrade.svg" alt="Overhaul card">

**מה זה עושה:** משדרג אפליקציה קיימת מקצה לקצה ב-10 מימדים.

**מתי להשתמש:** שדרוג אפליקציית ווב, Electron או תוסף כרום

**איך זה עובד**

1. סקריפט סריקה ובדיקה חיה בדפדפן מוצאים את הבעיות.
2. דוח נותן ציון ל-RTL, מובייל, נגישות, עיצוב, UX, טפסים, מהירות, הגדרה, AI ובריאות קוד.
3. תוכנית ספרינטים רצה, ואז ספקן בודק כל טענה. דורש את Foreman ו-Skeptic.

**מתחבר ל:** Python 3, Playwright or Chrome DevTools, Git

**התקנה:** `copy skills/system-upgrade to ~/.claude/skills/`

**הפעלה:** `/system-upgrade`

### Pixelhearth

<img src="assets/cards/local-designer.svg" alt="Pixelhearth card">

**מה זה עושה:** גרפיקה שיווקית חינמית שנוצרת על המחשב שלך. בלי API תמונות בתשלום.

**מתי להשתמש:** באנרים, פוסטים וסטוריז בצבעי המותג שלך

**איך זה עובד**

1. קורא את צבעי המותג, הפונט והלוגו מקובצי הפרויקט.
2. בונה SVG/HTML ומרנדר מקומית עם sharp ו-Chrome headless.
3. מקבלים באנרים, פוסטים וסטוריז ב-PNG. אפס עלות לתמונה.

**מתחבר ל:** sharp (Node), Chrome, Bloom (optional, read-only)

**התקנה:** `copy skills/local-designer to ~/.claude/skills/`

**הפעלה:** `/local-designer`

## ארבעת הסוכנים

### Pagesmith

<img src="assets/cards/page-upgrader.svg" alt="Pagesmith card">

**מה זה עושה:** בונה מחדש עמוד או מודול אחד מקצה לקצה.

**מתי להשתמש:** שדרוג מסך בודד כמו /calendar

**איך זה עובד**

1. בודק מה צריך להיות בעמוד מהסוג הזה.
2. מוצא פיצ'רים חסרים ופערי UX.
3. בונה מחדש את העמוד ומוודא בדפדפן.

**מתחבר ל:** Browser tool (Playwright, Chrome DevTools), Web search

**התקנה:** `copy agents/page-upgrader.md to ~/.claude/agents/`

**מבקשים מ-Claude:** "תשתמש בסוכן page-upgrader על הפרויקט הזה"

### Foreman

<img src="assets/cards/system-upgrader.svg" alt="Foreman card">

**מה זה עושה:** מתכנן ומריץ שדרוג מלא של אפליקציה, ספרינט אחרי ספרינט.

**מתי להשתמש:** שדרוג אפליקציה שלמה, ספרינט אחרי ספרינט

**איך זה עובד**

1. סורק את האפליקציה: ווב, Next/React, Electron או תוסף כרום.
2. מתכנן ספרינטים, כל אחד עם יעד מדיד.
3. מבצע עם commit אחד לכל ספרינט וצילומי לפני ואחרי.

**מתחבר ל:** Git, Browser tool, Python 3

**התקנה:** `copy agents/system-upgrader.md to ~/.claude/agents/`

**מבקשים מ-Claude:** "תשתמש בסוכן system-upgrader על הפרויקט הזה"

### Plumbline

<img src="assets/cards/tool-standards-audit.svg" alt="Plumbline card">

**מה זה עושה:** בודק כלי אחד מול מסמך הסטנדרטים שלך.

**מתי להשתמש:** בדיקת סטנדרטים לפרויקט אחד

**איך זה עובד**

1. קורא את מסמך הסטנדרטים שלך.
2. בודק את הקוד האמיתי של הכלי, לא את ה-README.
3. מדווח ממצאים עם ראיות, מסנכרן גרסאות ומעדכן את קובץ הביקורת של הכלי.

**מתחבר ל:** Your project files

**התקנה:** `copy agents/tool-standards-audit.md to ~/.claude/agents/`

**מבקשים מ-Claude:** "תשתמש בסוכן tool-standards-audit על הפרויקט הזה"

### Skeptic

<img src="assets/cards/upgrade-evaluator.svg" alt="Skeptic card">

**מה זה עושה:** מעריך עצמאי שבודק כל טענה בשדרוג.

**מתי להשתמש:** חוות דעת שנייה על שדרוג

**איך זה עובד**

1. קורא את תוכנית השדרוג והדוח.
2. מריץ את הסורק ופותח את האפליקציה בדפדפן.
3. בודק כל יעד ספרינט ונותן ציון 1 עד 10 ב-10 מימדים, עם ראיות. קריאה בלבד.

**מתחבר ל:** Browser tool, Python 3

**התקנה:** `copy agents/upgrade-evaluator.md to ~/.claude/agents/`

**מבקשים מ-Claude:** "תשתמש בסוכן upgrade-evaluator על הפרויקט הזה"

**סקיל מול סוכן:** סקיל נטען לשיחה הנוכחית שלך. סוכן הוא עוזר בעל שם, עם סשן וכלים משלו, שמחזיר דוח.

</div>

## עוד 19 סקילים ו-15 סוכנים

סקילים וסוכנים לשיווק, SEO, תוכן, אתרים ואוטומציה (קבצים בעברית). כרטיסים והסבר לכל אחד: [README באנגלית](README.md#19-more-skills). ההתקנה זהה: מעתיקים את `skills/` ו-`agents/` ל-`~/.claude`. צריך להחליף `<PROJECT_ROOT>`, `your-company`, `example.com` ו-`mcp__YOUR_CONNECTOR__` בערכים שלך.
