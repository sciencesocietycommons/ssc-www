# sciencesocietycommons.org (`ssc-www`)

Static website for Science Society Commons, a Wisconsin nonprofit corporation.

## Structure

- Plain HTML, one stylesheet (`assets/ssc.css`), and one small progressive-enhancement script (`assets/branch.js`).
- No framework, no build step, no CDN, and no trackers.
- Nine pages: Home (`/`), six project pages (`/projects/*/`), About (`/about/`), Take part (`/take-part/`), plus `/404.html`.

## Board section (`data/board.json`)

The Board of Directors section on `/about/` stays hidden while `data/board.json` is an empty list (`[]`). Once directors are appointed and each approves their bio, populate `data/board.json` using this shape:

```json
[
  {
    "name": "Full Name",
    "office": "Board Office",
    "affiliation": "Affiliation or field",
    "bio": "Two to three sentence biography.",
    "photo": "",
    "termStart": "2026"
  }
]
```

## Local preview

Run any static file server from the repository root, for example:

```bash
python3 -m http.server 8000
```

## Fonts

See `assets/fonts/README.md` for the vendored `Source Serif 4` and `Source Sans 3` woff2 files and SIL OFL licenses.
