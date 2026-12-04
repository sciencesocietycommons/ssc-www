# Vendored fonts

Place the SIL Open Font License (OFL 1.1) woff2 files and license files here so the site loads without any CDN:

- `source-serif-4-600.woff2` (Source Serif 4, weight 600)
- `source-sans-3-400.woff2` (Source Sans 3, weight 400)
- `source-sans-3-600.woff2` (Source Sans 3, weight 600)
- `OFL-Source-Serif-4.txt`
- `OFL-Source-Sans-3.txt`

Until those woff2 files are copied into this folder, `assets/ssc.css` falls back cleanly to `Georgia, serif` and `system-ui, sans-serif`.
