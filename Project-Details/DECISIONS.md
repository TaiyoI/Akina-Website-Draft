# DECISIONS.md

## Commit summary — 2026-11-16

**Build local Akina website with Cold Palette branding and scroll animations**

- Apply Inter Tight and IBM Plex Mono typography with ice-blue and navy colors.
- Add responsive layouts, scroll-driven GSNO storytelling, and section transitions.
- Replace the flat bottle with a photorealistic SNO concept render and interactive motion.
- Add Chad’s portrait and a rotating supplement, background, and benefits carousel.
- Include FAQs, accessible dialogs, and a browser-local interest form.
- Support keyboard navigation, pause controls, and reduced-motion preferences.
- Bundle fonts and images for offline use with a dependency-free localhost server.
- Document design decisions, content boundaries, and local setup instructions.

Keep Chad’s biography and specific product benefits pending approved copy. Code, interaction-logic, and HTTP checks passed; browser visual review remains unverified because the preview tool was unavailable.

## Decision log

One line per decision. Newest at the top.

**Format:** `YYYY-MM-DD | Chose [X] over [Y]: [why].`

**Rules:**

- One line each. If it needs a paragraph, it's not decided yet.
- Never delete a decision. If we change our mind, add a new line and mark the old one `(reversed YYYY-MM-DD)`.

## Design

- 2026-11-16 | Chose Chad’s portrait on the left and a rotating supplement/background/benefits carousel on the right, above the science introduction: introduce the person and purpose before the molecular story; keep biography and specific benefit claims pending approved copy.

- 2026-11-16 | Chose a photorealistic SNO concept render with pointer tilt, ambient float, and subtle scroll movement over the flat CSS bottle: create a more tangible product presentation while preserving reduced-motion support.

- 2026-11-16 | Chose an animated product introduction and three-chapter pinned GSNO story over a static landing page: support the requested Framer-like motion while retaining the Cold Palette brand and a reduced-motion reading mode.

- 2026-11-16 | Chose the overall Mood 3 “Cold Palette” brand look over literal reproduction of the reference pages: the references establish visual direction, not fixed layouts or approved product content.
- 2026-11-16 | Chose cool product photography, pale blue portrait backdrops, and fine-line molecular illustrations over warm or decorative imagery: reinforce a quiet, precise, clinical aesthetic.
- 2026-11-16 | Chose generous whitespace, orderly grids, rounded cards, fine cool borders, Glacier primary buttons, and outlined secondary buttons over dense or heavily decorated UI: maintain calm clarity.
- 2026-11-16 | Chose Inter Tight for headings, body, and UI plus IBM Plex Mono for labels and data over serif headings: match the approved references and their compact, lab-report typography.
- 2026-11-16 | Chose Frost #EEF3F7 backgrounds, Meltwater #DCEAF3 highlights, Slate Ice #B9CAD6 lines, Glacier #1F5F8B CTAs, and Abyss #0B1E2D text, with white cards, over an unspecified palette: establish the approved ice-blue and navy brand system.
- 2026-11-11 | Chose serif headings over sans-serif: sans-serif looked too generic/AI. (reversed 2026-11-16)

## Voice and copy

- 2026-11-16 | Chose a capsule-first, in-development SNO concept with science education over unverified launch, pricing, efficacy, or dosage claims: use the SOW and meeting notes as context while keeping tentative internal statements out of public copy.

- 2026-11-16 | Chose clear, calm, precise language and short headlines over promotional hype: support the evidence-first visual direction without treating moodboard claims, dosages, or sample copy as approved content.

## Tools and process

- 2026-11-16 | Chose dependency-free HTML/CSS/JavaScript with a Node localhost server and bundled fonts over a hosted framework deployment: make the prototype easy to run locally and review offline.
- 2026-11-16 | Chose an explicitly browser-local interest form over an unconnected mailing-list promise: keep the prototype functional without implying an email subscription.

- 2026-11-16 | Chose CLAUDE.md for actionable brand rules and DECISIONS.md for the decision history: keep future implementation consistent with the approved visual direction.
