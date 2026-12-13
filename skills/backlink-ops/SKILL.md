---
name: backlink-ops
description: "צנרת backlinks מקצה לקצה לאתר של אופיר: ביקורת פרופיל, link gap מול מתחרים, איתור אזכורים ללא קישור, קישורים שבורים, הזדמנויות digital PR, וניטור קישורים חדשים/אבודים. Trigger on - backlinks, קישורים נכנסים, בניית קישורים, link gap, אזכור בלי קישור, דירקטוריות, disavow, DR/סמכות דומיין. מתי לא: SEO כללי ומילות מפתח (seo-geo), ניסוח פנייה (content)."
---

# backlink-ops (נבנה 19.11.2026 ממחקר רשת)

ממצאים 2026: קישור עריכתי + אזכור מותג מזינים גם דירוג וגם ציטוטי AI. המחקר המקורי (נתונים משלנו) הוא הנכס המקשר החזק. אין קניית קישורים, אין PBN, אין guest post בכמות.

## צנרת (כל שלב = קובץ בתיקיית `reports/backlinks/<תאריך>/`)
1. **פרופיל:** `mcp__afdda974…__site-explorer-backlinks-stats`, `…-referring-domains`, `…-anchors`; גיבוי: `seo-audit-console pull_backlinks` ו-Neil Patel `backlinks_overview`. פלט: DR, דומיינים מפנים, יחס anchors (מותג/URL/מדויק; מדויק מעל 10% = סיכון), קישורים נכנסים ל-404/הפניות (`seo-audit-console triage_404s`, `fix_finding` ל-301).
2. **Gap:** `seo-audit-console link_intersect` + Ahrefs `site-explorer-referring-domains` למתחרה. רשימת דומיינים שמקשרים ל-2 מתחרים ואלינו לא = יעדים. דירוג: רלוונטיות > DR > קלות.
3. **אזכורים ללא קישור:** Tavily `"digi-transform" OR "דיגיטל טרנספורם" -site:digi-transform.com`; Ahrefs Brand Radar (`brand-radar-cited-domains`). פנייה קצרה לבקשת קישור.
4. **קישורים שבורים:** `site-explorer-broken-backlinks` (אלינו: 301) ודפי משאבים של מתחרים עם 404 (הצעת תחליף).
5. **דיגיטל PR / מחקר מקורי:** מקור נתון ייחודי אחד לרבעון (למשל סקר/נתוני אוטומציה מ-Make בלי פרטי לקוח), כתבה + גרף. פלטפורמות: Qwoted, Featured, Connectively (HARO), Help a Reporter; בישראל: כתבי טק ב-Geektime, כלכליסט טק, Ice, פודקאסטים (הופעה = קישור בהערות).
6. **דירקטוריות ומקומי:** `agent-refs/directory-listing.md` (GBP, דפי זהב, Zap, מפה, Facebook/LinkedIn). NAP אחיד.
7. **איתור אנשי קשר:** Hunter (`Domain-Search`, `Email-Finder`, `Email-Verifier`); טון לפי `feedback-cold-outreach-style`: אישי, בקשת הסכמה, "לא אטריד שוב". שליחה דרך Composio בלבד.
8. **ניטור שבועי:** חדשים/אבודים (`site-explorer-metrics-history`, `backlink_history`), טבלת דלתא ל-`reports/backlinks/`. קישור אבוד ממקור טוב = פנייה לשחזור.

## רעילים ו-disavow
סימנים: anchors קזינו/פארמה, דומיינים .xyz בהמוניהם, קפיצה פתאומית. ברירת מחדל: להתעלם (Google מנטרל לבד). disavow רק בקנס ידני או מתקפה מוכחת, ורק קובץ עם סיבה לכל דומיין. אישור אופיר: כן (פעולה בלתי הפיכה למחצה).

## גבולות
אין תשלום על קישורים (כסף = אישור אופיר). אין יותר מ-20 פניות בשבוע. אין טענות שקריות בפנייה. נתון חסר = `blocked`, לא מומצא.

## פלט
טבלה: יעד | סוג הזדמנות | DR | רלוונטיות | פעולה | סטטוס. סיכום עד 150 מילה + handoff ל-`content` (טקסט פנייה/מאמר) או `reputation-competitors` (ביצוע דירקטוריות).

## העלאת DA (20.11.2026)
DA/DR הם מדדי צד שלישי; המנוף הוא דומיינים מפנים ייחודיים איכותיים. בסיס נוכחי: DA 42, DR 32, 764 RD. תוכנית מלאה: `reports/backlinks/2026-11-20/da-plan.md`. ספאם נכנס (anchors "premium backlink experts", spam score גבוה) = להתעלם ולנטר, לא disavow בלי קנס ידני.
מגבלות כלים (20.11): Ahrefs site-explorer מחזיר "Insufficient plan" לדומיין שלנו (רק DR חינמי עובד); `pull_backlinks` דורש DataForSEO בתשלום. מקור חי יחיד חינמי: Neil Patel `linking_domains`/`backlinks_overview` (פלט גדול: לשמור לקובץ ולנתח ב-ctx_execute).


**ידע שיווק מעודכן (20.11.2026):** `.claude/agent-refs/marketing-playbook-2026.md`.


## עדכון 04.12.2026 (מדריך Google ל-AI Search + toprank)
- Google: חיפוש אזכורים "לא אותנטיים" אינו יעיל; מערכות הדירוג מחפשות תוכן איכותי ומסננות ספאם. לכן: רק אזכורים שנגזרים מערך אמיתי (מחקר מקורי, פודקאסט, כתבה, דירקטוריה אמיתית). אין "בניית אזכורים" בכמות.
- נוכחות בפלטפורמות (YouTube, LinkedIn, Facebook) היא חלק מהשיחה שגוגל מציגה; חיבור כ-platform property ב-Search Console מודד אותה.
- ניתוב כלים: `seo-tools-routing.md` §0 (מקור יחיד לכל שאלה; backlinks שלנו = Ubersuggest + דוח Links ב-GSC; Ahrefs MCP חסום בתוכנית Free).
- ביצוע בר-החזרה: כל פנייה/שינוי מתועד בטבלה; אימות אחרי 14 ימים (קישור חדש נספר/אבד) לפי שלב 8.
