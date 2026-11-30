// Writes RELECTURE_ARABE.md: every Arabic text of the site next to its French original, for review by a
// native speaker. Generated from src/i18n/translations.js and src/data/projects.js, so it always matches the site.
// Run: npm run ar:review

import { writeFileSync } from 'node:fs';
import translations from '../src/i18n/translations.js';
import { projects } from '../src/data/projects.js';

const OUT = 'RELECTURE_ARABE.md';

// Keep the text readable in Markdown: show HTML tags as text, no line breaks
const clean = (s) => String(s).replace(/</g, '&lt;').replace(/\n/g, ' ');

const entries = []; // { section, key, fr, ar }

// Interface: walk the French texts and pick the Arabic one at the same place (arrays by position)
const walkUi = (fr, ar, path) => {
  if (typeof fr === 'string') {
    entries.push({ section: `Interface · ${path.split('.')[0]}`, key: path, fr, ar });
  } else if (Array.isArray(fr)) {
    fr.forEach((item, i) => walkUi(item, ar?.[i], `${path}[${i}]`));
  } else if (fr && typeof fr === 'object') {
    for (const [k, v] of Object.entries(fr)) walkUi(v, ar?.[k], path ? `${path}.${k}` : k);
  }
};
walkUi(translations.fr, translations.ar, '');

// Projects: every { fr, en, ar } text, in display order
const walkProject = (value, path, section) => {
  if (Array.isArray(value)) return value.forEach((v, i) => walkProject(v, `${path}[${i}]`, section));
  if (!value || typeof value !== 'object') return;
  if ('fr' in value && 'en' in value) {
    const frs = [].concat(value.fr);
    const ars = [].concat(value.ar);
    frs.forEach((fr, i) => entries.push({ section, key: frs.length > 1 ? `${path}[${i}]` : path, fr, ar: ars[i] }));
    return;
  }
  for (const [k, v] of Object.entries(value)) walkProject(v, path ? `${path}.${k}` : k, section);
};
for (const project of projects) walkProject(project, '', `Projet · ${project.name}`);

// Only texts: ids, slugs, URLs and flags in translations aren't shown to the visitor as words
const texts = entries.filter(({ fr }) => /\p{L}/u.test(fr) && fr !== 'education' && fr !== 'experience' && !/^(current|completed|previous|https?:)/.test(fr));
// Without an Arabic text, the site shows the French one: here only company and technology names, kept in Latin script
const kept = [...new Set(texts.filter(({ ar }) => !ar).map(({ fr }) => fr))];
const translated = texts.filter(({ ar }) => ar);

const sections = [...new Set(texts.map((e) => e.section))];
const lines = [
  '# Relecture de la version arabe',
  '',
  `Fichier généré par \`npm run ar:review\` à partir du code : ${translated.length} textes en arabe. Corrige l'arabe directement dans ce fichier`,
  "(ou dans le code) et je reporte les corrections. Le français est là pour le contexte, il n'est pas à relire.",
  '',
  '## Choix de traduction à valider',
  '',
  '- **Registre** : arabe standard moderne (فصحى), ton professionnel, pas de darija.',
  '- **Alternance** → « تكوين بالتناوب » (terme courant au Maghreb). Alternative plus orientale : « برنامج دراسة وعمل ».',
  "- **Noms techniques et marques en caractères latins** : React, Laravel, Full-Stack, Wardd Studios, SCHOLIA, CDA…",
  '- **Mon nom reste en latin** (« Mohamed Sekkar. ») dans le titre et le SEO. Dis-moi si tu préfères « محمد سكّار » en arabe.',
  '- **Chiffres occidentaux** (0-9) partout, y compris dans les dates.',
  "- **Mois** : يناير، فبراير… (forme du Moyen-Orient). Au Maghreb on dirait plutôt يناير، فبراير، مارس، أبريل، ماي، يونيو، يوليوز، غشت، شتنبر، أكتوبر، نونبر، دجنبر.",
  '- **Lieux** : الدار البيضاء، الرباط، القنيطرة، باريس، إيل دو فرانس ; Thiais est laissé en latin.',
  '- **« ENSA Kénitra »** devient « ENSA القنيطرة ».',
  "- **Accords** : « {n} مشروعًا منجزًا » et « {tools} أداة » sont corrects pour 11 à 99 (13 projets, 23 outils aujourd'hui). À revoir si le nombre passe sous 11.",
  '- **Termes empruntés** : ميكساج، ماسترينغ (mixage, mastering), الموشن (motion design).',
  '',
];
if (kept.length) {
  lines.push('## Gardés en caractères latins (repris du français)', '', kept.map(clean).join(' · '), '');
}
for (const section of sections.filter((sec) => translated.some((x) => x.section === sec))) {
  lines.push(`## ${section}`, '');
  for (const e of translated.filter((x) => x.section === section)) {
    lines.push(`### \`${e.key}\``, '', `- FR : ${clean(e.fr)}`, `- AR : <span dir="rtl">${clean(e.ar ?? '—')}</span>`, '');
  }
}
writeFileSync(OUT, lines.join('\n'));
console.log(`${OUT}: ${translated.length} textes en arabe, ${kept.length} noms gardés en latin`);
