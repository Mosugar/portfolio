// Takes the project screenshots from the live sites and saves them as WebP
// in public/images/projets/<slug>/. Needs Playwright (dev dependency) and cwebp.
//
//   node scripts/capture.mjs              → every project
//   node scripts/capture.mjs repere-rh    → one or more projects by slug

import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, resize: [1280, 0] },
  mobile: { viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, resize: [750, 0] },
};

// path: page to open · section: CSS selector to scroll to (top of the page when omitted)
// prepare: async (page, { browser, tmp }) => … clicks or file uploads before the shot
// offset: space left above the section, 90px by default for sticky headers
// wait: ms to let intros, preloaders and scroll animations finish
// reducedMotion: 'reduce' stops autoplaying sliders from being caught mid-fade
const PROJECTS = {
  'repere-rh': {
    url: 'https://repererh.com',
    reducedMotion: 'reduce',
    shots: [
      { name: 'accueil', vp: 'desktop' },
      { name: 'accueil-mobile', vp: 'mobile' },
      { name: 'domaine', vp: 'desktop', path: '/formations/intelligence-artificielle' },
      { name: 'devis', vp: 'desktop', path: '/contact', section: '#devis' },
      { name: 'devis-mobile', vp: 'mobile', path: '/contact', section: '#devis' },
    ],
  },
  'sky-services-maroc': {
    url: 'https://skyservicesmaroc.com',
    reducedMotion: 'reduce',
    shots: [
      { name: 'accueil', vp: 'desktop' },
      { name: 'accueil-mobile', vp: 'mobile' },
      { name: 'offres', vp: 'desktop', path: '/services', section: '#offres-sms' },
      { name: 'references', vp: 'desktop', path: '/references' },
      { name: 'devis', vp: 'desktop', path: '/demander-un-devis', section: 'form' },
      { name: 'devis-mobile', vp: 'mobile', path: '/demander-un-devis', section: 'form' },
    ],
  },
  // Vercel address until the studio's own domain is connected.
  'doodle-studios': {
    url: 'https://doodle-studios.vercel.app',
    reducedMotion: 'reduce',
    shots: [
      { name: 'accueil', vp: 'desktop' },
      { name: 'accueil-mobile', vp: 'mobile' },
      { name: 'logofolio', vp: 'desktop', path: '/logofolio' },
      { name: 'branding', vp: 'desktop', path: '/branding', section: '#garean', offset: 0 },
      { name: 'reseaux-sociaux', vp: 'desktop', path: '/reseaux-sociaux' },
      { name: 'video', vp: 'desktop', path: '/video', section: '#evenements-salons', offset: 0 },
      { name: 'video-mobile', vp: 'mobile', path: '/video', section: '#evenements-salons', offset: 0 },
      {
        name: 'visionneuse',
        vp: 'desktop',
        path: '/logofolio',
        prepare: async (page) => {
          await page.getByRole('button', { name: /Matma/ }).first().click();
        },
      },
    ],
  },
  // Vercel preview while the site is being built.
  foodle: {
    url: 'https://foodle-website-eight.vercel.app',
    wait: 3000,
    reducedMotion: 'reduce',
    shots: [
      { name: 'accueil', vp: 'desktop' },
      { name: 'accueil-mobile', vp: 'mobile' },
      { name: 'services', vp: 'desktop', section: '#services h2', offset: 40 },
      { name: 'realisations', vp: 'desktop', path: '/work' },
      { name: 'photo-culinaire', vp: 'desktop', path: '/work/photo-culinaire' },
      { name: 'devis', vp: 'desktop', path: '/contact' },
      { name: 'devis-mobile', vp: 'mobile', path: '/contact', section: 'form' },
    ],
  },
  // warddstudio.ma is the Wardd Music studio's site (repo WARDD-V3). The Wardd Studio agency's
  // old site is offline, so its screenshots come from Behance instead (not captured here).
  'wardd-music': {
    url: 'https://warddstudio.ma',
    wait: 3000,
    reducedMotion: 'reduce',
    shots: [
      { name: 'accueil', vp: 'desktop' },
      { name: 'accueil-mobile', vp: 'mobile' },
      { name: 'reservation', vp: 'desktop', path: '/booking' },
      { name: 'arabe', vp: 'desktop', path: '/ar' },
      { name: 'sorties', vp: 'desktop', section: '#tracks' },
      { name: 'sorties-mobile', vp: 'mobile', section: '#tracks' },
      { name: 'clips', vp: 'desktop', section: '#clips' },
      { name: 'artistes', vp: 'desktop', section: '#artists' },
    ],
  },
  // The CV is always the site's own fictional example (Élise Garnier, companies marked "fictif"),
  // never a real person's. The import and check shots read a PDF downloaded from that example.
  'cv-builder': {
    url: 'https://cv-ats-gratuit.vercel.app',
    reducedMotion: 'reduce',
    shots: [
      { name: 'accueil', vp: 'desktop', path: '/fr' },
      { name: 'accueil-mobile', vp: 'mobile', path: '/fr' },
      {
        name: 'editeur',
        vp: 'desktop',
        path: '/fr/editor',
        prepare: async (page) => {
          await page.getByRole('button', { name: 'Passer' }).click();
          await page.getByRole('button', { name: 'Essayer avec un exemple' }).click();
          await page.getByRole('button', { name: /Expérience/ }).first().click();
          // Let the "Exemple chargé" toast go and the PDF preview render
          await page.waitForTimeout(6000);
        },
      },
      {
        name: 'import',
        vp: 'desktop',
        path: '/fr/editor',
        prepare: async (page, { browser, tmp }) => {
          await page.getByRole('button', { name: /Importer mon ancien CV/ }).click();
          await page.locator('input[type=file][accept*=pdf]').setInputFiles(await cvExamplePdf(browser, tmp));
          await page.getByRole('button', { name: /trier en champs/ }).click();
        },
      },
      {
        name: 'test-cv',
        vp: 'desktop',
        path: '/fr/tester-cv-ats',
        prepare: async (page, { browser, tmp }) => {
          await page.locator('input[type=file][accept*=pdf]').setInputFiles(await cvExamplePdf(browser, tmp));
          await page.getByText('Le texte, ligne par ligne').waitFor();
        },
      },
    ],
  },
  // Landing pages only: starting a chat asks for the camera, which a screenshot must never do
  nexly: {
    url: 'https://nexly.nexlychat.workers.dev',
    shots: [
      { name: 'accueil', vp: 'desktop', path: '/fr' },
      { name: 'accueil-mobile', vp: 'mobile', path: '/fr' },
      { name: 'fonctionnalites', vp: 'desktop', path: '/fr', section: '#features-title' },
      { name: 'securite', vp: 'desktop', path: '/fr/safety' },
      { name: 'arabe', vp: 'desktop', path: '/ar' },
    ],
  },
  'pristine-dental': {
    url: 'https://pristinedentalcenter.vercel.app',
    shots: [
      { name: 'accueil', vp: 'desktop' },
      { name: 'accueil-mobile', vp: 'mobile' },
      { name: 'soins', vp: 'desktop', section: '#services' },
    ],
  },
  'smiley-dentist': {
    url: 'https://smiley-dentist.vercel.app',
    shots: [
      { name: 'accueil', vp: 'desktop' },
      { name: 'accueil-mobile', vp: 'mobile' },
      { name: 'soins', vp: 'desktop', section: '#services' },
      { name: 'equipe', vp: 'desktop', section: '#team' },
      { name: 'faq', vp: 'desktop', section: '#faq' },
    ],
  },
  // UI/UX design project: the live site is shown next to the Figma mockups (those come from Behance)
  tirryaq: {
    url: 'https://www.tirryaq.com',
    wait: 3500,
    shots: [
      { name: 'accueil', vp: 'desktop' },
      { name: 'accueil-mobile', vp: 'mobile' },
    ],
  },
  'tl-global': {
    url: 'https://toufaiq.vercel.app',
    shots: [
      { name: 'accueil', vp: 'desktop' },
      { name: 'accueil-mobile', vp: 'mobile' },
      { name: 'realisations', vp: 'desktop', section: '#projects' },
    ],
  },
  'csba-law-firm': {
    url: 'https://lawyer-sulaiman.vercel.app',
    shots: [
      { name: 'accueil', vp: 'desktop' },
      { name: 'accueil-mobile', vp: 'mobile' },
      { name: 'services', vp: 'desktop', section: '#services' },
    ],
  },
  'gourmet-grove': {
    url: 'https://gourmet-grove.vercel.app',
    wait: 9000,
    shots: [
      // The first screen is a full-bleed video; the restaurant's name sits right below it
      { name: 'accueil', vp: 'desktop', section: 'h1' },
      { name: 'accueil-mobile', vp: 'mobile', section: 'h1' },
      { name: 'menu', vp: 'desktop', path: '/menu' },
      { name: 'galerie', vp: 'desktop', section: '#gallery' },
    ],
  },
  'stretched-web': {
    url: 'https://stretched-web.vercel.app',
    wait: 9000,
    shots: [
      { name: 'accueil', vp: 'desktop' },
      { name: 'accueil-mobile', vp: 'mobile' },
      { name: 'realisations', vp: 'desktop', path: '/work' },
      { name: 'photo-culinaire', vp: 'desktop', path: '/work/photo-culinaire' },
      { name: 'services', vp: 'desktop', path: '/services' },
    ],
  },
};

// Scroll through the whole page so lazy images and scroll-triggered reveals have run
const warmUp = async (page) => {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
};

// Close cookie banners the way a visitor who declines would
const dismissBanners = async (page) => {
  const decline = page.getByRole('button', { name: /^(refuser|tout refuser|decline|reject)$/i }).first();
  if (await decline.isVisible().catch(() => false)) await decline.click();
};

// CV Builder: download the PDF of its fictional example CV once, to feed the import and check pages
let cvPdf;
const cvExamplePdf = async (browser, tmp) => {
  if (cvPdf) return cvPdf;
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  await page.goto('https://cv-ats-gratuit.vercel.app/fr/editor', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Passer' }).click();
  await page.getByRole('button', { name: 'Essayer avec un exemple' }).click();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: /Télécharger le PDF/ }).click();
  // The example's fields are still unreplaced, so the site asks before downloading
  await page.getByRole('button', { name: 'Télécharger quand même' }).click();
  cvPdf = join(tmp, 'cv-exemple.pdf');
  await (await download).saveAs(cvPdf);
  await context.close();
  return cvPdf;
};

const capture = async (browser, slug, { url, wait = 2500, reducedMotion = 'no-preference', shots }) => {
  const outDir = join('public/images/projets', slug);
  mkdirSync(outDir, { recursive: true });
  const tmp = mkdtempSync(join(tmpdir(), 'capture-'));

  for (const shot of shots) {
    const { resize, ...options } = VIEWPORTS[shot.vp];
    const context = await browser.newContext({ ...options, reducedMotion });
    const page = await context.newPage();
    await page.goto(url + (shot.path ?? ''), { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(wait);
    await dismissBanners(page);
    await warmUp(page);
    if (shot.prepare) await shot.prepare(page, { browser, tmp });
    if (shot.section) {
      // Land just above the section so a sticky header doesn't cover its title
      await page.locator(shot.section).first().evaluate((el, offset) => {
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - offset);
      }, shot.offset ?? 90);
    }
    await page.waitForTimeout(1500);

    const png = join(tmp, `${shot.name}.png`);
    await page.screenshot({ path: png });
    const webp = join(outDir, `${shot.name}.webp`);
    execFileSync('cwebp', ['-quiet', '-q', '78', '-m', '6', '-resize', ...resize.map(String), png, '-o', webp]);
    console.log(`✓ ${webp}`);
    await context.close();
  }
  rmSync(tmp, { recursive: true, force: true });
};

const slugs = process.argv.slice(2);
const browser = await chromium.launch();
for (const [slug, project] of Object.entries(PROJECTS)) {
  if (slugs.length && !slugs.includes(slug)) continue;
  await capture(browser, slug, project);
}
await browser.close();
