---
name: spec-overlay
description: Add a toggleable measurement overlay (spec mode) to a web page or prototype, showing margins, element sizes, font, size, line height, colour and the gaps between blocks. Use when someone asks for a spec mode, redlines, a measurement overlay or a design handoff view on a live page.
---

# spec-overlay

Adds a spec mode to any page: press `s` or click the switch to see what the build actually renders.

## What it shows
- The page margins as dashed guides.
- A box and a chip on every text block and image: font family and weight, font size / line height, colour in hex, or image width × height.
- Hatched gaps with the pixel distance between stacked blocks.

## Steps
1. Find where the page loads scripts (a layout file, `index.html`, a CMS code block or a custom JS field).
2. Copy `assets/spec-overlay.js` into the project and load it once, after the page content.
3. If the page already has a "spec" link or button, give it `href="#spec"`; the script toggles on it. Otherwise it adds a floating switch at the bottom right.
4. Open the page, press `s`, and check that chips match the design file. Report any value that differs from the design tokens.

## Notes
- The overlay never changes layout: it is one absolutely positioned layer with `pointer-events: none`.
- It reads computed styles, so it measures what the browser renders, not what the CSS intends.
- Remove the script before production if the spec mode should not be public.
