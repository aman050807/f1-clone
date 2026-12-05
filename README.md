# F1 clone

An unaffiliated, educational, non-commercial clone inspired by [formula1.com](https://www.formula1.com/), built to study layout, typography and data presentation. Private repo, not deployed anywhere.

## Status

`site/` is a fully hand-written static page: header, hero with a live countdown to the Abu Dhabi finale, 2026 driver and constructor standings, and the full 2026 calendar.

## Run

```
python3 -m http.server 8000 -d site
```

Then open http://localhost:8000.

## Assets and data

- Car illustration: self-drawn SVG (`site/img/car.svg`).
- Type: [Titillium Web](https://fonts.google.com/specimen/Titillium+Web), SIL Open Font License (`site/fonts/`).
- Standings and calendar: free [jolpi.ca Ergast-compatible F1 API](https://api.jolpi.ca/ergast/), fetched 5 Dec 2026 and baked into `site/js/data.js`.
- No Formula 1 logos, photos or fonts are used. Formula 1 and all related marks belong to their owners; this project is not associated with them.
