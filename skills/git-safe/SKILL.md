---
name: git-safe
description: כללי Git בטוחים לכל הריפוים של הבעלים - איזה ריפו מותר לדחוף, בדיקת ענף לפני כל commit (סשנים מקבילים), גיבוי לפני שינוי חי, סנכרון מראות. Trigger on - תעשה commit, תדחוף, push, תעלה לגיטהאב, ענף חדש, revert, לפני כל git add או git commit בכל פרויקט.
---

# git-safe

נבנה מתקלות אמיתיות: commit שבלע 46 קבצים של סשן מקביל (24.09), rebase נדרש מול commits מרחוק (17.11), תוכן עסקי שכמעט נדחף לריפו ציבורי.
ניסוח הודעת commit ו-PR: `compound-engineering:ce-commit` / `ce-commit-push-pr`. עבודה מקבילית: `parallel-worktrees`. הסקיל הזה מוסיף רק את הכללים המקומיים.

## 1. איזה ריפו

| תיקייה | מצב | push |
|---|---|---|
| שורש `CLAUDE BOTS` | לא ריפו. לא להריץ `git init` | אסור (תוכן עסקי פרטי) |
| `מוצרים/claude-tools/` | ציבורי ב-GitHub | מותר, אחרי סעיף 3 |
| `digi-plugins` (פלאגין `searchlight`) | ציבורי ב-GitHub | מותר, אחרי סעיף 3 |
| `Tolvi/`, `your-company/new-site/` | ריפו מקומי בלי remote | commit בלבד. remote חדש = ערוץ חדש = אישור הבעלים |
| צד שלישי (`leadzilla`, `gamedev-ultimate`, `day-trader-ultimate`) | לא שלנו | לא לפרסם |

ריפו שלא בטבלה: `git remote -v` לפני כל פעולה, ולהוסיף שורה לטבלה.

## 2. לפני כל commit (כל פעם, לא רק בתחילת הסשן)

1. `git branch --show-current` ו-`git status --short`. ענף או קבצים לא צפויים = סשן מקביל פעיל.
2. `git add <קבצים בשמם>`. אף פעם לא `git add -A` או `git add .`.
3. commit חדש. לא `--amend` (שובר סשן מקביל), לא `--no-verify`.
4. `git show --stat HEAD`: לוודא שנכנסו רק הקבצים שלך.

נכנסו קבצים זרים: `git reset --soft HEAD~1`, `git restore --staged <זרים>`, commit מחדש. העבודה נתקעה בענף הלא נכון: `git cherry-pick <sha>` לענף הנכון.

## 3. לפני push לריפו ציבורי

1. סקיל `secrets-hygiene-check`.
2. אין תוכן עסקי: סוכנים, קבצי CORE, `HANDOFF.md`, נתוני לקוחות, מזהי Make/Fireberry.
3. מחבר ה-commit = כתובת noreply של GitHub, לא המייל האישי.
4. `git pull --rebase` ואז `git push`. נדחה = rebase שוב, לא force.

## 4. שינוי באתר חי (title, H1, עמודי ליבה)

commit לגיבוי לפני השינוי, פריסה, אימות מול האתר החי, כישלון = `git revert <sha>` ופריסה מחדש.

## 5. מראות (אחרי שינוי, לפני הדיווח)

- סוכן ב-`.claude/agents` → להעתיק ל-`plugins/ofir-suite/agents`.
- `ops-router` → להעתיק ל-`plugins/ofir-suite/skills/ops-router`.
- בדיקה: `python -I תיעוד-מערכת/check_consistency.py` חייב לצאת נקי.

## 6. רק באישור הבעלים

`push --force`, `reset --hard`, מחיקת ענף או תג, `git clean`, ריפו/remote חדש, הפיכת ריפו לציבורי.
