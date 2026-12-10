# AZDDINE TOOLS

Arabic-first static site with 15 browser tools, a guide section and an English mirror.

- Arabic (primary, RTL): `/` — tools under `/tools/<slug>.html`, guides under `/guides/`
- English: `/en/`
- Everything runs in the browser: no backend, no database, no tracking.
- `assets/` holds one stylesheet and one script; pages are plain HTML.

Regenerate the pages from `/tmp/build` (source of truth for the content) with:

```
BASE=https://example.com python3 gen.py
```
