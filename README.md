# MackRun website — v2 redesign

Static HTML/CSS site built from the Figma file **"MackRun — Website Redesign" → page "v2 · Multi-page with renders"**.
No build step, no dependencies.

## Run it locally

You need any static file server. Python 3 is already installed on macOS and most Linux machines:

```bash
git clone https://github.com/mayursrinivas18/MackRun-Website.git
cd MackRun-Website
git checkout feature/figma-redesign
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

Alternatives: `npx serve .` (Node) or the VS Code "Live Server" extension.

> Use a server rather than double-clicking `index.html`: the pages link to folders
> (`clinics/`, `pod/` …), which only resolve to `index.html` when served.

To check the mobile layout, open the browser dev tools and switch to a phone-sized viewport
(the Figma mobile frames are 390px wide). Below 900px the nav collapses into the menu button.

## Pages

| URL           | File                   | Figma frame                         |
|---------------|------------------------|-------------------------------------|
| `/`           | `index.html`           | Home · Desktop / Home · Mobile      |
| `/clinics/`   | `clinics/index.html`   | For clinics · Desktop               |
| `/athletes/`  | `athletes/index.html`  | For patients & athletes · Desktop   |
| `/pod/`       | `pod/index.html`       | The pod · Desktop                   |
| `/contact/`   | `contact/index.html`   | Contact · Desktop                   |

`athletes.html` is kept only as a redirect to `/athletes/` so old links keep working.

## Structure

```
assets/
  css/site.css     shared tokens, header, menu, buttons, cards, footer, mobile rules
  css/<page>.css   page-specific styles
  js/site.js       mobile menu + FAQ accordions
  img/             renders and logo exported from Figma
```

## Before going live

- **Contact form:** replace `YOUR_FORM_ID` in `contact/index.html` with the real Formspree form ID.
- **Renders:** the images embedded in the Figma file are 512×288, so they look soft on large/retina
  screens. Drop higher-resolution versions into `assets/img/` with the same file names.
- **On-body photo:** `assets/img/pod-ankle.png` is a placeholder render until a real photo exists.
- **Spec wording** on `/pod/` (~56 h battery, sync, wear detection) still needs a team check (per Figma notes).
- Product features and movement metrics are described as concepts under development, not validated
  clinical or performance outputs.
