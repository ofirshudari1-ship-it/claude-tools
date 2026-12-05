# צנרת תוכן אוטומטית (הועבר מ-SKILL.md, 05.12.2026)

## צנרת תוכן אוטומטית (`pipeline/`)
`sources.json` (פידים: confirmed/rumor + מילות סינון), `agents/agents.md` (כללים + תפקידים news/guide/tip/wiki + פורמט פלט קבוע), `topics.json` (תור נושאים עם `done`), `run.mjs` (מושך, מסנן, dedupe ב-`seen.json`, `claude -p --model sonnet --allowedTools WebSearch WebFetch`, כותב טיוטה `draft:true`), `run.test.mjs`. עובדות מאומתות מוזרקות להנחיות הסוכנים. פרסום = `draft:false` אחרי בדיקת עובדות.
- **להריץ רק רצף אחד בכל פעם** (`run-all.sh`). שתי הרצות במקביל דורסות את `topics.json`.
- הסוכנים כותבים ממקור שניתן + חיפוש, מסמנים "לא אומת", לא ממציאים מספרים.
