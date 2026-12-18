# Seven Hills View — Website

The public website for **Seven Hills View LLC** (Phoenix, Arizona) —
AI services for small businesses: Google Review Engine, Google profile &
Maps optimization, AI visibility, AI front desk, websites and automation.

Live domain: **sevenhillsview.com** (once DNS is pointed at GitHub Pages —
see "Going live" below).

## Tech

Plain static **HTML + CSS + JavaScript**. No framework, no build step, no
dependencies. Any modern editor — human or AI — can change the site by
editing the files directly and opening `index.html` in a browser.

## File map

```
.
├── index.html                  # The whole page (semantic HTML5, sections commented)
├── CNAME                       # Custom domain for GitHub Pages: sevenhillsview.com
├── assets/
│   ├── css/
│   │   └── styles.css          # All styles. Tokens in :root; grouped by page section
│   ├── js/
│   │   └── main.js             # Contact form, Revenue Leak Calculator, legal-box opener
│   └── images/                 # All images as real files (no base64 blobs)
│       ├── hero-sunrise-hill.webp
│       ├── cast-group.png
│       ├── character-owner.png
│       ├── character-customer.png
│       ├── character-electrician.png
│       ├── story-hills.webp
│       ├── story-hilltop.webp
│       └── logo.png
└── .github/
    └── workflows/
        └── deploy.yml          # GitHub Pages deploy, gated by the production environment
```

## Editing the site

- **Copy / content:** edit `index.html`. Major sections are marked with
  HTML comments (`<!-- PRICING -->`, `<!-- CONTACT -->`, ...). Keep the
  semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and
  the existing class names.
- **Design:** edit `assets/css/styles.css`. Colors, fonts and radii are
  CSS custom properties in `:root` at the top of the file — change them
  there, not rule by rule.
- **Behavior:** edit `assets/js/main.js` (contact form handling, the
  Revenue Leak Calculator math, and opening policy `<details>` boxes from
  footer links).
- **Images:** drop the file in `assets/images/` and reference it with a
  relative path, e.g. `<img src="assets/images/logo.png" alt="...">`.
  Always include meaningful `alt` text.
- **Preview locally:** open `index.html` in a browser, or run
  `python3 -m http.server` in this folder and visit `http://localhost:8000`.

## Deployment

Deployment is automatic via GitHub Actions (`.github/workflows/deploy.yml`):

1. Merge (or push) to the **`main`** branch. A manual run is also possible
   from the Actions tab ("Run workflow").
2. The workflow packages the repo as a Pages artifact.
3. The deploy job runs in the **`production` environment**. If required
   reviewers are configured for that environment (repo **Settings →
   Environments → production → Required reviewers**), the run pauses until
   a reviewer approves it — nothing goes live without that approval.
4. On approval, GitHub Pages publishes the site to **sevenhillsview.com**.

One-time GitHub setup:

- **Settings → Pages → Source:** "GitHub Actions".
- **Settings → Pages → Custom domain:** `sevenhillsview.com` (matches the
  `CNAME` file in this repo).
- **Settings → Environments → production:** add the required reviewer(s)
  who approve each deployment.

## Going live — DNS at Namecheap

The domain is registered at Namecheap and email runs on Purelymail
(MX/SPF/DKIM records already exist — **do not delete them**). When the
site is ready to go live on GitHub Pages, add these DNS records at
Namecheap:

- **Apex (`@`) A records** pointing to GitHub Pages:
  `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- **`www` CNAME record** pointing to `<github-username>.github.io`

After DNS propagates, enable "Enforce HTTPS" under Settings → Pages.

> Note: until those records are added, pushing this repo deploys to the
> default `*.github.io` URL only — the custom domain stays untouched.
