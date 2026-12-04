# ACES INTELLIGENCE | NEWS

Official newsroom, editorial journal, founder’s notes, and AI research publication for **ACES Intelligence** — deployed at **`https://news.acesintelligence.xyz`**.

> **Where human mastery becomes machine intelligence.**  
> *We turn the judgment of the people who know the work best into the data, evaluations, and AI systems the world will run on.*

---

## What’s Included

- **Broadsheet Front Page (`index.html`)** — Editorial masthead dateline, asymmetric Lead Story + Latest Dispatches right rail, deep-navy **Founder’s Desk** band, filterable & searchable **Editorial Index** (with `/` search shortcut), **Research & Technical Notes** ledger, **ACES Dispatch** newsletter signup, and **Press & Media Kit**.
- **Standalone SEO Article Pages (`articles/<slug>/index.html`)** — Pre-rendered HTML pages with OpenGraph, JSON-LD `Article` metadata, sticky reading progress bar, Table of Contents, editorial drop caps, pull quotes, one-click link sharing, and BibTeX citation copying for research notes.
- **RSS 2.0 & Sitemap (`feed.xml`, `sitemap.xml`, `robots.txt`)** — Automatically regenerated from `content/posts.json`.
- **ACES Ecosystem Continuity** — Shared `aces-eco-bar`, `<aces-logo>` vector mark, `ACES INTELLIGENCE | NEWS` brand lockup, Satoshi + Instrument Serif + JetBrains Mono typography, and dark-navy ACES footer.
- **Newsletter Endpoint (`api/subscribe.mjs`)** — Zero-dependency Vercel Function using Resend when `RESEND_API_KEY` and `RESEND_FROM_EMAIL` (or `RESEND_EMAIL_DOMAIN`) are configured.

---

## Publishing a New Post

1. Add a new entry to [`content/posts.json`](content/posts.json) (use categories `editorial`, `founders-notes`, `research`, `partnerships`, or `announcements`).
2. Run the zero-dependency generator:

```bash
npm run build
```

This regenerates `index.html`, `articles/<slug>/index.html`, `js/posts-index.js`, `feed.xml`, `sitemap.xml`, and `robots.txt`.

---

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

---

## Vercel Deployment (`news.acesintelligence.xyz`)

- **Framework Preset:** Other (Static + Vercel Functions)
- **Build Command:** `npm run build` *(or leave empty since generated HTML is committed)*
- **Output Directory:** `.`
- **Custom Domain:** `news.acesintelligence.xyz` (CNAME `news` → `cname.vercel-dns.com`)
- **Optional Environment Variables (for `/api/subscribe`):**
  - `RESEND_API_KEY`
  - `RESEND_FROM_EMAIL` (e.g. `news@acesintelligence.xyz`)
  - `DISPATCH_RECIPIENT_EMAIL` (defaults to `press@acesintelligence.xyz`)
