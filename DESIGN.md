---
version: alpha
name: "AJDER Aurora Workspace"
description: "A neutral liquid-glass engineering workspace lit by a restrained Aurora-green field."
colors:
  midnight-background: "#0B0E0D"
  midnight-surface: "#171B19"
  midnight-surface-strong: "#1D2320"
  midnight-text: "#F1F4F2"
  midnight-muted: "#8F9B95"
  midnight-border: "#55645E"
  arctic-background: "#EEF2F0"
  arctic-surface: "#FBFCFB"
  arctic-text: "#15201C"
  arctic-muted: "#6B7771"
  arctic-border: "#AEBBB5"
  aurora: "#58D8AA"
  aurora-light: "#169F72"
typography:
  sans:
    fontFamily: "Instrument Sans, Instrument Sans Fallback, sans-serif"
  mono:
    fontFamily: "IBM Plex Mono, IBM Plex Mono Fallback, monospace"
rounded:
  DEFAULT: "1.3125rem"
  card: "1.5625rem"
  frame: "2rem"
  pill: "999px"
spacing:
  card-gap: "1rem"
  frame-padding: "1.25rem"
  page-max: "77.5rem"
components:
  dashboard-frame: { }
  bento-card: { }
  mobile-dock: { }
  theme-toggle: { }
---

# AJDER Aurora Workspace Design System

## Overview

### Creative North Star

The site should feel like a personally maintained workspace viewed through smoked glass while an aurora moves behind it: structured and useful, but warmer and more authored than a SaaS admin panel. The visual reference is the approved Aurora bento mockup, its compact personal identity card, and the agreed 80/15/5 balance of neutral surface, aurora field, and emerald accent.

### Product context and register

- **Audience and primary job:** Hiring teams, collaborators, researchers, and peers need a fast, credible way to understand Milan's work, research, credentials, and contact paths.
- **Target market and evidence:** International English-speaking software and research audiences; the repository content, metadata, and published project records are English.
- **Locale and language policy:** English is the owned interface language. Personal names and Serbian place names keep their original spelling.
- **Usage scene:** Quick portfolio scanning on phones and laptops, followed by deeper reading on work, research, side-quest, and about routes.
- **Register:** Hybrid. The homepage is a branded dashboard; detail routes use the same materials while remaining editorial and evidence-led.
- **Memorable signature:** One very slow Aurora-green field travels behind neutral translucent surfaces. The dragon mark anchors identity without becoming wallpaper.
- **Restraint:** Roughly 80% of the interface is neutral, 15% is ambient aurora, and 5% is explicit green accent. Cards must carry real content and navigation. Glow, blur, and motion never compete with project names, research numbers, or contact actions.
- **Anti-references:** No generic AI landing-page gradients, stacks of equally glowing cards, invented metrics, skill meters, fake terminals, or anonymous dashboard widgets.
- **Token ownership/runtime mapping:** `src/app/globals.css` is the canonical runtime owner (Model B). This file mirrors accepted semantic values. CSS custom properties map palette roles to all routes; `.aurora-*` component rules map the approved homepage surface.

## Colors

Midnight Aurora uses a near-neutral charcoal canvas and neutral translucent cards. Arctic Aurora uses cool white and mist-grey surfaces. Neither theme uses green as the base card color; green appears as light passing behind the glass, focus, small data marks, and interactive edge glow.

`aurora` is the dark-theme focus, status, and data accent. `aurora-light` provides sufficient contrast for small accent text on Arctic surfaces. Borders remain visible but quieter than copy. The two research bars use the same semantic accent at different opacity because they represent comparable waves, not different categories.

The theme defaults to the operating-system preference, persists a visitor override in local storage, and is applied before first paint. Forced-colors mode removes decorative glow and restores system-operable borders.

## Typography

Instrument Sans owns headlines, body copy, labels, and navigation. IBM Plex Mono is restricted to small indexed labels such as `01 / Work`; it should not turn the interface into a code editor. Display headings use compact line height and tight tracking, while supporting copy stays comfortably readable. Numeric research and experience values use Instrument Sans so they feel editorial rather than like telemetry.

## Layout

The homepage frame is capped at `page-max` and uses a 12-column bento grid above 980px. The personal identity card spans the full frame. Selected systems occupy the dominant left region; research and identity support it on the right. Secondary evidence uses the same grid, then collapses to two columns. Editorial routes use a compact glass hero followed by asymmetric content panels rather than repeating the homepage bento grid. On narrow phones the high-priority Work, Research, and Contact cards span both columns while supporting evidence remains paired.

The visual rhythm is based on the implemented `card-gap`, not a universal spacing scale. A fixed floating dock provides the same primary destinations on mobile and desktop, with safe space reserved below it. Mobile keeps content order, full accessible labels, and 44px targets. No card may clip important copy or require horizontal scrolling.

## Elevation & Depth

Depth comes from translucent neutral surfaces, backdrop blur, a fine top-edge reflection, and the slow aurora field behind them. Static content uses only restrained ambient shadow. The fixed dock uses stronger blur and a compact shadow so it remains legible over every route. Hover adds a narrow emerald edge light and moves linked cards by no more than two pixels; the hierarchy must still work with motion disabled.

## Shapes

The dashboard frame uses `frame`; content cards use `card`; compact cards use `DEFAULT`; navigation controls and icon buttons use `pill`. Rounded geometry is consistent and substantial, but it must not produce nested pill shapes around ordinary text. Dividers are one-pixel semantic borders.

## Components

### Foundational visual states

Default surfaces use semantic background, text, muted, and border tokens. Hover strengthens the border and may mix a small amount of accent into a linked card. Focus-visible is a two-pixel accent outline with separation from the target. Active states may remove the hover lift. Reduced-motion collapses transitions. There are no disabled or busy states on the static homepage.

### Buttons and actions

Theme controls and contact icons are native buttons or links with 44px targets and accessible names. Primary navigation remains text-labelled on desktop. Icon-only mobile dock actions retain `aria-label` text. External credential and social actions declare a new browsing context.

### Navigation and data display

Desktop navigation sits inside the branded frame and shared glass header. The floating dock provides Home, Work, Research, Side quests, About, and theme access; every icon retains an accessible label and exposes a text tooltip on desktop. Research visualisation shows only verified wave counts, with text labels and an accessible summary.

### Forms and overlays

The homepage has no forms or overlays. Existing research controls, analytics consent, and other application-like surfaces continue to use shared semantic tokens and the interaction rules in `UX-CONTRACT.md`.

### Iconography

Lucide supplies functional interface icons at 16–20px with the default stroke language. The supplied AJDER dragon artwork is used as the identity mark; it is not recreated with CSS or a substitute SVG. Icons never replace unfamiliar action labels unless an accessible name and established convention are both present.

### Motion

Control and hover feedback uses the existing 180ms timing. The aurora drifts on a 36–44 second alternate cycle so slowly that it reads as atmosphere rather than activity. Selected Work cards use React/Next shared-element view transitions to expand into their case-study headers. `prefers-reduced-motion` removes aurora drift, shared-element movement, and non-essential transitions.

### Content and data visualization

Voice is direct, first-person, and evidence-led. Project titles, system descriptions, employment names, certification, and survey counts come from repository content or verified existing copy. Data graphics always retain visible or accessible numeric values. Do not invent outcomes to fill a card.

## Do's and Don'ts

- **Do:** Give the personal identity card the strongest visual presence and keep its copy concise.
- **Do:** Preserve all deeper content through clear routes and use real project and research data on overview cards.
- **Do:** Keep Arctic and Midnight themes semantically identical even when their surface treatment differs.
- **Do:** Use green as emitted light and interaction feedback, never as the default fill for every card.
- **Don't:** turn every section into an equal card grid; dominance and breathing room are required.
- **Don't:** add multiple competing glows, noisy mesh gradients, fake charts, or decorative statistics.
- **Don't:** replace the supplied dragon mark with a generated or code-drawn approximation.
