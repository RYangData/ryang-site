# ryang-site

My personal site: a short intro and links to my projects (agents, retrieval, fine-tuning, evals), the trip companions I built with coding agents, and a few small games and design studies.

![The site on desktop](docs/screenshot-desktop.png)

It is a static page generated from one data file, [`projects.json`](projects.json). There is no framework, no client-side JavaScript, no third-party requests and no tracking. Fonts are self-hosted and the CSP in `vercel.json` sets `script-src 'none'`.

## Edit and build

```bash
# edit projects.json, then
npm run build      # projects.json + src/template.html -> index.html (no dependencies)
npm test           # data checks, visibility filter, escaping, "index.html is up to date"
npm run dev        # http://127.0.0.1:8080 (python3 http.server, loopback only)
```

`index.html` is committed, so the site can be served by any static host as it is. On Vercel, no build command is needed.

### The data file

Each entry has `name`, `description`, `repo` (a `https://github.com/RYangData/...` URL or `null`), `live` (an https URL or `null`), `tags` and `visibility`.

- `visibility` has three values. `"public"` shows the card with its Code and Live links. `"private"` shows the card with the Live link only, keeping the repo link back; an entry with no live link is then dropped. `"hidden"` removes the entry completely. A section left with nothing to show disappears, along with its nav link.
- Links that are not real https URLs (for example the `TODO` placeholders for LinkedIn and email) are never rendered.
- `description_confirmed: false` marks a line that should be replaced with the repo's own GitHub description. The build prints how many are left.

## How it is made

- **One renderer, tested.** `scripts/render.mjs` is a pure function from data to HTML, with every value HTML-escaped. The build and the tests both use it, so a test fails if `index.html` is out of date.
- **A written design system.** [`DESIGN.md`](DESIGN.md) ("Working Paper") sets the fonts, colour tokens with contrast ratios, a seven-step type scale and the single card style, and the CSS follows it.
- **Accessible by default.** It has a skip link, labelled nav and sections, a visible focus ring, screen-reader text on Code/Live links, and respects `prefers-reduced-motion`. I checked it in a browser at 390px and 1440px.

## Licence

Code: MIT, see [LICENSE](LICENSE). Fonts: SIL OFL 1.1, see [CREDITS.md](CREDITS.md).
