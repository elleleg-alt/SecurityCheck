# SecurityCheck Playbook

A single-page, 90-day personal exposure playbook. It helps someone find out what
has leaked about them, lock down their accounts and phone number, freeze their
identity, and shrink their digital footprint, in a fixed order with the right
tool at each step.

## What's in the page

- **Check** – signs of compromise, safe breach checks (Have I Been Pwned,
  Pentester, Mozilla Monitor), and the National Public Data lookup.
- **Plan** – 39 checkable plays across six stops: Hour 1, Day 1, Week 1,
  Day 30, Day 60, Day 90.
- **Phone-number play** – five moves plus the carrier lock names for AT&T,
  Verizon, and T-Mobile.
- **Pegasus and phone spyware** – who it targets, defenses, and where to get
  expert help.
- **Clear your name** – the identity-theft recovery sequence.
- **Tool map** – 56 tools on seven lines of defense, each with what it does,
  what it won't do, and what it costs. Visitors mark the tools they use and see
  which lines have no coverage.
- **Removal log** – tracks data-broker removal requests and re-check dates.

## Design decisions worth keeping

- **It collects nothing.** There is no backend and no analytics. Progress, the
  tool stack, and the removal log are saved in the visitor's own browser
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

`src/playbook.html` is the source. The plays, tools, and phases are plain data
arrays at the top of its `<script>` block.

```bash
node build.mjs
```

That regenerates `index.html`. Commit both files.

## Keep it current

The tool landscape moves. Facts were last verified in November 2026, and the
date is shown at the top of the page. Re-check tool availability, carrier
feature names, and links at least quarterly, then update the "reviewed" date
in the hero.
