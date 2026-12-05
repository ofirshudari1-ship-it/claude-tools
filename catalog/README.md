# Catalog: a ready-made team of agents and skills

A working set of 15 sub-agents and 19 skills for a small Hebrew-speaking business: marketing, SEO, content, sites, automation, and operations. They were extracted from a real setup and cleaned of private data.

> **Read before using.** The files are mostly written in Hebrew, and they assume a folder layout, MCP connectors, and brand files that belong to the original author. Treat them as working examples to adapt, not as one-click installs.

## How to install

1. Copy an agent file from `agents/` into `.claude/agents/` (project) or `~/.claude/agents/` (global).
2. Copy a skill folder from `skills/` into `.claude/skills/` or `~/.claude/skills/`.
3. Replace the placeholders:
   - `<PROJECT_ROOT>`: your project folder.
   - `mcp__YOUR_CONNECTOR__...`: the tool names of your own MCP connectors (run `/mcp` to see them).
   - `your-company`, `example.com`, `the owner`, `clientco`: your business name, domain, name, and client.
4. Each agent's `description:` line says when Claude should pick it. Keep it one-agent-per-task: do not run two agents on the same domain at once.

## Agents (`agents/`)

| Agent | What it does | Use it when |
|---|---|---|
| `content` | Writes final Hebrew copy for any channel (post, email, ad, page, review reply) | "write / phrase / improve" |
| `design-video` | Creates banners, post images, stories, reels, and short videos in your brand | "design / make a video" |
| `social` | Publishes and schedules organic posts on Facebook, Instagram, LinkedIn, YouTube (no Shabbat) | "publish / schedule" |
| `seo-geo` | Rankings, keywords, sitemap, Search Console, schema, llms.txt, link gaps | "why are we not ranking" |
| `site-conversion` | Speed (LCP/INP/CLS), WCAG 2.2 AA accessibility, forms, CTAs, conversion | "site is slow / no conversions" |
| `site-spec` | Writes a SPEC (`docs/SPEC.md`) before any build or upgrade | before building a site or page |
| `system-upgrade` | Upgrades an existing tool or page end to end (RTL, mobile, a11y, performance) | "upgrade this" |
| `system-upgrade-evaluator` | Independent, read-only grader (1-10 per dimension, PASS/FAIL) | after every upgrade |
| `analytics` | Cross-channel report from Search Console and GA4, read-only | "how did the month go" |
| `leads-mail` | Missing leads, business mailbox follow-up, outbound lead lists | "a lead didn't arrive" |
| `reputation-competitors` | Google reviews and replies, directories, competitor tracking | "new review" |
| `automation` | Monitors and specs Make scenarios, daily call-center report | "something stopped running" |
| `digital-products` | Builds and publishes products on Gumroad and Actors on Apify | "upload a product" |
| `interior-designer` | Furniture layout review, clearances, colour, collision checks on a 3D model | "check my floor plan" |
| `assistant` | Read-only plain-language status: what happened, what is left, what needs a decision | "what's going on" |

## Skills (`skills/`)

| Skill | What it does |
|---|---|
| `ops-router` | Picks the right agent or skill for an unclear request |
| `model-router` | Chooses which model to use per task to save tokens |
| `session-handoff` | Writes `HANDOFF.md` so the next session resumes cleanly |
| `git-safe` | Safe commits when several sessions work in parallel |
| `post-change-sync` | Syncs docs, maps, and dashboard after a system change |
| `intake-tool` | Decides whether a tool from a link is installed or merged into what you have |
| `ops-dashboard` | Local dashboard showing runs, calls, and status of every agent |
| `ops-proposals` | Collects and ranks system-upgrade proposals |
| `site-builder` | Builds a whole site end to end: research, design, copy, SEO/GEO, deploy |
| `ai-image` | Generates images through the Gemini API with a monthly spend cap |
| `hebrew-copywriting` | Plain, human Hebrew copy with channel templates and SEO/GEO article structure |
| `backlink-ops` | Backlink audit, link gap, unlinked mentions, broken links, monitoring |
| `youtube-growth` | YouTube channel growth playbook |
| `whatsapp-business` | WhatsApp Business messages and templates (sending only with approval) |
| `gumroad-publisher` | Builds and publishes a Gumroad product from idea to promotion |
| `apify-publisher` | Publishes an Apify Actor |
| `make-monitor` | Finds failures and data issues in Make.com scenarios and verifies fixes |
| `interior-designer` | Skill side of the agent: rules and a collision checker for 3D scenes |
| `ui-elements` | Library of ready UI blocks: day/night toggle, WhatsApp button, lead forms, calculators, FAQ |

## What was removed

Credentials, private business data, run logs and snapshots, local paths, real emails, and connector IDs. If you still find something private, open an issue.

Skills from other authors (Higgsfield, Impeccable, HyperFrames and others) are not included. Install those from their own sources.
