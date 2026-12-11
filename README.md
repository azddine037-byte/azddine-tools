# AZDDINE AI TOOLS

Arabic-first static site: 30 browser tools (15 general + 15 content/social) and 18 guide
articles, plus an English mirror of the 15 general tools.

- Arabic (primary, RTL): `/` — tools under `/tools/<slug>.html`, guides under `/guides/<slug>.html`
- English: `/en/`
- Everything runs in the browser: no backend, no database, no tracking, no AI model calls.
- `assets/style.css` is the single stylesheet; `assets/app.js` drives the general tools,
  `assets/app-social.js` drives the 15 content tools (bound by `data-tool` on `<body>`).

The pages are generated from `/tmp/build` (source of truth for content). To rebuild:

    BASE=https://example.com CANON_CLEAN=1 python3 gen.py

`CANON_CLEAN=1` writes extension-less canonical/sitemap URLs (Vercel `cleanUrls`);
`CANON_CLEAN=0` keeps `.html` (GitHub Pages).
