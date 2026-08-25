---
title: Local Business Schema Generator
emoji: 🏪
colorFrom: blue
colorTo: purple
sdk: static
pinned: false
license: mit
short_description: Free Schema.org LocalBusiness JSON-LD generator.
tags:
  - seo
  - local-seo
  - schema-org
  - json-ld
  - structured-data
---

# 🏪 Local Business Schema Generator

> **Free Schema.org LocalBusiness JSON-LD generator by [Lucky Digitals](https://luckydigitals.com).**
> Fill in your business details, get ready-to-paste rich-results markup for Google Search.
> Zero signup, zero data collection — everything runs in your browser.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Made with](https://img.shields.io/badge/made%20with-HTML%20%2B%20JS-orange.svg)
![No backend](https://img.shields.io/badge/backend-none-brightgreen.svg)
![Deploy](https://img.shields.io/badge/deploy-static-informational.svg)

**🔗 Live demo:** [huggingface.co/spaces/LuckyDigitals/local-business-schema](https://huggingface.co/spaces/LuckyDigitals/local-business-schema)

---

## What it does

Generates valid [Schema.org LocalBusiness](https://schema.org/LocalBusiness) JSON-LD markup in seconds. Copy-paste it into your website's `<head>` and Google's rich-results system can display:

- ⭐ Star rating snippets
- 🕐 Opening hours ("Open now")
- 📞 Click-to-call button
- 📍 Address in the Knowledge Panel
- 🔗 Social profile links in the Knowledge Graph

## Features

- ✅ **50+ LocalBusiness subtypes** — Restaurant, Dentist, AutoRepair, LegalService, MarketingCompany, etc.
- ✅ **Full address block** — street, city, region, postal code, country
- ✅ **Opening hours per weekday** with a "Closed" toggle
- ✅ **Geo-coordinates** for proximity signals
- ✅ **Aggregate rating + review count** for star snippets
- ✅ **Social profile URLs** (`sameAs`) for entity strength
- ✅ **Copy-to-clipboard** for both the `<script>` tag and raw JSON-LD
- ✅ **Missing-field checklist** so you know what to add for richer results
- ✅ **100% client-side** — nothing you type is uploaded anywhere

## Screenshots

_(Add a screenshot of the form + output as `screenshot.png` and reference it here.)_

## Run it locally

Zero build tools required — just open the HTML file.

```bash
git clone https://github.com/piyushsoni-ai/local-business-schema.git
cd local-business-schema
# Open index.html in any browser
start index.html          # Windows
open index.html           # macOS
xdg-open index.html       # Linux
```

Or serve locally with any static server:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy your own copy

The whole tool is three files. Drop them into any static host:

| Host | How |
|---|---|
| **[Hugging Face Spaces](https://huggingface.co/new-space)** | New Space → SDK: Static → drag the files in |
| **[Vercel](https://vercel.com/new)** | Connect this repo → auto-deploys on push |
| **[Netlify](https://app.netlify.com/start)** | Same — auto-deploys on push |
| **[Cloudflare Pages](https://pages.cloudflare.com/)** | Same — auto-deploys on push |
| **[GitHub Pages](https://pages.github.com/)** | Settings → Pages → deploy from `main` branch, root |
| **[Surge.sh](https://surge.sh/)** | `npm i -g surge && surge` |

## Project structure

```
local-business-schema/
├── index.html      ← form UI + SEO meta tags
├── style.css       ← styling (light theme, responsive)
├── app.js          ← schema generator, hours logic, copy buttons
├── README.md       ← this file
├── LICENSE         ← MIT
└── .gitignore
```

**No dependencies. No build step. No package.json.** Just static assets.

## How the schema generation works

Everything happens in [`app.js`](./app.js):

1. Form values are collected on **Generate** click.
2. An object is assembled following the [Schema.org LocalBusiness spec](https://schema.org/LocalBusiness).
3. Empty fields are omitted (Google prefers valid, minimal JSON-LD over stuffed-with-nulls).
4. `JSON.stringify(schema, null, 2)` produces the raw JSON-LD.
5. It's wrapped in `<script type="application/ld+json">…</script>` for direct paste into your `<head>`.

The tool also runs a heuristic checklist and lists optional fields you haven't filled in yet.

## Validate the output

After pasting the `<script>` tag into your site:

1. Publish or preview the page.
2. Test with the free [Google Rich Results Test](https://search.google.com/test/rich-results).
3. Optional deeper check: [Schema.org Validator](https://validator.schema.org/).

## Related tools we built

- 🦊 **[GBP Audit + AI Visibility](https://addons.mozilla.org/en-US/firefox/addon/gbp-audit-ai-visibility/)** — Firefox extension that audits any Google Business Profile and measures how the business surfaces in ChatGPT / Gemini answers. Local PDF report included.

## Contributing

PRs welcome. Ideas that would make good additions:

- Add more Schema.org subtypes (e.g. `Physician`, `Dentist` sub-subtypes)
- Add multi-location support (loop the form N times)
- Add "Import from existing schema" — paste JSON-LD, prefill the form
- Add a dark theme toggle

Open an issue first if you're planning something big.

## License

[MIT](./LICENSE) — free for personal and commercial use. Attribution appreciated but not required.

## About Lucky Digitals

Local SEO agency helping small businesses rank higher on Google Maps and Search.
📧 support@luckydigitals.com · 🌐 [luckydigitals.com](https://luckydigitals.com) · 📞 [Contact](https://www.luckydigitals.com/contact-us/)

Built and maintained by **[Piyush Kumar Soni](https://github.com/piyushsoni-ai)**.

Find me on [GitHub](https://github.com/piyushsoni-ai) · [LinkedIn](https://www.linkedin.com/in/piyushkumarsoni/) · [dev.to](https://dev.to/piyush_kumar_soni) · [Hashnode](https://hashnode.com/@PiyushKumarSoni) · [Medium](https://piyushkrsoni.medium.com/) · [About.me](https://about.me/piyushkumarsoni)

---

⭐ **If this tool saved you time, a star on GitHub goes a long way.** Also feel free to share the [live demo link](https://huggingface.co/spaces/LuckyDigitals/local-business-schema) on X, LinkedIn, or wherever you're active.
