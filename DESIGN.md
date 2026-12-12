---
name: Working Paper
idea: A research working paper left open on a desk. Off-white paper, graphite ink, one deep teal for anything you can act on, set in an editorial serif with an engineer's sans and mono beside it.
fonts:
  display: Newsreader (variable, opsz 6-72, weights 200-800, roman only). SIL OFL 1.1, Production Type. Self-hosted, latin subset.
  text: IBM Plex Sans (400, 500, 600). SIL OFL 1.1, IBM. Self-hosted, latin subset.
  mono: IBM Plex Mono (500, for tags). SIL OFL 1.1, IBM. Self-hosted, latin subset.
  why: Newsreader was drawn for long-form reading on screens and its optical sizes keep the big name crisp and the card titles sturdy, which reads like a paper title rather than a startup hero. Plex was designed for technical documentation, and its mono sibling sets tags as plain engineering labels. No other site of the owner's uses this pairing (Golden Hour is Fraunces and Instrument Sans).
  note: font-synthesis is off. No italic is loaded and none is used. Plex weights other than 400, 500 and 600 are not loaded, so nothing is faked.
colours:
  paper: "#f6f5f0  page background"
  card: "#fdfcf9  the one card surface, the quiet button"
  tag: "#ecebe4  tag chips"
  ink: "#1c2220  headings and body text (14.8:1 on paper, 15.8:1 on card)"
  ink-soft: "#4b5350  descriptions, ledes, nav, footer note (7.3:1 on paper, 7.7:1 on card, 6.6:1 on tag)"
  accent: "#235f59  primary button fill, Code / Live links, focus ring (6.7:1 on paper, 7.2:1 on card; paper text on it 6.7:1)"
  accent-deep: "#1a4843  hover state of anything accent (9.4:1 on paper)"
  line: "#d9d6cc  hairlines and card borders (decorative, never text)"
type:
  display: Newsreader 400, opsz 72, clamp(2.75rem, 8vw, 5.25rem), line-height 1, tracking -0.02em (the name, once)
  h1: Newsreader 400, opsz 48, clamp(1.75rem, 4vw, 2.5rem), line-height 1.1 (section titles)
  h2: Newsreader 500, opsz 24, 1.3125rem, line-height 1.25 (card titles)
  h3: Plex Sans 600, 1rem (wordmark)
  body: Plex Sans 400, 1rem, line-height 1.6 (hero intro steps up to 1.25rem on wide screens)
  caption: Plex Sans 0.9375rem (descriptions, ledes, nav, footer)
  label: Plex Mono 500, 0.75rem, uppercase, tracking 0.06em (tags)
shape:
  radius: 14px for the card; pill (999px) for buttons and tags
  card: card surface, 1px line border, 22px padding, no shadow at rest; on hover the border darkens, a soft two-layer shadow appears and it lifts 1px
  elevation: one shadow token, used by the hovered card and the primary button only
motion:
  duration: 150-180ms, cubic-bezier(0.2, 0.7, 0.2, 1)
  cta: the label cross-fades from the action to its outcome in the same grid cell (no layout shift) and the arrow nudges on a loop while hovered or focused
  reduced: prefers-reduced-motion removes every transition and animation and smooth scrolling
---

# Working Paper

A personal site for an AI engineer should read like his work: plain, exact, quiet enough that the projects carry it. Working Paper borrows the care of the owner's private Golden Hour page (warm paper, one accent, one card), but moves from a family album to a research desk: cooler paper, graphite ink, teal instead of terracotta, and no photographs of anyone.

## What makes it unmistakable

1. **The name is set like a paper title.** One large Newsreader line at its 72pt optical size, with the one-sentence intro beneath it. There is no eyebrow, badge or tagline stack.
2. **Teal means "you can open this".** The only coloured things are the primary button, the Code and Live links and the focus ring. Everything else is ink on paper.
3. **Tags are engineering labels.** They are set in Plex Mono capitals on a flat chip, never coloured by category.
4. **The hover tells you what you get.** "See the projects" becomes the real count from `projects.json` ("11 projects to open").

## Rules

- One card style for every entry in every section, whether repo, trip or game. Emphasis comes from order and type, never from a special card.
- Every card shows name, one line, tags and its links. A missing repo or live URL simply has no link; nothing is greyed out or faked.
- Glass only where content passes behind it: the sticky masthead, at 78% paper with a 14px blur. Text on it is ink or ink-soft, which keeps the contrast above even over a card.
- There is no background photograph. No licensed photo suits the site, and the "frosted glass over a real background" step is deliberately limited to the masthead.
- Self-host everything. No third-party fonts, scripts, analytics or embeds. The CSP in `vercel.json` (`script-src 'none'`) enforces it.
- Phone first. Single-column cards below about 680px, and the nav sits on the masthead row at 390px.

## Never

- Purple or blue gradients, glows, or neon.
- An eyebrow label above the name, "Welcome", or a stack of badges.
- Invented employers, titles, years, metrics, logos or testimonials.
- Couple photos, trip photos of people, or anything from the private hub.
- Italic or bold faked by the browser.

## Credits and licences

- Newsreader: © 2020 The Newsreader Project Authors (Production Type), SIL OFL 1.1. See `fonts/OFL-Newsreader.txt`.
- IBM Plex Sans and IBM Plex Mono: © 2017 IBM Corp., SIL OFL 1.1. See `fonts/OFL-IBM-Plex.txt`.
- Font files are the latin subsets packaged by Fontsource (`@fontsource-variable/newsreader` 5.3.1, `@fontsource/ibm-plex-sans` 5.3.1, `@fontsource/ibm-plex-mono` 5.3.2).
- No photographs or illustrations. The favicon is drawn in SVG.
