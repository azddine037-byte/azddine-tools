# AZDDINE AI TOOLS - build source

This branch is the generator for the site at https://azddine037-byte.github.io/azddine-tools/
(the `main` branch holds the generated HTML that GitHub Pages serves).

Nothing here is served. Do not merge this branch into `main`.

- Language of the site: Modern Standard Arabic only. No Darija, no dialect words, anywhere,
  including dates (`ديسمبر`, not `دجنبر`) and tool output strings.
- No ad code of any kind until AdSense approval. AdSense approval must never be claimed or implied.
- The Google Search Console verification file `google62093b66da58edc3.html` and the
  `google-site-verification` meta tag in every page head must stay.

## What is here

| Path | What it is |
| --- | --- |
| `gen.py` | The generator. Writes every page, `sitemap.xml`, `robots.txt`, `.nojekyll`, `vercel.json`. |
| `core.py` | Site-wide copy: nav labels, home stats, about, contact, privacy, terms, in Arabic and English. |
| `data_a.py` .. `data_e.py` | The 31 tools (15 general with English twins, 16 content tools). |
| `data_faq.py` | FAQ entries per tool. |
| `limits.py` | The "when this tool is not enough" paragraph for each of the 31 tools. |
| `guides_a.py` .. `guides_e.py` | The 18 structured guides. |
| `guides_f.py` | Guides kept as hand-written HTML (currently the script-writing guide). |
| `static/` | Raw page bodies and JSON-LD passed through by `guides_f.py` and the privacy pages. |
| `logos.py` | Platform marks used on the home and platform pages. |
| `assets/` | `style.css`, `app.js`, the two Cairo font files, `og.png`, `favicon.svg`. Hand-maintained, not generated: copy it into the output next to the pages. |

Python 3 standard library only. No pip installs, no network access needed to build.

## Build

`gen.py` reads two environment variables and writes to `OUT` (default `/tmp/site/azddine-tools`).

**GitHub Pages variant** (canonical host `https://azddine037-byte.github.io/azddine-tools`, URLs keep `.html`):

    OUT=/tmp/build-pages \
    BASE=https://azddine037-byte.github.io/azddine-tools \
    CANON_CLEAN=0 \
    python3 gen.py

**Vercel variant** (canonical host `https://azddine-tools.vercel.app`, clean URLs, no `.html`):

    OUT=/tmp/build-vercel \
    BASE=https://azddine-tools.vercel.app \
    CANON_CLEAN=1 \
    python3 gen.py

Each run prints the base it used and the file count. Expect 87 files: 83 pages,
`sitemap.xml`, `robots.txt`, `.nojekyll`, `vercel.json`, plus `assets/` once copied in.

The output does not include two files that live only on `main` and must survive a rebuild:
`README.md` (the repo readme) and `google62093b66da58edc3.html` (Search Console verification).
Copying the build over a clone of `main` leaves both in place; do not delete them.

Then copy the output over a checkout of `main` and push:

    git clone https://github.com/azddine037-byte/azddine-tools.git /tmp/site
    cd /tmp/site
    cp -r /tmp/build-pages/. .
    cp -r <this-branch>/assets .
    git status --porcelain        # should list only real changes
    git add -A && git commit -m "Rebuild" && git push origin main

Push credential: vault item `GitHub token (azddine037-byte, azddine-tools)` (sandbox access is on).
Never commit the token, and never put it in a tracked file.

## Deploying: what actually happens

- **GitHub Pages** serves the root of `main` at `/azddine-tools/`. Every push to `main` republishes it.
- **Vercel** project `azddine-tools` is connected to the same GitHub repo and auto-deploys `main`
  as well, with `cleanUrls: true` and `trailingSlash: false` from `vercel.json`. A push to `main`
  therefore republishes both hosts.
- Vault item `Vercel API token (instinct-deploy)` holds a Vercel token, but vault values are
  write-only: no agent can read it into a shell command. Use the Vercel dashboard in the cloud
  browser instead (the vault fills the login), or a token the user provides through the vault.

**The trap:** because both hosts serve `main`, pushing a Vercel-canonical build to `main` gives
Vercel correct canonicals and breaks every canonical and hreflang on GitHub Pages. Never do that.

**Status: the Vercel host flip is on hold.** Both hosts are free subdomains, so the swap does not
improve approvability, and because Vercel auto-deploys `main` the flip would break every canonical
and hreflang on GitHub Pages for no gain. The site stays canonical on github.io. The improvement
worth doing instead is a custom domain, not a second free subdomain.

### Flipping the canonical host to Vercel (only if the user asks for it)

1. Build the Vercel variant (commands above).
2. Push it to a separate branch, e.g. `vercel-live`, not to `main`.
3. In the Vercel dashboard, set the project's Production Branch to `vercel-live`
   (Settings -> Git -> Production Branch). Vercel then builds that branch instead of `main`.
4. Keep `main` on the Pages build so both hosts stay self-consistent.

Until step 3 is done, `main` keeps the github.io canonicals and Vercel mirrors them, which is
the current, consistent state. Flipping changes one free subdomain for another; it does not
make the site more approvable for AdSense. A custom domain would, and that is a separate job.

## Verify after any deploy

    B=https://azddine037-byte.github.io/azddine-tools   # or https://azddine-tools.vercel.app
    curl -s -o /dev/null -w '%{http_code}\n' $B/                       # 200
    curl -s -o /tmp/sm.xml -w '%{http_code}\n' $B/sitemap.xml          # 200
    grep -o '<loc>' /tmp/sm.xml | wc -l                               # 83
    curl -s $B/ | grep -c googletagmanager                            # 1
    curl -s $B/ | grep -o '<b>19</b><span>مقالاً</span>'               # present
    curl -s -o /dev/null -w '%{http_code}\n' $B/guides/script-writing-guide.html   # 200
    curl -s $B/about.html | grep -c 'أدوات تتبع'                       # 0 (GA is installed, so no "no tracking" claim)

And a full pass, which must come back clean:

- every URL in `sitemap.xml` returns 200, and every HTML file is in the sitemap
  except `google62093b66da58edc3.html`
- one `<h1>` per page, no duplicate titles, descriptions or canonicals, no description under 110 characters
- zero broken internal links, zero orphan pages
- no `adsbygoogle` anywhere
- no page overflows at 390px, 360px or 1280px

## Facts that are easy to get wrong

- Tool count is 31 (15 general + 16 content). Guide count is 19. The counts are written into
  `core.py` (home stats, about) and `gen.py` (guides index); change all of them together.
- `CSS_V` in `gen.py` cache-busts `assets/style.css` and `assets/app.js`. Bump it on any CSS or
  JS change, or returning visitors keep the old files.
- Google Analytics 4 measurement ID `G-EHTMB01YTV` is emitted by `head()` in `gen.py`, so it
  lands on every page automatically. The privacy page discloses it; keep that true.
- The tools run entirely in the browser. Nothing is sent to a server, and no page may claim
  otherwise.
