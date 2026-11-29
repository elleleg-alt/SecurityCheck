# SecurityCheck Playbook

A single-page, 90-day personal exposure playbook. It helps someone find out what
has leaked about them, lock down their accounts and phone number, freeze their
identity, and shrink their digital footprint, in a fixed order with the right
tool at each step.

It is a guide, not a scanner. The page never looks anyone up. It sends people to
established breach services and walks them through searching public sources for
their own details.

## Views

The page has a black top bar (a Menu button on smaller screens). Each view is
short, opens on a rounded dark hero panel, and the address bar follows the
view (`#plan`, `#tools`, and so on).

- **Home** – progress ring, the next step to take, five starting points, the
  five moves that cover most of the risk, and six everyday defenses (VPN,
  virus protection, session cleanup, Lockdown Mode, YubiKey, location).
- **Check** – signs of compromise, safe breach checks (Have I Been Pwned,
  Pentester, Mozilla Monitor), the National Public Data lookup, and a
  self-run OSINT audit.
- **Plan** – 37 steps across Day 1, Week 1, Day 30, Day 60, and Day 90, plus
  5 emergency steps (Hour 1) that stay hidden until someone needs them.
- **Phone number** – five moves plus the carrier lock names for AT&T,
  Verizon, and T-Mobile.
- **Spyware** – Pegasus and stalkerware: who is targeted, defenses, and where
  to get expert help.
- **Clear your name** – the identity-theft recovery sequence.
- **Tools** – 62 tools sorted by the job they do, each with what it does, what
  it won't do, and what it costs. Visitors mark the tools they use and see
  which jobs have no coverage.
- **Removal log** – tracks data-broker removal requests and re-check dates.
- **Answers** – short answers to the common questions.

## The assistant

A chat button sits in the lower-right corner. It answers questions from the
playbook's own content and links to the right step.

- **On claude.ai** the page uses the artifact `sample` capability: each
  question goes to Claude together with the playbook's steps, tools, and
  sections, plus the visitor's progress. It runs on the visitor's own Claude
  account, and the first question asks them to allow it. It can also open a
  step on the page when asked.
- **Everywhere else** (GitHub Pages, a saved file, or a viewer who declines),
  it switches to search mode and returns the closest steps and tools from the
  playbook. No AI and no network calls.
- It refuses to send messages that contain something shaped like a Social
  Security or card number, and it renders answers as text with only safe
  links.

## Design

A dark, high-contrast security-product look: a black top bar, rounded dark hero
panels with a soft glow, tightly set DM Sans headlines with one gradient
phrase, a stat strip, and outlined cards.

Four colors, each with one job: blue leads and navigates, green marks
progress, orange flags what needs attention, and grey carries the structure.
Light and dark themes follow the visitor's system setting; the top bar, hero
panels, and footer stay dark in both.

## Decisions worth keeping

- **No backend.** Progress, the marked tools, and the removal log are saved in
  the visitor's own browser (`localStorage`). The page never asks for an
  email, a phone number, or a password.
- **No dark web directory.** The page explains how stolen data moves and points
  to breach services that index it. It does not link to criminal markets or
  forums.
- **Self-checks only.** Everything, the assistant included, is framed around
  checking your own exposure.

## Run it

Open `index.html` in a browser, or serve the repository root with any static
host (GitHub Pages works as is).

## Edit it

`src/playbook.html` is the source. The phases, steps, tools, and defenses are
plain data arrays at the top of its `<script>` block. To add a tool, add one
entry to `TOOLS` with its `layer`, `cost`, `does`, and `limit`. The assistant
reads the same arrays, so it learns new content automatically.

```bash
node build.mjs
```

That regenerates `index.html`. Commit both files.

## Keep it current

The tool landscape moves. Facts were last verified in November 2026. Re-check
tool availability, carrier feature names, and links at least quarterly. The
assistant's instructions in `src/playbook.html` carry the review date, so
update it there when you re-check.
