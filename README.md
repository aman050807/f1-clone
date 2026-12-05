# F1 clone

An unaffiliated, educational study copy of [formula1.com](https://www.formula1.com/), built to study layout, typography and front-end structure. **Private repo, never deployed.** Not associated with Formula 1, the FIA, Formula One Management or any team.

## What's here

- `site/mirror.html` - faithful static study copy of the live homepage (2 Dec 2026 capture, Abu Dhabi finale week), with images and fonts mirrored locally under `site/m/`. The JS-rendered event strip was rebuilt by hand (`site/m/css/strip.css`, `site/m/js/strip.js`) with a live countdown to lights out.
- `site/index.html` - the first iteration: a fully hand-written, self-assets version (self-drawn car SVG, open fonts, jolpi.ca Ergast API data). Kept for reference.

## Run

```
python3 -m http.server 8000 -d site
```

Then open http://localhost:8000/mirror.html (faithful copy) or http://localhost:8000/ (first iteration).

## Assets

This is a private educational study copy: Formula 1 images, logos and the Formula1 webfont are mirrored from formula1.com and remain the property of their owners. They are not redistributed publicly and this repo must stay private. Titillium Web is SIL Open Font License. Standings and calendar data in the first iteration came from the free jolpi.ca Ergast-compatible API.
