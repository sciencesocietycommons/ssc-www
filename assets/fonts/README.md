# Vendored fonts

The site serves these files itself, with no font CDN. Both families are licensed under the SIL Open Font License 1.1; the license text sits beside the files.

| File | Family and weight | Source |
|---|---|---|
| `source-serif-4-600.woff2` | Source Serif 4, Semibold (600) | `adobe-fonts/source-serif`, release branch, `WOFF2/TTF/SourceSerif4-Semibold.ttf.woff2` (4.005) |
| `source-sans-3-400.woff2` | Source Sans 3, Regular (400) | `adobe-fonts/source-sans`, release branch, `WOFF2/TTF/SourceSans3-Regular.ttf.woff2` (3.052) |
| `source-sans-3-600.woff2` | Source Sans 3, Semibold (600) | `adobe-fonts/source-sans`, release branch, `WOFF2/TTF/SourceSans3-Semibold.ttf.woff2` (3.052) |
| `OFL-Source-Serif-4.txt` | License for Source Serif 4 | `adobe-fonts/source-serif` `LICENSE.md` |
| `OFL-Source-Sans-3.txt` | License for Source Sans 3 | `adobe-fonts/source-sans` `LICENSE.md` |

`assets/ssc.css` loads them with `@font-face` and falls back to `Georgia, serif` and `system-ui, sans-serif`.
