# BitSyncr website

Static site for https://www.bitsyncr.com, served by GitHub Pages.

    npm run build   # render src/ into the HTML files (Node 18+, no dependencies)
    npm run dev     # build, then serve on http://localhost:4173

The built HTML is committed, so Pages needs no build step. Run the build after
changing CSS or JS too: it updates the version on their links.

| Path | What it is |
| --- | --- |
| `src/data/site.mjs` | Contact details, navigation, optional form endpoint |
| `src/data/products.mjs` | Products and free tools (add new ones here) |
| `src/components/` | One file per page section |
| `src/pages/` | Page assembly, privacy policy text |
| `assets/css/site.css`, `assets/js/site.js` | Design system and interactions |
| `ImageOptimize/`, `styles.css` | The standalone image tool and its stylesheet |

Do not edit `index.html`, `404.html` or `silent-salah/*.html` by hand.
