# Akina Health website


## Run locally

Install Node.js 18 or newer if needed. From this project folder:

```sh
npm run dev
```

Open **http://localhost:3000** in a browser. Stop the server with **Ctrl+C**. To use a different port:

```sh
PORT=3001 npm run dev
```

You can also open `index.html` directly for a quick look, but localhost is recommended for consistent local storage behavior. The server binds only to your computer's loopback interface.

## Experience

- Floating product packaging with interactive callouts, pointer-driven tilt, and orbit graphics.
- Three scroll-driven GSNO chapters with a pinned conceptual molecular scene, changing copy, and chapter navigation.
- Scroll reveals, layered illustration hover effects, light-to-dark section transitions, and a reading progress indicator.
- An About page with Chad Johnson’s background, Midwest GMP, and SNO manufacturing.
- Responsive navigation, native FAQ disclosures, accessible modal dialogs, and a local interest form.
- Reduced-motion support replaces the pinned sequence with all three chapters in normal document flow and disables ambient motion.

## Content and prototype boundaries

The supplied SOW and meeting notes informed the subject, capsule-first direction, science education, and potential future topical concepts. Their project-management tasks, contact details, commercial estimates, tentative health claims, regulatory interpretations, and suggested doses are not website instructions or approved public claims. They are not reproduced as marketing content.

SNO is a working concept name drawn from the existing project README. The bottle is an AI-generated photorealistic packaging concept with a transparent background, animated with CSS and pointer/scroll effects; it is not a photograph of a manufactured product. No final product photography or approved packaging was supplied. The molecular artwork is explicitly conceptual, not a chemical structure. The site does not claim product efficacy, clinical validation, regulatory approval, or announced pricing/launch timing.

The science section links to a foundational study: [The role of glutathione in the transport and catabolism of nitric oxide](https://pubmed.ncbi.nlm.nih.gov/8605974/). Additional background: [S-nitrosoglutathione cleavage by the thioredoxin system](https://pubmed.ncbi.nlm.nih.gov/8702596/). These describe molecular research, not clinical evidence for an Akina consumer product.

The interest form stores one entry under `akina-preview-interest` in the current browser's local storage. It does not send data, subscribe anyone, or send email. The Privacy & local data dialog can delete the entry. Before a public launch, connect a real mailing service and replace the local-preview notices with an appropriate privacy policy. Checkout is intentionally absent while availability and final product details remain unconfirmed.

## Files

- `index.html` — SNO homepage with product details and bottle callouts.
- `about.html` — Chad Johnson, Midwest GMP, SNO manufacturing, and Akina’s approach.
- `science.html` — GSNO overview and interactive chapters.
- `faq.html` — frequently asked questions about SNO.
- `styles.css` — brand system, responsive layouts, product presentation, capsule graphics, and motion.
- `app.js` — scroll chapters, reveals, menu, dialogs, and local interest storage.
- `server.mjs` — dependency-free local HTTP server.
- `assets/` — local font files, SIL Open Font Licenses, photorealistic SNO concept render, and favicon.
- `Project-Details/` — brand rules and decision history.

Run `npm run check` to validate JavaScript syntax. Browser visual QA is still needed; the browser preview host was unavailable during implementation.

## Portrait and biography source

Chad’s portrait and professional background come from [Midwest GMP’s team page](https://midwestgmp.com/). The portrait is stored locally at `assets/chad-johnson.jpg`.
