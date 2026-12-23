# CalleNomad (callenomad.com)

Practical street Spanish for digital nomads and remote workers in Colombia and Latin America. 1-on-1 coaching by Ben Chiverton-Hunt, taught from Barranquilla. Static site on GitHub Pages.

## Offer ladder

| Offer | Price | Where |
| --- | --- | --- |
| Street Survival Quiz + 30-word Nomad Street Guide (PDF) | Free | `/quiz/` |
| Colombia price checker and landlord WhatsApp translator | Free | `/tools/` |
| Anti-Gringo Tax Audio & Script Vault (Notion) | $19 USD, credited in full against coaching | Stripe |
| Free 20-minute Fluency Audit (Zoom) | Free | cal.com/callenomad/20min |
| The Quick Start: Arrival Basics | $109 USD, 2 weeks, 3 sessions | Cal.com + Stripe |
| The Street Smart Bootcamp | $279 USD, 6 weeks, 6 sessions | Cal.com + Stripe |
| The Complete Insider | $949 USD, 12 weeks, 24 sessions | Cal.com + Stripe |
| Friends & Family packs (private, noindex) | £100 / £220 | `/friends/` |

Every session follows the 50-minute 10-20-15-5 method: 10 min street glue, 20 min roleplay, 15 min listening and accent tuning, 5 min street mission.

Contact: info@callenomad.com · Instagram @calle.nomad · WhatsApp +57 350 217 6541

## Site map

| Path | What it is |
| --- | --- |
| `index.html` | Homepage (single file, inline CSS and JS) |
| `english/` | Professional English coaching page: interview and business English. Leads arrive by WhatsApp or email |
| `quiz/` | 60-second diagnostic; the email step is optional and posts to the Cloudflare Worker in `callenomad-automations/` only with consent |
| `tools/` | Price checker and landlord translator (`data.json` holds prices and templates) |
| `survival/` | Survival playbooks, generated from `data/survival_playbooks.json` |
| `friends/` | Private Friends & Family rate page |
| `go/<channel>/` | Tracking redirects: event, linkedin, x, tandem, podcast, newsletter, workshop, instagram |
| `privacy/`, `cookies/`, `terms/`, `refunds/` | Policy pages. Update the date at the top when you change one |
| `404.html` | Shown by GitHub Pages when an address doesn't exist |
| `assets/` | Shared styles, self-hosted fonts, images and the analytics loader |
| `marketing/` | Lead magnet, email sequences, one-pager, Make.com nurture setup |
| `archive/` | Old homepage versions, logo exploration, unused legacy files (blocked in robots.txt) |

## Tracking and privacy

- Cloudflare Web Analytics loads through `assets/analytics.js` on every public page. It sets no cookies. It stays off for visitors who opt out on `/cookies/` or whose browser sends Do Not Track or Global Privacy Control.
- It does not record query strings, so each channel has its own `/go/<channel>/` path.
- The site stores nothing about where a visitor came from, and the quiz sends no source with a lead.
- Fonts are served from `assets/fonts/`, so no request goes to Google.
- Before you add a tracker, an embed or a new form field, update `/privacy/` and `/cookies/`, and check whether it needs a consent banner.
- If the consent wording on the quiz changes, change `CONSENT_VERSION` in `quiz/index.html` too.

## Claims

- Don't publish savings figures, reviews or results without evidence on file.
- The audio clips use a computer-generated voice. When real recordings replace them, search the repo for "computer-generated" and update the wording, including `terms/index.html`.

## Rebuilding the survival playbooks

Edit `data/survival_playbooks.json` or the files in `templates/`, then run:

```bash
python3 scripts/build_survival_pages.py   # regenerates survival/, sitemap.xml and robots.txt
python3 scripts/test_survival_pages.py    # checks the output
```

## Brand

Terracotta `#D94E36` for the logo and decoration, `#B83A24` for text and buttons (readable contrast), charcoal `#1E2229`, cream `#FCFBFA`; Outfit for headings, Inter for body text; logo mark in `logo-mark.svg`. Use the same tokens on any new page.

## Running locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

© 2026 CalleNomad.com. All rights reserved.
