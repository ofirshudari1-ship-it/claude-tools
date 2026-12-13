---
name: story-video
description: "סרטוני סטורי/ריל מונפשים (1080x1920, כ-27 שניות) בתבניות מאושרות, בצבעי המותג של כל עסק: תסריט להקלטה, סצנות מונפשות, כתוביות עברית. תבנית A = מדריך סצנות (איור שטוח עם קו עבה, קרני שמש, תוויות מוטות). Trigger on - סרטון סטורי, ריל מונפש, תבנית A, סרטון מדריך כלים, סרטון ליד/CRM, סרטון לעסק לפי צבעי המותג. לא: וידאו עם דובר (embedded-captions), תמונה סטטית (local-designer), סרטון AI גנרטיבי (ai-image/higgsfield)."
---

# story-video (בעלים: `design-video`)

מחולל סרטונים מונפשים מ-JSON אחד. פלט: פרויקט HyperFrames (HTML לוידאו) ואז MP4. נבנה ואושר על ידי אופיר ב-06.12.2026.

## תבניות
| תבנית | מצב | מה זה |
|---|---|---|
| **A** | מאושרת | 6 סצנות מובנות, איור שטוח, קו מתאר עבה, קרני שמש מסתובבות, תוויות מוטות, קפיצות. מתאימה למדריך, בעיה ופתרון, ליד/CRM |
| C | מאושרת (07.12.2026) | זכוכית ועומק, מצלמה זזה, צ'אט וואטסאפ עם טקסט אמיתי, מסמך, חתימה וחותמת, לוח CRM. `node build-c.mjs <brief>`; דוגמה `digi-transform/creative/story-videos/quote-c-01` |
| B | טיוטה, ממתינה לאישור אופיר | קומפוזיציה רציפה אחת, אלמנטים משותפים שעוברים בין שלבים (טלפון, מסמך, צ'אט, CRM, לוגו). `node build-b.mjs <brief>`; דוגמה `digi-transform/creative/story-videos/quote-b-01` |

## שימוש (תבנית A)
1. מותג: `brands/<id>.json` (העתק את `brands/_new-brand.template.json`). צבעים נמדדים מהאתר בפועל. בלי מותג מוכן = לא מתחילים.
2. בריף: `<תיקיית העסק>/creative/story-videos/<slug>/brief.json` (דוגמאות: `examples/`). שדה `brand` = מזהה המותג.
3. בנייה: `node .claude/skills/story-video/build.mjs <brief.json>` (יוצר `video/` ליד הבריף).
4. בדיקה: `npx hyperframes check --json` בתוך `video/`, ואז `snapshot --at ...` וצפייה בפריימים. מתקנים כל ממצא חוץ מ-`outside_safe_zone` בקצה ימין (חל על ריל/טיקטוק; הסטורי בטוח) ואזהרות שקט עד שנוספה הקלטה.
5. רינדור: `npx hyperframes render --output ..\draft-silent-v1.mp4`. הרצת ה-CLI: `node C:\Users\ofirs\.claude\skills\hyperframes\scripts\plugin-cli.mjs <פקודה>`.

## סצנות (שדה `type`)
| type | שדות |
|---|---|
| `hook` | top, sticker, who, msg (בועת הודעה + פעמון) |
| `clock` | top, sticker, from, to (שעון רץ) |
| `flow` | top, sticker, steps[3]: {icon (קובץ ב-assetsDir), label} |
| `checks` | top, sticker, items[3] |
| `mascot` | top, sticker, art (pose/mood), bg: accent/primary/bg2/cream |
| `chaos` | top, sticker, cards[5] |
| `bars` | top, sticker, bars[3] |
| `tool` | top, sticker, name (לטינית), desc, badges[2], sub |
| `term` | top, sticker, lines[]: {k: "c"/"o", t} (עד 33 תווים לשורה) |
| `logo` | name, tagline (לוגו: `brand.logo` נתיב מלא, ברירת מחדל סמל המסקוט של digi-transform) |
| `cta` | top, sticker, button, phone, chips[] |
כל סצנה: `dur` בשניות. מבנה מומלץ: הוק, בעיה, פתרון/הדגמה, הוכחה, מותג, קריאה לפעולה.

## קול וכתוביות (חובה בכל סרטון)
1. כותבים תסריט להקלטה (משפט לכל סצנה, עברית מדוברת, בלי מספרים לא מאומתים). הקול הוא השעון.
2. אופיר מקליט `voice.m4a` בתיקיית הסרטון.
3. תמלול מקומי (Whisper, `local-oss-tools.md`), כיוון `dur` של כל סצנה לפי הקול, `voice` בבריף.
4. כתוביות עברית צרובות עם `hebrew-captions` (לא `embedded-captions`) באזור התחתון הפנוי (מ-y≈1400, 340px תחתונים שמורים לממשק הסטורי).
5. מוזיקה ואפקטים לפי `hyperframes/references/sound.md` רק כשיש מקור חוקי. בלי מקור: מוסרים שקט ואומרים.

## כללים
- צבעי המותג בלבד. טקסט כהה על כתום/צהוב (לבן על כתום נכשל ב-AA).
- בלי מילה בודדת בסוף שורה; הכותרת והתווית נכנסות ל-`fit()` אוטומטית אך בודקים בפריימים.
- פריים 0 = כותרת ראשית כבר על המסך (תמונה ממוזערת).
- נתונים (רישיון, מחיר, פקודה): מאומתים מול מקור עדכני לפני כתיבה. אין המצאת סטטיסטיקות.
- CTA ברירת מחדל: "ייעוץ ראשון בחינם" + וואטסאפ/טלפון של העסק. פרסום = `social`.
- מיקום פרויקטים: `<עסק>/creative/story-videos/<slug>/` (`brief.json`, `SCRIPT`, `video/`, טיוטות `draft-silent-vN.mp4`).
- ידוע: הקול והמוזיקה נבדקים רק כמדידה (`hyperframes audio`), לא בשמיעה.
