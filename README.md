# SecurityCheck Playbook

A single-page, 90-day personal exposure playbook. It helps someone find out what
has leaked about them, lock down their accounts and phone number, freeze their
identity, and shrink their digital footprint, in a fixed order with the right
tool at each step.

It is a guide, not a scanner. The page never looks anyone up. It sends people to
established breach services and walks them through searching public sources for
their own details.

## Views

The page is an app shell with a left rail (a tab row on phones). Each view is
short, and the address bar follows the view (`#plan`, `#tools`, and so on).

- **Home** – progress ring, the next step to take, and five starting points.
- **Check** – signs of compromise, safe breach checks (Have I Been Pwned,
  Pentester, Mozilla Monitor), the National Public Data lookup, and a
  self-run OSINT audit.
- **Plan** – 34 steps across Day 1, Week 1, Day 30, Day 60, and Day 90, plus
  5 emergency steps (Hour 1) that stay hidden until someone needs them.
- **Phone number** – five moves plus the carrier lock names for AT&T,
  Verizon, and T-Mobile.
- **Spyware** – Pegasus and stalkerware: who is targeted, defenses, and where
  to get expert help.
- **Clear your name** – the identity-theft recovery sequence.
- **Tools** – 56 tools sorted by the job they do, each with what it does, what
  it won't do, and what it costs. Visitors mark the tools they use and see
  which jobs have no coverage.
- **Removal log** – tracks data-broker removal requests and re-check dates.
- **Answers** – short answers to the common questions.

## Design

Four colors, each with one job: green marks progress, blue navigates, orange
asks for action, and grey carries the structure. Light and dark themes follow
the visitor's system setting.

## Decisions worth keeping

- **It collects nothing.** There is no backend and no analytics. Progress, the
  marked tools, and the removal log are saved in the visitor's own browser
  (`localStorage`). The page never asks for an email, a phone number, or a
  password.
- **No dark web directory.** The page explains how stolen data moves and points
  to breach services that index it. It does not link to criminal markets or
  forums.
- **Self-checks only.** Everything is framed around checking your own exposure.

## Run it

Open `index.html` in a browser, or serve the repository root with any static
host (GitHub Pages works as is).

## Edit it

`src/playbook.html` is the source. The phases, steps, and tools are plain data
arrays at the top of its `<script>` block. To add a tool, add one entry to
`TOOLS` with its `layer`, `cost`, `does`, and `limit`.

```bash
node build.mjs
```

That regenerates `index.html`. Commit both files.

## Keep it current

The tool landscape moves. Facts were last verified in November 2026, and the
date is shown at the top of the Home view. Re-check tool availability, carrier
feature names, and links at least quarterly, then update that date.
