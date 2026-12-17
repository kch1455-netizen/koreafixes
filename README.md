# KoreaFixes — static site

Plain HTML/CSS/JS site for **KoreaFixes**. Live at `https://koreafixes.kch1455.workers.dev` (custom domain `koreafixes.com` not connected yet). No build step, no framework — upload or connect the folder and deploy.

## Site structure

```
koreafixes-site/
├── index.html                  Home page (hero, featured guide, categories, upcoming guides)
├── guides.html                 Guide library + the 12-guide roadmap (anchors used by home)
├── about.html                  About KoreaFixes, editorial policy
├── contact.html                Email contact, correction guide, copyable correction template
├── privacy.html                Privacy Policy (cookies, Google AdSense, affiliate links)
├── affiliate-disclosure.html   Affiliate Disclosure
├── 404.html                    Not-found page (root-relative paths)
├── articles/
│   └── korea-booking-without-korean-phone-number/
│       └── index.html          Post 01: full English guide (converted from markdown source)
├── styles.css                  All styles (responsive, print, reduced-motion)
├── script.js                   Mobile nav, TOC highlight, checklist save, copy template
├── assets/
│   ├── favicon.svg
│   ├── og-default.png          Open Graph image 1200×630 (home / interior pages)
│   └── og-korea-booking.png    Open Graph image 1200×630 (post 01)
├── sitemap.xml
├── robots.txt
├── _headers                    Security headers (Cloudflare Pages only; ignored elsewhere)
├── .nojekyll                   Stops GitHub Pages from running Jekyll
└── README.md
```

## Deploy

### Option A — Cloudflare Pages (recommended, pairs with Cloudflare domain)

1. Put this folder in the root of the GitHub repository `koreafixes` (main branch).
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick the repo.
3. Build settings: framework preset **None**, build command **(leave empty)**, build output directory **`/`**.
4. Deploy, then add custom domain `koreafixes.com` (and optionally `www` → redirect to root).
5. `_headers` is picked up automatically for security headers.

### Option B — GitHub Pages

1. Push the contents of this folder to the repo `koreafixes` (branch `main`, root).
2. Repo **Settings → Pages → Source: Deploy from a branch → main / (root)** → Save.
3. Custom domain: add `koreafixes.com` in Pages settings and create the DNS records GitHub asks for, or add a `CNAME` file containing `koreafixes.com`.
   (A `CNAME` file is intentionally not included yet so that a github.io preview works before DNS is set.)
4. `.nojekyll` is already included. `_headers` is ignored by GitHub Pages.

Both hosts serve `articles/<slug>/index.html` at `/articles/<slug>/` and the root pages at `*.html` — internal links and canonicals use those URLs.

## Before going live

- **Email address**: the pages use `hello@koreafixes.com` (Contact, About, Privacy, Affiliate Disclosure, legal text). Set up a mailbox or free Cloudflare Email Routing forward to a real inbox, or replace the address in those files plus the two `mailto:` links on `contact.html`.
- **AdSense**: ad code is not inserted yet (deliberately — wait for account approval). When adding AdSense, place the auto-ads/ads.txt entries and update `privacy.html` only if the ad provider changes.
- **Byline**: post 01 keeps the source front-matter byline “Korea Guide Editorial” (shown in the article hero and structured data). Change it in `articles/korea-booking-without-korean-phone-number/index.html` if a real editor name is preferred.
- **Domain-dependent tags**: canonical, Open Graph, Twitter and JSON-LD URLs all point to `https://koreafixes.kch1455.workers.dev/...` (the current live host). When the custom domain is connected, replace that host string in all `*.html`, `robots.txt` and `sitemap.xml` files.

## Adding a new guide

1. Create `articles/<slug>/index.html` (relative paths to root: `../../styles.css`, `../../script.js`, `../../index.html`, …).
2. Move the card from “Upcoming guides” on `guides.html` into “Published”, and add it to the home page featured/guide lists if wanted.
3. Add the URL to `sitemap.xml` and update the “Last updated” date on the article.
