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

## Branches and previews

Cloudflare Pages builds this repository with no build step. Each pushed branch gets its own preview at `https://<branch>.ssc-www.pages.dev` (for `draft/v1`: `https://draft-v1.ssc-www.pages.dev`). A merge to `main` publishes sciencesocietycommons.org. Work happens on `draft/*` branches; only the site owner merges to `main`.

## Changing CSS, JavaScript or images

Browsers keep everything under `/assets/` for a year (`_headers`). So:

- After editing `assets/ssc.css` or `assets/branch.js`, update the `?v=` value on its `<link>` or `<script>` tag in every page to the first 8 characters of the file's SHA-1, for example `node -e "console.log(require('crypto').createHash('sha1').update(require('fs').readFileSync('assets/ssc.css')).digest('hex').slice(0,8))"`. Without it, returning visitors keep the old file.
- A changed image gets a new file name rather than replacing the old file.

## Local preview

Run any static file server from the repository root, for example:

```bash
python3 -m http.server 8000
```

## Fonts

See `assets/fonts/README.md` for the vendored `Source Serif 4` and `Source Sans 3` woff2 files and SIL OFL licenses.
