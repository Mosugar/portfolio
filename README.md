<div align="center">

# Mohamed Sekkar — Portfolio

**Full Stack Developer · Java / Spring Boot · React / React Native · Laravel**

[![Live site](https://img.shields.io/badge/Live-mohamedsekkar.com-8B5CF6?style=for-the-badge)](https://www.mohamedsekkar.com)
[![CI](https://img.shields.io/github/actions/workflow/status/Mosugar/portfolio/ci.yml?branch=main&style=for-the-badge&label=CI)](https://github.com/Mosugar/portfolio/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

<img src="docs/preview-home.webp" alt="Portfolio home page" width="100%" />

</div>

---

## About

My personal portfolio, where I present my experience, my skills and the projects I've built.
I'm currently studying for the **Concepteur Développeur d'Applications** professional title (Bac+3) at SCHOLIA and looking for a **12-month work-study position (alternance)** in Île-de-France.

👉 **Live:** [www.mohamedsekkar.com](https://www.mohamedsekkar.com)

## Features

- **Sections:** Home, About, Skills, Journey (education & experience), Resume, Projects, Contact
- **Case studies** — one page per project (`/projets/:slug`): context, role, approach, UX choices, screenshots, links to the live site and the code, plus an optional steps section and an “In progress” badge for unfinished projects
- **Lab** — creative coding pieces (`/lab`), each with a video, a short explanation and a link to its code
- **Sugar, the guide** — a small robot that offers an optional guided tour of the page
- **FR / EN / AR** — full content translated, Arabic in right-to-left, one URL per language (`?lang=`), language remembered per visitor, no library
- **Interactive details** — physics-driven folder (Matter.js), spotlight cards, holographic profile card, custom cursor, bubble sounds on skill hover (Web Audio API)
- **Contact form** via Formspree, and the resume available to download
- **SEO** — prerendered HTML per project with its own Open Graph image, sitemap, JSON-LD structured data
- **Analytics** — Google Analytics 4, loaded only after consent in the cookie banner, consent can be withdrawn from the footer
- **Accessibility** — keyboard focus styles, skip link, `prefers-reduced-motion` respected, labelled icon links
- **Responsive** — checked at 375 px and 1440 px

<img src="docs/preview-case-study.webp" alt="Case study page for the Recur project" width="100%" />

## Tech stack

| Category | Library / Tool |
|---|---|
| Framework | React 19 |
| Build tool | Vite 7 |
| Language | JavaScript (JSX) |
| Styling | Tailwind CSS 4, CSS Modules |
| Animations | Framer Motion, GSAP + ScrollTrigger |
| Physics | Matter.js |
| Icons | Lucide React |
| Forms | Formspree (`@formspree/react`) |
| Routing | Tiny custom router (History API) |
| i18n | React Context — custom, FR / EN / AR |
| Tooling | ESLint, Playwright (screenshots), GitHub Actions, Dependabot |
| Hosting | Vercel |

## Getting started

Requirements: Node.js 22 or later.

```bash
git clone https://github.com/Mosugar/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

To turn on Google Analytics locally, copy `.env.example` to `.env` and set `VITE_GA_ID`. Left empty, analytics stays off.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm run build` | Production build, then `scripts/prerender.mjs` writes one HTML page per project (with its meta tags) and updates the sitemap |
| `npm run preview` | Serves the production build locally |
| `npm run ar:review` | Writes `RELECTURE_ARABE.md` with every Arabic string, to proofread them in one place |
| `node scripts/capture.mjs [slug…]` | Takes the project screenshots from the live sites (WebP, needs `cwebp`) |
| `node scripts/og-images.mjs` | Builds each project's 1200×630 social preview image |

Every pull request runs lint and build in GitHub Actions and gets a Vercel preview.

## Changelog

The history of updates to the site is in [CHANGELOG.md](CHANGELOG.md).

## Project structure

```
src/
  components/   # Page sections and reusable components
  context/      # Language context
  data/         # Projects, Lab pieces, skills and computed stats (single source of truth)
  hooks/        # Custom hooks
  i18n/         # FR / EN / AR translations
  lib/          # Analytics and shared animation settings
  pages/        # Case study, Lab and Lab piece pages
  router/       # Minimal client-side router
  styles/       # Global and component styles
scripts/        # Prerender, screenshots, social images and Arabic review
public/         # Static assets (fonts, images, resume)
docs/           # README screenshots
```

## Contact

- Portfolio: [mohamedsekkar.com](https://www.mohamedsekkar.com)
- LinkedIn: [linkedin.com/in/mohamedsekkar](https://linkedin.com/in/mohamedsekkar)
- Behance: [behance.net/mohamed_sekkar](https://www.behance.net/mohamed_sekkar)
- Email: contact@mohamedsekkar.com

---

© Mohamed Sekkar. The code is visible for reference. Personal content (photos, resume, texts and design) may not be reused without permission.
