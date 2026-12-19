// Runs after `vite build`: writes dist/projets/<slug>/index.html for every project (and dist/lab/…/index.html
// for the Lab pages), a copy of the
// app shell with that project's title, description, canonical URL and Open Graph tags.
// Social crawlers (LinkedIn, WhatsApp, X…) don't run JavaScript, so they need these in the HTML.
// The French text is used, as it's the site's default language.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { projects } from '../src/data/projects.js';
import { labPieces, labTitle } from '../src/data/lab.js';
import translations from '../src/i18n/translations.js';

const SITE_URL = 'https://www.mohamedsekkar.com';
const shell = readFileSync('dist/index.html', 'utf8');

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Swap the content of one tag, and fail the build loudly if index.html no longer has it
const setTag = (html, pattern, replacement) => {
  if (!pattern.test(html)) throw new Error(`prerender: tag not found in dist/index.html: ${pattern}`);
  return html.replace(pattern, replacement);
};

// Write dist/<path>/index.html: the app shell with this page's title, description, canonical URL and share image
const writePage = (path, { title, description, image, imageAlt, imageSize = [1200, 630], type = 'article' }) => {
  const url = SITE_URL + path;
  title = escape(title);
  description = escape(description);

  let html = shell;
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  for (const name of ['title', 'description']) {
    html = setTag(html, new RegExp(`<meta name="${name}" content="[^"]*"`), `<meta name="${name}" content="${name === 'title' ? title : description}"`);
  }
  const og = { type, url, title, description, image, 'image:alt': escape(imageAlt), 'image:width': imageSize[0], 'image:height': imageSize[1] };
  for (const [key, value] of Object.entries(og)) {
    html = setTag(html, new RegExp(`<meta property="og:${key}" content="[^"]*"`), `<meta property="og:${key}" content="${value}"`);
  }
  for (const key of ['url', 'title', 'description', 'image', 'image:alt']) {
    html = setTag(html, new RegExp(`<meta property="twitter:${key}" content="[^"]*"`), `<meta property="twitter:${key}" content="${og[key]}"`);
  }
  html = setTag(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`);
  // The share images are JPEGs, not the home page's PNG
  html = html.replace('<meta property="og:image:type" content="image/png" />', '<meta property="og:image:type" content="image/jpeg" />');

  const dir = join('dist', path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
};

for (const project of projects) {
  writePage(`/projets/${project.slug}`, {
    title: `${project.name} — ${project.type.fr} | Mohamed Sekkar`,
    description: project.summary.fr,
    image: `${SITE_URL}/images/projets/${project.slug}/og.jpg`,
    imageAlt: project.cover.alt?.fr ?? `${project.name} — ${project.cover.label.fr}`,
  });
}

// Lab: the list page shares the first piece's poster; posters are portrait (1080×1920)
const { lab } = translations.fr;
const labPages = [
  {
    path: '/lab',
    title: lab.seoTitle,
    description: lab.seoDescription,
    image: SITE_URL + labPieces[0].poster,
    imageAlt: labTitle(labPieces[0], labPieces[0].title.fr),
    type: 'website',
  },
  ...labPieces.map((piece) => ({
    path: `/lab/${piece.slug}`,
    title: `${labTitle(piece, piece.title.fr)} | Lab · Mohamed Sekkar`,
    description: piece.line.fr,
    image: SITE_URL + piece.poster,
    imageAlt: labTitle(piece, piece.title.fr),
  })),
];
for (const { path, ...page } of labPages) writePage(path, { ...page, imageSize: [1080, 1920] });

// List the project pages in the sitemap copied from public/
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const today = new Date().toISOString().slice(0, 10);
const entries = [...projects.map((p) => `/projets/${p.slug}`), ...labPages.map((p) => p.path)]
  .map((path) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`)
  .join('');
writeFileSync('dist/sitemap.xml', setTag(sitemap, /<\/urlset>/, `${entries}</urlset>`));

console.log(`prerender: ${projects.length} pages projets et ${labPages.length} pages Lab générées et ajoutées au sitemap`);
