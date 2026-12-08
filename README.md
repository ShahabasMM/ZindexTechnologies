<div align="center">

<img src="public/assets/aistudio/zindexlogo_transparent.png" alt="Zindex Technologies" width="96" />

# `ZINDEX TECHNOLOGIES`

**Engineering what comes next.**

Custom software · Enterprise systems · AI automation · Zindex ERP

<br />

[![React](https://img.shields.io/badge/React-19-0B0E14?style=for-the-badge&logo=react&logoColor=80FB7F)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-0B0E14?style=for-the-badge&logo=typescript&logoColor=80FB7F)](https://www.typescriptlang.org)
[![Next.js](https://img.shields.io/badge/Next.js-16-0B0E14?style=for-the-badge&logo=nextdotjs&logoColor=80FB7F)](https://nextjs.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-0B0E14?style=for-the-badge&logo=tailwindcss&logoColor=80FB7F)](https://tailwindcss.com)
[![Resend](https://img.shields.io/badge/Resend-Email-0B0E14?style=for-the-badge&logo=resend&logoColor=80FB7F)](https://resend.com)

<br />

`A dark, mono-spaced, engineering-first website for Zindex Technologies.`

</div>

---

## `PREVIEW`

<div align="center">

<img src="docs/screenshots/home.png" alt="Zindex Technologies home page" width="100%" />

</div>

<br />

<div align="center">

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/services.png" alt="Services page" width="100%" />
      <sub><code>Services — capabilities accordion</code></sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/products.png" alt="Products page" width="100%" />
      <sub><code>Products — Zindex ERP showcase</code></sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <br />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/contact.png" alt="Contact page" width="100%" />
      <sub><code>Contact — enquiries</code></sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/book-demo.png" alt="Book a demo page" width="100%" />
      <sub><code>Book a demo — ERP sessions</code></sub>
    </td>
  </tr>
</table>

</div>

---

## `OVERVIEW`

Zindex Technologies builds software that holds up in production. This site is the public face of that work — a fast, accessible, dark-mode marketing site with a live product showcase and a backend that handles real enquiries.

- **Custom cursor** — a logo-tinted glass arrow, built as a static SVG so it stays crisp and instant.
- **Tactile buttons** — elevated CTAs that physically press into the page on hover and click.
- **Zindex ERP showcase** — a Studio Display mockup with a curved-glass screen, rendered in pure CSS.
- **Motion with restraint** — GSAP and Motion for reveals, spotlight canvases, and accordions; all honoring `prefers-reduced-motion`.
- **Working forms** — contact and demo requests are validated, persisted, and emailed through Resend.

---

## `STACK`

| Layer | Technology |
| :--- | :--- |
| `Framework` | Next.js 16 (App Router) |
| `UI` | React 19 |
| `Language` | TypeScript |
| `Styling` | Tailwind CSS 4 · IBM Plex Mono · Poppins |
| `Motion` | Motion (Framer Motion) · GSAP · Three.js |
| `Server` | Next.js Route Handlers (Node runtime) |
| `Email` | Resend API |
| `Build` | Next.js (Turbopack) |

---

## `GETTING STARTED`

**Prerequisites:** Node.js 20+ and npm.

```bash
# 1. Clone
git clone https://github.com/ShahabasMM/ZindexTechnologies.git
cd ZindexTechnologies

# 2. Install
npm install

# 3. Configure environment
cp .env.example .env.local
# then add your Resend key

# 4. Run
npm run dev
```

Open **http://localhost:3000**.

---

## `ENVIRONMENT`

| Variable | Required | Description |
| :--- | :---: | :--- |
| `resend_key` | For email | Resend API key. `RESEND_API_KEY` also works. |
| `ENQUIRY_TO_EMAIL` | No | Recipient(s) for form notifications. Defaults to `zindextechnology@gmail.com`. Comma-separate multiples. |
| `ENQUIRY_FROM_EMAIL` | No | Verified sender. Defaults to `onboarding@resend.dev` (testing only). |

> `.env.local` is git-ignored. Never commit real keys.

---

## `SCRIPTS`

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Start the Next.js dev server on `:3000` |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Type-check with `tsc --noEmit` |

---

## `STRUCTURE`

```text
.
├── public/
│   └── assets/            # logo, product film, cursor SVGs
├── docs/
│   └── screenshots/       # README previews
├── src/
│   ├── app/               # App Router pages, layout, metadata
│   │   ├── api/           # contact, demo, health route handlers
│   │   └── globals.css    # design tokens, cursor, button physics
│   ├── components/        # Navbar, buttons, showcase, visuals
│   ├── views/             # Home, Products, Services, Contact, Demo, Confirmation
│   ├── server/            # enquiry store, Resend client, email templates
│   └── utils/             # validation, calendar (.ics), confirmation helpers
├── next.config.ts
└── postcss.config.mjs
```

---

## `FORMS & EMAIL`

Both forms post to Next.js route handlers, which:

1. validates the payload and generates a reference ID (`ZDX-CON-…` / `ZDX-DEM-…`);
2. appends it to `.data/enquiries.json` (local, git-ignored);
3. sends a branded **cream + grid** HTML email via Resend, with a plain-text fallback;
4. sets **Reply-To** to the submitter so you can reply straight from your inbox.

Demo requests also get downloadable `.ics` and Google Calendar links on the confirmation screen.

---

## `DEPLOYMENT`

Deploy to Vercel (recommended) by importing the repository — no extra configuration is needed. For a Node host, run:

```bash
npm run build
npm run start
```

Set the environment variables from the table above on your host. For production email, verify your domain in Resend and point `ENQUIRY_FROM_EMAIL` at it — `onboarding@resend.dev` is for testing only. The `.data/` JSON store is local to the machine; use a database if you need enquiries persisted across serverless instances.

---

<div align="center">

<sub><code>© Zindex Technologies — Engineering what comes next.</code></sub>

</div>
