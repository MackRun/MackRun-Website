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
| `/athletes-coaches-patients/` | `athletes-coaches-patients/index.html` | For Athletes, Coaches and Patients · Desktop   |
| `/pod/`       | `pod/index.html`       | The pod · Desktop                   |
| `/contact/`   | `contact/index.html`   | Contact · Desktop                   |

`athletes.html` and `athletes/index.html` are kept only as redirects to `/athletes-coaches-patients/` so old links keep working.

## Structure

```
assets/
  css/site.css     shared tokens, header, menu, buttons, cards, footer, mobile rules
  css/<page>.css   page-specific styles
  js/site.js       mobile menu + FAQ accordions
  img/             renders and logo exported from Figma
```

## Before going live

- **Contact form:** see "Contact form" below — set `RESEND_API_KEY` in Vercel before launch.
- **Renders:** `assets/img/*.jpg` are 1920×1080 exports (JPEG, quality 82). To replace one, keep the
  same file name; images are shown uncropped at their own aspect ratio.
- **On-body photo:** `assets/img/pod-ankle.jpg` is a placeholder render until a real photo exists.
- **Spec wording** on `/pod/` (~56 h battery, sync, wear detection) still needs a team check (per Figma notes).
- Product features and movement metrics are described as concepts under development, not validated
  clinical or performance outputs.

## Contact form

`contact/` posts to a Vercel serverless function, `api/contact.js`, which emails each message
through [Resend](https://resend.com). Replies go straight to the sender (the email uses `reply_to`).

Setup, once:

1. Create a Resend account and add the domain **mackrun.tech** (Resend → Domains). Add the DNS records
   it shows at your domain registrar and wait for it to verify.
2. Create an API key (Resend → API Keys, "Sending access").
3. In Vercel → this project → Settings → Environment Variables, add:

   | Name             | Value                                         | Required |
   |------------------|-----------------------------------------------|----------|
   | `RESEND_API_KEY` | the key from step 2                           | yes      |
   | `CONTACT_TO`     | inbox for messages (default `mayur.srinivas@mackrun.tech`) | no |
   | `CONTACT_FROM`   | sender, on the verified domain (default `MackRun website <website@mackrun.tech>`) | no |

4. Redeploy (or push a commit) so the function picks up the variables.

Testing locally: the plain `python3 -m http.server` has no `/api` route, so the form shows a note instead
of sending. To test sending, install the Vercel CLI and run `npx vercel dev` with the variables in a
local `.env` file (never commit it).
