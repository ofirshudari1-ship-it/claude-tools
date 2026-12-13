---
name: ops-router
description: "נתב בקשות לתפקיד הנכון מבין 10 תפקידי ofir-suite. השתמש כשלא ברור איזה סוכן מתאים: טקסט, עיצוב ווידאו, סושיאל, SEO ו-GEO, אתר והמרות, לידים ומייל, מוניטין ומתחרים, אנליטיקס, שדרוג מערכות, אוטומציה ו-Make מתי לא: כשהתחום ברור (ישר לסוכן הבעלים לפי CLAUDE.md סעיף 1), הצעת מחיר (ops-proposals)."
---

בחר סוכן אחד בלבד לפי הנושא. אסור להפעיל שני סוכנים על אותו תחום במקביל.

| הבקשה עוסקת ב- | סוכן |
|---|---|
| טקסט עברי לכל ערוץ | `content` |
| תמונה, באנר, וידאו, כתוביות | `design-video` |
| פייסבוק, אינסטגרם, לינקדאין, יוטיוב | `social` |
| דירוגים, מילות מפתח, sitemap, GSC, GEO, schema | `seo-geo` |
| אפיון לפני בנייה/שדרוג אתר או עמוד | `site-spec` ואז `site-builder`/`system-upgrade` (+ `.claude/agent-refs/site-quality-gate.md`) |
| מהירות, נגישות, טפסים, CTA, תיקון 13, אפליקציות Wix | `site-conversion` |
| לידים שלא הגיעו, תיבת Zoho, פניות יזומות | `leads-mail` |
| ביקורות, GBP, דירקטוריות, מתחרים | `reputation-competitors` |
| דוח חוצה-ערוצים, מגמות, יעדים | `analytics` |
| שדרוג מערכת, עמוד או כלי | `system-upgrade`, ואז `system-upgrade-evaluator` |
| Make, פספורטוגו, אוטומציות | `automation` |
| Tolvi | סוכני `Tolvi/.claude/agents` |

עדיין לא ברור: בחר את הסוכן הקרוב ביותר, כתוב הנחה בשורה אחת והמשך (בלי לשאול). חוזה הפעלה אחיד: `.claude/agent-refs/operating-contract.md`. פרסום וכסף: `CLAUDE.md` סעיף 9.

| הבקשה | מי | כלי |
|---|---|---|
| משחק, מנוע, שלב, שיידר, פרסום ל-Steam/itch | הסשן הראשי (בלי סוכן) | סקיל `gamedev-ultimate` (נתב; פותחים מדריך אחד) |
| ניתוח מניה, סטופ/טרגט, גודל פוזיציה, התראה, דוחות | הסשן הראשי | סקיל `day-trader-ultimate` (ניתוח וכרטיס פקודה בלבד; אופיר שולח בעצמו) |
| רשימת לידים יוצאת לפי נישה ומקום | `leads-mail` | `leadzilla` (דורש `TYPESAFE_API_KEY`; לא שולח מיילים; חוק הספאם חל) |
| תוכנית עסקית, הצעה, תמחור, כלכלת יחידה, השקה, ניתוח מתחרים | הסשן הראשי | סקיל `founder-ultimate` (נתב; פותחים מדריך אחד) |
| לפני קוד עם לוגיקה חדשה / תיקון באג, ולפני כל טענת "בוצע" | כל סוכן והסשן הראשי | סקיל `engineering-discipline` (טסט כושל קודם + הוכחה חיה לפני דיווח) |
| גרף ידע לקוד/מסמכים | `system-upgrade` | `/graphify` |
| מוצר דיגיטלי ל-Gumroad, Actor ל-Apify | `digital-products` | `gumroad-publisher`, `apify-publisher` (פרסום/תמחור באישור אופיר) |
| עיצוב פנים, פריסת ריהוט, ביקורת תוכנית דירה | `interior-designer` | סקיל `interior-designer` |
| "מה קורה", "איפה אנחנו", סיכום מצב | `assistant` (קריאה בלבד) | `daily-project-brief` לתקציר כלי פיתוח |
| זכאות אזרחות, מסמכים, תסריט מכירה, הדרכה בפספורטוגו | הסשן הראשי / `automation` | סקיל `passportogo-knowledge` (קריאה בלבד; סתירה בין מקורות → אופיר ואלי כהן) |
| ביקורת אבטחה לקוד/API, פלאגין `security-audit` | `system-upgrade` | סקיל `security-audit` (מלא רק על בקשת audit מפורשת) |
| פרויקט רב-שלבי עם `.planning/` | הסשן הראשי | סקיל `gsd-ultimate` (לא למשימות קטנות) |
| "grill me", בדיקת לחץ לתוכנית | הסשן הראשי | סקיל `grill-me` (רק לבקשה מפורשת) |

## ספריות ידע וכלי עזר (08.11.2026) — מי פונה לאן
| צורך | כלי | מי משתמש | כלל |
|---|---|---|---|
| audit SEO מלא, drift, SXO, sitemap, schema | פלאגין `digi-seo-ultimate` (`seo-geo-ultimate`; מאחד את claude-seo) + MCP `seo-audit-console` (GSC+סריקה, 143 בדיקות) | `seo-geo` בלבד | שניהם מייצרים ממצאים; `seo-geo` מחליט ומבצע. `claude-seo` כבוי (כפילות). לא מריצים את שניהם על אותו עמוד באותו יום |
| פירוק PRD למשימות עם תלויות, מעקב בין סשנים | MCP `taskmaster-ai` (מצב core, 7 כלים; `.taskmaster/tasks.json` בפרויקט) | `prd` → `system-upgrade`, `automation` | task-master = פרויקט רב-סשני; רשימת המשימות של האפליקציה = בתוך סשן; `ralph-loop` = ביצוע סיפור אחד בכל פעם |
| קוד קצר ביותר שעובד, יומן חוב טכני | פלאגין `ponytail` (`/ponytail-audit`, `/ponytail-debt`, הערות `shortcut:`) | `system-upgrade`, כל סשן קוד | משלים לכללי Karpathy ב-`~/.claude/CLAUDE.md`; לא מבטל בדיקות אבטחה/ולידציה |
| ידע מקצועי לכל נושא פיתוח/סוכנים (314 סקילים, 71 סוכנים) | ספריית ECC ב-`tools-external/ECC/`, אינדקס: `תיעוד-מערכת/ECC-INDEX.md` | כל סוכן, לפי צורך | grep באינדקס → קריאת SKILL.md אחד → יישום. לא טוענים הכול. סקיל שהוכיח ערך 3 פעמים → מועתק ומותאם ל-`.claude/skills/` |
| עיצוב UI: פלטות, פונטים, RTL, 120 כללי UX | פלאגין `ui-ux-pro-max` + `.claude/agent-refs/ui-ux-checklist.md` | `design-video`, `site-conversion` | המותג (brand-kit.json) גובר על ההמלצה |

### תוספות 08.11.2026 (ערב): קרוסלת 42 התוספים
| צורך | כלי | מי משתמש | כלל |
|---|---|---|---|
| ביקורת רעיון לפני בנייה | סקיל `office-hours` (ממוזג מ-gstack) → `prd` | כל סשן ראשי, system-upgrade | רעיון חדש = office-hours, אחריו prd, אחריו taskmaster/ralph |
| מחקר קהל: שפת לקוח, כאבים, פרסונה, בנק ציטוטים | `.claude/agent-refs/customer-research.md` (ממוזג מ-marketingskills) | content | לפני עמוד נחיתה/מודעה/סדרת תוכן; חומר גלם מגיע כקבצים ב-handoff; פחות מ-5 נקודות נתונים = אין מסקנה |
| מה אנשים אומרים על נושא ב-30 הימים האחרונים | פלאגין `last30days` (Reddit, HN, YouTube, GitHub; בלי עוגיות דפדפן) | content, social, seo-geo | נושאי תוכן וקבוצות; לא במקום Tavily לעובדות |
| אריזת ריפו להקשר / ריפו מרוחק | `repomix --compress` (CLI גלובלי 1.19, MIT; לא מחליף graphify) | כל סוכן | לפי דרישה; פלט לקובץ, לא להדביק לשיחה |
| אפליקציית Electron, HAR→לקוח API, התחברות שמורה | סקיל `agent-browser` (CLI 0.43, headless) | system-upgrade | רק מה ש-`playwright` לא מכסה |
| גרף ידע של ריפו גדול | `/graphify` (CLI מקומי, tree-sitter) | system-upgrade | לפי דרישה על Tolvi/DigiDesk/TerraWave; בלי hook פרויקט |
| ביקורת/ליטוש/audit עיצוב | סקיל `impeccable` (פרויקט) + `תיעוד-מערכת/DESIGN-LIBRARY-INDEX.md` | design-video, site-conversion | הסדר ב-`ui-ux-checklist.md` נספח 08.11; לא מריצים hooks/בינאריים של המקור |
| אתר/דף נחיתה עם גלילה מונעת-תנועה (וידאו נגלל, עומק, חתימה) | סקיל `scroll-craft` (פרויקט, v0.3.0, nateherkai/scroll-craft) | design-video, site-conversion, system-upgrade | kie.ai: 80 קרדיטים חינמיים בלבד, לנכס מרכזי; נגמר = נכסים קיימים/Unsplash/local-designer; MuAPI (open-generative-ai) בתשלום, רק אחרי טעינה ותקרה מאושרת |
| כפתור וואטסאפ, טופס לידים, מחשבון מחיר, FAQ, מתג יום/לילה לאתר | סקיל `ui-elements` + `ספריות/ui-elements/README.md` (פרויקט) | site-conversion, design-video, leads-mail, system-upgrade | מעתיקים ומתאימים, לא בונים מאפס; מחירים/מספרים בקבצים הם דוגמה |
| אתר/הירו קולנועי עם מדיה ו-3D, או פרומפט ל-Lovable/Bolt/v0 | סקיל `motionsites-web-builder` (פרויקט, 41 דוגמאות + מדיה + שלב צילום-ותיקון) | design-video, site-conversion, system-upgrade | נבחר 2-3 דוגמאות קרובות; לא מעתיקים מותגים/טקסט; RTL ועברית לפי הכללים; אתר חדש מלא = `site-builder` שמשתמש בו לשלב העיצוב |
| סצנת תלת-ממד חיה באתר (three.js/WebGL): לוגו 3D, חלקיקים, חומרים, מודל מוצר, סצנה מונעת-גלילה | סקיל `premium-3d` (פרויקט, v1.16.0, MIT, Wazox/premium-3d; מנוע `lib/` + `check.mjs` headless) | design-video, site-conversion, system-upgrade | סצנה נבנית מהמותג, לא מדמו; וידאו/מדיה = `motionsites-web-builder`, וידאו נגלל = `scroll-craft`; בלי `record.mjs` (חלון נראה); התאמות מקומיות בראש ה-SKILL.md |
| תנועה, פרטים, ספריית אנימציה | `tools-external/design-library/emil-skill`, `taste-skill` (עיון בלבד) | design-video, site-conversion | קוראים SKILL.md אחד לפי האינדקס |
| פריסה ל-Vercel (Tolvi, TerraWave) | MCP Vercel (רמה 2) | system-upgrade, site-conversion | קריאה חופשית; כתיבה/פריסה/דומיין באישור (22 כללי ask) |
| סטטוס סשן חי (הקשר, כלים, סוכנים) | פלאגין `claude-hud` | אופיר | `/hud` פעם אחת אחרי restart |

### הכרעה בחפיפות (17.11.2026): מי מנצח
| חפיפה | כלל |
|---|---|
| `office-hours` מול `founder-ultimate` | `office-hours` = בדיקת רעיון לפני בנייה (כן/לא), אחריה `prd`. `founder-ultimate` = תכנית עסקית, תמחור, השקה, מתחרים, מותג |
| `prd` מול `gsd-ultimate` | `prd` = פיצ'ר או כלי אחד (PRD → prd.json → taskmaster → ralph). `gsd-ultimate` רק לפרויקט רב-שלבי עם תיקיית `.planning/` |
| `security-audit` מול `claude-security:scan` | בדיקה ממוקדת, שאלה או pen-test: `security-audit`. סריקת ריפו מלאה עם דוח ותיקונים: `claude-security:scan`. לפני שחרור: `secrets-hygiene-check` |
| `digi-seo-ultimate` מול `seo-audit-console` | טכני מלא מ-GSC וסריקה: `seo-audit-console`; כל השאר: `digi-seo-ultimate` (לא שניהם על אותו עמוד באותו יום) |

### כלי פיתוח נוספים (17.11.2026)
| צורך | סקיל | מי |
|---|---|---|
| דיאגרמת זרימה/ארכיטקטורה ויזואלית (קובץ Excalidraw) | `excalidraw-diagram` | הסשן הראשי, system-upgrade |
| בניית שרת MCP חדש (Python/TypeScript) | `mcp-builder` | system-upgrade |
| כמה מימושים במקביל ב-git worktrees עם סוכני משנה | `parallel-worktrees` | system-upgrade, הסשן הראשי |
| סכמה, מיגרציה, RLS, אינדקס או שאילתה איטית ב-Postgres/Supabase (Tolvi) | `supabase-postgres-best-practices` | system-upgrade |

### סקילים פנימיים לתפעול הסשן (17.11.2026)
| צורך | סקיל | מי |
|---|---|---|
| כל `git add`/`commit`/`push`, ענף, revert, סנכרון מראות | `git-safe` (ניסוח commit ו-PR נשאר ב-`ce-commit`) | כל סשן קוד, system-upgrade |
| סוף אפיק, "העבר לסשן חדש", "תזכור ש", עדכון `HANDOFF.md` או זיכרון | `session-handoff` | הסשן הראשי |
| בחירת מודל לפני סוכן משנה, Workflow או סשן חדש | `model-router` | הסשן הראשי |
| אחרי כל שינוי בסוכן/סקיל/MCP/כלי: עדכון מפות, דשבורד, דפי נחיתה, GitHub | `post-change-sync` | הסשן הראשי |
| לינק לסקיל/פלאגין/כלי, "תתקין", "תמזג", "יש עוד ברשת?" | `intake-tool` | הסשן הראשי |

## חיבורים שנוספו 25.11.2026
| בקשה | יעד |
|---|---|
| סרטון/אנימציה/כתוביות/לוגו/סגנון (כל סקילי hyperframes, faceless-explainer, slideshow, music-to-video, pr-to-video, general-video, motion-graphics, logo-design) | `design-video` (טבלה בסוף הסוכן) |
| "אין המרות", "למה לא פונים" | `site-conversion` + `.claude/agent-refs/cro-playbook.md` |
| בדיקת Playwright לא יציבה | `.claude/agent-refs/playwright-stability.md` |
| אתר Astro (digi-transform, TechKav) | סקיל `astro` + `system-upgrade`/`site-builder` |
| קופי: טון AI / אבחון / CTA | `content` + `hebrew-ai-tells.md` + `.claude/agent-refs/copy-process.md` |
| "מצא סקיל", "יש כלי ל..." | `find-skills` ואז `intake-tool` (מיזוג לפני התקנה) |
| "נגמרו הקרדיטים", כלי חינמי לתמונה/וידאו/קול | `design-video` + `.claude/agent-refs/free-media-chain.md` + `scripts/free-chain/next_tool.py` |

ניתוב כלי SEO ונסיעות: `.claude/agent-refs/seo-tools-routing.md`; קונקטורים בשימוש נמוך וחפיפה לסקילים: `.claude/agent-refs/connectors-guide.md`.
