# Changelog

What changed on [mohamedsekkar.com](https://www.mohamedsekkar.com), newest first.
Each entry links to its pull request on GitHub.

## December 2026

### Doodle Studios, in progress · [#68](https://github.com/Mosugar/portfolio/pull/68)
- New featured project: the website of Doodle Studios, built from its 35-page PDF portfolio, with its case study, screenshots and share image, in FR, EN and AR (draft until the texts are reviewed).

### Foodle, update · [#67](https://github.com/Mosugar/portfolio/pull/67)
- Case study brought in line with the current preview: French and English, three service pages instead of the client case studies, per-language SEO, new next steps.
- New screenshots and share image, including the food photography page.

### Sky Services Maroc, update · [#66](https://github.com/Mosugar/portfolio/pull/66)
- Case study brought in line with the live site: client area removed, References page added, 256 tests, later feedback rounds.
- New screenshots and share image.

### CV Builder · [#65](https://github.com/Mosugar/portfolio/pull/65)
- New featured project: CV Builder, a free, open source CV builder made with Ali Yara, with its case study, screenshots and share image, in FR, EN and AR (draft until the texts are reviewed).
- Nexly moves from the featured cards to the other projects list; its case study stays online.
- The screenshot script can click and upload files before a shot; a share image can show its whole cover when cropping would cut text.

### Foodle, in progress · [#55](https://github.com/Mosugar/portfolio/pull/55)
- New featured project with an “In progress” badge, a preview link and a “Next steps” section instead of the result.
- Recur moves from the featured cards to the other projects list; its case study stays online.

### Sky Services Maroc · [#51](https://github.com/Mosugar/portfolio/pull/51), [#53](https://github.com/Mosugar/portfolio/pull/53)
- New featured project with its case study, screenshots and share image, in FR, EN and AR.
- Screenshots can carry a descriptive `alt` text, also used for `og:image:alt`.
- New optional “Project steps” section on case studies, first used for Sky Services Maroc.

### Lab — new pieces · [#49](https://github.com/Mosugar/portfolio/pull/49), [#50](https://github.com/Mosugar/portfolio/pull/50)
- Three new pieces: market night, the love bouquet and the Eiffel Tower.
- Each piece links to its own repository; small Instagram link at the top of `/lab`.

### Google Analytics with consent · [#47](https://github.com/Mosugar/portfolio/pull/47)
- Google Analytics 4, loaded only after the visitor clicks “Accept” in the new cookie banner (strict CNIL mode).
- Consent can be withdrawn at any time from the “Cookies” link in the footer.

### Lab · [#45](https://github.com/Mosugar/portfolio/pull/45)
- New `/lab` page: a grid of creative coding pieces, each with its own page (`/lab/:slug`), video, explanation and link to the code.
- First pieces: the rose and the black hole.
- Lab added to the navigation, in FR, EN and AR, with prerendered pages and their own share image.

### Dependencies · [#41](https://github.com/Mosugar/portfolio/pull/41)
- Minor and patch updates from Dependabot, including React 19.3, Tailwind CSS 4.3 and GSAP 3.15.

### SEO — structured data · [#40](https://github.com/Mosugar/portfolio/pull/40)
- `Person` and `WebSite` JSON-LD added to `index.html`, so search engines know who the site is about and link it to GitHub and LinkedIn.

### Arabic version · [#34](https://github.com/Mosugar/portfolio/pull/34), [#36](https://github.com/Mosugar/portfolio/pull/36), [#37](https://github.com/Mosugar/portfolio/pull/37)
- Third language: the whole interface and all 13 projects and case studies translated into Modern Standard Arabic.
- Right-to-left layout using logical CSS properties (start/end instead of left/right); arrows and directional icons flip in Arabic.
- Latin names, numbers and dates isolated with `<bdi>` so they read correctly inside Arabic text.
- IBM Plex Sans Arabic, self-hosted and loaded only when Arabic is selected, with adapted line height.
- One URL per language (`?lang=fr|en|ar`) with translated title, description, `og:locale` and `hreflang` tags.
- Any text not yet translated falls back to French.
- `npm run ar:review` generates `RELECTURE_ARABE.md` to proofread every Arabic string in one place.
- Shared button-style language switcher in the top bar, navigation and mobile menu.

## November 2026

### Top bar, Sugar and navigation fixes · [#32](https://github.com/Mosugar/portfolio/pull/32)
- Top bar gets a blurred background as soon as the page scrolls, and an FR/EN switcher on the first screen.
- Sugar is smaller on mobile and hides while scrolling.
- Navigation links stop sections right below the fixed bar.
- Public email changed to `contact@mohamedsekkar.com`.

### About becomes the first screen · [#30](https://github.com/Mosugar/portfolio/pull/30)
- The Hero is replaced by the About section: the name is now the main heading, the tagline the subtitle.
- Glass “Available for work-study” badge placed on the profile photo.
- Projects, resume and contact buttons under the intro text; the top bar is its own component.

### Code quality and performance · [#28](https://github.com/Mosugar/portfolio/pull/28)
- Email, photo and social links centralised in `src/data/profile.js`.
- Shared reveal animations and a `useMediaQuery` hook instead of resize listeners.
- Profile photo served resized and lazy-loaded; film grain drawn once instead of every frame.
- Navigation measures sections at most once per frame.

### Skills redesign · [#26](https://github.com/Mosugar/portfolio/pull/26)
- Skills section reorganised into 5 specialised groups.

### Repository tooling · [#7](https://github.com/Mosugar/portfolio/pull/7), [#9](https://github.com/Mosugar/portfolio/pull/9), [#11](https://github.com/Mosugar/portfolio/pull/11), [#13](https://github.com/Mosugar/portfolio/pull/13), [#17](https://github.com/Mosugar/portfolio/pull/17), [#24](https://github.com/Mosugar/portfolio/pull/24)
- GitHub Actions CI runs lint and build on every pull request.
- npm audit vulnerabilities fixed; Dependabot set up for npm and GitHub Actions.
- Dead code removed (ElectricBorder, GridDistortion, three.js).
- README rewritten with screenshots, CI badge and scripts; issue and pull request templates added.

### Small fixes · [#2](https://github.com/Mosugar/portfolio/pull/2), [#3](https://github.com/Mosugar/portfolio/pull/3), [#4](https://github.com/Mosugar/portfolio/pull/4), [#5](https://github.com/Mosugar/portfolio/pull/5)
- Journey section titled “My journey” with Education / Experience labels; freelance start date corrected to 2023.
- Real GitHub logo and visible hover effects on icons.

### Case studies redesign (23 Nov)
- One page per project at `/projets/:slug`: context, role, approach, UX choices, screenshots in browser and phone frames, previous/next project navigation.
- Tiny custom router (History API) with a Vercel fallback for direct links.
- Build step prerenders one HTML page per project with its own meta tags and Open Graph image, and adds it to the sitemap.
- The 3D carousel is replaced by a grid of featured projects plus a compact list of other projects, with an “In progress” badge.
- New projects and screenshots: Recur, Repère RH, Wardd Studio, Nexly, ElJamai Couture and more; ScoreLift removed.
- Project, sector and tool counts computed from the data instead of written by hand.
- Scripts to capture project screenshots (Playwright + WebP) and build 1200×630 social images.
- Sugar: no more blocking intro, bubble opens on click only, one-time hint on first visit, hidden over the projects grid.
- Self-hosted fonts instead of Google Fonts; better contrast on small labels and buttons.
- Chosen language remembered in the browser.

### Recruiter UX and accessibility (9–10 Nov)
- Skippable intro, case studies, Behance work merged into the projects.
- Sections code-split, unused dependencies and images dropped, all lint errors fixed.
- Styles moved to Tailwind.
- Keyboard access, focus styles and `prefers-reduced-motion` support.
- SEO fixes: correct domain, `hreflang` and social preview image.

### Redesign (7 Nov)
- New components, updated experience and about sections, custom cursor, responsive fixes for small screens.
- MIT License added ([#1](https://github.com/Mosugar/portfolio/pull/1)).

## July 2025
- First version of the portfolio.
