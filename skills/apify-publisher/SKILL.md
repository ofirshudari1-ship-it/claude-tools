---
name: apify-publisher
description: בונה, בודק ומפרסם Actor חדש ב-Apify Store של הבעלים (חשבון OS_DIGITAL), מקצה לקצה - נישה, קוד עם בדיקות, apify push, ריצת בדיקה בענן, תזמון ותמחור. Trigger on - תעלה Actor חדש, סקרייפר ל-Apify, מוצר חדש ל-Apify, apify publisher, הכנסה צדדית מסקרייפרים.
---

# Apify Publisher

מקור אמת: `מוצרים/apify-actors/PRODUCTS.md` (Actors קיימים). קרא אותו קודם ואל תשכפל.
דוגמה עובדת מלאה: `מוצרים/apify-actors/il-gov-tenders/`.

## זרימה (Actor אחד בכל הרצה)
1. **נישה:** חפש בחנות (`firecrawl_search` או `search-actors`) שאין Actor דומה. מקור ציבורי וחוקי בלבד, בלי מידע אישי (שמות/מיילים של אנשים). בדוק robots/תנאים. מקורות HTML ציבוריים בלי דפדפן = זול ויציב; העדף על פני Playwright.
2. **קוד:** `מוצרים/apify-actors/<slug>/` עם `src/parser.py` (טהור, בלי רשת), `src/main.py`, `.actor/actor.json`, `.actor/input_schema.json`, `.actor/output_schema.json` (חובה לפרסום; מוגדר ב-actor.json תחת `output`), `Dockerfile`, `requirements.txt`, `README.md` באנגלית. שמור fixtures מהאתר ובדיקת parser שרצה offline.
3. **בדיקה מקומית מול האתר החי:** `INPUT.json` ב-`storage/key_value_stores/default/`, ואז `APIFY_LOCAL_STORAGE_DIR=./storage python -X utf8 src/main.py`. אמת שדות אמיתיים. הערה: `python -I` מתעלם ממשתני סביבה, ולכן להדפסת עברית השתמש ב-`-X utf8`.
4. **העלאה:** `apify push` מתיקיית ה-Actor (ההתחברות כבר קיימת, `apify login` מצריך אישור של הבעלים בדפדפן). אחרי push אמת Build SUCCEEDED והרץ ריצת בדיקה בענן (`call-actor` של Apify MCP), עם `maxItems`/`maxTotalChargeUsd` נמוכים (ריצת ענן צורכת קרדיטים של הבעלים; בדיקה אחת, בלי לולאות). "גמור" רק אחרי שפריט אחד אמיתי נקרא מה-dataset.
5. **תמחור ופרסום:** `apify api PUT actors/<id> -d '<json>'` (ב-Bash, גרשיים פשוטים; לא ב-PowerShell). תמחור = `PAY_PER_EVENT` עם אירוע `result` ב-`pricingInfos`, והקוד חייב `push_data(item, charged_event_name="result")`. הגדרת תמחור דורשת פרטי payout של הבעלים (ראה גבולות). `seoTitle` עד 60 תווים. אחרי תמחור: `isPublic: true`.
6. **תזמון (אופציונלי):** `apify api POST schedules` עם cron ו-`Asia/Jerusalem`.
7. **רישום:** שורה ב-`מוצרים/apify-actors/PRODUCTS.md` (שם, מזהה, קישור, תמחור, סטטוס, תאריך).

## גבולות
- אסור: הרשמה לחשבון, פרטי payout/בנק/PayPal/מס (הבעלים ממלא בקונסולה: Actor > Publication, או Settings > Payouts), הזנת טוקנים, מחיקת Actors.
- Actor שאין לו תמחור לא הופך ציבורי (אחרת ניתן בחינם לכולם).
- אין איסוף מידע אישי; קבצי `storage/` ו-`_probe/` לא נכנסים ל-push (`.gitignore`).
- דיווח בסוף: טבלה (Actor, בנייה, בדיקה, תמחור, מה לא נבדק, מה דורש את הבעלים).

## רעיונות שטרם נבנו
מחירי מוצרים בישראל, ביקורות Google Maps בעברית, חוקים/חקיקה ישראלית, נתוני רשויות מקומיות.
