# Homepage redesign mockup (Dec 2026)

Static HTML mockups from a design audit of the live homepage. Not wired into the Next.js site in `next/`.

- `dark.html` — main proposal, in the live site's dark style. Adds a problem-first service picker, a JPS proof hero, outcome-led case studies, a shorter enquiry form, entrance and scroll-reveal animations, and a pinned scroll story walking through the AI Reporting Engine.
- `index.html` — earlier light-palette exploration, kept for comparison.
- `assets/` — copies of four images from the live site.

## View locally

Fonts and images only load when served, not when opened as a file:

```bash
python3 -m http.server 8765 --directory design/mockups/2026-12-redesign
```

Then open http://localhost:8765/dark.html.

## Check before building

- Story copy example input (`voice_note.m4a`) and the "caught before it wastes anyone's time" line are illustrative; confirm against the real workflow.
