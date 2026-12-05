---
name: ops-dashboard
description: Dashboard "הסוכנים שלי" - update, open and query the local agents/tasks dashboard. Use after finishing work, when adding or closing a task, or when asked what is the status / what is left. דשבורד, מה המצב, מה נשאר, עדכן דשבורד, משימה חדשה, פתח דשבורד. Trigger on - דשבורד, מה המצב, מה נשאר, מה נשאר לי.
---

# ops-dashboard - הדשבורד "הסוכנים שלי"

מקור אמת יחיד: `<PROJECT_ROOT>\dashboard\data\` (registry.json, events.jsonl, tasks.json, scheduled.json). הכל מקומי, בלי סודות.

## פתיחה
`<PROJECT_ROOT>\dashboard\dashboard.html` (דפדפן, בלי שרת). בנייה מחדש ידנית: `python -I "<PROJECT_ROOT>\dashboard\build.py"`.

## עדכון (אחרי כל פעולה משמעותית)
```
python -I "<PROJECT_ROOT>\dashboard\log_event.py" --agent <שם-סוכן|system> --summary "מה נעשה" [--status ok|fail] [--task-id T-014 --done]
```
- משימה חדשה: `--new-task "כותרת" --owner bot|ofir --priority high|med|low [--instruction "מה הבעלים צריך לעשות"]`
- hooks של Stop/SubagentStop בפרויקט CLAUDE BOTS מעדכנים אוטומטית; הסקריפט תמיד יוצא 0.
- רענון רשימת סוכנים/פלאגינים/MCP: `python -I ...\dashboard\refresh_registry.py` (קורא claude plugin list / claude mcp list).

## פורמט משימה (tasks.json)
`id, agent, title, owner ("bot"|"ofir"), status (open|done|blocked), created, updated, priority (high|med|low), instruction (לבעלים), notes`.
- owner=ofir = מה שרק הבעלים יכול (OAuth, אישורים, restart, מחיקות). חובה `instruction` קצר.
- משימה חייבת להתבסס על מקור (HANDOFF/תיעוד-מערכת). לא ידוע = כתוב "לא ידוע".

## כללים
אל תמחק שורות מ-events.jsonl. אל תכתוב סודות/מפתחות. שינוי נתוני הדשבורד רק דרך log_event.py או עריכת ה-JSON.
