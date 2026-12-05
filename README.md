<p align="center"><img src="assets/banner.svg" alt="Claude Tools"></p>

# Claude Tools

![Free](https://img.shields.io/badge/price-free-2EA44F) ![No installer](https://img.shields.io/badge/installer-not_needed-1D3A5E) ![No dependencies](https://img.shields.io/badge/dependencies-none-0B3A6F) ![Local only](https://img.shields.io/badge/runs-on_your_computer-9C3D00)

**Six skills and four agents for Claude Code, taken from real daily use.** Plain Markdown files. No installer, no dependencies, nothing leaves your computer.

[עברית](README.he.md)

## In 30 seconds

| | |
|---|---|
| **What is it?** | Ready-made helpers for software work: check callers, scan for secrets, gate a release, upgrade an app, make graphics. |
| **Price** | **Free.** No account, no paid API. Pixelhearth makes images locally, so it costs nothing per image. |
| **What you need** | [Claude Code](https://claude.com/claude-code) (has its own Anthropic plan). Python 3 only for Overhaul. |

<img src="assets/how-it-works.svg" alt="How every skill and agent works">

## Install (2 minutes)

**Want everything at once** (this set plus the 5 [digi-plugins](https://github.com/ofirshudari1-ship-it/digi-plugins))? One command: [install everything](https://github.com/ofirshudari1-ship-it/digi-plugins#install-everything-in-one-command).

Otherwise, there is no installer. You copy files into your Claude Code folder. Skill = a folder. Agent = one `.md` file.

**Install everything (Windows PowerShell):**

```powershell
git clone https://github.com/ofirshudari1-ship-it/claude-tools
New-Item -ItemType Directory -Force "$HOME\.claude\skills","$HOME\.claude\agents" | Out-Null
Copy-Item claude-tools\skills\* "$HOME\.claude\skills" -Recurse -Force
Copy-Item claude-tools\agents\* "$HOME\.claude\agents" -Force
```

**Install everything (Mac / Linux):**

```bash
git clone https://github.com/ofirshudari1-ship-it/claude-tools
mkdir -p ~/.claude/skills ~/.claude/agents
cp -r claude-tools/skills/* ~/.claude/skills/
cp claude-tools/agents/* ~/.claude/agents/
```

**Only one item?** Copy just that folder or file (each card below shows which). Overhaul needs Foreman and Skeptic too. Copy the whole `system-upgrade` folder, not only `SKILL.md`.

Then start a new Claude Code session. Type the `/name` of a skill, or ask Claude to use the agent by name.

## The 6 skills

### Dawnbrief

<img src="assets/cards/daily-project-brief.svg" alt="Dawnbrief card">

**What it does:** A 5-line status of every project, most urgent first.

**Use it when:** Morning check-in across many tools

**How it works**

1. Reads each project's CHANGELOG, version files and your standards doc.
2. Flags what is stuck, stale or needs attention.
3. Prints a short brief per project, most urgent on top.

**Works with:** Your project folders, CHANGELOG.md, version files

**Install:** `copy skills/daily-project-brief to ~/.claude/skills/`

**Run:** `/daily-project-brief`

### Callsweep

<img src="assets/cards/grep-audit-callers.svg" alt="Callsweep card">

**What it does:** Finds every caller before you change shared code.

**Use it when:** Before changing a function, API or module

**How it works**

1. You name the function, API or type you want to change.
2. It searches the whole project tree, not only the defining file.
3. You get every caller marked: no change, needs update, or dead code. Before any edit.

**Works with:** Your project files, grep (built in)

**Install:** `copy skills/grep-audit-callers to ~/.claude/skills/`

**Run:** `/grep-audit-callers`

### Launchpad

<img src="assets/cards/release-checklist.svg" alt="Launchpad card">

**What it does:** A release gate: versions, installer and update feed all checked.

**Use it when:** Before shipping an installer or build

**How it works**

1. Checks the version matches everywhere: package, installer name, About screen, CHANGELOG.
2. Checks the installer was really rebuilt and the update-feed files were uploaded.
3. Gives a pass/fail list. Uses your own RELEASE-CHECKLIST.md if you have one.

**Works with:** Your project files, electron-builder (optional)

**Install:** `copy skills/release-checklist to ~/.claude/skills/`

**Run:** `/release-checklist`

### Vaultguard

<img src="assets/cards/secrets-hygiene-check.svg" alt="Vaultguard card">

**What it does:** A zero-secrets scan before every commit or release.

**Use it when:** Before every commit or publish

**How it works**

1. Scans source for API keys, tokens, passwords and connection strings.
2. Checks .gitignore and that config comes from environment variables.
3. Stops and reports on any real finding.

**Works with:** Your project files, Git (optional)

**Install:** `copy skills/secrets-hygiene-check to ~/.claude/skills/`

**Run:** `/secrets-hygiene-check`

### Overhaul

<img src="assets/cards/system-upgrade.svg" alt="Overhaul card">

**What it does:** Upgrades an existing app end to end across 10 dimensions.

**Use it when:** Upgrade a web, Electron or Chrome-extension app

**How it works**

1. A scanner script plus a live browser check find the problems.
2. A report scores RTL, mobile, accessibility, design, UX, forms, speed, setup, AI and code health.
3. A sprint plan runs, then a skeptic checks every claim. Needs Foreman and Skeptic.

**Works with:** Python 3, Playwright or Chrome DevTools, Git

**Install:** `copy skills/system-upgrade to ~/.claude/skills/`

**Run:** `/system-upgrade`

### Pixelhearth

<img src="assets/cards/local-designer.svg" alt="Pixelhearth card">

**What it does:** Free marketing graphics made on your own computer. No paid image API.

**Use it when:** Banners, posts and stories in your brand colors

**How it works**

1. Reads your brand colors, font and logo from your project files.
2. Builds SVG/HTML and renders it locally with sharp and headless Chrome.
3. You get PNG banners, posts and stories. Zero cost per image.

**Works with:** sharp (Node), Chrome, Bloom (optional, read-only)

**Install:** `copy skills/local-designer to ~/.claude/skills/`

**Run:** `/local-designer`

## The 4 agents

### Pagesmith

<img src="assets/cards/page-upgrader.svg" alt="Pagesmith card">

**What it does:** Rebuilds one page or module end to end.

**Use it when:** Upgrade a single screen such as /calendar

**How it works**

1. Researches what a page of this type should contain.
2. Finds the missing features and UX gaps.
3. Rebuilds the page and verifies it in a browser.

**Works with:** Browser tool (Playwright, Chrome DevTools), Web search

**Install:** `copy agents/page-upgrader.md to ~/.claude/agents/`

**Ask Claude:** "Use the page-upgrader agent on this project"

### Foreman

<img src="assets/cards/system-upgrader.svg" alt="Foreman card">

**What it does:** Plans and runs a full app upgrade, sprint by sprint.

**Use it when:** Whole-app upgrade, sprint by sprint

**How it works**

1. Scans the app: web, Next/React, Electron or Chrome extension.
2. Plans sprints, each with a measurable goal.
3. Executes with one commit per sprint and before/after screenshots.

**Works with:** Git, Browser tool, Python 3

**Install:** `copy agents/system-upgrader.md to ~/.claude/agents/`

**Ask Claude:** "Use the system-upgrader agent on this project"

### Plumbline

<img src="assets/cards/tool-standards-audit.svg" alt="Plumbline card">

**What it does:** Audits one tool against your own standards document.

**Use it when:** A standards check for one project

**How it works**

1. Reads your standards document.
2. Inspects the tool's real code, not its README.
3. Reports findings with evidence, syncs versions, updates the tool's audit file.

**Works with:** Your project files

**Install:** `copy agents/tool-standards-audit.md to ~/.claude/agents/`

**Ask Claude:** "Use the tool-standards-audit agent on this project"

### Skeptic

<img src="assets/cards/upgrade-evaluator.svg" alt="Skeptic card">

**What it does:** An independent scorer that checks every claim of an upgrade.

**Use it when:** A second opinion on an upgrade

**How it works**

1. Reads the upgrade plan and report.
2. Runs the scanner and opens the app in a browser.
3. Checks each sprint goal and scores 10 dimensions from 1 to 10, with evidence. Read-only.

**Works with:** Browser tool, Python 3

**Install:** `copy agents/upgrade-evaluator.md to ~/.claude/agents/`

**Ask Claude:** "Use the upgrade-evaluator agent on this project"

**Skill vs agent:** a skill loads into your current chat. An agent is a named helper with its own session and tools that returns a report.

---

## Details and install

A collection of custom Claude Code skills and subagents, built while running a
real multi-tool software portfolio day to day. Each one grew out of an actual
repeated need, not a hypothetical — most were extracted after doing the same
manual check three or four times by hand.

Free to use, copy, and adapt. No installer, no dependencies beyond Claude
Code itself.

## What's a "skill" vs an "agent" here?

- **Skills** (`skills/<name>/SKILL.md`) are instructions Claude Code loads
  when you type `/name` or when your request matches the skill's trigger
  phrases. They run in your current conversation.
- **Agents** (`agents/<name>.md`) are subagent definitions — a named
  persona with its own tool access and (optionally) its own model, that the
  main session can delegate a task to and get a report back from.

## Install

Copy the file(s) you want into your own Claude Code config:

- **Project-only** (only active inside one repo): copy into that repo's
  `.claude/skills/<name>/` or `.claude/agents/<name>.md`.
- **Global** (active in every project): copy into `~/.claude/skills/<name>/`
  or `~/.claude/agents/<name>.md`.

Skills that are just a single `SKILL.md` file: copy the whole folder.
`system-upgrade` also ships `references/`, `templates/`, and `scripts/` —
copy the entire `skills/system-upgrade/` folder, not just `SKILL.md`, or it
will be missing its reference material and detector script.

No build step, no `npm install` — these are plain Markdown (and one Python
script with no third-party dependencies).

---

## Skills

### `release-checklist`
Runs a version-release checklist before you ship a build for any tool in a
multi-project folder — checks that the version number is in sync everywhere
it needs to appear (`version.json`/`package.json`/`.csproj`/`manifest.json`,
the installer filename, the About screen, `CHANGELOG.md`), that the installer
was actually rebuilt (not a stale copy sitting next to updated code), and
that the project root is clean of leftover build artifacts. For electron-builder
apps specifically, verifies the update-feed files (`latest.yml`, `.blockmap`)
were actually uploaded alongside the installer and not just the bare `.exe` —
missing them breaks the app's "check for updates" silently, with no error
until a user hits it. Falls back to a
project's own `RELEASE-CHECKLIST.md` when one exists, otherwise applies a
global set of rules. Triggers on: "ready to release", "check before release",
"new version", "before I ship the installer", "check before publish".

### `grep-audit-callers`
Before changing a shared function, method, API, or type: maps every caller
across the *entire* project tree first (not just the file containing the
definition), classifies each one (needs no change / needs an update / dead
code), and reports the full list before any edit is made. This exact
discipline — audit first, edit second — found 3 separate real bugs across 3
rounds in one of the author's own projects, all cases where a change was
tested only where it was made and broke a caller elsewhere. Also covers a
shared Python module layer (a scripts folder where most files import from a
handful of common modules) — the same audit-before-edit discipline, just a
second concrete case for it. Triggers on: "change this function", "change
the signature", "refactor", "who calls this", "change a shared API/module".

### `secrets-hygiene-check`
Zero-secrets check before a commit or release: greps source code (excluding
`node_modules`/`dist`/`build`) for common secret patterns — API keys, tokens,
passwords, connection strings, embedded private keys — verifies `.gitignore`
covers `.env` and credential files, and checks that config is actually loaded
from environment variables or a local, gitignored config file rather than
hardcoded. Every finding must cite a real file+line; anything ambiguous is
flagged for manual review instead of guessed. If a real secret is found, it
stops and reports rather than continuing with commit/release/publish.
Triggers on: "check for secrets", "before commit", "zero secrets", "worried
about a leaked key", "security check before release".

### `daily-project-brief`
A short status brief across every tool in a multi-project folder — what's
stuck, what's stale, what needs attention — built from each project's own
`CHANGELOG.md`/`version.json` sync state and a central standards/status
document. Deliberately narrow: 5-7 lines, sorted by urgency, no full audit.
Points to a deeper audit skill/agent when something needs more than a
one-line flag. Once a month only, also flags skill folders that haven't
been touched in 30+ days as a candidate for review — never deletes anything
itself, just surfaces the list. Triggers on: "what's the status of my
projects", "daily brief", "what's stuck", "status of all tools".

### `system-upgrade`
The largest one here. An end-to-end upgrade workflow for an existing web
app, Electron app, or Chrome extension: scores the app across 10 dimensions
(RTL/i18n, responsive design, accessibility to WCAG 2.2, visual design
quality, UX flows and empty/error/loading states, forms, perceived
performance, ease of setup/configuration, any AI-feature layer, and general
UI code health), using a deterministic detector script (`scripts/detect.py`)
plus live browser verification — not just a code read. Produces a
before/after report and a sprint plan with measurable contracts, executes
the plan with git commits and before/after screenshots per sprint, and hands
off to a *separate* skeptical evaluator pass (see `upgrade-evaluator` below)
rather than grading its own work. Ships with reference material for each of
the 10 dimensions (`references/`) and report/plan templates (`templates/`).
Triggers on: "upgrade the system", "go through this and improve it", "this
app is a mess", "fix RTL", "mobile compatibility", "audit the UX".

---

### `local-designer`
A global (project-independent) design skill for producing on-brand marketing assets entirely
locally — SVG/HTML composed and rendered with `sharp` and headless Chrome, no paid generative
API, no per-image cost. Reads brand identity (colors, fonts, logo) from the project's own files
first; if a brand has already been onboarded to [Bloom](https://www.trybloom.ai/) (read-only —
this skill never calls Bloom's paid generation/editing tools), it can pull the brand profile from
there instead of asking the user to redescribe it. Covers the same brief → brand → copy → design →
export pipeline used across several real projects: reusing existing logo/asset folders instead of
generating from scratch, routing copy through a dedicated writing step, checking WCAG AA contrast
and RTL correctness, and exporting to every needed web/social format with alt text — never
publishing anywhere without explicit approval.
Triggers on: "design this locally", "make a marketing image", "create a banner/story/post",
"resize these images", "check the brand colors for X".

---

## Agents

### `system-upgrader`
The executor half of the `system-upgrade` workflow (loads that skill). Scans
an existing system end to end and upgrades it — RTL/Hebrew, mobile/desktop,
WCAG 2.2 accessibility, non-generic modern design, UX/states/forms, ease of
setup, an AI layer if the app has one. Runs the deterministic detector plus a
live browser pass, prioritizes findings, and fixes them in git-committed
sprints with before/after screenshots. Always meant to be followed by
`upgrade-evaluator` — never trust the same agent to grade its own upgrade.

### `upgrade-evaluator`
A separate, skeptical evaluator for `system-upgrader`'s output, run in a
*fresh context* with no visibility into the upgrader's own reasoning (this
separation is the actual point — a model evaluating its own work tends to
grade generously). Reads the upgrade plan and report, re-runs the detector,
opens the live app in a browser, checks every sprint's contract for real,
and scores each of the 10 dimensions 1-10 with cited evidence, returning a
PASS/FAIL verdict. Read-only — never edits code.

### `page-upgrader`
Like `system-upgrader`, but scoped to one page or module (e.g. `/calendar`,
`/settings`) instead of a whole app. Adds a dedicated research step — what
does a page of this *kind* typically need? — before auditing what's missing,
then upgrades design/UX for mobile and desktop separately, verifying
`tsc`/`eslint`/build pass before committing. Also loads the `system-upgrade`
skill for its base RTL/accessibility/design rules.

### `tool-standards-audit`
Runs a full, evidence-based audit of one tool in a multi-project folder
against a central standards document — checks the code as it stands today
(never trusts a prior audit's claims without re-verifying them against the
current source), covers root-folder cleanliness, version-number sync,
zero-secrets, RTL/i18n, installer language and install location, single-
instance handling, DPI awareness, and clean uninstall — then updates that
tool's audit file and the shared status table. Every line in its report must
cite a real file+line; a genuine unknown is marked as such rather than
guessed. Read-only over app behavior — reports, doesn't fix code, unless
explicitly asked to.

---

## A note on customization

`release-checklist`, `daily-project-brief`, and `tool-standards-audit` were
written against one specific person's folder layout (a `PC-Software/` and
`Chrome-Extensions/` split, a shared `_AUDIT/STANDARDS.md` status file). The
*mechanism* each one implements — sync-checking a version number across
every file it appears in, mapping every caller before touching a shared
function, refusing to grade your own upgrade — is general. Treat the paths
and file names in these three as a worked example to adapt to your own
project structure, not a hard dependency.

## Full catalog

See [`catalog/`](catalog/README.md) for 15 more agents and 19 skills (Hebrew marketing, SEO, content, and operations), with what each does and how to install.
