# Revue des études de cas

Ce fichier liste, projet par projet, ce que Claude a **déduit** en rédigeant `src/data/projects.js`, et ce que tu dois vérifier.
Quand un projet est validé, passe son `draft` à `false` et supprime sa section ici.

Règle suivie : aucun chiffre, statistique, résultat business ou témoignage inventé. Les résultats se limitent à « Site en ligne » quand rien d'autre n'est vérifiable.

Sources utilisées : les sites en ligne (pages, sections, balises, langue, responsive à 375 px), tes projets Behance, et le code quand il était accessible (repos `hiba`, `toufaiq`, `WARDD-V3`, `Stretched_web`, `STRETCHEDLAST`, `nexly`, `dentist`).

## Statut de chaque projet (confirmé par toi le 24/11/2026)

| Statut | Projets | Dans le portfolio |
|---|---|---|
| Mes entités Wardd (cofondateur) | **Wardd Music** (projet phare) : le studio de musique (warddstudio.ma, repo `WARDD-V3`), validé. **Wardd Studio** (autres projets) : l'agence de marketing 360° (ancien warddstudio.com, hors ligne, visible sur Behance) | Pas de champ client. Secteurs « Musique » et « Marketing & communication » |
| Réalisé avec Wardd Studios | ElJamai Couture | « Réalisé avec Wardd Studios » dans le rôle |
| Clients freelance (2021 – aujourd'hui) | Repère RH, Sky Services Maroc, CSBA Law Firm, Smiley Dentist, Gourmet & Grove, Tirryaq (UI/UX design, validé) | « Projet freelance » dans le rôle, champ « Client » affiché. Le parcours cite ces projets |
| Employeur | Stretched Web (poste de Développeur Frontend) | Pas de secteur |
| Projet client en cours | Foodle (agence social media pour restaurants, aperçu Vercel) | Badge « En cours », lien « Voir l'aperçu », « Prochaines étapes » à la place du résultat. Écrit « Projet client » : à passer en « Freelance » si c'est le cas |
| Projets personnels | Recur, Nexly, CV Builder (open source, avec Ali Yara) | « Projet personnel », pas de secteur. CV Builder : « Projet personnel open source, avec Ali Yara » |
| Projets d'apprentissage | Pristine Dental, TL Global | Type « Projet personnel · Apprentissage », pas de champ client, aucun formulaire ni prise de rendez-vous présentés, pas de secteur |

Chiffres calculés : **17 projets réalisés**, **8 secteurs couverts** (formation et recrutement, marketing et communication, mode, musique, juridique, santé, restauration, livres).

---

## ⚠️ À savoir avant tout

- **Années d'expérience** : ton parcours fait maintenant démarrer le freelance en 2021, mais le site affiche toujours « 3+ ans » (stat d'À propos, Hero du CV, visite de Sugar, balises SEO). Faut-il passer à « 5+ ans » ? Je n'y ai pas touché.
- **Smiley Dentist (client) : le formulaire « استشرنا » n'envoie rien.** Dans le code (`components/Contact.jsx`, repo `dentist`) comme en ligne : `<form action="">` sans gestionnaire d'envoi, et les champs nom et téléphone n'ont pas d'attribut `name`. Un envoi recharge simplement la page. Vérifié sans soumettre le formulaire. Le cabinet perd peut-être des demandes. Le portfolio ne présente pas ce formulaire.
- **CSBA Law Firm (client) : le formulaire de rendez-vous n'envoie rien non plus**, avec le même code. Le portfolio ne le présente plus.
- **Formulaires de Pristine Dental et TL Global** : ils n'envoient rien non plus (`alert` / délai simulé). Ce sont des projets d'apprentissage, et le portfolio n'en parle pas.
- **Pristine Dental (projet d'apprentissage)** : le site en ligne affiche un vrai nom de praticienne (« Dr. Hiba Guelida »), un numéro de téléphone et le titre « Dentiste Kenitra ». Un patient pourrait le prendre pour le site officiel d'un cabinet. Faut-il ajouter une mention « projet de démonstration » ou retirer ces informations ? Le site a aussi des erreurs React d'hydratation dans la console (#418, #423, #425).
- **Stretched Web** : la page `/work` de l'agence présente **Lawyer Sulaiman (CSBA), Smiley et Gourmet Grove** parmi ses réalisations, alors que ce sont tes projets freelance. Un recruteur qui visite les deux sites pourrait s'interroger. L'exemple `/work/smiley` a été retiré de l'étude de cas Stretched Web.

---

## Projets non brouillons (textes à toi, déjà validés)

Seuls les **résumés en 1 phrase** (`summary`) et les **types** (`type`) ont été écrits par Claude. Les traductions anglaises de Repère RH aussi.

- **Repère RH** : vérifier la traduction anglaise. « Contexte et besoin » a été reformulé à partir de ton résumé.
- **ElJamai Couture** : rôle « Réalisé avec Wardd Studios, l'agence de marketing 360° que j'ai cofondée, avec Ali Yara ». Les captures viennent de ton projet Behance (le site est hors ligne). On y voit aussi une version arabe, une connexion Google / Apple et des filtres taille / prix : à ajouter à « Ce que j'ai construit » si c'est toi qui les as faits.
- **Recur** : `recur-api` est ajouté en 2ᵉ bouton « Code », mais l'étude de cas dit « 100 % hors ligne, sans compte ». À expliquer en une phrase (à quoi sert l'API ?) ou à retirer.

---

## Wardd Studio · l'agence (autres projets, brouillon)

| Point | Ce que j'ai écrit | Source / à vérifier |
|---|---|---|
| Ce que c'est | L'ancien site de l'agence de marketing 360° (warddstudio.com) | Ta consigne. Site hors ligne : lien « Voir sur Behance », pas de bouton « Voir le site » |
| Année | 2024 – 2025 | **Supposée** : ta période à l'agence. Le projet Behance est publié le 17/06/2025 |
| Rôle | Cofondateur & Responsable Développement | Ta consigne. **Qu'as-tu fait sur ce site précisément** (design, développement, tout) ? |
| Stack | React, HTML/CSS, SQL, Figma | Outils déclarés sur ton projet Behance. Le code n'est dans aucun de tes repos (`warddvisuals` est un modèle de tableau de bord admin, `warddprivate` est vide) |
| Contexte | Présenter les services de l'agence aux entreprises (clips, événements, design, développement web et mobile, coaching et contenu réseaux sociaux) et faire réserver un appel | Ta liste de services + le bouton « Book a call » visible sur la capture |
| Fonctionnalités | Accueil vidéo, présentation, carrousel des réalisations, démarche en 6 étapes, équipe et valeurs, logos des références, témoignages | Lu sur la capture Behance (une seule image pleine page, découpée en 5 vues) |
| Défis techniques | **Aucun** (section masquée) | Sans le code, impossible de vérifier un défi technique. Donne-m'en 1 ou 2 si tu veux cette section |
| Non repris | « +300 stories », « 100+ projets lancés » | Chiffres affichés par l'agence sur son site, pas un résultat du projet |
| Résultat | Le site a accompagné l'activité de l'agence ; hors ligne le temps de construire le nouveau, visible sur Behance | Ta consigne |

## Nexly (autres projets depuis l'arrivée de CV Builder, brouillon)

Repo `Mosugar/nexly` **privé** : pas de bouton « Code ». Le code a été lu pour établir la stack et les défis, sans rien en publier.

| Point | Ce que j'ai écrit | Source / à vérifier |
|---|---|---|
| Année, client, rôle | 2026 · projet personnel · conception et développement complet | Ta consigne. Repo créé le 22/11/2026 |
| Stack | Next.js 15, React 19, TypeScript, Tailwind CSS 4, Supabase (Postgres, Realtime), WebRTC, TensorFlow.js, nsfwjs, next-intl, Cloudflare Workers, OpenNext | `package.json` et README |
| Contexte | Omegle « avec la sécurité au centre » | Déduit de la page d'accueil et de la page Sécurité. Pas de mention de la fermeture d'Omegle |
| Défi 1 | File d'attente Postgres, `FOR UPDATE SKIP LOCKED`, présence toutes les ~1 s, seuls les clients vus dans les 6 s sont associés, priorité intérêts > langue > pays, pas de ré-association immédiate | Vérifié (`match_user`, migration `round2`) |
| Défi 2 | WebRTC pair-à-pair, signalisation par canal Supabase Realtime privé par salle, identifiants TURN temporaires via une route serveur | Vérifié (`engine.ts`, `api/turn`). Relais TURN : **oui, actif en production via Cloudflare** (ta réponse) |
| Défi 3 | Détection de nudité sur l'appareil de celui qui regarde, modèle téléchargé au lancement d'un chat vidéo. Ban auto seulement après plusieurs personnes différentes, le détecteur ne bannit jamais seul, limite de signalements par heure | Vérifié (`nsfw.ts`, `submit_report`) |
| Défi 4 | Déploiement OpenNext sur Workers, secrets dans Wrangler et jamais dans `.env` | Vérifié (README, `wrangler.jsonc`) |
| Résultat | « En ligne depuis novembre 2026, en développement actif. » + badge « En cours » | Ta consigne. Domaine personnalisé : **pas pour l'instant** (`workers.dev`) |
| Captures | Accueil (desktop et mobile), fonctionnalités, page Sécurité, version arabe | Uniquement les pages publiques : aucun chat lancé, ni caméra ni vérification de l'âge |

## Doodle Studios (projet phare en cours, publié : points à confirmer)

| Point | Ce qui est écrit | Source / à vérifier |
|---|---|---|
| Client | « Projet client », comme Foodle (même agence) | À passer en « Freelance » si c'est le cas |
| Accord du studio | Le portfolio affiche un lien vers l'aperçu Vercel | **À confirmer** : le studio est-il d'accord pour que l'aperçu soit public avant le lancement ? |
| Chiffres | 32 logos, 3 identités, 27 posts, 28 vidéos, 56 photos | Calculés par le site à partir de ses fichiers de contenu |
| Rôle | Développement ; identité visuelle et réalisations du studio | Dépôt `doodle-studios` et PDF du studio |
| Prochaines étapes | E-mails du formulaire, domaine définitif, mentions légales | À retirer une par une quand c'est fait |

---

## CV Builder (projet phare, brouillon)

Repo public `Mosugar/cv-builder` : bouton « Code ». Textes écrits à partir du README, des releases v1.0.0 et v1.1.0, du code et du site en ligne. Rien n'a été modifié dans le repo.

| Point | Ce que j'ai écrit | Source / à vérifier |
|---|---|---|
| Année, client | 2026 · « Projet personnel open source, avec Ali Yara » | Ta consigne. Repo créé le 23/12/2026, v1.0.0 le 23/12, v1.1.0 le 24/12 |
| Rôle | « Ali Yara a créé la première version du projet. Je l'ai reprise, puis refondue et enrichie : nouvelle base React et TypeScript, design, génération du PDF, import, page de test, relecture et tests » | README (« Ali Yara, author of the first version ») et historique : 13 commits d'Ali Yara en novembre 2024 (prototype HTML, JavaScript et Tailwind), puis tous les commits de la refonte à ton nom. **Ali Yara a-t-il participé à la refonte de décembre 2026 ?** Si oui, le rôle est à nuancer |
| Résumé | Se termine par « Réalisé avec Ali Yara, à partir de sa première version. » | Ajouté pour que le crédit reste visible en production, où le rôle et le client sont masqués tant que le projet est un brouillon |
| Pronoms | Les textes évitent tout pronom genré pour Ali Yara (EN « who wrote the first version », AR « من إنشاء Ali Yara ») | Je ne connais pas ses pronoms. À ajuster si tu préfères |
| Stack | React 19, TypeScript, Vite, Tailwind CSS 4, React-pdf, pdf.js, Zod, Vitest, Playwright, Vercel | `package.json` et README (outils principaux seulement). « React-pdf » est le nom du projet `@react-pdf/renderer` (le `@` s'affichait à l'envers en arabe) |
| Contexte | Sites de CV payants au téléchargement ; CV soignés qui ressortent en texte désordonné | Ta consigne. Aucun site concurrent nommé |
| Ce que j'ai construit | 8 étapes FR/EN sans compte ni filigrane, aperçu en direct du vrai PDF, PDF en vrai texte sur une colonne, import PDF/Word, page « Tester son CV », relecture avec avertissement de langue, plusieurs CV + export/import JSON | Vérifié dans le code (`src/cv/checks.ts`, `src/import/`, `src/pdf/CvDocument.tsx`) et sur le site |
| Qualité | Tests Vitest et Playwright, CI, pages pré-rendues, clavier, `prefers-reduced-motion`, aucune requête vers un autre site | README, `.github/workflows/ci.yml`, test « no request leaves the site » |
| Défi 1 | PDF lisible : vrai texte, polices intégrées, une colonne, ligatures désactivées, ordre intitulé / employeur / dates | Vérifié (`NO_LIGATURES` dans `CvDocument.tsx`, README) |
| Défi 2 | Import dans le navigateur : pdf.js, `.docx` décompressé dans la page, tri par règles FR/EN, rien de réécrit, code chargé à la demande | Vérifié (`src/import/pdf.ts`, `docx.ts`, `lazy()` dans `ImportDialog.tsx`) |
| Défi 3 | Confidentialité sans serveur : localStorage, pas de cookies ni de statistiques, test qui bloque toute requête externe | Vérifié (`tests/e2e/app.spec.ts`, `import.spec.ts`) |
| Défi 4 | CI : lint, build, Vitest, Playwright ; relecture des PDF avec pdftotext, pdf.js et MuPDF | Vérifié (workflow CI, README) |
| Résultat | En ligne depuis décembre 2026, MIT, première contribution extérieure fusionnée (PR #13), pas de promesse ATS | PR #13 de `mahabub407` fusionnée le 24/12/2026. Aucun chiffre d'utilisateurs, d'étoiles ni de score |
| Captures | Accueil FR (desktop et mobile), éditeur à l'étape Expérience, import (« Vérifiez le tri »), page « Tester son CV » | Le CV montré est l'exemple fictif du site (Élise Garnier, e-mail example.com, entreprises marquées « fictif ») ; l'import et le test lisent un PDF téléchargé depuis cet exemple. Le bandeau « contenu d'exemple » est visible sur la capture de l'éditeur |

## CSBA Law Firm (client freelance, brouillon)

| Point | Ce que j'ai écrit | Source / à vérifier |
|---|---|---|
| Rôle | « Projet freelance, à mon compte : conception et développement du site » | Ta consigne |
| Année | 2024 | **Supposée** (pas de code accessible) |
| Client | Cabinet d'avocats en Arabie saoudite | Vrai client (ta confirmation) |
| Stack | Next.js, React, next/image, Vercel | Détectée sur le site |
| Défi 1 | Arabe RTL (`lang="ar"`, `dir="rtl"`), police Cairo | Vérifié. « Choisie pour sa lisibilité » est une supposition |
| Défi 2 | Images via next/image | Vérifié |
| Défi 3 | Menu burger, aucun débordement à 375 px | Vérifié |
| Non repris | Les chiffres du site (12 ans, 3 300 actes, 500 affaires…) | Chiffres du cabinet, pas un résultat du projet |
| Non présenté | Le formulaire de rendez-vous | **Il n'envoie rien** (voir en haut) |

## Smiley Dentist (client freelance, brouillon)

| Point | Ce que j'ai écrit | Source / à vérifier |
|---|---|---|
| Rôle | « Projet freelance, à mon compte : conception et développement du site » | Ta consigne |
| Année | 2024 | **Supposée** : repo `dentist` créé le 21/05/2024 |
| Client | Cabinet dentaire en Arabie saoudite | Pays déduit des numéros en +966 ; ville non indiquée |
| Stack | Next.js 14 (Pages Router), React, CSS Modules, Tailwind CSS, GSAP, ScrollTrigger, next/image, Vercel | `package.json` et code. Tailwind est chargé mais peu utilisé |
| Défi 1 | Arabe RTL, polices Cairo et Expo Arabic hébergées avec le site | Vérifié (`_document.js`, dossier `fonts`) |
| Défi 2 | Animations au défilement GSAP + ScrollTrigger, images via next/image | Vérifié (composants `home/*`) |
| Non présenté | Le formulaire de consultation | **Il n'envoie rien** (voir en haut) |

## Gourmet & Grove (client freelance, brouillon)

| Point | Ce que j'ai écrit | Source / à vérifier |
|---|---|---|
| Rôle | « Projet freelance, à mon compte : conception et développement du site » | Ta consigne |
| Année | 2024 | **Supposée** (pas de code accessible) |
| Client | Brasserie à Rabat | Vrai client (ta confirmation) |
| Stack | Next.js, React, next/image, Vercel | Détectée sur le site |
| Défi 1 | Vidéo plein écran + écran « Bienvenue » pendant le chargement | L'écran existe. « Pour ne jamais voir une page à moitié chargée » est une supposition |
| Défi 2 | Carte par catégories, menu burger, aucun débordement à 375 px | Vérifié |
| Autre | Le site est déclaré `lang="en"` alors que le contenu est en français | **À corriger sur le site du client** (`lang="fr"`) |

## Pristine Dental (projet d'apprentissage, brouillon)

| Point | Ce que j'ai écrit | Source / à vérifier |
|---|---|---|
| Type | Projet personnel · Apprentissage | Ta consigne. Pas de champ client, pas de secteur |
| Année | 2025 | Repo `hiba` créé le 21/08/2025 |
| Contexte | Projet fait pour pratiquer l'UI et le responsive avec Next.js (App Router) et Tailwind CSS | Ta consigne |
| Retiré | WhatsApp pré-rempli, prise de rendez-vous, SEO local « dentiste Kénitra », carte, capture du formulaire | Rien qui fasse croire à un vrai cabinet |
| Défis | Page longue lisible sur mobile (FAQ en accordéon) ; métadonnées avec l'API metadata de l'App Router | Vérifiés |
| Résultat | « Projet d'apprentissage, en ligne sur Vercel. » | — |

## TL Global (projet d'apprentissage, brouillon)

| Point | Ce que j'ai écrit | Source / à vérifier |
|---|---|---|
| Type | Projet personnel · Apprentissage | Ta consigne. Pas de champ client, pas de secteur |
| Année | 2025 | Repo `toufaiq` créé le 18/07/2025 |
| Contexte | Projet fait pour pratiquer l'UI et le responsive avec React, sans framework CSS ni bibliothèque d'animation | Ta consigne + `package.json` |
| Retiré | Bouton WhatsApp, carte, contact, capture du formulaire | — |
| Défis | Filtre des réalisations par catégorie (état React) ; animations 100 % CSS | Vérifiés |
| Résultat | « Projet d'apprentissage, en ligne sur Vercel. » | — |

## Stretched Web (employeur, brouillon)

| Point | Ce que j'ai écrit | Source / à vérifier |
|---|---|---|
| Année | 2023 | Ton poste (juin – août 2023). **Mais** le site affiche © 2024 et les repos `Stretched_web` / `STRETCHEDLAST` datent d'avril et juin 2024 : le site en ligne est-il celui de 2023 ? |
| Rôle | Développeur Frontend (juin – août 2023) | Ta consigne |
| Stack | Next.js 14, React, GSAP, ScrollTrigger, Tailwind CSS, Vercel | GSAP et ScrollTrigger vérifiés sur le site en ligne |
| Défis | Animations au scroll avec GSAP ScrollTrigger ; une page par réalisation sur le même gabarit (exemple `/work/crib`) | Vérifiés (« même gabarit » déduit de la structure) |
| Question | Qu'as-tu fait exactement : tout le site, ou certaines pages / animations ? | — |
