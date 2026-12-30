// Every project shown in Works and on its /projets/:slug case study page, in display order.
// Texts are { fr, en, ar }. Images live in public/images/projets/<slug>/ (see scripts/capture.mjs).
//
// draft: true → texts written from what the live site and its code show, still to be checked
// by Mohamed (see REVUE_ETUDES_DE_CAS.md). Never put invented numbers or client results here.
//
// featured   big card on the home page; the others go in the compact "Autres projets" list
// discipline 'design' for UI/UX-only work: sections read "Ma démarche" / "Choix UX"
// status     'in-progress' shows an "En cours" badge on the card (live, still being improved)
// sector     client's sector, counted in About's "Secteurs couverts" (null: personal project or not counted)
// url        live site (null when there is none) · linkLabel: translation key when the link isn't the live site (e.g. Behance, or 'visitPreview' for a preview)
// repos      public repositories only ("Code" buttons)
// cover      main screenshot · gallery: { src, kind: 'desktop' | 'mobile', label, alt? }
//            alt: what the screenshot shows, for screen readers (falls back to "<name> — <label>")
// steps      optional { title, text } pairs, in order: how the project was run, from brief to launch
// built      what was built · quality: SEO / quality checklist (optional)
// challenges { title, text } pairs: the problem and how it was solved
// result     what the project achieved · nextSteps: replaces it with a list while the project isn't finished

const shot = (slug, file, kind, fr, en, ar, alt) => ({
  src: `/images/projets/${slug}/${file}.webp`,
  kind,
  label: { fr, en, ar },
  ...(alt && { alt }),
});

// Foodle's home page is both its cover and the first gallery shot
const foodleHomeAlt = {
  fr: "Accueil de foodle : titre « Réseaux sociaux pour restaurants qui ramènent des clients bien réels » sur la vidéo d'un chef en cuisine, maquette Instagram, statistique +247 % et présentation audio",
  en: 'foodle home page: headline “Réseaux sociaux pour restaurants qui ramènent des clients bien réels” (social media for restaurants that brings in real customers) over a video of a chef cooking, Instagram mockup, +247% stat and audio introduction',
  ar: 'الصفحة الرئيسية لـ foodle: عنوان «Réseaux sociaux pour restaurants qui ramènent des clients bien réels» (تواصل اجتماعي للمطاعم يجلب زبائن حقيقيين) فوق فيديو لطاهٍ في المطبخ، ونموذج Instagram، وإحصائية ‎+247%‎، والتقديم الصوتي',
};

// Same for Doodle Studios
const doodleHomeAlt = {
  fr: 'Accueil de Doodle Studios : titre « Des marques qu’on n’oublie Jamais. » sur fond violet rayé, boutons « Voir nos projets » et « Lancer un projet », et compteur « 01 / 35 »',
  en: 'Doodle Studios home page: headline “Des marques qu’on n’oublie Jamais.” (brands you never forget) on a striped purple background, “Voir nos projets” and “Lancer un projet” buttons, and a “01 / 35” counter',
  ar: 'الصفحة الرئيسية لـ Doodle Studios: عنوان «Des marques qu’on n’oublie Jamais.» (علامات لا تُنسى أبدًا) على خلفية بنفسجية مخططة، وزرّا «Voir nos projets» و«Lancer un projet»، وعدّاد «01 / 35»',
};

// Same for CV Builder. The CV shown is the site's own fictional example, never a real person's.
const cvBuilderHomeAlt = {
  fr: "Accueil de CV Builder : titre « Un CV clair, lisible par les recruteurs comme par les logiciels. », boutons « Commencer mon CV » et « Importer mon ancien CV », et aperçu du CV d'exemple fictif d'Élise Garnier",
  en: 'CV Builder home page: headline “Un CV clair, lisible par les recruteurs comme par les logiciels.” (a clear CV, readable by recruiters and software alike), “Commencer mon CV” and “Importer mon ancien CV” buttons, and a preview of the fictional example CV of Élise Garnier',
  ar: 'الصفحة الرئيسية لـ CV Builder: عنوان «Un CV clair, lisible par les recruteurs comme par les logiciels.» (سيرة ذاتية واضحة يقرؤها مسؤولو التوظيف والبرامج على حدّ سواء)، وزرّا «Commencer mon CV» و«Importer mon ancien CV»، ومعاينة للسيرة الذاتية النموذجية الخيالية باسم Élise Garnier',
};

export const projects = [
  {
    slug: 'repere-rh',
    name: 'Repère RH',
    featured: true,
    draft: false,
    year: '2026',
    sector: 'formation-recrutement',
    url: 'https://repererh.com',
    repos: [],
    type: { fr: 'Site vitrine · Laravel', en: 'Showcase website · Laravel', ar: 'موقع تعريفي · Laravel' },
    summary: {
      fr: 'Site vitrine pour un cabinet de formation et de recrutement : 10 domaines de formation, formulaires contact et devis avec e-mails automatiques, déployé et maintenu en production.',
      en: 'Showcase website for a training and recruitment firm: 10 training areas, contact and quote forms with automatic emails, deployed and maintained in production.',
      ar: 'موقع تعريفي لمكتب متخصص في التكوين والتوظيف: 10 مجالات تكوينية، ونموذجا تواصل وطلب عرض سعر مع رسائل بريد إلكتروني تلقائية، منشور ومُتابَع في بيئة الإنتاج.',
    },
    client: {
      fr: 'Cabinet de formation et de recrutement à Casablanca (Maroc) · Freelance',
      en: 'Training and recruitment firm in Casablanca (Morocco) · Freelance',
      ar: 'مكتب للتكوين والتوظيف في الدار البيضاء (المغرب) · عمل حر',
    },
    role: {
      fr: 'Développeur full-stack, du brief à la mise en ligne et au suivi client.',
      en: 'Full-stack developer, from the brief to launch and ongoing client follow-up.',
      ar: 'مطوّر Full-Stack، من استلام المتطلبات إلى إطلاق الموقع ومتابعة العميل.',
    },
    stack: ['Laravel 12', 'PHP 8.3', 'Blade', 'Tailwind CSS 4', 'Alpine.js', 'Vite'],
    context: {
      fr: "Un cabinet de formation et de recrutement basé à Casablanca avait besoin d'un site vitrine pour présenter ses 10 domaines de formation et recevoir des demandes de contact et de devis.",
      en: 'A training and recruitment firm based in Casablanca needed a showcase website to present its 10 training areas and receive contact and quote requests.',
      ar: 'احتاج مكتب للتكوين والتوظيف في الدار البيضاء إلى موقع تعريفي يعرض مجالاته التكوينية العشرة ويستقبل طلبات التواصل وعروض الأسعار.',
    },
    built: {
      fr: [
        '10 pages de domaines de formation',
        'Catalogue PDF téléchargeable',
        'Bandeau de 12 logos de références',
        'Formulaires contact et devis : validation, anti-spam (honeypot + limite d’envois) et e-mail de confirmation automatique',
        'Liens vers les réseaux sociaux et bouton WhatsApp',
      ],
      en: [
        '10 training area pages',
        'Downloadable PDF catalogue',
        'Strip of 12 client logos',
        'Contact and quote forms: validation, anti-spam (honeypot + rate limit) and automatic confirmation email',
        'Social media links and WhatsApp button',
      ],
      ar: [
        '10 صفحات للمجالات التكوينية',
        'كتالوج PDF قابل للتحميل',
        'شريط يضم شعارات 12 عميلًا',
        'نموذجا التواصل وطلب عرض السعر: التحقق من البيانات، وحماية من الرسائل المزعجة (honeypot وحدّ لعدد الإرسالات)، ورسالة تأكيد تلقائية بالبريد الإلكتروني',
        'روابط الشبكات الاجتماعية وزر WhatsApp',
      ],
    },
    quality: {
      fr: ['Sitemap et robots.txt', 'JSON-LD et Open Graph', 'Redirections 301 et HTTPS', 'Responsive et accessibilité', '61 tests automatisés'],
      en: ['Sitemap and robots.txt', 'JSON-LD and Open Graph', '301 redirects and HTTPS', 'Responsive and accessible', '61 automated tests'],
      ar: ['Sitemap وملف robots.txt', 'JSON-LD وOpen Graph', 'إعادات توجيه 301 وHTTPS', 'تصميم متجاوب وسهولة الوصول', '61 اختبارًا آليًا'],
    },
    challenges: [
      {
        title: { fr: 'Hébergement mutualisé sans SSH ni Node', en: 'Shared hosting with no SSH or Node', ar: 'استضافة مشتركة دون SSH أو Node' },
        text: {
          fr: "Le site tourne sur un hébergement mutualisé cPanel, sans accès SSH ni Node. Les assets sont donc construits en local, le site est envoyé en un paquet en 2 parties, et le dossier public de Laravel est adapté à la structure de l'hébergeur.",
          en: "The site runs on shared cPanel hosting, with no SSH access and no Node. Assets are built locally, the site is uploaded as a 2-part package, and Laravel's public folder is adapted to the host's structure.",
          ar: 'يعمل الموقع على استضافة مشتركة عبر cPanel، دون وصول SSH ولا Node. لذلك تُبنى الملفات (assets) محليًا، ويُرفع الموقع في حزمة من جزأين، ويُكيَّف المجلد العام (public) في Laravel مع بنية الاستضافة.',
        },
      },
      {
        title: { fr: 'Des e-mails qui arrivent', en: 'Emails that actually arrive', ar: 'رسائل بريد تصل فعلًا' },
        text: {
          fr: "4 boîtes e-mail professionnelles, avec SPF, DKIM et DMARC configurés. Pendant que le certificat du domaine était encore auto-signé, l'envoi SMTP passait par le nom d'hôte du serveur.",
          en: "4 professional mailboxes, with SPF, DKIM and DMARC set up. While the domain's certificate was still self-signed, SMTP went through the server's hostname.",
          ar: '4 صناديق بريد احترافية، مع إعداد SPF وDKIM وDMARC. وما دامت شهادة النطاق موقّعة ذاتيًا، كان الإرسال عبر SMTP يمرّ باسم مضيف الخادم.',
        },
      },
      {
        title: { fr: 'RGPD et performance', en: 'GDPR and performance', ar: 'حماية البيانات (RGPD) والأداء' },
        text: {
          fr: 'Google Maps ne se charge qu’après consentement, les images sont en WebP et le site fonctionne sans base de données.',
          en: 'Google Maps only loads after consent, images are WebP and the site runs without a database.',
          ar: 'لا تُحمَّل خرائط Google إلا بعد موافقة الزائر، والصور بصيغة WebP، ويعمل الموقع دون قاعدة بيانات.',
        },
      },
    ],
    result: {
      fr: 'Site déployé et maintenu en production.',
      en: 'Site deployed and maintained in production.',
      ar: 'موقع منشور ومُتابَع في بيئة الإنتاج.',
    },
    cover: shot('repere-rh', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
    gallery: [
      shot('repere-rh', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
      shot('repere-rh', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال'),
      shot('repere-rh', 'domaine', 'desktop', 'Page d’un domaine de formation', 'Training area page', 'صفحة مجال تكويني'),
      shot('repere-rh', 'devis', 'desktop', 'Formulaires contact et devis', 'Contact and quote forms', 'نموذجا التواصل وطلب عرض السعر'),
      shot('repere-rh', 'devis-mobile', 'mobile', 'Demande de devis sur mobile', 'Quote request on mobile', 'طلب عرض سعر على الجوّال'),
    ],
  },
  {
    slug: 'sky-services-maroc',
    name: 'Sky Services Maroc',
    featured: true,
    draft: false,
    year: '2026',
    sector: 'marketing-communication',
    url: 'https://skyservicesmaroc.com',
    repos: [],
    type: { fr: 'Site vitrine · Laravel', en: 'Showcase website · Laravel', ar: 'موقع تعريفي · Laravel' },
    summary: {
      fr: "Site vitrine Laravel pour une agence d'envoi de SMS en masse à Casablanca : offres SMS au Maroc et à l'international, demande de devis enregistrée en base MySQL avec e-mails automatiques, page de références et WhatsApp. Déployé sur un hébergement cPanel.",
      en: 'Laravel showcase website for a bulk SMS agency in Casablanca: SMS offers in Morocco and abroad, quote requests saved to a MySQL database with automatic emails, a client references page and WhatsApp. Deployed on cPanel hosting.',
      ar: 'موقع تعريفي مبني بـ Laravel لوكالة متخصصة في إرسال الرسائل القصيرة (SMS) بالجملة في الدار البيضاء: عروض SMS داخل المغرب وخارجه، وطلبات عروض أسعار تُحفظ في قاعدة بيانات MySQL مع رسائل بريد إلكتروني تلقائية، وصفحة للمراجع، وWhatsApp. منشور على استضافة cPanel.',
    },
    client: {
      fr: 'Agence de marketing mobile à Casablanca (Maroc), depuis 2013 · Freelance',
      en: 'Mobile marketing agency in Casablanca (Morocco), since 2013 · Freelance',
      ar: 'وكالة للتسويق عبر الهاتف المحمول في الدار البيضاء (المغرب) منذ 2013 · عمل حر',
    },
    role: {
      fr: 'Développeur full-stack, du brief à la mise en ligne, retours du client compris.',
      en: "Full-stack developer, from the brief to launch, including the client's feedback rounds.",
      ar: 'مطوّر Full-Stack، من استلام المتطلبات إلى إطلاق الموقع، بما في ذلك تعديلات العميل.',
    },
    stack: ['Laravel 13', 'PHP 8.3', 'Blade', 'Tailwind CSS 4', 'Alpine.js', 'MySQL', 'Vite', 'Pest', 'GitHub Actions', 'cPanel'],
    context: {
      fr: "Sky Services Maroc envoie des SMS en masse pour les entreprises depuis 2013 : prospection, fidélisation, recouvrement et information, au Maroc et vers plusieurs pays d'Afrique et d'Europe. L'agence avait besoin d'un site clair qui explique ce que le SMS apporte, présente ses offres et transforme les visites en demandes de devis.",
      en: 'Sky Services Maroc has been sending bulk SMS for businesses since 2013: prospecting, loyalty, debt collection and notifications, in Morocco and to several countries in Africa and Europe. The agency needed a clear website that explains what SMS brings, presents its offers and turns visits into quote requests.',
      ar: 'تُرسل Sky Services Maroc الرسائل القصيرة بالجملة لفائدة المقاولات منذ 2013: للتنقيب عن الزبناء، والوفاء، والتحصيل، والإخبار، داخل المغرب ونحو عدة بلدان في إفريقيا وأوروبا. احتاجت الوكالة إلى موقع واضح يشرح ما تقدّمه الرسائل القصيرة، ويعرض خدماتها، ويحوّل الزيارات إلى طلبات عروض أسعار.',
    },
    steps: [
      {
        title: { fr: 'Brief et contenus', en: 'Brief and content', ar: 'المتطلبات والمحتوى' },
        text: {
          fr: "Recueil des informations de l'entreprise (activité, offres, coordonnées) et liste des éléments à recevoir du client : logo, téléphone, numéro WhatsApp et, plus tard, les logos de ses références.",
          en: "Gathering the company's information (business, offers, contact details) and a checklist of what the client had to send: logo, phone, WhatsApp number and, later on, its clients' logos.",
          ar: 'جمع معلومات الشركة (النشاط، والعروض، ومعلومات الاتصال) وإعداد قائمة بما يجب أن يرسله العميل: الشعار، والهاتف، ورقم WhatsApp، ثم شعارات عملائه في مرحلة لاحقة.',
        },
      },
      {
        title: { fr: 'Identité visuelle et maquette', en: 'Visual identity and layout', ar: 'الهوية البصرية والتصميم' },
        text: {
          fr: "Palette de bleus tirée du logo, logo redessiné en SVG, motif de bandes diagonales, polices Manrope et Inter auto-hébergées, favicons et image de partage générés à partir du logo.",
          en: 'Blue palette taken from the logo, logo redrawn as SVG, diagonal stripes motif, self-hosted Manrope and Inter fonts, favicons and sharing image generated from the logo.',
          ar: 'لوحة ألوان زرقاء مستوحاة من الشعار، وإعادة رسم الشعار بصيغة SVG، ونقشة خطوط مائلة، وخطوط Manrope وInter مستضافة ذاتيًا، وأيقونات وصورة مشاركة مولَّدة من الشعار.',
        },
      },
      {
        title: { fr: 'Développement Laravel', en: 'Laravel development', ar: 'التطوير بـ Laravel' },
        text: {
          fr: "Laravel 13 et PHP 8.3, vues Blade en composants réutilisables (bulle SMS, onglets, formulaires), Tailwind CSS 4 et Alpine.js compilés avec Vite. Base MySQL pour les demandes de devis, les sessions, le cache et la file d'attente. E-mails HTML lisibles même en mode sombre.",
          en: 'Laravel 13 and PHP 8.3, Blade views built from reusable components (SMS bubble, tabs, forms), Tailwind CSS 4 and Alpine.js compiled with Vite. MySQL database for quote requests, sessions, cache and queue. HTML emails that stay readable in dark mode.',
          ar: 'Laravel 13 وPHP 8.3، وواجهات Blade مبنية من مكوّنات قابلة لإعادة الاستخدام (فقاعة SMS، والتبويبات، والنماذج)، وTailwind CSS 4 وAlpine.js مُجمَّعة بـ Vite. قاعدة بيانات MySQL لطلبات عروض الأسعار والجلسات والتخزين المؤقت وقائمة الانتظار. ورسائل بريد بصيغة HTML تبقى مقروءة في الوضع الداكن.',
        },
      },
      {
        title: { fr: 'Tests, CI et SEO', en: 'Tests, CI and SEO', ar: 'الاختبارات والتكامل المستمر وتحسين محركات البحث' },
        text: {
          fr: "256 tests Pest, style vérifié par Laravel Pint, et GitHub Actions qui lance le build et les tests sur PHP 8.3 (production) et 8.5 à chaque pull request. Côté SEO : mots-clés placés page par page, JSON-LD (LocalBusiness, Service, WebSite, FAQPage, BreadcrumbList), sitemap et robots.txt générés, Open Graph.",
          en: '256 Pest tests, code style checked by Laravel Pint, and GitHub Actions running the build and tests on PHP 8.3 (production) and 8.5 on every pull request. SEO: keywords placed page by page, JSON-LD (LocalBusiness, Service, WebSite, FAQPage, BreadcrumbList), generated sitemap and robots.txt, Open Graph.',
          ar: '256 اختبارًا بـ Pest، والتحقق من أسلوب الكود بـ Laravel Pint، وGitHub Actions يشغّل البناء والاختبارات على PHP 8.3 (بيئة الإنتاج) و8.5 مع كل طلب دمج. وفي تحسين محركات البحث: كلمات مفتاحية موزّعة حسب الصفحات، وJSON-LD من أنواع LocalBusiness وService وWebSite وFAQPage وBreadcrumbList، وSitemap وrobots.txt مولَّدان، وOpen Graph.',
        },
      },
      {
        title: { fr: 'Retours du client', en: 'Client feedback', ar: 'ملاحظات العميل' },
        text: {
          fr: "Plusieurs sessions de retours, avant et après la mise en ligne : SMS internationaux ajoutés, e-mailing retiré, adresse et horaires masqués, page Références créée, puis lien « Espace client » supprimé. Une pull request par sujet.",
          en: 'Several feedback rounds, before and after launch: international SMS added, emailing removed, address and opening hours hidden, References page created, then the “Client area” link removed. One pull request per topic.',
          ar: 'عدة جولات من الملاحظات، قبل الإطلاق وبعده: إضافة الرسائل الدولية، وحذف التسويق عبر البريد الإلكتروني، وإخفاء العنوان ومواعيد العمل، وإنشاء صفحة المراجع، ثم حذف رابط «فضاء العملاء». طلب دمج واحد لكل موضوع.',
        },
      },
      {
        title: { fr: 'Mise en ligne sur cPanel', en: 'Going live on cPanel', ar: 'النشر على cPanel' },
        text: {
          fr: "Hébergement mutualisé cPanel sans SSH : PHP 8.3 via MultiPHP, base MySQL créée dans cPanel et schéma importé avec phpMyAdmin, application envoyée en archive par le gestionnaire de fichiers, certificat SSL Let's Encrypt (AutoSSL) et redirection vers https, boîte e-mail en SMTP sécurisé avec SPF, DKIM et DMARC.",
          en: "Shared cPanel hosting with no SSH: PHP 8.3 through MultiPHP, MySQL database created in cPanel and schema imported with phpMyAdmin, app uploaded as an archive through the file manager, Let's Encrypt SSL certificate (AutoSSL) and https redirect, mailbox on secure SMTP with SPF, DKIM and DMARC.",
          ar: 'استضافة مشتركة عبر cPanel دون SSH: PHP 8.3 عبر MultiPHP، وقاعدة بيانات MySQL أُنشئت في cPanel مع استيراد المخطط عبر phpMyAdmin، ورفع التطبيق كأرشيف عبر مدير الملفات، وشهادة SSL من Let\'s Encrypt (AutoSSL) مع إعادة التوجيه إلى https، وصندوق بريد عبر SMTP آمن مع SPF وDKIM وDMARC.',
        },
      },
    ],
    built: {
      fr: [
        '6 pages : accueil, services, à propos, références, contact et politique de confidentialité',
        'Page Références avec 33 logos de clients, et bandeau défilant sur l’accueil',
        "Exemples de SMS dans le hero (clinique, livraison, boutique), affichés comme sur un téléphone",
        "Onglets de cas d'usage (prospection, fidélisation, recouvrement, information), navigables au clavier",
        "4 offres SMS : au Maroc, à l'international, nom d'expéditeur personnalisé et rapport d'envoi",
        'Formulaire de devis (service souhaité, volume estimé) : demande enregistrée, e-mail à l’agence et accusé de réception au client, anti-spam (honeypot + limite d’envois)',
        'Boutons WhatsApp avec un message de devis prérempli',
        'FAQ et étapes « Comment ça se passe ? » jusqu’au rapport d’envoi',
      ],
      en: [
        '6 pages: home, services, about, references, contact and privacy policy',
        'References page with 33 client logos, and a scrolling strip on the home page',
        'SMS examples in the hero (clinic, delivery, shop), shown as on a phone',
        'Use-case tabs (prospecting, loyalty, debt collection, notifications), keyboard accessible',
        '4 SMS offers: Morocco, international, custom sender name and delivery report',
        'Quote form (service, estimated volume): request saved, email to the agency and acknowledgement to the client, anti-spam (honeypot + rate limit)',
        'WhatsApp buttons with a prefilled quote message',
        'FAQ and “How it works” steps, up to the delivery report',
      ],
      ar: [
        '6 صفحات: الرئيسية، والخدمات، ومن نحن، والمراجع، والتواصل، وسياسة الخصوصية',
        'صفحة مراجع تضم شعارات 33 عميلًا، وشريط متحرك في الصفحة الرئيسية',
        'أمثلة لرسائل قصيرة في الواجهة (عيادة، توصيل، متجر)، معروضة كما تظهر على الهاتف',
        'تبويبات لحالات الاستخدام (التنقيب، الوفاء، التحصيل، الإخبار)، قابلة للتصفح بلوحة المفاتيح',
        '4 عروض SMS: داخل المغرب، ودولية، واسم مرسِل مخصّص، وتقرير إرسال',
        'نموذج طلب عرض سعر (الخدمة المطلوبة، الحجم التقديري): يُحفظ الطلب، وتُرسل رسالة إلى الوكالة وإشعار استلام إلى العميل، مع حماية من الرسائل المزعجة (honeypot وحدّ لعدد الإرسالات)',
        'أزرار WhatsApp برسالة طلب عرض سعر مُعدّة مسبقًا',
        'أسئلة شائعة وخطوات «كيف تجري العملية؟» حتى تقرير الإرسال',
      ],
    },
    quality: {
      fr: ['Sitemap et robots.txt dynamiques', 'JSON-LD LocalBusiness et Open Graph', 'Polices auto-hébergées', 'Responsive et accessibilité', '256 tests automatisés (Pest)', 'CI GitHub Actions', 'SSL Let’s Encrypt et HTTPS', 'SPF, DKIM et DMARC'],
      en: ['Dynamic sitemap and robots.txt', 'LocalBusiness JSON-LD and Open Graph', 'Self-hosted fonts', 'Responsive and accessible', '256 automated tests (Pest)', 'GitHub Actions CI', 'Let’s Encrypt SSL and HTTPS', 'SPF, DKIM and DMARC'],
      ar: ['Sitemap وملف robots.txt ديناميكيان', 'JSON-LD من نوع LocalBusiness وOpen Graph', 'خطوط مستضافة ذاتيًا', 'تصميم متجاوب وسهولة الوصول', '256 اختبارًا آليًا (Pest)', 'تكامل مستمر عبر GitHub Actions', 'شهادة SSL من Let’s Encrypt وHTTPS', 'SPF وDKIM وDMARC'],
    },
    challenges: [
      {
        title: { fr: 'Ne jamais perdre une demande de devis', en: 'Never losing a quote request', ar: 'عدم ضياع أي طلب عرض سعر' },
        text: {
          fr: "La demande est enregistrée en base avant tout envoi d'e-mail. Les deux e-mails (agence et client) partent chacun de leur côté : si l'un échoue, l'autre part quand même, l'erreur est journalisée et le visiteur arrive bien sur la page de remerciement.",
          en: 'The request is saved to the database before any email is sent. The two emails (agency and client) are sent separately: if one fails, the other still goes out, the error is logged and the visitor still reaches the thank-you page.',
          ar: 'يُحفظ الطلب في قاعدة البيانات قبل إرسال أي بريد إلكتروني. وتُرسل الرسالتان (إلى الوكالة وإلى العميل) كلٌّ على حدة: إذا فشلت إحداهما تُرسل الأخرى، ويُسجَّل الخطأ، ويصل الزائر إلى صفحة الشكر.',
        },
      },
      {
        title: { fr: 'Une mise en ligne sans SSH', en: 'Deploying without SSH', ar: 'النشر دون SSH' },
        text: {
          fr: "L'hébergeur cPanel ne donne ni SSH ni Node. J'ai écrit des scripts qui construisent le paquet complet (application et dossier public séparés, schéma SQL pour phpMyAdmin), puis des paquets correctifs qui ne contiennent que les fichiers modifiés depuis la version en ligne.",
          en: 'The cPanel host provides neither SSH nor Node. I wrote scripts that build the full package (application and public folder kept apart, SQL schema for phpMyAdmin), then patch packages that only contain the files changed since the live version.',
          ar: 'لا توفّر استضافة cPanel لا SSH ولا Node. لذلك كتبتُ سكربتات تبني الحزمة الكاملة (التطبيق والمجلد العام منفصلان، ومخطط SQL لـ phpMyAdmin)، ثم حزمًا تصحيحية لا تضم إلا الملفات المعدَّلة منذ النسخة المنشورة.',
        },
      },
      {
        title: { fr: 'Suivre les retours du client', en: "Following the client's feedback", ar: 'مواكبة ملاحظات العميل' },
        text: {
          fr: "Après la première version, l'agence a ajouté les SMS internationaux, abandonné l'e-mailing et retiré son adresse et ses horaires. Chaque retour a fait l'objet d'une pull request testée, et les tests vérifient que les mentions retirées n'apparaissent plus nulle part.",
          en: 'After the first version, the agency added international SMS, dropped emailing and removed its address and opening hours. Each change went through its own tested pull request, and the tests check that the removed mentions no longer appear anywhere.',
          ar: 'بعد النسخة الأولى، أضافت الوكالة الرسائل الدولية، وتخلّت عن التسويق عبر البريد الإلكتروني، وحذفت عنوانها ومواعيد عملها. خُصّص لكل تعديل طلب دمج (pull request) مُختبَر، وتتحقق الاختبارات من أن العناصر المحذوفة لم تعد تظهر في أي مكان.',
        },
      },
    ],
    result: {
      fr: 'Site en ligne et en production depuis décembre 2026.',
      en: 'Site live in production since December 2026.',
      ar: 'الموقع منشور في بيئة الإنتاج منذ ديسمبر 2026.',
    },
    cover: shot('sky-services-maroc', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية', {
      fr: "Accueil de Sky Services Maroc : titre « Touchez vos clients par SMS, au Maroc et à l'international », boutons Demander un devis et WhatsApp, et trois exemples de SMS (clinique, livraison, boutique)",
      en: 'Sky Services Maroc home page: headline “Reach your customers by SMS, in Morocco and abroad”, Request a quote and WhatsApp buttons, and three SMS examples (clinic, delivery, shop)',
      ar: 'الصفحة الرئيسية لـ Sky Services Maroc: عنوان «تواصلوا مع زبنائكم عبر SMS داخل المغرب وخارجه»، وزرّا طلب عرض سعر وWhatsApp، وثلاثة أمثلة لرسائل قصيرة (عيادة، توصيل، متجر)',
    }),
    gallery: [
      shot('sky-services-maroc', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
      shot('sky-services-maroc', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال', {
        fr: "Accueil de Sky Services Maroc sur mobile : menu replié, titre, bouton Demander un devis, lien WhatsApp et bouton WhatsApp flottant",
        en: 'Sky Services Maroc home page on mobile: collapsed menu, headline, Request a quote button, WhatsApp link and floating WhatsApp button',
        ar: 'الصفحة الرئيسية لـ Sky Services Maroc على الجوّال: قائمة مطوية، والعنوان، وزر طلب عرض سعر، ورابط WhatsApp، وزر WhatsApp العائم',
      }),
      shot('sky-services-maroc', 'offres', 'desktop', 'Offres SMS', 'SMS offers', 'عروض SMS', {
        fr: "Page Services de Sky Services Maroc : quatre cartes numérotées pour les offres SMS au Maroc, SMS internationaux, nom d'expéditeur personnalisé et rapport d'envoi",
        en: 'Sky Services Maroc services page: four numbered cards for the SMS offers in Morocco, international SMS, custom sender name and delivery report',
        ar: 'صفحة الخدمات لـ Sky Services Maroc: أربع بطاقات مرقّمة لعروض SMS داخل المغرب، والرسائل الدولية، واسم المرسِل المخصّص، وتقرير الإرسال',
      }),
      shot('sky-services-maroc', 'references', 'desktop', 'Références', 'References', 'المراجع', {
        fr: 'Page Références de Sky Services Maroc : titre « Ils nous font confiance » et grille de logos de clients',
        en: 'Sky Services Maroc references page: “Ils nous font confiance” (they trust us) headline and a grid of client logos',
        ar: 'صفحة المراجع لـ Sky Services Maroc: عنوان «Ils nous font confiance» (يثقون بنا) وشبكة من شعارات العملاء',
      }),
      shot('sky-services-maroc', 'devis', 'desktop', 'Demande de devis', 'Quote request', 'طلب عرض سعر', {
        fr: 'Formulaire de demande de devis de Sky Services Maroc : nom, société, téléphone, e-mail, service souhaité, volume estimé et message, avec les étapes « Comment ça se passe ? » et un encadré WhatsApp',
        en: 'Sky Services Maroc quote request form: name, company, phone, email, service, estimated volume and message, next to the “How it works” steps and a WhatsApp box',
        ar: 'نموذج طلب عرض سعر لدى Sky Services Maroc: الاسم، والشركة، والهاتف، والبريد الإلكتروني، والخدمة المطلوبة، والحجم التقديري، والرسالة، إلى جانب خطوات «كيف تجري العملية؟» وإطار WhatsApp',
      }),
      shot('sky-services-maroc', 'devis-mobile', 'mobile', 'Demande de devis sur mobile', 'Quote request on mobile', 'طلب عرض سعر على الجوّال', {
        fr: 'Formulaire de demande de devis de Sky Services Maroc sur mobile, champs empilés sur une colonne',
        en: 'Sky Services Maroc quote request form on mobile, fields stacked in a single column',
        ar: 'نموذج طلب عرض سعر لدى Sky Services Maroc على الجوّال، بحقول مرتّبة في عمود واحد',
      }),
    ],
  },
  {
    slug: 'foodle',
    name: 'Foodle',
    featured: true,
    draft: false,
    status: 'in-progress',
    year: '2026',
    sector: 'marketing-communication',
    url: 'https://foodle-website-eight.vercel.app/',
    linkLabel: 'visitPreview',
    repos: [],
    type: { fr: 'Site vitrine · Next.js', en: 'Showcase website · Next.js', ar: 'موقع تعريفي · Next.js' },
    summary: {
      fr: 'Site Next.js en français et en anglais pour foodle, une agence de social media pour restaurants au Maroc : hero interactif avec présentation audio, réalisations en photos et reels, formules et demande de devis par e-mail. En cours de développement.',
      en: 'Next.js website in French and English for foodle, a social media agency for restaurants in Morocco: interactive hero with an audio introduction, work shown as photos and reels, packages and quote requests by email. In progress.',
      ar: 'موقع مبني بـ Next.js بالفرنسية والإنجليزية لـ foodle، وكالة لإدارة شبكات التواصل الاجتماعي للمطاعم في المغرب: واجهة تفاعلية مع تقديم صوتي، وأعمال معروضة بالصور ومقاطع الريلز، وباقات، وطلب عرض سعر عبر البريد الإلكتروني. قيد الإنجاز.',
    },
    client: {
      fr: 'Agence de social media pour restaurants au Maroc (foodle, par doodle) · Projet client',
      en: 'Social media agency for restaurants in Morocco (foodle, by doodle) · Client project',
      ar: 'وكالة لإدارة شبكات التواصل الاجتماعي للمطاعم في المغرب (foodle، من doodle) · مشروع لعميل',
    },
    role: {
      fr: 'Développeur front-end et full-stack : intégration de la maquette, animations, pages réalisations et formulaire de devis.',
      en: 'Front-end and full-stack developer: building the design, animations, work pages and quote form.',
      ar: 'مطوّر واجهات أمامية وFull-Stack: تحويل التصميم إلى موقع، والحركات، وصفحات الأعمال، ونموذج طلب عرض السعر.',
    },
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'next-intl', 'Framer Motion', 'Resend', 'Vercel'],
    context: {
      fr: "foodle, la marque de l'agence doodle, gère les réseaux sociaux de restaurants au Maroc : des créateurs locaux filment les plats, l'agence planifie et publie, et s'occupe aussi des photos et du branding. Elle avait besoin d'un site, d'abord en français, qui montre son travail en photos et en reels, explique ses formules et transforme les visites en demandes de devis.",
      en: 'foodle, the brand of the doodle agency, runs social media for restaurants in Morocco: local creators film the dishes, the agency plans and posts, and also handles photos and branding. It needed a website, French first, that shows its work as photos and reels, explains its packages and turns visits into quote requests.',
      ar: 'تدير foodle، العلامة التابعة لوكالة doodle، حسابات المطاعم على شبكات التواصل الاجتماعي في المغرب: يصوّر صنّاع محتوى محليون الأطباق، وتتولى الوكالة التخطيط والنشر، إضافة إلى التصوير الفوتوغرافي والهوية البصرية. واحتاجت إلى موقع، بالفرنسية أولًا، يعرض أعمالها بالصور ومقاطع الريلز، ويشرح باقاتها، ويحوّل الزيارات إلى طلبات عروض أسعار.',
    },
    built: {
      fr: [
        'Accueil, page Réalisations, trois pages par service (Reels, Photo culinaire, Menus prêts pour les applis) et page de demande de devis',
        "Hero interactif : maquette Instagram animée et orbe qui réagit à la voix d'une présentation audio",
        'Services, section « Ce que vous obtenez », méthode animée, formules et FAQ',
        'Mur de reels : aperçu au survol, puis lecture avec le son dans une visionneuse plein écran (photos et vidéos, navigation au clavier)',
        "Formulaire de devis : route API Next.js, validation côté serveur, honeypot, e-mail à l'agence et confirmation au client via Resend",
      ],
      en: [
        'Home page, Work page, three service pages (Reels, Food photography, App-ready menus) and quote request page',
        'Interactive hero: animated Instagram mockup and an orb that reacts to the voice of an audio introduction',
        'Services, “What you get” section, animated method, packages and FAQ',
        'Reel wall: preview on hover, then playback with sound in a full-screen viewer (photos and videos, keyboard navigation)',
        'Quote form: Next.js API route, server-side validation, honeypot, email to the agency and confirmation to the client through Resend',
      ],
      ar: [
        'الصفحة الرئيسية، وصفحة الأعمال، وثلاث صفحات للخدمات (الريلز، وتصوير الأطباق، وقوائم الطعام الجاهزة للتطبيقات)، وصفحة طلب عرض سعر',
        'واجهة تفاعلية: نموذج Instagram متحرك، وكرة متحركة تتفاعل مع صوت تقديم صوتي',
        'الخدمات، وقسم «ما الذي تحصلون عليه»، ومنهجية متحركة، والباقات، والأسئلة الشائعة',
        'جدار مقاطع الريلز: معاينة عند تمرير المؤشر، ثم تشغيل بالصوت في عارض بملء الشاشة (صور ومقاطع فيديو، وتصفح بلوحة المفاتيح)',
        'نموذج طلب عرض سعر: مسار API في Next.js، وتحقق من البيانات على الخادم، وhoneypot، ورسالة إلى الوكالة وتأكيد للعميل عبر Resend',
      ],
    },
    quality: {
      fr: ['Pages pré-rendues (SSG)', 'Balises hreflang et sitemap par langue', 'Image de partage par page', 'Polices optimisées avec next/font', 'Aperçus flous pendant le chargement des photos', 'prefers-reduced-motion respecté', 'Responsive'],
      en: ['Prerendered pages (SSG)', 'hreflang tags and sitemap per language', 'Sharing image per page', 'Fonts optimised with next/font', 'Blurred previews while photos load', 'prefers-reduced-motion respected', 'Responsive'],
      ar: ['صفحات مُولَّدة مسبقًا (SSG)', 'وسوم hreflang وSitemap لكل لغة', 'صورة مشاركة لكل صفحة', 'خطوط محسَّنة عبر next/font', 'معاينات ضبابية أثناء تحميل الصور', 'احترام إعداد prefers-reduced-motion', 'تصميم متجاوب'],
    },
    challenges: [
      {
        title: { fr: 'Deux langues sans doublon', en: 'Two languages, no duplicates', ar: 'لغتان دون تكرار' },
        text: {
          fr: "Le français est la langue par défaut et l'anglais vit sous /en, avec next-intl. Tous les textes sont dans un fichier par langue, y compris les erreurs du formulaire et l'e-mail de confirmation, envoyé dans la langue du visiteur. Les balises hreflang et le sitemap relient les deux versions, et la structure prévoit déjà l'arabe, de droite à gauche.",
          en: 'French is the default language and English lives under /en, with next-intl. All the text sits in one file per language, including form errors and the confirmation email, sent in the visitor’s language. hreflang tags and the sitemap link the two versions, and the structure is ready for Arabic, right to left.',
          ar: 'الفرنسية هي اللغة الافتراضية، والإنجليزية تحت المسار ‎/en، باستخدام next-intl. توجد كل النصوص في ملف واحد لكل لغة، بما فيها رسائل الخطأ في النموذج ورسالة التأكيد التي تُرسل بلغة الزائر. وتربط وسوم hreflang وSitemap بين النسختين، والبنية جاهزة لإضافة العربية من اليمين إلى اليسار.',
        },
      },
      {
        title: { fr: 'Un hero qui parle', en: 'A hero that talks', ar: 'واجهة تتكلّم' },
        text: {
          fr: "La présentation audio ne démarre qu'au clic du visiteur, car les navigateurs bloquent le son automatique. Pendant la lecture, la Web Audio API (AnalyserNode) mesure le volume de la voix et l'orbe grossit au même rythme.",
          en: "The audio introduction only starts when the visitor taps, since browsers block autoplaying sound. While it plays, the Web Audio API (AnalyserNode) measures the voice's volume and the orb grows in step with it.",
          ar: 'لا يبدأ التقديم الصوتي إلا عند نقر الزائر، لأن المتصفحات تمنع تشغيل الصوت تلقائيًا. وأثناء التشغيل، تقيس Web Audio API (عبر AnalyserNode) مستوى الصوت، فتكبر الكرة بالإيقاع نفسه.',
        },
      },
      {
        title: { fr: 'Beaucoup de photos et de vidéos', en: 'Lots of photos and videos', ar: 'صور ومقاطع فيديو كثيرة' },
        text: {
          fr: 'Photos en WebP avec un aperçu flou de 8 pixels intégré au code (généré avec ffmpeg) affiché pendant le chargement, vidéos muettes qui ne préchargent que leurs métadonnées, et pages de réalisations pré-rendues au build.',
          en: 'WebP photos with an 8-pixel blurred preview built into the code (generated with ffmpeg) shown while they load, muted videos that only preload their metadata, and work pages prerendered at build time.',
          ar: 'صور بصيغة WebP مع معاينة ضبابية بعرض 8 بكسلات مدمجة في الكود (مولَّدة بـ ffmpeg) تظهر أثناء التحميل، ومقاطع فيديو صامتة لا تحمّل مسبقًا إلا بياناتها الوصفية، وصفحات أعمال مولَّدة مسبقًا أثناء البناء.',
        },
      },
      {
        title: { fr: 'Un formulaire fiable et sûr', en: 'A reliable, safe form', ar: 'نموذج موثوق وآمن' },
        text: {
          fr: "La route API vérifie chaque champ (obligatoire, longueur maximale, e-mail valide), échappe le texte saisi avant de l'insérer dans les e-mails et renvoie un message clair si l'envoi échoue. Next.js a aussi été mis à jour en 15.5.31 pour corriger la faille CVE-2025-66478.",
          en: 'The API route checks every field (required, maximum length, valid email), escapes the typed text before putting it in the emails and returns a clear message if sending fails. Next.js was also upgraded to 15.5.31 to fix the CVE-2025-66478 vulnerability.',
          ar: 'يتحقق مسار API من كل حقل (إلزامي، وطول أقصى، وبريد إلكتروني صالح)، ويعالج النص المُدخل قبل إدراجه في الرسائل، ويُرجع رسالة واضحة إذا فشل الإرسال. كما حُدِّث Next.js إلى الإصدار 15.5.31 لسدّ الثغرة CVE-2025-66478.',
        },
      },
    ],
    nextSteps: {
      fr: [
        "Ajouter la version arabe et le numéro WhatsApp de l'agence",
        "Envoyer les demandes de devis à l'adresse de l'agence et vérifier son domaine dans Resend",
        'Mettre le site en ligne sur son nom de domaine définitif',
      ],
      en: [
        "Add the Arabic version and the agency's WhatsApp number",
        "Send quote requests to the agency's address and verify its domain in Resend",
        'Launch the site on its final domain name',
      ],
      ar: [
        'إضافة النسخة العربية ورقم WhatsApp الخاص بالوكالة',
        'توجيه طلبات عروض الأسعار إلى عنوان الوكالة والتحقق من نطاقها في Resend',
        'إطلاق الموقع على اسم نطاقه النهائي',
      ],
    },
    cover: shot('foodle', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية', foodleHomeAlt),
    gallery: [
      shot('foodle', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية', foodleHomeAlt),
      shot('foodle', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال', {
        fr: "Accueil de foodle sur mobile : titre, liste des restaurants accompagnés, vidéo d'un chef en cuisine, présentation audio et bandeau « 100+ restaurants accompagnés » avec logos de restaurants",
        en: 'foodle home page on mobile: headline, restaurants on foodle, video of a chef cooking, audio introduction and a “100+ restaurants accompagnés” (100+ restaurants supported) strip with restaurant logos',
        ar: 'الصفحة الرئيسية لـ foodle على الجوّال: العنوان، وقائمة المطاعم المرافَقة، وفيديو لطاهٍ في المطبخ، والتقديم الصوتي، وشريط «‎100+‎ restaurants accompagnés» (أكثر من 100 مطعم) مع شعارات المطاعم',
      }),
      shot('foodle', 'services', 'desktop', 'Services', 'Services', 'الخدمات', {
        fr: "Section services de foodle : quatre cartes orange numérotées pour les reels et vidéos, la photo culinaire, la gestion des réseaux sociaux, l'identité et le menu",
        en: 'foodle services section: four numbered orange cards for reels and videos, food photography, social media management, and identity and menus',
        ar: 'قسم الخدمات لدى foodle: أربع بطاقات برتقالية مرقّمة لمقاطع الريلز والفيديو، والتصوير الفوتوغرافي للأطباق، وإدارة شبكات التواصل الاجتماعي، والهوية البصرية',
      }),
      shot('foodle', 'realisations', 'desktop', 'Réalisations', 'Work', 'الأعمال', {
        fr: 'Page « Nos réalisations » de foodle : trois cartes, Reels, Photo culinaire et Menus prêts pour les applis',
        en: 'foodle “Nos réalisations” (our work) page: three cards, Reels, Food photography and App-ready menus',
        ar: 'صفحة «Nos réalisations» (أعمالنا) لدى foodle: ثلاث بطاقات للريلز، وتصوير الأطباق، وقوائم الطعام الجاهزة للتطبيقات',
      }),
      shot('foodle', 'photo-culinaire', 'desktop', 'Page Photo culinaire', 'Food photography page', 'صفحة تصوير الأطباق', {
        fr: "Page Photo culinaire de foodle : titre, trois étiquettes de services et grande photo d'un burger avec ses frites",
        en: 'foodle food photography page: headline, three service tags and a large photo of a burger with fries',
        ar: 'صفحة تصوير الأطباق لدى foodle: العنوان، وثلاث علامات للخدمات، وصورة كبيرة لبرغر مع البطاطس المقلية',
      }),
      shot('foodle', 'devis', 'desktop', 'Demande de devis', 'Quote request', 'طلب عرض سعر', {
        fr: 'Page de demande de devis de foodle : titre « Remplissons vos tables », trois étapes et formulaire (nom, téléphone, e-mail, restaurant, ville, Instagram, formule, message)',
        en: 'foodle quote request page: “Remplissons vos tables” (let’s fill your tables) headline, three steps and a form (name, phone, email, restaurant, city, Instagram, package, message)',
        ar: 'صفحة طلب عرض سعر لدى foodle: عنوان «Remplissons vos tables» (لنملأ طاولاتكم)، وثلاث خطوات، ونموذج (الاسم، والهاتف، والبريد الإلكتروني، والمطعم، والمدينة، وInstagram، والباقة، والرسالة)',
      }),
      shot('foodle', 'devis-mobile', 'mobile', 'Demande de devis sur mobile', 'Quote request on mobile', 'طلب عرض سعر على الجوّال', {
        fr: 'Formulaire de demande de devis de foodle sur mobile, champs empilés sur une colonne',
        en: 'foodle quote request form on mobile, fields stacked in a single column',
        ar: 'نموذج طلب عرض سعر لدى foodle على الجوّال، بحقول مرتّبة في عمود واحد',
      }),
    ],
  },
  {
    slug: 'doodle-studios',
    name: 'Doodle Studios',
    featured: true,
    draft: true,
    status: 'in-progress',
    year: '2026',
    sector: 'marketing-communication',
    url: 'https://doodle-studios.vercel.app/',
    linkLabel: 'visitPreview',
    repos: [],
    type: { fr: 'Site portfolio · Next.js', en: 'Portfolio website · Next.js', ar: 'موقع معرض أعمال · Next.js' },
    summary: {
      fr: "Site Next.js pour Doodle Studios, une agence créative au Maroc : son portfolio PDF de 35 pages transformé en site animé, avec visionneuse d'images, 28 vidéos, 56 photos et demande de projet par e-mail. En cours de finalisation.",
      en: 'Next.js website for Doodle Studios, a creative agency in Morocco: its 35-page PDF portfolio turned into an animated website, with an image viewer, 28 videos, 56 photos and project requests by email. Being finalised.',
      ar: 'موقع مبني بـ Next.js لـ Doodle Studios، وكالة إبداعية في المغرب: تحويل معرض أعمالها بصيغة PDF من 35 صفحة إلى موقع متحرك، مع عارض للصور، و28 مقطع فيديو، و56 صورة، وطلب مشروع عبر البريد الإلكتروني. في مرحلة الإنهاء.',
    },
    client: {
      fr: 'Agence créative au Maroc : logos, identités visuelles, réseaux sociaux et vidéo · Projet client',
      en: 'Creative agency in Morocco: logos, visual identities, social media and video · Client project',
      ar: 'وكالة إبداعية في المغرب: شعارات، وهويات بصرية، وشبكات التواصل الاجتماعي، وفيديو · مشروع لعميل',
    },
    role: {
      fr: "Développeur full-stack : passage du PDF au web, animations, visionneuses, formulaire, tests et mise en ligne. L'identité visuelle et les réalisations présentées sont celles du studio.",
      en: 'Full-stack developer: taking the PDF to the web, animations, viewers, form, tests and deployment. The visual identity and the work shown are the studio’s own.',
      ar: 'مطوّر Full-Stack: نقل ملف PDF إلى الويب، والحركات، والعارضات، والنموذج، والاختبارات، والنشر. أما الهوية البصرية والأعمال المعروضة فهي من إنجاز الاستوديو.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Motion', 'Zod', 'Resend', 'Playwright', 'Vitest', 'GitHub Actions', 'Vercel'],
    context: {
      fr: "Doodle Studios présentait son travail dans un portfolio PDF de 35 pages : logos en arabe et en latin, identités de marque, posts, vidéos et photos. Le studio avait besoin d'un site fidèle à ce document, mais vivant : des animations, des vidéos qui se lisent sur place, des images à ouvrir en grand et un moyen simple de lancer un projet.",
      en: 'Doodle Studios presented its work in a 35-page PDF portfolio: Arabic and Latin logos, brand identities, posts, videos and photos. The studio needed a website faithful to that document, but alive: animations, videos that play in place, images that open full screen and a simple way to start a project.',
      ar: 'كانت Doodle Studios تعرض أعمالها في ملف PDF من 35 صفحة: شعارات عربية ولاتينية، وهويات بصرية، ومنشورات، ومقاطع فيديو، وصور. احتاج الاستوديو إلى موقع وفيّ لهذا الملف، لكنه حيّ: حركات، ومقاطع فيديو تُشغَّل في مكانها، وصور تُفتح بملء الشاشة، وطريقة بسيطة لبدء مشروع.',
    },
    built: {
      fr: [
        '6 pages : accueil, logofolio, branding, réseaux sociaux, vidéo et photo, contact',
        '32 logos à filtrer par type, 3 identités de marque, 27 posts, 28 vidéos et 56 photos',
        'Visionneuse plein écran : flèches, balayage, zoom, clavier et bouton de fermeture',
        'Vidéos YouTube et Google Drive lues sur place dès le premier clic, avec un lien de secours',
        'Sur mobile : menu de sections collant et bouton « Lancer un projet » discret',
        'Formulaire de projet : erreurs en français sous chaque champ, protection anti-spam et limite d’envois',
      ],
      en: [
        '6 pages: home, logofolio, branding, social media, video and photo, contact',
        '32 logos filtered by type, 3 brand identities, 27 posts, 28 videos and 56 photos',
        'Full-screen viewer: arrows, swipe, zoom, keyboard and close button',
        'YouTube and Google Drive videos that play in place from the first click, with a fallback link',
        'On mobile: sticky section menu and a discreet “Start a project” button',
        'Project form: errors in French under each field, anti-spam protection and rate limit',
      ],
      ar: [
        '6 صفحات: الرئيسية، والشعارات، والهويات البصرية، وشبكات التواصل، والفيديو والصور، والتواصل',
        '32 شعارًا مع التصفية حسب النوع، و3 هويات بصرية، و27 منشورًا، و28 مقطع فيديو، و56 صورة',
        'عارض بملء الشاشة: أسهم، وسحب، وتكبير، ولوحة مفاتيح، وزر إغلاق',
        'مقاطع من YouTube وGoogle Drive تُشغَّل في مكانها من النقرة الأولى، مع رابط بديل',
        'على الجوّال: قائمة أقسام ثابتة وزر «ابدأ مشروعًا» غير مزعج',
        'نموذج مشروع: أخطاء بالفرنسية تحت كل حقل، وحماية من الرسائل المزعجة، وحدّ لعدد الإرسالات',
      ],
    },
    quality: {
      fr: ['En-têtes de sécurité et CSP', 'Contraste WCAG AA vérifié automatiquement', 'prefers-reduced-motion respecté', 'Contenu visible même sans JavaScript', 'Tests unitaires (Vitest) et contrôles du site (Playwright)', 'CI GitHub Actions'],
      en: ['Security headers and CSP', 'WCAG AA contrast checked automatically', 'prefers-reduced-motion respected', 'Content visible even without JavaScript', 'Unit tests (Vitest) and site checks (Playwright)', 'GitHub Actions CI'],
      ar: ['ترويسات أمان وCSP', 'تحقق آلي من التباين وفق WCAG AA', 'احترام إعداد prefers-reduced-motion', 'محتوى ظاهر حتى دون JavaScript', 'اختبارات وحدات (Vitest) وفحوص للموقع (Playwright)', 'تكامل مستمر عبر GitHub Actions'],
    },
    challenges: [
      {
        title: { fr: 'Rester fidèle au PDF', en: 'Staying faithful to the PDF', ar: 'الوفاء لملف PDF' },
        text: {
          fr: "Chaque page du PDF est devenue une section du site, avec son titre, son étiquette et son numéro sur 35. J'ai mesuré la position des éléments dans le document, puis écrit un script Playwright qui photographie chaque section et la place à côté de la page d'origine pour repérer les écarts.",
          en: 'Each page of the PDF became a section of the site, with its title, tag and number out of 35. I measured where elements sit in the document, then wrote a Playwright script that shoots each section and puts it next to the original page to spot the differences.',
          ar: 'أصبحت كل صفحة من ملف PDF قسمًا في الموقع، بعنوانها ووسمها ورقمها من أصل 35. قستُ مواضع العناصر في الملف، ثم كتبتُ سكربت Playwright يلتقط صورة لكل قسم ويضعها بجانب الصفحة الأصلية لكشف الفروق.',
        },
      },
      {
        title: { fr: 'Des pages longues, confortables sur mobile', en: 'Long pages that stay comfortable on mobile', ar: 'صفحات طويلة ومريحة على الجوّال' },
        text: {
          fr: 'Un portfolio pensé pour un écran large devient très long sur un téléphone. Un menu de sections reste en haut de l’écran, les vidéos passent en bandes à faire défiler et les espacements sont resserrés, sans retirer de contenu ni toucher à la version ordinateur.',
          en: 'A portfolio designed for a wide screen gets very long on a phone. A section menu stays at the top of the screen, videos turn into scrollable strips and spacing is tightened, without removing content or touching the desktop version.',
          ar: 'يصبح معرض مصمَّم لشاشة عريضة طويلًا جدًا على الهاتف. لذلك تبقى قائمة الأقسام أعلى الشاشة، وتتحول مقاطع الفيديو إلى شرائط قابلة للتمرير، وتُقلَّص المسافات، دون حذف أي محتوى أو المساس بنسخة الحاسوب.',
        },
      },
      {
        title: { fr: 'Un formulaire qui ne ment pas', en: 'A form that doesn’t lie', ar: 'نموذج لا يكذب' },
        text: {
          fr: "« Message envoyé » ne s'affiche que si le service d'e-mail confirme l'avoir accepté. Sinon, le visiteur voit une erreur claire et son texte reste en place. Le même schéma Zod valide les champs dans le navigateur et sur le serveur, et un double clic n'envoie qu'un seul message.",
          en: '“Message sent” only appears when the email service confirms it accepted the message. Otherwise the visitor sees a clear error and their text stays in place. The same Zod schema validates the fields in the browser and on the server, and a double click sends a single message.',
          ar: 'لا تظهر عبارة «أُرسلت الرسالة» إلا إذا أكدت خدمة البريد قبولها. وإلا يرى الزائر خطأً واضحًا ويبقى نصه في مكانه. ويتحقق مخطط Zod نفسه من الحقول في المتصفح وعلى الخادم، ولا يُرسل النقر المزدوج إلا رسالة واحدة.',
        },
      },
    ],
    nextSteps: {
      fr: [
        "Activer l'envoi des e-mails du formulaire avec l'adresse du studio",
        'Mettre le site en ligne sur son nom de domaine définitif',
        'Compléter les mentions légales, puis ouvrir le site aux moteurs de recherche',
      ],
      en: [
        "Turn on the form's emails with the studio's address",
        'Launch the site on its final domain name',
        'Complete the legal notice, then open the site to search engines',
      ],
      ar: [
        'تفعيل إرسال رسائل النموذج إلى عنوان الاستوديو',
        'إطلاق الموقع على اسم نطاقه النهائي',
        'استكمال البيانات القانونية، ثم فتح الموقع لمحركات البحث',
      ],
    },
    cover: shot('doodle-studios', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية', doodleHomeAlt),
    gallery: [
      shot('doodle-studios', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية', doodleHomeAlt),
      shot('doodle-studios', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال', {
        fr: "Accueil de Doodle Studios sur mobile : titre, deux boutons l'un sous l'autre et grand logo doodle en filigrane",
        en: 'Doodle Studios home page on mobile: headline, two stacked buttons and a large faded doodle logo',
        ar: 'الصفحة الرئيسية لـ Doodle Studios على الجوّال: العنوان، وزرّان أحدهما تحت الآخر، وشعار doodle كبير باهت في الخلفية',
      }),
      shot('doodle-studios', 'logofolio', 'desktop', 'Logofolio', 'Logofolio', 'معرض الشعارات', {
        fr: 'Page Logofolio de Doodle Studios : titre, compteur « 32 Logos » et neuf cartes de logos en arabe et en latin',
        en: 'Doodle Studios Logofolio page: title, “32 Logos” counter and nine logo cards in Arabic and Latin scripts',
        ar: 'صفحة الشعارات لـ Doodle Studios: العنوان، وعدّاد «32 Logos»، وتسع بطاقات لشعارات عربية ولاتينية',
      }),
      shot('doodle-studios', 'branding', 'desktop', 'Identité de marque', 'Brand identity', 'هوية بصرية', {
        fr: "Section Garean de la page Branding : fiche du projet sur fond violet et capture de la landing page",
        en: 'Garean section of the Branding page: project sheet on a purple background and a shot of the landing page',
        ar: 'قسم Garean من صفحة الهويات البصرية: بطاقة المشروع على خلفية بنفسجية ولقطة من صفحة الهبوط',
      }),
      shot('doodle-studios', 'reseaux-sociaux', 'desktop', 'Réseaux sociaux', 'Social media', 'شبكات التواصل الاجتماعي', {
        fr: 'Page Réseaux sociaux de Doodle Studios : titre, compteur « 27 Posts » et trois posts présentés comme sur Instagram',
        en: 'Doodle Studios social media page: title, “27 Posts” counter and three posts shown as on Instagram',
        ar: 'صفحة شبكات التواصل لـ Doodle Studios: العنوان، وعدّاد «27 Posts»، وثلاثة منشورات معروضة كما في Instagram',
      }),
      shot('doodle-studios', 'video', 'desktop', 'Vidéos', 'Videos', 'مقاطع الفيديو', {
        fr: 'Section « Événements & Salons » de la page Vidéo : fiche à gauche et six vignettes de vidéos avec bouton de lecture',
        en: '“Événements & Salons” (events and trade shows) section of the Video page: details on the left and six video thumbnails with play buttons',
        ar: 'قسم «Événements & Salons» (الفعاليات والمعارض) من صفحة الفيديو: بطاقة معلومات على اليسار وست صور مصغّرة لمقاطع مع زر تشغيل',
      }),
      shot('doodle-studios', 'visionneuse', 'desktop', 'Visionneuse plein écran', 'Full-screen viewer', 'عارض بملء الشاشة', {
        fr: 'Visionneuse plein écran : logo en grand sur fond sombre, compteur « 4 / 32 », flèches, zoom et fermeture',
        en: 'Full-screen viewer: large logo on a dark background, “4 / 32” counter, arrows, zoom and close buttons',
        ar: 'عارض بملء الشاشة: شعار كبير على خلفية داكنة، وعدّاد «4 / 32»، وأسهم، وأزرار للتكبير والإغلاق',
      }),
      shot('doodle-studios', 'video-mobile', 'mobile', 'Vidéos sur mobile', 'Videos on mobile', 'مقاطع الفيديو على الجوّال', {
        fr: 'Section vidéo sur mobile : menu de sections en haut, fiche du projet, vignettes à faire défiler et bouton « Lancer un projet »',
        en: 'Video section on mobile: section menu at the top, project details, scrollable thumbnails and a “Lancer un projet” (start a project) button',
        ar: 'قسم الفيديو على الجوّال: قائمة الأقسام في الأعلى، وبطاقة المشروع، وصور مصغّرة قابلة للتمرير، وزر «Lancer un projet» (ابدأ مشروعًا)',
      }),
    ],
  },
  {
    slug: 'wardd-music',
    name: 'Wardd Music',
    featured: true,
    draft: false,
    year: '2026',
    sector: 'musique',
    url: 'https://warddstudio.ma/',
    repos: [{ label: 'WARDD-V3', url: 'https://github.com/Mosugar/WARDD-V3' }],
    type: { fr: 'Studio de musique Wardd · Next.js', en: 'Wardd music studio · Next.js', ar: 'استوديو Wardd للموسيقى · Next.js' },
    summary: {
      fr: "Le site de Wardd Music, le studio de musique de Wardd (enregistrement, mixage, mastering, production) : sorties, packs, réservation de sessions et assistant IA, en français et en arabe.",
      en: "The website of Wardd Music, Wardd's music studio (recording, mixing, mastering, production): releases, packs, session booking and an AI assistant, in French and Arabic.",
      ar: 'موقع Wardd Music، استوديو الموسيقى التابع لـ Wardd (تسجيل، ميكساج، ماسترينغ، إنتاج): الإصدارات، والباقات، وحجز الجلسات، ومساعد ذكي، بالفرنسية والعربية.',
    },
    client: null, // Wardd's own music studio, not an outside client
    role: {
      fr: 'Cofondateur, conception et développement du site, seul : UI, intégration, réservation, assistant IA et bilingue FR/AR.',
      en: 'Co-founder; designed and built the website on my own: UI, front-end build, booking, AI assistant and the bilingual FR/AR setup.',
      ar: 'شريك مؤسس؛ صمّمتُ الموقع وطوّرتُه بمفردي: الواجهة، والدمج، ونظام الحجز، والمساعد الذكي، والنسخة الثنائية اللغة (فرنسية/عربية).',
    },
    // From the site's package.json and README (WARDD-V3)
    stack: ['Next.js', 'React', 'Tailwind CSS', 'GSAP', 'Motion', 'Anthropic API', 'Spotify oEmbed', 'YouTube oEmbed', 'FormSubmit', 'Vercel'],
    context: {
      fr: "Wardd Music, le studio de musique de Wardd (enregistrement, mixage, mastering, production), avait besoin d'un site pour présenter le studio, son histoire (de 2016 à aujourd'hui), son travail et les projets qu'il a produits, et permettre aux clients de réserver des sessions.",
      en: "Wardd Music, Wardd's music studio (recording, mixing, mastering, production), needed a website to present the studio, its story (2016 to today), its work and the projects it produced, and to let clients book sessions.",
      ar: 'احتاج Wardd Music، استوديو الموسيقى التابع لـ Wardd (تسجيل، ميكساج، ماسترينغ، إنتاج)، إلى موقع يعرّف بالاستوديو وتاريخه (من 2016 إلى اليوم) وأعماله والمشاريع التي أنتجها، ويتيح للعملاء حجز الجلسات.',
    },
    built: {
      fr: [
        'Présentation du studio et frise de son histoire',
        'Services et packs (Étudiant, Pro, Premium)',
        'Dernières sorties avec lecteur Spotify intégré, et clips YouTube',
        'Artistes',
        'Demandes de réservation traitées par e-mail',
        'Assistant IA (« Assistant Wardd ») intégré via une API pour aider les clients',
        'Bilingue français / arabe (RTL)',
        'UI/UX moderne et simple',
      ],
      en: [
        'Studio presentation and history timeline',
        'Services and packs (Étudiant, Pro, Premium)',
        'Latest releases with a built-in Spotify player, and YouTube music videos',
        'Artists',
        'Booking requests handled by email',
        'AI assistant (“Assistant Wardd”) integrated through an API to help clients',
        'Bilingual French / Arabic (RTL)',
        'Modern, simple UI/UX',
      ],
      ar: [
        'تقديم الاستوديو وخطّ زمني لتاريخه',
        'الخدمات والباقات (Étudiant وPro وPremium)',
        'أحدث الإصدارات مع مشغّل Spotify مدمج، وفيديوهات موسيقية على YouTube',
        'الفنانون',
        'طلبات حجز تُعالَج عبر البريد الإلكتروني',
        'مساعد ذكي («Assistant Wardd») مدمج عبر واجهة برمجية (API) لمساعدة العملاء',
        'ثنائي اللغة: الفرنسية / العربية (RTL)',
        'واجهة وتجربة مستخدم حديثتان وبسيطتان',
      ],
    },
    challenges: [
      {
        title: { fr: 'Un seul site en français et en arabe', en: 'One site in French and Arabic', ar: 'موقع واحد بالفرنسية والعربية' },
        text: {
          fr: "La langue vient de l'URL (/ et /ar, via l'i18n de Next.js) et fixe lang et dir sur la page : la mise en page passe en RTL, les flèches et icônes directionnelles sont inversées (variantes rtl: de Tailwind), et les carrousels qui dépendent du sens de défilement restent volontairement en LTR. L'arabe utilise IBM Plex Sans Arabic, le latin Inter. Les champs du formulaire et du chat sont en dir=\"auto\" pour gérer le texte mixte, tandis que l'e-mail et le téléphone restent en LTR.",
          en: "The language comes from the URL (/ and /ar, through Next.js i18n) and sets lang and dir on the page: the layout switches to RTL, directional arrows and icons are mirrored (Tailwind rtl: variants), and carousels that depend on scroll direction deliberately stay LTR. Arabic uses IBM Plex Sans Arabic, Latin text uses Inter. Form and chat inputs use dir=\"auto\" to handle mixed-direction text, while email and phone fields stay LTR.",
          ar: 'تأتي اللغة من الرابط (/ و‎/ar، عبر نظام i18n في Next.js) وتحدّد قيمتي lang وdir للصفحة: ينقلب التخطيط إلى RTL، وتنعكس الأسهم والأيقونات الاتجاهية (متغيّرات rtl: في Tailwind)، بينما تبقى الشرائح الدوّارة المرتبطة باتجاه التمرير على LTR عمدًا. يُكتب النص العربي بخط IBM Plex Sans Arabic، واللاتيني بخط Inter. وحقول النموذج والمحادثة مضبوطة على dir="auto" للتعامل مع النصوص المختلطة، بينما يبقى حقلا البريد الإلكتروني والهاتف على LTR.',
        },
      },
      {
        title: { fr: 'Un assistant IA sûr et toujours disponible', en: 'A safe, always-available AI assistant', ar: 'مساعد ذكي آمن ومتاح دائمًا' },
        text: {
          fr: "L'assistant IA passe par une route API côté serveur, la clé n'est donc jamais exposée au navigateur. Son prompt est construit à partir d'un seul fichier de connaissances (services, packs, horaires, réservation), partagé avec un mode hors ligne qui répond si l'API n'est pas disponible. L'historique envoyé est limité et chaque IP a un nombre de requêtes par minute plafonné.",
          en: "The AI assistant goes through a server-side API route, so the key is never exposed to the browser. Its prompt is built from a single knowledge file (services, packs, opening hours, booking), shared with an offline mode that answers when the API isn't available. The history sent is capped and each IP has a per-minute request limit.",
          ar: 'يمرّ المساعد الذكي عبر مسار API من جهة الخادم، فلا يُكشف المفتاح للمتصفح أبدًا. تُبنى تعليماته (prompt) من ملف معرفي واحد (الخدمات، الباقات، المواعيد، الحجز)، يتشاركه مع وضع غير متصل يجيب عندما لا تكون الواجهة البرمجية متاحة. كما أن السجلّ المُرسَل محدود، ولكل عنوان IP حدّ أقصى لعدد الطلبات في الدقيقة.',
        },
      },
      {
        title: { fr: 'Pas de mur de lecteurs Spotify', en: 'No wall of Spotify players', ar: 'لا جدار من مشغّلات Spotify' },
        text: {
          fr: "Afficher chaque sortie avec un lecteur Spotify aurait chargé des dizaines d'iframes lourdes. Le titre, l'artiste et la pochette de chaque sortie sont donc récupérés côté serveur (getStaticProps), et le site affiche sa propre interface : un seul lecteur Spotify est chargé, celui du titre sélectionné.",
          en: "Showing every release with a Spotify player would have loaded dozens of heavy iframes. The title, artist and cover of each release are fetched on the server instead (getStaticProps), and the site renders its own UI: only one Spotify player is loaded, for the selected track.",
          ar: 'كان عرض كل إصدار مع مشغّل Spotify سيحمّل عشرات الإطارات (iframes) الثقيلة. لذلك يُجلب عنوان كل إصدار وفنانه وغلافه من جهة الخادم (getStaticProps)، ويعرض الموقع واجهته الخاصة: لا يُحمَّل إلا مشغّل Spotify واحد، هو مشغّل المقطع المختار.',
        },
      },
      {
        title: { fr: 'Des données toujours à jour, sans risque de panne', en: 'Always fresh data, without the risk of breaking', ar: 'بيانات محدَّثة دائمًا، دون خطر التعطّل' },
        text: {
          fr: "La page est régénérée toutes les 12 heures (ISR), donc une nouvelle sortie apparaît sans redéploiement : il suffit d'ajouter son identifiant Spotify. Chaque appel a un délai maximal et est protégé : si Spotify ou YouTube ne répond pas, la page s'affiche quand même avec un visuel de remplacement.",
          en: "The page is regenerated every 12 hours (ISR), so a new release shows up without a redeploy: you only add its Spotify ID. Every request has a timeout and is guarded: if Spotify or YouTube doesn't answer, the page still renders with a placeholder.",
          ar: 'تُعاد توليد الصفحة كل 12 ساعة (ISR)، فيظهر الإصدار الجديد دون إعادة نشر: يكفي إضافة معرّفه على Spotify. ولكل طلب مهلة قصوى وحماية: إذا لم يستجب Spotify أو YouTube، تُعرض الصفحة رغم ذلك مع صورة بديلة.',
        },
      },
    ],
    result: {
      fr: 'Mis en ligne en novembre 2026. Dès la première semaine, environ 6 clients ont pris contact via le site.',
      en: 'Launched in November 2026. In the first week, around 6 clients got in touch through the site.',
      ar: 'أُطلق في نوفمبر 2026. ومنذ الأسبوع الأول، تواصل نحو 6 عملاء عبر الموقع.',
    },
    cover: shot('wardd-music', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
    gallery: [
      shot('wardd-music', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
      shot('wardd-music', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال'),
      shot('wardd-music', 'arabe', 'desktop', 'Version arabe (RTL)', 'Arabic version (RTL)', 'النسخة العربية (RTL)'),
      shot('wardd-music', 'reservation', 'desktop', 'Réservation de session', 'Session booking', 'حجز جلسة'),
      { src: '/images/wardd/story.webp', kind: 'desktop', label: { fr: 'Notre histoire', en: 'Our story', ar: 'قصتنا' } },
      { src: '/images/wardd/packs.webp', kind: 'desktop', label: { fr: 'Packs', en: 'Packs', ar: 'الباقات' } },
      shot('wardd-music', 'sorties', 'desktop', 'Dernières sorties', 'Latest releases', 'أحدث الإصدارات'),
      shot('wardd-music', 'sorties-mobile', 'mobile', 'Sorties sur mobile', 'Releases on mobile', 'الإصدارات على الجوّال'),
      shot('wardd-music', 'clips', 'desktop', 'Clips', 'Music videos', 'الفيديوهات الموسيقية'),
      shot('wardd-music', 'artistes', 'desktop', 'Artistes', 'Artists', 'الفنانون'),
    ],
  },
  {
    slug: 'recur',
    name: 'Recur',
    featured: false,
    draft: false,
    year: '2026',
    sector: null,
    url: null,
    repos: [
      { label: 'recur', url: 'https://github.com/Mosugar/recur' },
      { label: 'recur-api', url: 'https://github.com/Mosugar/recur-api' },
    ],
    type: { fr: 'Application mobile · Expo · React Native', en: 'Mobile app · Expo · React Native', ar: 'تطبيق جوّال · Expo · React Native' },
    summary: {
      fr: "Application mobile de suivi d'abonnements : totaux, paiements à venir et rappels, 100 % hors ligne et sans compte.",
      en: 'Subscription tracker mobile app: totals, upcoming payments and reminders, fully offline with no account.',
      ar: 'تطبيق جوّال لتتبّع الاشتراكات: المجاميع، والمدفوعات القادمة، والتذكيرات، يعمل دون اتصال بنسبة 100% ودون حساب.',
    },
    client: { fr: 'Projet personnel', en: 'Personal project', ar: 'مشروع شخصي' },
    role: {
      fr: 'Projet personnel conçu et développé de bout en bout : architecture, UI, logique métier et tests.',
      en: 'Personal project, designed and built end to end: architecture, UI, business logic and tests.',
      ar: 'مشروع شخصي صمّمتُه وطوّرتُه من البداية إلى النهاية: البنية، والواجهة، ومنطق العمل، والاختبارات.',
    },
    stack: ['Expo', 'React Native', 'TypeScript (strict)', 'Expo Router', 'NativeWind', 'Reanimated', 'expo-sqlite', 'Zustand', 'expo-notifications', 'i18next', 'Jest'],
    context: {
      fr: "Les abonnements s'accumulent et les renouvellements arrivent par surprise. Recur montre ce que l'on paie, et quand.",
      en: 'Subscriptions pile up and renewals come as a surprise. Recur shows what you pay, and when.',
      ar: 'تتراكم الاشتراكات وتأتي التجديدات على حين غرّة. يُظهر Recur ما تدفعه، ومتى.',
    },
    built: {
      fr: ['Totaux mensuels et annuels', 'Paiements des 7 prochains jours', 'Rappel la veille de chaque paiement', 'Statistiques par catégorie (donut SVG animé)', 'Mode sombre', 'FR / EN', '100 % hors ligne, sans compte'],
      en: ['Monthly & yearly totals', 'Payments due in the next 7 days', 'Reminder the day before each payment', 'Spending by category (animated SVG donut)', 'Dark mode', 'FR / EN', '100% offline, no account'],
      ar: ['المجموع الشهري والسنوي', 'المدفوعات المستحقة خلال 7 أيام', 'تذكير قبل يوم من كل دفعة', 'إحصائيات حسب الفئة (مخطط دائري SVG متحرك)', 'الوضع الداكن', 'FR / EN', 'يعمل دون اتصال بنسبة 100%، ودون حساب'],
    },
    challenges: [
      {
        title: { fr: "Des calculs de dates et d'argent fiables", en: 'Reliable date and money math', ar: 'حسابات موثوقة للتواريخ والمبالغ' },
        text: {
          fr: "Les prix sont stockés en centimes (entiers) pour éviter les erreurs de virgule flottante. La prochaine date de paiement n'est jamais stockée : elle est calculée à partir de la première date et du cycle, et les fins de mois sont gérées (un abonnement du 31 janvier se renouvelle le 28/29 février). Cette logique vit dans des fonctions pures, séparées de l'UI et testées avec Jest.",
          en: "Prices are stored in cents (integers) to avoid floating-point errors. The next payment date is never stored: it's computed from the first payment date and the billing cycle, and month-end edge cases are handled (a subscription billed on Jan 31 renews on Feb 28/29). This logic lives in pure functions, separated from the UI and unit-tested with Jest.",
          ar: 'تُخزَّن الأسعار بالسنتيمات (أعداد صحيحة) لتجنّب أخطاء الفاصلة العائمة. ولا يُخزَّن تاريخ الدفعة القادمة أبدًا، بل يُحسب انطلاقًا من تاريخ الدفعة الأولى ودورة الفوترة، مع مراعاة نهايات الأشهر (اشتراك يوم 31 يناير يتجدّد يوم 28 أو 29 فبراير). ويقع هذا المنطق في دوال خالصة، منفصلة عن الواجهة ومختبَرة بـ Jest.',
        },
      },
    ],
    result: {
      fr: 'En cours de test, pas encore publié sur les stores. Le code source est public sur GitHub.',
      en: 'In testing, not yet published on the stores. The source code is public on GitHub.',
      ar: 'قيد الاختبار، ولم يُنشر بعد على المتاجر. الشيفرة المصدرية متاحة للعموم على GitHub.',
    },
    cover: { src: '/images/recur/home.webp', kind: 'mobile', label: { fr: 'Accueil', en: 'Home', ar: 'الصفحة الرئيسية' } },
    gallery: [
      { src: '/images/recur/home.webp', kind: 'mobile', label: { fr: 'Accueil', en: 'Home', ar: 'الصفحة الرئيسية' } },
      { src: '/images/recur/add.webp', kind: 'mobile', label: { fr: 'Ajout', en: 'Add subscription', ar: 'إضافة اشتراك' } },
      { src: '/images/recur/stats.webp', kind: 'mobile', label: { fr: 'Statistiques', en: 'Stats', ar: 'الإحصائيات' } },
      { src: '/images/recur/settings.webp', kind: 'mobile', label: { fr: 'Réglages', en: 'Settings', ar: 'الإعدادات' } },
    ],
  },
  {
    slug: 'eljamai-couture',
    name: 'ElJamai Couture',
    featured: true,
    draft: false,
    year: '2024 – 2025',
    sector: 'mode',
    // The client has replaced the site, so the work now lives on Behance
    url: 'https://www.behance.net/gallery/228344479/Eljamaicoutureae',
    linkLabel: 'visitBehance',
    repos: [],
    type: { fr: 'E-commerce · Laravel', en: 'E-commerce · Laravel', ar: 'تجارة إلكترونية · Laravel' },
    summary: {
      fr: 'Boutique en ligne d’une maison de couture pour le marché des Émirats, avec paiement par carte et Apple Pay.',
      en: 'Online store for a couture house selling to the UAE market, with card and Apple Pay checkout.',
      ar: 'متجر إلكتروني لدار أزياء راقية موجّه إلى سوق الإمارات، مع الدفع بالبطاقة وApple Pay.',
    },
    client: { fr: 'Maison de couture · Wardd Studios', en: 'Couture fashion house · Wardd Studios', ar: 'دار أزياء راقية · Wardd Studios' },
    role: {
      fr: "Réalisé avec Wardd Studios, l'agence de marketing 360° que j'ai cofondée, avec Ali Yara : frontend, backend, paiements et SEO de la boutique.",
      en: 'Built with Wardd Studios, the 360° marketing agency I co-founded, with Ali Yara: frontend, backend, payments and SEO for the store.',
      ar: 'أُنجز مع Wardd Studios، وكالة التسويق 360° التي شاركتُ في تأسيسها، بالتعاون مع Ali Yara: الواجهة الأمامية والخلفية، والمدفوعات، وتحسين محركات البحث للمتجر.',
    },
    stack: ['React', 'Laravel (PHP)', 'MySQL', 'Stripe', 'Apple Pay'],
    context: {
      fr: "Une maison de couture avait besoin d'une boutique en ligne pour vendre sur le marché des Émirats arabes unis.",
      en: 'A couture fashion house needed an online store to sell to the UAE market.',
      ar: 'احتاجت دار أزياء راقية إلى متجر إلكتروني للبيع في سوق الإمارات العربية المتحدة.',
    },
    built: {
      fr: ['Paiement Stripe', 'Apple Pay', 'SEO'],
      en: ['Stripe checkout', 'Apple Pay', 'SEO'],
      ar: ['الدفع عبر Stripe', 'Apple Pay', 'تحسين محركات البحث (SEO)'],
    },
    challenges: [
      {
        title: { fr: 'Paiements pour le marché des Émirats', en: 'Payments for the UAE market', ar: 'مدفوعات لسوق الإمارات' },
        text: {
          fr: "Intégrer Stripe et Apple Pay pour une boutique qui vend aux Émirats : gérer la devise du marché, vérifier le domaine auprès d'Apple Pay pour afficher le bouton de paiement, et confirmer les paiements côté serveur via les webhooks Stripe plutôt que de se fier au retour du navigateur.",
          en: "Integrating Stripe and Apple Pay for a store selling to the UAE: handling the market's currency, verifying the domain with Apple Pay so the payment button can show, and confirming payments on the server through Stripe webhooks instead of relying on the browser redirect.",
          ar: 'دمج Stripe وApple Pay لمتجر يبيع في الإمارات: التعامل مع عملة السوق، والتحقق من النطاق لدى Apple Pay لإظهار زر الدفع، وتأكيد المدفوعات من جهة الخادم عبر webhooks الخاصة بـ Stripe بدلًا من الاعتماد على إعادة التوجيه في المتصفح.',
        },
      },
    ],
    result: {
      fr: 'Boutique livrée au client et mise en ligne pour le marché des Émirats, avec paiement par carte et Apple Pay. Le client a depuis fait évoluer le site ; la version que nous avons réalisée est visible sur Behance.',
      en: 'Store delivered to the client and launched for the UAE market, with card and Apple Pay checkout. The client has since changed the site; the version we built is on Behance.',
      ar: 'سُلّم المتجر إلى العميل وأُطلق في سوق الإمارات، مع الدفع بالبطاقة وApple Pay. وقد طوّر العميل الموقع منذ ذلك الحين؛ أما النسخة التي أنجزناها فمعروضة على Behance.',
    },
    cover: shot('eljamai-couture', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
    gallery: [
      shot('eljamai-couture', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
      shot('eljamai-couture', 'collection', 'desktop', 'Collection avec filtres', 'Collection with filters', 'المجموعة مع عوامل التصفية'),
      shot('eljamai-couture', 'connexion', 'desktop', 'Connexion et création de compte', 'Sign-in and sign-up', 'تسجيل الدخول وإنشاء حساب'),
    ],
  },
  {
    slug: 'cv-builder',
    name: 'CV Builder',
    featured: true,
    draft: true,
    year: '2026',
    sector: null,
    url: 'https://cv-ats-gratuit.vercel.app',
    repos: [{ label: 'cv-builder', url: 'https://github.com/Mosugar/cv-builder' }],
    type: { fr: 'Application web open source · React · TypeScript', en: 'Open source web app · React · TypeScript', ar: 'تطبيق ويب مفتوح المصدر · React · TypeScript' },
    summary: {
      fr: "Éditeur de CV gratuit et open source, en français et en anglais : sans compte ni filigrane, avec un aperçu en direct et un PDF en vrai texte, sur une seule colonne. Réalisé avec Ali Yara, à partir de sa première version.",
      en: 'Free, open source CV builder in French and English: no account, no watermark, a live preview and a single-column PDF made of real text. Built with Ali Yara, who wrote the first version.',
      ar: 'محرّر سير ذاتية مجاني ومفتوح المصدر بالفرنسية والإنجليزية: دون حساب ولا علامة مائية، مع معاينة مباشرة وملف PDF بنص حقيقي على عمود واحد. انطلق المشروع من نسخة أولى من إنشاء Ali\u00A0Yara، وأُنجز بالتعاون بيننا.',
    },
    client: {
      fr: 'Projet personnel open source, avec Ali Yara',
      en: 'Personal open source project, with Ali Yara',
      ar: 'مشروع شخصي مفتوح المصدر، بالتعاون مع Ali\u00A0Yara',
    },
    // README "Authors": Ali Yara wrote the first version (HTML and JavaScript, 2024), rebuilt from December 2026
    role: {
      fr: "Ali Yara a créé la première version du projet. Je l'ai reprise, puis refondue et enrichie : nouvelle base React et TypeScript, design, génération du PDF, import d'un ancien CV, page de test, relecture et tests automatisés.",
      en: 'Ali Yara created the first version of the project. I took it over, then redesigned and extended it: a new React and TypeScript base, design, PDF generation, importing an old CV, the check page, the review step and automated tests.',
      ar: 'النسخة الأولى من المشروع من إنشاء Ali\u00A0Yara. ثم تولّيتُ المشروع، فأعدتُ تصميمه ووسّعتُه: قاعدة جديدة بـ React وTypeScript، والتصميم، وتوليد ملف PDF، واستيراد سيرة ذاتية قديمة، وصفحة الاختبار، وخطوة المراجعة، والاختبارات الآلية.',
    },
    // Main tools from the repo's package.json
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'React-pdf', 'pdf.js', 'Zod', 'Vitest', 'Playwright', 'Vercel'],
    context: {
      fr: "Beaucoup de sites de CV laissent remplir son CV gratuitement, puis demandent de payer au moment du téléchargement. Et beaucoup de CV très soignés ressortent en texte désordonné quand un logiciel les lit : colonnes mélangées, icônes, lettres collées. CV Builder propose un CV simple, gratuit jusqu'au bout, avec un texte qu'un logiciel peut lire dans le bon ordre.",
      en: 'Many CV sites let you fill in your CV for free, then ask you to pay when you download it. And many nice-looking CVs come out as messy text when software reads them: mixed-up columns, icons, joined letters. CV Builder offers a simple CV, free all the way, with text that software can read in the right order.',
      ar: 'تتيح كثير من مواقع السير الذاتية ملء السيرة مجانًا، ثم تطلب الدفع عند التحميل. كما أن كثيرًا من السير الذاتية الأنيقة تتحوّل إلى نص مبعثر عندما تقرؤها البرامج: أعمدة متداخلة، وأيقونات، وحروف ملتصقة. يقدّم CV Builder سيرة ذاتية بسيطة، مجانية حتى النهاية، بنص تستطيع البرامج قراءته بالترتيب الصحيح.',
    },
    built: {
      fr: [
        'Éditeur en 8 étapes courtes, en français et en anglais, sans compte, sans paiement et sans filigrane',
        'Aperçu en direct du vrai PDF, mis à jour pendant la saisie',
        'Téléchargement direct d’un PDF en vrai texte sélectionnable, sur une seule colonne, avec des titres standard',
        "Import d'un ancien CV en PDF ou en Word (.docx) : le texte est trié en champs, à vérifier à côté du fichier d'origine",
        'Page « Tester son CV » qui montre, ligne par ligne, le texte qu’un logiciel lit dans un CV',
        "Relecture avec des avertissements simples, par exemple un texte écrit dans une autre langue que celle du CV, sans jamais rien changer à la place de l'utilisateur",
        'Plusieurs CV, enregistrés uniquement dans le navigateur, avec export et import JSON',
      ],
      en: [
        'Editor in 8 short steps, in French and English, with no account, no payment and no watermark',
        'Live preview of the real PDF, updated as you type',
        'Direct download of a single-column PDF made of real, selectable text, with standard headings',
        'Import of an old CV as a PDF or Word file (.docx): the text is sorted into fields, to check next to the original file',
        '“Check your CV” page that shows, line by line, the text software reads in a CV',
        'Review step with simple warnings, for example text written in a different language from the CV’s, without ever changing anything for the user',
        'Several CVs, saved only in the browser, with JSON export and import',
      ],
      ar: [
        'محرّر من 8 خطوات قصيرة، بالفرنسية والإنجليزية، دون حساب ولا دفع ولا علامة مائية',
        'معاينة مباشرة لملف PDF الحقيقي، تتحدّث أثناء الكتابة',
        'تحميل مباشر لملف PDF بنص حقيقي قابل للتحديد، على عمود واحد، بعناوين قياسية',
        'استيراد سيرة ذاتية قديمة من ملف PDF أو Word: يُوزَّع النص على الحقول، لمراجعته بجانب الملف الأصلي',
        'صفحة «اختبر سيرتك الذاتية» تعرض، سطرًا بسطر، النص الذي تقرؤه البرامج في السيرة الذاتية',
        'خطوة مراجعة بتنبيهات بسيطة، منها مثلًا نص مكتوب بلغة غير لغة السيرة الذاتية، دون أي تعديل نيابةً عن المستخدم',
        'عدة سير ذاتية، محفوظة في المتصفح فقط، مع التصدير والاستيراد بصيغة JSON',
      ],
    },
    quality: {
      fr: ['Tests unitaires (Vitest) et de bout en bout (Playwright)', 'CI à chaque push et pull request', 'Pages pré-rendues avec Open Graph et hreflang', 'Navigation complète au clavier', 'prefers-reduced-motion respecté', 'Aucune requête vers un autre site'],
      en: ['Unit (Vitest) and end-to-end (Playwright) tests', 'CI on every push and pull request', 'Prerendered pages with Open Graph and hreflang', 'Full keyboard navigation', 'prefers-reduced-motion respected', 'No request to any other site'],
      ar: ['اختبارات وحدات (Vitest) واختبارات شاملة (Playwright)', 'تكامل مستمر (CI) مع كل push وكل pull request', 'صفحات مُولَّدة مسبقًا مع Open Graph وhreflang', 'تنقّل كامل بلوحة المفاتيح', 'احترام إعداد prefers-reduced-motion', 'لا طلب إلى أي موقع آخر'],
    },
    challenges: [
      {
        title: { fr: 'Un PDF que les logiciels savent lire', en: 'A PDF that software can read', ar: 'ملف PDF تستطيع البرامج قراءته' },
        text: {
          fr: "Le PDF contient du vrai texte, avec des polices intégrées qui couvrent tous les accents français, sur une seule colonne, sans icônes ni tableaux. Les ligatures (fi, fl, ffi) sont désactivées dans chaque police : chaque lettre reste un caractère à part, et « office » ne devient pas un mot illisible. Chaque entrée se lit dans le même ordre (intitulé, employeur ou école, puis dates), pour que chaque date soit rattachée au bon poste.",
          en: 'The PDF holds real text, with embedded fonts that cover every French accent, in a single column with no icons or tables. Ligatures (fi, fl, ffi) are turned off in every font, so each letter stays its own character and “office” doesn’t turn into an unreadable word. Every entry reads in the same order (title, employer or school, then dates), so each date is attached to the right job.',
          ar: 'يحتوي ملف PDF على نص حقيقي، بخطوط مدمجة تغطي جميع الحروف الفرنسية المُشكَّلة، على عمود واحد دون أيقونات ولا جداول. وقد عُطّلت الحروف المركّبة (fi وfl وffi) في كل الخطوط، فيبقى كل حرف رمزًا مستقلًا، ولا تتحوّل كلمة «office» إلى كلمة غير مقروءة. وتُقرأ كل خانة بالترتيب نفسه (المسمّى، ثم جهة العمل أو المؤسسة التعليمية، ثم التواريخ)، كي يُنسب كل تاريخ إلى الوظيفة الصحيحة.',
        },
      },
      {
        title: { fr: 'Importer un ancien CV, sans rien envoyer', en: 'Importing an old CV without uploading anything', ar: 'استيراد سيرة ذاتية قديمة دون إرسال أي شيء' },
        text: {
          fr: "Tout se passe dans le navigateur. Un PDF est lu avec pdf.js, en remettant le texte dans l'ordre de lecture ; un fichier Word est décompressé directement dans la page. Des règles simples, en français et en anglais, trient ensuite le texte en champs. Rien n'est réécrit, inventé ni perdu : les suppositions sont marquées « À vérifier », et le texte non placé est listé pour être déplacé à la main. Le code de l'import n'est téléchargé qu'au moment où l'on choisit un fichier.",
          en: 'Everything happens in the browser. A PDF is read with pdf.js, putting the text back in reading order; a Word file is unzipped right in the page. Simple rules, in French and English, then sort the text into fields. Nothing is rewritten, invented or lost: guesses are marked “Check”, and unplaced text is listed so it can be moved by hand. The import code is only downloaded when you choose a file.',
          ar: 'يجري كل شيء داخل المتصفح. يُقرأ ملف PDF بمكتبة pdf.js مع إعادة النص إلى ترتيب القراءة، ويُفكّ ضغط ملف Word داخل الصفحة مباشرة. ثم توزّع قواعد بسيطة، بالفرنسية والإنجليزية، النص على الحقول. لا تُعاد صياغة أي شيء، ولا يُختلق شيء ولا يضيع: تُوسَم التخمينات بعبارة «للتحقق»، ويُعرض النص غير المصنَّف لنقله يدويًا. ولا تُحمَّل شيفرة الاستيراد إلا عند اختيار ملف.',
        },
      },
      {
        title: { fr: 'La confidentialité, sans serveur', en: 'Privacy, with no server', ar: 'الخصوصية، دون خادم' },
        text: {
          fr: "Il n'y a ni backend, ni statistiques, ni cookies. Les CV sont enregistrés uniquement dans le navigateur (localStorage), et le PDF est généré sur l'appareil. Les polices et les noms de lieux (GeoNames) sont fournis avec l'application, et les noms de langues viennent du navigateur. Un test de bout en bout vérifie qu'aucune requête ne part vers un autre domaine, y compris pendant un import.",
          en: 'There is no backend, no analytics and no cookies. CVs are saved only in the browser (localStorage), and the PDF is generated on the device. Fonts and place names (GeoNames) ship with the app, and language names come from the browser. An end-to-end test checks that no request goes to any other domain, including during an import.',
          ar: 'لا توجد واجهة خلفية ولا إحصائيات ولا ملفات تعريف ارتباط. تُحفظ السير الذاتية في المتصفح فقط (localStorage)، ويُولَّد ملف PDF على الجهاز. وتأتي الخطوط وأسماء الأماكن (GeoNames) مع التطبيق، بينما تأتي أسماء اللغات من المتصفح. ويتحقق اختبار شامل من عدم خروج أي طلب إلى نطاق آخر، حتى أثناء الاستيراد.',
        },
      },
      {
        title: { fr: 'Des tests qui relisent le PDF', en: 'Tests that read the PDF back', ar: 'اختبارات تعيد قراءة ملف PDF' },
        text: {
          fr: "La CI lance le lint, le build, les tests unitaires (Vitest) et les tests de bout en bout (Playwright) à chaque push et pull request. Les tests Playwright remplissent un CV d'une page et un de trois pages, téléchargent les PDF et les lisent avec pdftotext : tout le contenu doit y être, dans le bon ordre, avec les accents intacts. Un test unitaire génère le CV dans chacune des huit polices et le relit avec deux lecteurs différents, pdf.js et MuPDF.",
          en: 'CI runs lint, build, unit tests (Vitest) and end-to-end tests (Playwright) on every push and pull request. The Playwright tests fill in a one-page and a three-page CV, download the PDFs and read them with pdftotext: all the content must be there, in the right order, with accents intact. A unit test renders the CV in each of the eight fonts and reads it back with two different parsers, pdf.js and MuPDF.',
          ar: 'يشغّل التكامل المستمر (CI) فحص الشيفرة (lint) والبناء واختبارات الوحدات (Vitest) والاختبارات الشاملة (Playwright) مع كل push وكل pull request. تملأ اختبارات Playwright سيرة ذاتية من صفحة واحدة وأخرى من ثلاث صفحات، ثم تحمّل ملفات PDF وتقرؤها بأداة pdftotext: يجب أن يكون المحتوى كاملًا، بالترتيب الصحيح، مع سلامة الحروف المُشكَّلة. ويولّد اختبار وحدات السيرة الذاتية بكل خط من الخطوط الثمانية، ثم يعيد قراءتها بقارئين مختلفين، هما pdf.js وMuPDF.',
        },
      },
    ],
    result: {
      fr: "En ligne depuis décembre 2026 et open source sous licence MIT. Une première contribution extérieure a déjà été fusionnée (PR #13 : la vérification de la langue étendue aux cours et aux sections personnalisées). Le site ne promet pas qu'un CV passera tous les logiciels de recrutement (ATS) : il montre ce qu'ils lisent, sans « score ATS ».",
      en: 'Live since December 2026 and open source under the MIT licence. A first outside contribution has already been merged (PR #13: the language check extended to courses and custom sections). The site doesn’t promise that a CV will pass every applicant tracking system (ATS): it shows what they read, with no “ATS score”.',
      ar: 'منشور منذ ديسمبر 2026، ومفتوح المصدر بترخيص MIT. وقد دُمجت بالفعل أول مساهمة خارجية (PR ‎#13: توسيع التحقق من اللغة ليشمل الدورات والأقسام المخصّصة). ولا يعد الموقع بأن تجتاز السيرة الذاتية جميع أنظمة تتبّع المترشحين (ATS)، بل يُظهر ما تقرؤه هذه الأنظمة، دون أي «تقييم ATS».',
    },
    cover: shot('cv-builder', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية', cvBuilderHomeAlt),
    gallery: [
      shot('cv-builder', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية', cvBuilderHomeAlt),
      shot('cv-builder', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال', {
        fr: "Accueil de CV Builder sur mobile : titre, texte d'introduction, boutons « Commencer mon CV » et « Importer mon ancien CV » l'un sous l'autre, puis le haut du CV d'exemple fictif",
        en: 'CV Builder home page on mobile: headline, intro text, “Commencer mon CV” and “Importer mon ancien CV” buttons stacked, then the top of the fictional example CV',
        ar: 'الصفحة الرئيسية لـ CV Builder على الجوّال: العنوان، والنص التمهيدي، وزرّا «Commencer mon CV» و«Importer mon ancien CV» أحدهما تحت الآخر، ثم أعلى السيرة الذاتية النموذجية الخيالية',
      }),
      shot('cv-builder', 'editeur', 'desktop', 'Éditeur avec un CV rempli', 'Editor with a filled-in CV', 'المحرّر مع سيرة ذاتية مكتملة', {
        fr: "Éditeur de CV Builder à l'étape Expérience : les huit étapes à gauche, deux postes du CV d'exemple fictif au centre, l'aperçu du PDF à droite, et un bandeau qui signale le contenu d'exemple restant",
        en: 'CV Builder editor on the Experience step: the eight steps on the left, two jobs from the fictional example CV in the middle, the PDF preview on the right, and a banner pointing out the remaining example content',
        ar: 'محرّر CV Builder في خطوة الخبرة: الخطوات الثماني على اليسار، ووظيفتان من السيرة الذاتية النموذجية الخيالية في الوسط، ومعاينة ملف PDF على اليمين، وشريط ينبّه إلى ما تبقّى من محتوى المثال',
      }),
      shot('cv-builder', 'import', 'desktop', "Import d'un ancien CV", 'Importing an old CV', 'استيراد سيرة ذاتية قديمة', {
        fr: "Import d'un ancien CV, étape « Vérifiez le tri » : à gauche chaque ligne du PDF avec le champ où elle a été placée, à droite le nouveau CV proposé (nom, intitulé, e-mail, téléphone, ville) et « Texte non placé (0) »",
        en: 'Importing an old CV, “Vérifiez le tri” (check the sorting) step: each line of the PDF on the left with the field it was placed in, the proposed new CV on the right (name, title, email, phone, city) and “Texte non placé (0)”',
        ar: 'استيراد سيرة ذاتية قديمة، خطوة «Vérifiez le tri» (تحقّق من التصنيف): على اليسار كل سطر من ملف PDF مع الحقل الذي وُضع فيه، وعلى اليمين السيرة الذاتية الجديدة المقترحة (الاسم، والمسمّى، والبريد الإلكتروني، والهاتف، والمدينة) و«Texte non placé (0)»',
      }),
      shot('cv-builder', 'test-cv', 'desktop', 'Page « Tester son CV »', '“Check your CV” page', 'صفحة «اختبر سيرتك الذاتية»', {
        fr: "Page « Tester son CV » après le dépôt d'un PDF : 184 mots trouvés sur 1 page, aucun problème trouvé, puis le texte lu ligne par ligne, de haut en bas",
        en: '“Check your CV” page after dropping in a PDF: 184 words found on 1 page, no problems found, then the text as read line by line, top to bottom',
        ar: 'صفحة «اختبر سيرتك الذاتية» بعد إيداع ملف PDF: العثور على 184 كلمة في صفحة واحدة، ولا مشكلة، ثم النص المقروء سطرًا بسطر من الأعلى إلى الأسفل',
      }),
    ],
  },
  {
    slug: 'nexly',
    name: 'Nexly',
    featured: false,
    draft: true,
    status: 'in-progress',
    year: '2026',
    sector: null,
    url: 'https://nexly.nexlychat.workers.dev/',
    repos: [],
    type: { fr: 'Application web · Chat vidéo en temps réel', en: 'Web app · Real-time video chat', ar: 'تطبيق ويب · دردشة فيديو فورية' },
    summary: {
      fr: 'Chat aléatoire en vidéo ou en texte, alternative à Omegle : mise en relation en temps réel, floutage anti-nudité sur l’appareil et modération, sans compte.',
      en: 'Random video or text chat, an Omegle alternative: real-time matching, on-device nudity blurring and moderation, no account needed.',
      ar: 'دردشة عشوائية بالفيديو أو بالنص، بديل لـ Omegle: ربط فوري بين المستخدمين، وتمويه تلقائي للعُري على الجهاز، وإشراف على المحتوى، دون حساب.',
    },
    client: { fr: 'Projet personnel', en: 'Personal project', ar: 'مشروع شخصي' },
    role: { fr: 'Conception et développement complet.', en: 'Designed and built end to end.', ar: 'تصميم وتطوير كاملان.' },
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Supabase (Postgres, Realtime)', 'WebRTC', 'TensorFlow.js', 'nsfwjs', 'next-intl', 'Cloudflare Workers', 'OpenNext'],
    context: {
      fr: "Les sites de chat aléatoire mettent en relation des inconnus en quelques secondes, mais posent de vrais problèmes de sécurité. Nexly reprend le principe d'Omegle avec la sécurité au centre : 18 ans et plus, aucune vidéo enregistrée, pas de compte, et des protections qui fonctionnent dès la première seconde.",
      en: "Random chat sites connect strangers in seconds, but come with real safety problems. Nexly takes Omegle's idea with safety at its core: 18+, no video ever recorded, no account, and protections that work from the very first second.",
      ar: 'تربط مواقع الدردشة العشوائية بين غرباء في ثوانٍ، لكنها تطرح مشكلات أمان حقيقية. يأخذ Nexly فكرة Omegle ويجعل الأمان في صميمها: للبالغين 18 عامًا فما فوق، ولا يُسجَّل أي فيديو، ودون حساب، مع وسائل حماية تعمل منذ الثانية الأولى.',
    },
    built: {
      fr: [
        'Chat vidéo (caméra + micro) ou texte seulement, avec un bouton « Suivant »',
        "Mise en relation par centres d'intérêt, langue et pays (facultatifs)",
        "Vérification de l'âge (18+) avant le premier chat",
        'Floutage automatique de la nudité, analysé sur l’appareil de celui qui regarde',
        'Signalement, bannissement automatique et panneau d’administration',
        'Filtre des messages : liens, numéros de téléphone et insultes',
        'Site en français, anglais et arabe (RTL), avec des pages SEO dédiées',
      ],
      en: [
        'Video chat (camera + mic) or text only, with a “Next” button',
        'Matching by interests, language and country (optional)',
        'Age check (18+) before the first chat',
        "Automatic nudity blurring, analysed on the viewer's device",
        'Reporting, automatic bans and an admin panel',
        'Message filter: links, phone numbers and insults',
        'Site in French, English and Arabic (RTL), with dedicated SEO pages',
      ],
      ar: [
        'دردشة بالفيديو (كاميرا + ميكروفون) أو بالنص فقط، مع زر «التالي»',
        'ربط حسب الاهتمامات واللغة والبلد (اختياري)',
        'التحقق من السن (18+) قبل أول دردشة',
        'تمويه تلقائي للعُري، يُحلَّل على جهاز المشاهد',
        'الإبلاغ، والحظر التلقائي، ولوحة إدارة',
        'تصفية الرسائل: الروابط وأرقام الهاتف والشتائم',
        'موقع بالفرنسية والإنجليزية والعربية (RTL)، مع صفحات مخصّصة لمحركات البحث',
      ],
    },
    challenges: [
      {
        title: { fr: 'Une mise en relation fiable, sans « fantômes »', en: 'Reliable matching, without “ghosts”', ar: 'ربط موثوق، دون «أشباح»' },
        text: {
          fr: "La file d'attente vit dans Postgres et la mise en relation est une fonction SQL. Elle verrouille les lignes avec FOR UPDATE SKIP LOCKED, pour que deux personnes ne soient jamais associées au même partenaire en même temps. Chaque client signale sa présence environ toutes les secondes : seuls ceux vus dans les 6 dernières secondes sont associés, donc un onglet fermé ne devient jamais un partenaire « fantôme ». La fonction privilégie les centres d'intérêt communs, puis la langue et le pays, et évite de remettre ensemble deux personnes qui viennent de se quitter.",
          en: "The waiting queue lives in Postgres and matching is a SQL function. It locks rows with FOR UPDATE SKIP LOCKED, so two people are never paired with the same partner at once. Each client checks in about every second: only those seen in the last 6 seconds get matched, so a closed tab never becomes a “ghost” partner. The function favours shared interests, then language and country, and avoids pairing two people who just left each other.",
          ar: 'تقع قائمة الانتظار في Postgres، والربط دالة SQL. تُقفل الدالة الصفوف باستخدام FOR UPDATE SKIP LOCKED، كي لا يُربط شخصان أبدًا بالشريك نفسه في الوقت ذاته. ويُبلغ كل مستخدم عن حضوره كل ثانية تقريبًا: فلا يُربط إلا من رُصد خلال آخر 6 ثوانٍ، وبذلك لا تتحوّل علامة تبويب مغلقة أبدًا إلى شريك «شبح». وتفضّل الدالة الاهتمامات المشتركة، ثم اللغة والبلد، وتتجنّب إعادة ربط شخصين افترقا للتو.',
        },
      },
      {
        title: { fr: 'De la vidéo en pair-à-pair', en: 'Peer-to-peer video', ar: 'فيديو من نظير إلى نظير' },
        text: {
          fr: "La vidéo passe directement entre les deux navigateurs (WebRTC) et ne transite par aucun serveur, d'où l'absence d'enregistrement. La négociation de la connexion, les messages, l'indicateur « en train d'écrire » et l'état de la caméra passent par un canal Supabase Realtime privé, propre à chaque conversation. Quand la connexion directe pair-à-pair échoue (réseaux d'entreprise, certains opérateurs mobiles), la vidéo passe par le relais TURN de Cloudflare, actif en production. Une route serveur délivre des identifiants TURN temporaires, jamais inclus dans le code envoyé au navigateur.",
          en: 'Video goes straight between the two browsers (WebRTC) and never through a server, which is why nothing is recorded. Connection setup, messages, the “typing” indicator and camera state go through a private Supabase Realtime channel for each conversation. When a direct peer-to-peer connection fails (corporate networks, some mobile carriers), video goes through Cloudflare’s TURN relay, live in production. A server route hands out short-lived TURN credentials, never shipped in the browser code.',
          ar: 'يمرّ الفيديو مباشرة بين المتصفحين (WebRTC) ولا يعبر أي خادم، ولهذا لا يُسجَّل شيء. أما التفاوض على الاتصال، والرسائل، ومؤشر «يكتب الآن»، وحالة الكاميرا، فتمرّ عبر قناة Supabase Realtime خاصة بكل محادثة. وعندما يفشل الاتصال المباشر من نظير إلى نظير (شبكات الشركات، وبعض مشغّلي الهاتف المحمول)، يمرّ الفيديو عبر مُرحِّل TURN من Cloudflare، المفعَّل في بيئة الإنتاج. ويوفّر مسار من جهة الخادم بيانات اعتماد TURN مؤقتة، لا تُضمَّن أبدًا في الشيفرة المُرسَلة إلى المتصفح.',
        },
      },
      {
        title: { fr: 'Une modération qui ne dépend pas de celui qui envoie', en: "Moderation that doesn't depend on the sender", ar: 'إشراف لا يعتمد على المُرسِل' },
        text: {
          fr: "La détection de nudité (nsfwjs sur TensorFlow.js) tourne sur l'appareil de celui qui regarde : celui qui envoie ne peut donc pas la contourner. Le modèle n'est téléchargé qu'au lancement d'un chat vidéo. Côté signalements, les règles sont en base : un compte n'est banni automatiquement qu'après les signalements de plusieurs personnes différentes, les signalements du détecteur ne bannissent jamais seuls, et chaque utilisateur a une limite de signalements par heure pour éviter les abus.",
          en: "Nudity detection (nsfwjs on TensorFlow.js) runs on the viewer's device, so the sender can't get around it. The model is only downloaded when a video chat starts. For reports, the rules live in the database: an account is only banned automatically after reports from several different people, detector reports never ban on their own, and each user has an hourly report limit to prevent abuse.",
          ar: 'يعمل كشف العُري (nsfwjs على TensorFlow.js) على جهاز المشاهد، فلا يستطيع المُرسِل الالتفاف عليه. ولا يُحمَّل النموذج إلا عند بدء دردشة فيديو. أما البلاغات، فقواعدها مخزّنة في قاعدة البيانات: لا يُحظر الحساب تلقائيًا إلا بعد بلاغات من عدة أشخاص مختلفين، ولا تؤدي بلاغات أداة الكشف وحدها إلى الحظر أبدًا، ولكل مستخدم حدّ للبلاغات في الساعة لمنع إساءة الاستخدام.',
        },
      },
      {
        title: { fr: 'Next.js sur Cloudflare Workers', en: 'Next.js on Cloudflare Workers', ar: 'Next.js على Cloudflare Workers' },
        text: {
          fr: "L'application Next.js est déployée sur Cloudflare Workers grâce à OpenNext. Les secrets serveur restent dans les secrets Cloudflare (Wrangler) et ne sont jamais placés dans les fichiers .env, qu'OpenNext intègre au Worker.",
          en: 'The Next.js app is deployed to Cloudflare Workers through OpenNext. Server secrets stay in Cloudflare secrets (Wrangler) and are never put in .env files, which OpenNext bundles into the Worker.',
          ar: 'نُشر تطبيق Next.js على Cloudflare Workers بفضل OpenNext. وتبقى أسرار الخادم ضمن أسرار Cloudflare (Wrangler)، ولا توضع أبدًا في ملفات ‎.env التي يدمجها OpenNext في الـ Worker.',
        },
      },
    ],
    result: { fr: 'En ligne depuis novembre 2026, en développement actif.', en: 'Live since November 2026, in active development.', ar: 'منشور منذ نوفمبر 2026، وقيد التطوير النشط.' },
    cover: shot('nexly', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
    gallery: [
      shot('nexly', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
      shot('nexly', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال'),
      shot('nexly', 'fonctionnalites', 'desktop', 'Fonctionnalités', 'Features', 'المزايا'),
      shot('nexly', 'securite', 'desktop', 'Page Sécurité', 'Safety page', 'صفحة الأمان'),
      shot('nexly', 'arabe', 'desktop', 'Version arabe (RTL)', 'Arabic version (RTL)', 'النسخة العربية (RTL)'),
    ],
  },
  {
    slug: 'wardd-studio',
    name: 'Wardd Studio',
    featured: false,
    draft: true,
    year: '2024 – 2025',
    sector: 'marketing-communication',
    // The agency's old site (warddstudio.com) is offline while the new one is built: the work lives on Behance
    url: 'https://www.behance.net/gallery/228343139/Wardd-studio-httpswwwwarddstudiocom',
    linkLabel: 'visitBehance',
    repos: [],
    type: { fr: 'Agence marketing 360° · Mon agence (cofondateur)', en: '360° marketing agency · My agency (co-founder)', ar: 'وكالة تسويق 360° · وكالتي (شريك مؤسس)' },
    summary: {
      fr: "Le site de Wardd Studio, l'agence de marketing 360° que j'ai cofondée : services, réalisations, démarche et références, pour donner envie aux entreprises de réserver un appel.",
      en: 'The website of Wardd Studio, the 360° marketing agency I co-founded: services, work, approach and clients, to get businesses to book a call.',
      ar: 'موقع Wardd Studio، وكالة التسويق 360° التي شاركتُ في تأسيسها: الخدمات، والأعمال، والمنهجية، والعملاء، لتحفيز الشركات على حجز مكالمة.',
    },
    client: null, // my own agency, not a client
    role: { fr: 'Cofondateur & Responsable Développement.', en: 'Co-founder & Head of Development.', ar: 'شريك مؤسس ومسؤول التطوير.' },
    // Tools listed on the Behance project (the code isn't in a repository)
    stack: ['React', 'HTML/CSS', 'SQL', 'Figma'],
    context: {
      fr: "Le site vitrine de notre propre agence de marketing 360°. Il devait présenter aux entreprises tout ce que fait l'agence (tournage de clips, événements, design, développement web et mobile, coaching et contenu pour les réseaux sociaux), montrer ses réalisations et sa façon de travailler, et les inciter à réserver un appel.",
      en: "The showcase website of our own 360° marketing agency. It had to present everything the agency does for businesses (music videos, events, design, web and mobile development, social media coaching and content), show its work and the way it works, and get them to book a call.",
      ar: 'الموقع التعريفي لوكالتنا للتسويق 360°. كان عليه أن يعرّف الشركات بكل ما تقدّمه الوكالة (تصوير الفيديوهات الموسيقية، والفعاليات، والتصميم، وتطوير الويب والجوّال، والتدريب وصناعة المحتوى للشبكات الاجتماعية)، وأن يعرض أعمالها وطريقة عملها، ويحثّها على حجز مكالمة.',
    },
    built: {
      fr: [
        "Accueil en vidéo plein écran, avec un bouton « Book a call » dans l'en-tête",
        "Présentation de l'agence",
        'Carrousel des réalisations (« Featured work »)',
        'Démarche en 6 étapes : stratégie, design et motion, développement, marketing, suivi, évolution',
        "Présentation de l'équipe et des valeurs de l'agence",
        'Mur des logos des références et témoignages clients',
      ],
      en: [
        'Full-screen video home page, with a “Book a call” button in the header',
        'Agency introduction',
        'Work carousel (“Featured work”)',
        'A 6-step approach: strategy, design and motion, development, marketing, support, evolution',
        "The agency's team and values",
        'Client logo wall and testimonials',
      ],
      ar: [
        'صفحة رئيسية بفيديو بملء الشاشة، مع زر «Book a call» في الترويسة',
        'تقديم الوكالة',
        'شريط دوّار للأعمال («Featured work»)',
        'منهجية من 6 مراحل: الاستراتيجية، والتصميم والموشن، والتطوير، والتسويق، والمتابعة، والتطوّر',
        'تقديم فريق الوكالة وقيمها',
        'جدار شعارات العملاء وشهاداتهم',
      ],
    },
    challenges: [],
    result: {
      fr: "Le site a accompagné l'activité de l'agence. Il est aujourd'hui hors ligne, le temps de construire le nouveau site, et reste visible sur Behance.",
      en: "The site supported the agency's work. It is offline for now while the new site is built, and can still be seen on Behance.",
      ar: 'رافق الموقع نشاط الوكالة. وهو حاليًا غير متصل ريثما يُبنى الموقع الجديد، ولا يزال معروضًا على Behance.',
    },
    cover: shot('wardd-studio', 'agence', 'desktop', "L'agence", 'The agency', 'الوكالة'),
    gallery: [
      shot('wardd-studio', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
      shot('wardd-studio', 'agence', 'desktop', "L'agence", 'The agency', 'الوكالة'),
      shot('wardd-studio', 'realisations', 'desktop', 'Réalisations', 'Featured work', 'الأعمال'),
      shot('wardd-studio', 'demarche', 'desktop', 'Démarche en 6 étapes', '6-step approach', 'منهجية من 6 مراحل'),
      shot('wardd-studio', 'references', 'desktop', 'Références', 'Clients', 'العملاء'),
    ],
  },
  {
    slug: 'csba-law-firm',
    name: 'CSBA Law Firm',
    featured: false,
    draft: true,
    year: '2024',
    sector: 'juridique',
    url: 'https://lawyer-sulaiman.vercel.app/',
    repos: [],
    type: { fr: 'Site vitrine · Next.js · Arabe (RTL)', en: 'Showcase website · Next.js · Arabic (RTL)', ar: 'موقع تعريفي · Next.js · بالعربية (RTL)' },
    summary: {
      fr: "Site en arabe d'un cabinet d'avocats et de notaires en Arabie saoudite : services juridiques, réalisations, équipe et FAQ.",
      en: 'Arabic website for a law and notary firm in Saudi Arabia: legal services, achievements, team and FAQ.',
      ar: 'موقع باللغة العربية لمكتب محاماة وتوثيق في المملكة العربية السعودية: الخدمات القانونية، والإنجازات، والفريق، والأسئلة الشائعة.',
    },
    client: { fr: "Cabinet d'avocats en Arabie saoudite", en: 'Law firm in Saudi Arabia', ar: 'مكتب محاماة في المملكة العربية السعودية' },
    role: { fr: 'Projet freelance, à mon compte : conception et développement du site.', en: 'Freelance project, on my own account: designed and built the website.', ar: 'مشروع حرّ لحسابي الخاص: تصميم الموقع وتطويره.' },
    stack: ['Next.js', 'React', 'next/image', 'Vercel'],
    context: {
      fr: "Un cabinet d'avocats veut inspirer confiance, présenter clairement ses domaines d'intervention et son équipe, et répondre aux questions fréquentes, le tout en arabe.",
      en: 'A law firm wants to inspire trust, clearly present its practice areas and its team, and answer common questions, all in Arabic.',
      ar: 'يريد مكتب المحاماة أن يبعث على الثقة، وأن يعرض بوضوح مجالات تخصّصه وفريقه، وأن يجيب عن الأسئلة الشائعة، وكل ذلك باللغة العربية.',
    },
    built: {
      fr: [
        '6 services juridiques : conseil, création de sociétés, boutiques en ligne, droit du travail, contentieux, recouvrement',
        'Section des réalisations du cabinet',
        "Présentation de l'équipe",
        'FAQ',
        'Carte Google Maps, WhatsApp et réseaux sociaux',
      ],
      en: [
        '6 legal services: advice, company formation, online stores, employment law, litigation, debt recovery',
        "The firm's achievements section",
        'Team presentation',
        'FAQ',
        'Google Maps, WhatsApp and social links',
      ],
      ar: [
        '6 خدمات قانونية: الاستشارات، وتأسيس الشركات، والمتاجر الإلكترونية، وقانون العمل، والتقاضي، وتحصيل الديون',
        'قسم لإنجازات المكتب',
        'تقديم الفريق',
        'الأسئلة الشائعة',
        'خريطة Google Maps وWhatsApp والشبكات الاجتماعية',
      ],
    },
    challenges: [
      {
        title: { fr: 'Un site entièrement en arabe, de droite à gauche', en: 'A fully Arabic, right-to-left site', ar: 'موقع بالعربية بالكامل، من اليمين إلى اليسار' },
        text: {
          fr: "La page est déclarée en arabe (lang=\"ar\", dir=\"rtl\") : toute la mise en page se lit de droite à gauche, du menu au pied de page. La police Cairo a été choisie pour sa bonne lisibilité en arabe, aux petites comme aux grandes tailles.",
          en: 'The page is declared as Arabic (lang="ar", dir="rtl"): the whole layout reads right to left, from the menu to the footer. The Cairo font was chosen for how readable it is in Arabic, at small and large sizes.',
          ar: 'الصفحة معرَّفة باللغة العربية (lang="ar" وdir="rtl"): يُقرأ التخطيط كله من اليمين إلى اليسار، من القائمة إلى التذييل. واختير خط Cairo لوضوحه في العربية، في الأحجام الصغيرة والكبيرة على حد سواء.',
        },
      },
      {
        title: { fr: 'Des visuels lourds qui chargent vite', en: 'Heavy visuals that still load fast', ar: 'صور ثقيلة تُحمَّل بسرعة' },
        text: {
          fr: "Les grandes photos du site passent par next/image, qui les sert redimensionnées et dans un format moderne selon l'écran du visiteur.",
          en: "The site's large photos go through next/image, which serves them resized and in a modern format for each visitor's screen.",
          ar: 'تمرّ الصور الكبيرة في الموقع عبر next/image، الذي يقدّمها بأبعاد مناسبة وبصيغة حديثة حسب شاشة كل زائر.',
        },
      },
      {
        title: { fr: 'Le même site sur mobile', en: 'The same site on mobile', ar: 'الموقع نفسه على الجوّال' },
        text: {
          fr: 'Sur mobile, la navigation passe dans un menu burger et les sections se réorganisent en une colonne, sans défilement horizontal à 375 px.',
          en: 'On mobile, navigation moves into a burger menu and sections stack into a single column, with no horizontal scrolling at 375 px.',
          ar: 'على الجوّال، ينتقل التنقل إلى قائمة منسدلة، وتُرتَّب الأقسام في عمود واحد، دون تمرير أفقي عند عرض 375 بكسل.',
        },
      },
    ],
    result: { fr: 'Site en ligne.', en: 'Site live.', ar: 'الموقع منشور.' },
    cover: shot('csba-law-firm', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
    gallery: [
      shot('csba-law-firm', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
      shot('csba-law-firm', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال'),
      shot('csba-law-firm', 'services', 'desktop', 'Services juridiques', 'Legal services', 'الخدمات القانونية'),
    ],
  },
  {
    slug: 'smiley-dentist',
    name: 'Smiley Dentist',
    featured: false,
    draft: true,
    year: '2024',
    sector: 'sante',
    url: 'https://smiley-dentist.vercel.app/',
    repos: [],
    type: { fr: 'Site vitrine · Next.js · Arabe (RTL)', en: 'Showcase website · Next.js · Arabic (RTL)', ar: 'موقع تعريفي · Next.js · بالعربية (RTL)' },
    summary: {
      fr: "Site en arabe d'un cabinet dentaire en Arabie saoudite : soins, conseils, équipe, avis de patients et FAQ, avec des animations au défilement.",
      en: 'Arabic website for a dental practice in Saudi Arabia: treatments, advice, team, patient reviews and FAQ, with scroll animations.',
      ar: 'موقع باللغة العربية لعيادة أسنان في المملكة العربية السعودية: العلاجات، والنصائح، والفريق، وآراء المرضى، والأسئلة الشائعة، مع حركات تظهر عند التمرير.',
    },
    client: { fr: 'Cabinet dentaire en Arabie saoudite', en: 'Dental practice in Saudi Arabia', ar: 'عيادة أسنان في المملكة العربية السعودية' },
    role: { fr: 'Projet freelance, à mon compte : conception et développement du site.', en: 'Freelance project, on my own account: designed and built the website.', ar: 'مشروع حرّ لحسابي الخاص: تصميم الموقع وتطويره.' },
    stack: ['Next.js 14', 'React', 'CSS Modules', 'Tailwind CSS', 'GSAP', 'ScrollTrigger', 'next/image', 'Vercel'],
    context: {
      fr: "Un cabinet dentaire veut présenter ses soins et son équipe en arabe, rassurer les futurs patients avec des conseils et des avis, et répondre à leurs questions avant le premier rendez-vous.",
      en: 'A dental practice wants to present its treatments and team in Arabic, reassure future patients with advice and reviews, and answer their questions before the first appointment.',
      ar: 'تريد عيادة الأسنان أن تعرض علاجاتها وفريقها باللغة العربية، وأن تطمئن المرضى الجدد بالنصائح والآراء، وأن تجيب عن أسئلتهم قبل الموعد الأول.',
    },
    built: {
      fr: [
        '6 soins : couronnes en céramique, traitements de canal, contrôles réguliers, obturations blanches, soins dentaires, implants',
        'Section de conseils pour la santé bucco-dentaire',
        "Présentation de l'équipe",
        'Carrousel des avis de patients',
        'FAQ de 5 questions en accordéon',
        'Coordonnées, numéros cliquables et carte Google Maps',
      ],
      en: [
        '6 treatments: ceramic crowns, root canals, check-ups, white fillings, dental care, implants',
        'Oral health advice section',
        'Team presentation',
        'Patient review carousel',
        '5-question FAQ in an accordion',
        'Contact details, tap-to-call numbers and Google Maps',
      ],
      ar: [
        '6 علاجات: تيجان الخزف، وعلاج قنوات الجذور، والفحوصات الدورية، والحشوات البيضاء، والعناية بالأسنان، وزراعة الأسنان',
        'قسم نصائح لصحة الفم والأسنان',
        'تقديم الفريق',
        'شريط دوّار لآراء المرضى',
        'أسئلة شائعة من 5 أسئلة في قائمة قابلة للطيّ',
        'معلومات الاتصال، وأرقام قابلة للنقر، وخريطة Google Maps',
      ],
    },
    challenges: [
      {
        title: { fr: 'Un site entièrement en arabe, de droite à gauche', en: 'A fully Arabic, right-to-left site', ar: 'موقع بالعربية بالكامل، من اليمين إلى اليسار' },
        text: {
          fr: 'Le document est déclaré en arabe (lang="ar", dir="rtl") : toute la mise en page se lit de droite à gauche. Deux polices arabes, Cairo et Expo Arabic, sont hébergées avec le site.',
          en: 'The document is declared as Arabic (lang="ar", dir="rtl"): the whole layout reads right to left. Two Arabic fonts, Cairo and Expo Arabic, are hosted with the site.',
          ar: 'المستند معرَّف باللغة العربية (lang="ar" وdir="rtl"): يُقرأ التخطيط كله من اليمين إلى اليسار. ويُستضاف مع الموقع خطّان عربيان، هما Cairo وExpo Arabic.',
        },
      },
      {
        title: { fr: 'Des animations au défilement', en: 'Scroll animations', ar: 'حركات عند التمرير' },
        text: {
          fr: "Les titres et les sections (soins, conseils, équipe, avis) apparaissent au fil du défilement grâce à GSAP et ScrollTrigger, et les photos passent par next/image pour être servies à la bonne taille.",
          en: 'Headings and sections (treatments, advice, team, reviews) appear as you scroll thanks to GSAP and ScrollTrigger, and photos go through next/image to be served at the right size.',
          ar: 'تظهر العناوين والأقسام (العلاجات، النصائح، الفريق، الآراء) تدريجيًا مع التمرير بفضل GSAP وScrollTrigger، وتمرّ الصور عبر next/image لتُقدَّم بالحجم المناسب.',
        },
      },
    ],
    result: { fr: 'Site en ligne.', en: 'Site live.', ar: 'الموقع منشور.' },
    cover: shot('smiley-dentist', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
    gallery: [
      shot('smiley-dentist', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
      shot('smiley-dentist', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال'),
      shot('smiley-dentist', 'soins', 'desktop', 'Les soins', 'Treatments', 'العلاجات'),
      shot('smiley-dentist', 'equipe', 'desktop', "L'équipe", 'The team', 'الفريق'),
      shot('smiley-dentist', 'faq', 'desktop', 'FAQ', 'FAQ', 'الأسئلة الشائعة'),
    ],
  },
  {
    slug: 'gourmet-grove',
    name: 'Gourmet & Grove',
    featured: false,
    draft: true,
    year: '2024',
    sector: 'restauration',
    url: 'https://gourmet-grove.vercel.app/',
    repos: [],
    type: { fr: 'Site vitrine · Next.js', en: 'Showcase website · Next.js', ar: 'موقع تعريفي · Next.js' },
    summary: {
      fr: "Site d'une brasserie parisienne à Rabat : ambiance en vidéo, carte en ligne, galerie et réservation par téléphone ou e-mail.",
      en: 'Website for a Parisian-style brasserie in Rabat: video atmosphere, online menu, gallery and booking by phone or email.',
      ar: 'موقع مطعم على الطراز الباريسي في الرباط: أجواء بالفيديو، وقائمة طعام على الإنترنت، ومعرض صور، وحجز بالهاتف أو بالبريد الإلكتروني.',
    },
    client: { fr: 'Brasserie à Rabat (Maroc)', en: 'Brasserie in Rabat (Morocco)', ar: 'مطعم على الطراز الباريسي في الرباط (المغرب)' },
    role: { fr: 'Projet freelance, à mon compte : conception et développement du site.', en: 'Freelance project, on my own account: designed and built the website.', ar: 'مشروع حرّ لحسابي الخاص: تصميم الموقع وتطويره.' },
    stack: ['Next.js', 'React', 'next/image', 'Vercel'],
    context: {
      fr: "Un restaurant veut faire ressentir son ambiance avant même la visite, montrer sa carte et ses plats, et faciliter la réservation.",
      en: 'A restaurant wants people to feel its atmosphere before they even visit, show its menu and dishes, and make booking easy.',
      ar: 'يريد المطعم أن يُشعر زوّاره بأجوائه حتى قبل زيارته، وأن يعرض قائمته وأطباقه، وأن يسهّل الحجز.',
    },
    built: {
      fr: [
        "Page d'accueil avec vidéo plein écran",
        'Pages À propos et Carte, avec les catégories (boissons, café, pâtisserie, desserts) et les prix',
        'Galerie de photos',
        "Présentation de l'équipe (gérant et chefs)",
        'Réservation par téléphone ou e-mail, carte Google Maps et réseaux sociaux',
      ],
      en: [
        'Home page with a full-screen video',
        'About and Menu pages, with categories (drinks, coffee, pastries, desserts) and prices',
        'Photo gallery',
        'Team presentation (manager and chefs)',
        'Booking by phone or email, Google Maps and social links',
      ],
      ar: [
        'صفحة رئيسية بفيديو بملء الشاشة',
        'صفحتا «من نحن» و«قائمة الطعام»، مع الفئات (المشروبات، القهوة، المعجّنات، الحلويات) والأسعار',
        'معرض الصور',
        'تقديم الفريق (المدير والطهاة)',
        'الحجز بالهاتف أو بالبريد الإلكتروني، وخريطة Google Maps، والشبكات الاجتماعية',
      ],
    },
    challenges: [
      {
        title: { fr: 'Une vidéo plein écran dès l’arrivée', en: 'A full-screen video from the first second', ar: 'فيديو بملء الشاشة منذ الوصول' },
        text: {
          fr: "L'accueil s'ouvre sur une vidéo plein écran. Un écran « Bienvenue » s'affiche pendant le chargement, pour que le visiteur ne voie jamais une page à moitié chargée.",
          en: 'The home page opens on a full-screen video. A “Bienvenue” screen shows while it loads, so visitors never see a half-loaded page.',
          ar: 'تفتتح الصفحة الرئيسية بفيديو بملء الشاشة. وتظهر شاشة «Bienvenue» أثناء التحميل، كي لا يرى الزائر أبدًا صفحة نصف محمّلة.',
        },
      },
      {
        title: { fr: 'Une carte lisible sur tous les écrans', en: 'A menu that reads well on every screen', ar: 'قائمة طعام سهلة القراءة على كل الشاشات' },
        text: {
          fr: 'La carte a sa propre page, organisée par catégories, avec les prix alignés. Sur mobile, la navigation passe dans un menu burger, sans défilement horizontal à 375 px.',
          en: 'The menu has its own page, organised by category, with aligned prices. On mobile, navigation moves into a burger menu, with no horizontal scrolling at 375 px.',
          ar: 'لقائمة الطعام صفحتها الخاصة، مرتّبة حسب الفئات، مع أسعار مصطفّة. وعلى الجوّال، ينتقل التنقل إلى قائمة منسدلة، دون تمرير أفقي عند عرض 375 بكسل.',
        },
      },
    ],
    result: { fr: 'Site en ligne.', en: 'Site live.', ar: 'الموقع منشور.' },
    cover: shot('gourmet-grove', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
    gallery: [
      shot('gourmet-grove', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
      shot('gourmet-grove', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال'),
      shot('gourmet-grove', 'menu', 'desktop', 'La carte', 'The menu', 'قائمة الطعام'),
      shot('gourmet-grove', 'galerie', 'desktop', 'Galerie de photos', 'Photo gallery', 'معرض الصور'),
    ],
  },
  {
    slug: 'tirryaq',
    name: 'Tirryaq',
    featured: false,
    draft: false,
    discipline: 'design',
    year: '2025',
    sector: 'livres',
    url: 'https://www.tirryaq.com/',
    repos: [],
    type: { fr: 'UI/UX design · Freelance', en: 'UI/UX design · Freelance', ar: 'تصميم UI/UX · عمل حر' },
    summary: {
      fr: "Design UI/UX d'une librairie en ligne en arabe, conçu dans Figma : accueil, fiche produit et tunnel de commande en 3 étapes.",
      en: 'UI/UX design for an Arabic online bookstore, made in Figma: home page, product page and a 3-step checkout.',
      ar: 'تصميم UI/UX لمكتبة إلكترونية باللغة العربية، أُنجز على Figma: الصفحة الرئيسية، وصفحة المنتج، ومسار طلب من 3 خطوات.',
    },
    client: { fr: 'Librairie en ligne en arabe', en: 'Arabic online bookstore', ar: 'مكتبة إلكترونية باللغة العربية' },
    role: {
      fr: "Projet freelance : UI/UX design de tout le site. Je n'ai pas réalisé le développement.",
      en: "Freelance project: UI/UX design of the whole site. I didn't build it.",
      ar: 'مشروع حرّ: تصميم UI/UX للموقع بالكامل. لم أتولَّ تطويره البرمجي.',
    },
    stack: ['Figma', 'UI design', 'UX design'],
    context: {
      fr: "Une librairie en ligne en arabe voulait une interface claire pour parcourir un grand catalogue, comprendre un livre avant de l'acheter et commander sans se perdre, le tout de droite à gauche.",
      en: 'An Arabic online bookstore wanted a clear interface to browse a large catalogue, understand a book before buying it and check out without getting lost, all right to left.',
      ar: 'أرادت مكتبة إلكترونية باللغة العربية واجهة واضحة لتصفّح كتالوج كبير، وفهم الكتاب قبل شرائه، وإتمام الطلب دون تيه، وكل ذلك من اليمين إلى اليسار.',
    },
    built: {
      fr: [
        "En-tête : recherche, catégories, choix de la langue et de la devise, panier et favoris",
        'Accueil : bannière, rubriques populaires en vignettes rondes et carrousels de produits',
        'Fiche produit : prix et stock, quantité, « Ajouter au panier » et « Acheter maintenant », fiche technique, produits liés et avis',
        'Tunnel de commande en 3 étapes : panier, adresse de livraison, paiement',
        "Toute l'interface pensée de droite à gauche (RTL)",
      ],
      en: [
        'Header: search, categories, language and currency switch, cart and wishlist',
        'Home page: banner, popular categories as round thumbnails and product carousels',
        'Product page: price and stock, quantity, “Add to cart” and “Buy now”, specs, related products and reviews',
        '3-step checkout: cart, delivery address, payment',
        'The whole interface designed right to left (RTL)',
      ],
      ar: [
        'الترويسة: البحث، والفئات، واختيار اللغة والعملة، والسلة، والمفضّلة',
        'الصفحة الرئيسية: لافتة، وأقسام رائجة في صور مصغّرة دائرية، وشرائط دوّارة للمنتجات',
        'صفحة المنتج: السعر والمخزون، والكمية، و«أضف إلى السلة» و«اشترِ الآن»، والمواصفات، والمنتجات ذات الصلة، والآراء',
        'مسار طلب من 3 خطوات: السلة، وعنوان التوصيل، والدفع',
        'الواجهة كلها مصمَّمة من اليمين إلى اليسار (RTL)',
      ],
    },
    challenges: [
      {
        title: { fr: 'Guider la commande pas à pas', en: 'Guiding checkout step by step', ar: 'إرشاد الطلب خطوة بخطوة' },
        text: {
          fr: "La commande est découpée en 3 étapes (panier, adresse, paiement), avec un indicateur de progression en haut de page et un récapitulatif de la commande qui reste à côté du formulaire : on sait toujours où on en est et combien on va payer.",
          en: 'Checkout is split into 3 steps (cart, address, payment), with a progress indicator at the top and an order summary that stays next to the form: you always know where you are and how much you will pay.',
          ar: 'قُسّم الطلب إلى 3 خطوات (السلة، العنوان، الدفع)، مع مؤشر تقدّم أعلى الصفحة وملخّص للطلب يبقى بجانب النموذج: فيعرف المستخدم دائمًا أين وصل وكم سيدفع.',
        },
      },
      {
        title: { fr: 'Une fiche produit qui répond avant l’achat', en: 'A product page that answers before you buy', ar: 'صفحة منتج تجيب قبل الشراء' },
        text: {
          fr: "Le prix, le stock et les boutons d'achat sont regroupés dans un même encadré. Les informations qu'un lecteur cherche (pages, langue, ISBN, éditeur, date de publication) sont alignées en icônes sous la description, et les avis sont en bas de page.",
          en: 'Price, stock and buy buttons are grouped in one box. The details a reader looks for (pages, language, ISBN, publisher, publication date) sit as icons under the description, and reviews are at the bottom of the page.',
          ar: 'جُمع السعر والمخزون وأزرار الشراء في إطار واحد. وتُعرض المعلومات التي يبحث عنها القارئ (عدد الصفحات، اللغة، ISBN، الناشر، تاريخ النشر) في أيقونات مصطفّة أسفل الوصف، والآراء في أسفل الصفحة.',
        },
      },
    ],
    result: { fr: 'Site en ligne, utilisé par le client.', en: 'Site live and in use by the client.', ar: 'الموقع منشور ويستخدمه العميل.' },
    cover: shot('tirryaq', 'maquette-accueil', 'desktop', 'Maquette · Accueil', 'Mockup · Home page', 'نموذج تصميم · الصفحة الرئيسية'),
    gallery: [
      shot('tirryaq', 'maquette-accueil', 'desktop', 'Maquette · Accueil', 'Mockup · Home page', 'نموذج تصميم · الصفحة الرئيسية'),
      shot('tirryaq', 'maquette-produit', 'desktop', 'Maquette · Fiche produit', 'Mockup · Product page', 'نموذج تصميم · صفحة المنتج'),
      shot('tirryaq', 'maquette-panier', 'desktop', 'Maquette · Commande, étape 1 (panier)', 'Mockup · Checkout, step 1 (cart)', 'نموذج تصميم · الطلب، الخطوة 1 (السلة)'),
      shot('tirryaq', 'maquette-paiement', 'desktop', 'Maquette · Commande, étape 3 (paiement)', 'Mockup · Checkout, step 3 (payment)', 'نموذج تصميم · الطلب، الخطوة 3 (الدفع)'),
      shot('tirryaq', 'accueil', 'desktop', 'Site en ligne (développé séparément)', 'Live site (built separately)', 'الموقع المنشور (طُوِّر بشكل منفصل)'),
      shot('tirryaq', 'accueil-mobile', 'mobile', 'Site en ligne sur mobile', 'Live site on mobile', 'الموقع المنشور على الجوّال'),
    ],
  },
  {
    slug: 'stretched-web',
    name: 'Stretched Web',
    featured: false,
    draft: true,
    year: '2023',
    sector: null,
    url: 'https://stretched-web.vercel.app/',
    repos: [],
    type: { fr: "Site d'agence · Next.js · GSAP", en: 'Agency website · Next.js · GSAP', ar: 'موقع وكالة · Next.js · GSAP' },
    summary: {
      fr: "Site d'une agence web créative : accueil animé, portfolio de réalisations avec une page par projet, services et studio.",
      en: 'Website for a creative web agency: animated home page, project portfolio with one page per project, services and studio.',
      ar: 'موقع وكالة ويب إبداعية: صفحة رئيسية متحركة، ومعرض أعمال مع صفحة لكل مشروع، والخدمات، والاستوديو.',
    },
    client: { fr: 'Stretched Web, agence web · poste de Développeur Frontend', en: 'Stretched Web, web agency · Frontend Developer role', ar: 'Stretched Web، وكالة ويب · منصب مطوّر واجهات أمامية (Frontend)' },
    role: { fr: 'Développeur Frontend (juin – août 2023).', en: 'Frontend Developer (June – August 2023).', ar: 'مطوّر واجهات أمامية (يونيو – أغسطس 2023).' },
    stack: ['Next.js 14', 'React', 'GSAP', 'ScrollTrigger', 'Tailwind CSS', 'Vercel'],
    context: {
      fr: "Une agence web doit prouver son savoir-faire dès son propre site : il doit être animé et soigné, montrer ses réalisations et donner envie de la contacter.",
      en: 'A web agency has to prove its skills on its own website: it must be animated and polished, show its work and make people want to get in touch.',
      ar: 'على وكالة الويب أن تثبت خبرتها من خلال موقعها الخاص أولًا: يجب أن يكون متحركًا ومتقنًا، وأن يعرض أعمالها ويحفّز الزوّار على التواصل معها.',
    },
    built: {
      fr: [
        "Écran d'accueil animé et page d'accueil avec réalisations récentes et avis clients",
        'Portfolio : liste des réalisations avec leurs prestations, et une page par projet',
        'Pages Services, Studio et Contact',
        'Données structurées (JSON-LD Organization) et Open Graph',
      ],
      en: [
        'Animated intro screen and home page with recent work and client testimonials',
        'Portfolio: list of projects with their services, and one page per project',
        'Services, Studio and Contact pages',
        'Structured data (JSON-LD Organization) and Open Graph',
      ],
      ar: [
        'شاشة افتتاحية متحركة وصفحة رئيسية تضم أحدث الأعمال وآراء العملاء',
        'معرض الأعمال: قائمة المشاريع مع الخدمات المقدَّمة في كل منها، وصفحة لكل مشروع',
        'صفحات الخدمات والاستوديو والتواصل',
        'بيانات منظَّمة (JSON-LD Organization) وOpen Graph',
      ],
    },
    challenges: [
      {
        title: { fr: 'Des animations liées au défilement', en: 'Scroll-driven animations', ar: 'حركات مرتبطة بالتمرير' },
        text: {
          fr: "Les titres et les sections s'animent au fil du défilement avec GSAP et son extension ScrollTrigger, pour un rendu fluide sans alourdir la lecture.",
          en: 'Headings and sections animate as you scroll with GSAP and its ScrollTrigger plugin, for a smooth feel that doesn’t get in the way of reading.',
          ar: 'تتحرّك العناوين والأقسام مع التمرير بفضل GSAP وإضافتها ScrollTrigger، لتجربة سلسة لا تثقل القراءة.',
        },
      },
      {
        title: { fr: 'Une page par réalisation', en: 'One page per project', ar: 'صفحة لكل مشروع' },
        text: {
          fr: 'Chaque réalisation a sa propre URL (par exemple /work/crib), construite sur le même gabarit : ajouter un projet ne demande pas de créer une nouvelle page à la main.',
          en: 'Every project has its own URL (for example /work/crib), built on the same template: adding a project doesn’t mean hand-building a new page.',
          ar: 'لكل مشروع رابطه الخاص (مثل ‎/work/crib)، مبنيّ على القالب نفسه: فإضافة مشروع لا تتطلّب إنشاء صفحة جديدة يدويًا.',
        },
      },
    ],
    result: { fr: 'Site en ligne.', en: 'Site live.', ar: 'الموقع منشور.' },
    cover: shot('stretched-web', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
    gallery: [
      shot('stretched-web', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
      shot('stretched-web', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال'),
      shot('stretched-web', 'realisations', 'desktop', 'Réalisations', 'Work', 'الأعمال'),
      shot('stretched-web', 'services', 'desktop', 'Services', 'Services', 'الخدمات'),
    ],
  },
  {
    slug: 'pristine-dental',
    name: 'Pristine Dental',
    featured: false,
    draft: true,
    year: '2025',
    sector: null, // learning project, not a client
    url: 'https://pristinedentalcenter.vercel.app/',
    repos: [],
    type: { fr: 'Projet personnel · Apprentissage', en: 'Personal project · Learning', ar: 'مشروع شخصي · للتعلّم' },
    summary: {
      fr: "Site vitrine de cabinet dentaire réalisé pour m'exercer : une longue page de contenu (soins, avis, Instagram, FAQ) rendue lisible sur tous les écrans.",
      en: 'Dental practice website built for practice: a long content page (treatments, reviews, Instagram, FAQ) made readable on every screen.',
      ar: 'موقع تعريفي لعيادة أسنان أنجزتُه للتدرّب: صفحة طويلة من المحتوى (العلاجات، الآراء، Instagram، الأسئلة الشائعة) تبقى سهلة القراءة على كل الشاشات.',
    },
    client: null,
    role: { fr: "Conception et développement, en projet personnel d'apprentissage.", en: 'Designed and built as a personal learning project.', ar: 'تصميم وتطوير، ضمن مشروع شخصي للتعلّم.' },
    stack: ['Next.js 14', 'React', 'Tailwind CSS', 'Lucide', 'Vercel'],
    context: {
      fr: "Projet fait pour pratiquer l'UI et le responsive avec Next.js (App Router) et Tailwind CSS, sur un cas concret : le site vitrine d'un cabinet dentaire, avec beaucoup de contenu à organiser et à garder lisible du mobile au grand écran.",
      en: 'A project to practise UI and responsive design with Next.js (App Router) and Tailwind CSS, on a concrete case: a dental practice website, with a lot of content to organise and keep readable from phone to large screen.',
      ar: 'مشروع للتدرّب على الواجهات والتصميم المتجاوب باستخدام Next.js (App Router) وTailwind CSS، على حالة واقعية: الموقع التعريفي لعيادة أسنان، بمحتوى كثير يجب تنظيمه وإبقاؤه سهل القراءة من الجوّال إلى الشاشات الكبيرة.',
    },
    built: {
      fr: [
        'Une page unique en sections : présentation, 6 soins, avis, Instagram avec vidéos, conseils et FAQ',
        'FAQ de 7 questions en accordéon',
        'Composants React séparés par section, mis en forme avec Tailwind CSS',
        'Icônes Lucide',
        'Mise en page responsive, du mobile au grand écran',
      ],
      en: [
        'A single page in sections: introduction, 6 treatments, reviews, Instagram with videos, advice and FAQ',
        '7-question FAQ in an accordion',
        'One React component per section, styled with Tailwind CSS',
        'Lucide icons',
        'Responsive layout, from phone to large screen',
      ],
      ar: [
        'صفحة واحدة مقسّمة إلى أقسام: التقديم، و6 علاجات، والآراء، وInstagram مع فيديوهات، والنصائح، والأسئلة الشائعة',
        'أسئلة شائعة من 7 أسئلة في قائمة قابلة للطيّ',
        'مكوّنات React منفصلة لكل قسم، منسّقة بـ Tailwind CSS',
        'أيقونات Lucide',
        'تخطيط متجاوب، من الجوّال إلى الشاشات الكبيرة',
      ],
    },
    challenges: [
      {
        title: { fr: 'Une page longue qui reste lisible sur mobile', en: 'A long page that stays readable on mobile', ar: 'صفحة طويلة تبقى سهلة القراءة على الجوّال' },
        text: {
          fr: "Tout tient sur une seule page. Les réponses de la FAQ sont repliées en accordéon, et la mise en page passe en une colonne sur mobile sans aucun défilement horizontal à 375 px.",
          en: 'Everything sits on one page. FAQ answers are collapsed in an accordion, and the layout switches to a single column on mobile with no horizontal scrolling at 375 px.',
          ar: 'كل شيء في صفحة واحدة. إجابات الأسئلة الشائعة مطويّة في قائمة قابلة للطيّ، والتخطيط ينتقل إلى عمود واحد على الجوّال دون أي تمرير أفقي عند عرض 375 بكسل.',
        },
      },
      {
        title: { fr: 'Les métadonnées avec Next.js', en: 'Metadata with Next.js', ar: 'البيانات الوصفية مع Next.js' },
        text: {
          fr: "Le titre et la description de la page sont déclarés avec l'API metadata de l'App Router de Next.js, plutôt qu'à la main dans le HTML.",
          en: "The page title and description are declared with the Next.js App Router metadata API, rather than by hand in the HTML.",
          ar: 'يُعرَّف عنوان الصفحة ووصفها عبر واجهة metadata في App Router الخاص بـ Next.js، بدلًا من كتابتهما يدويًا في HTML.',
        },
      },
    ],
    result: { fr: "Projet d'apprentissage, en ligne sur Vercel.", en: 'Learning project, live on Vercel.', ar: 'مشروع للتعلّم، منشور على Vercel.' },
    cover: shot('pristine-dental', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
    gallery: [
      shot('pristine-dental', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
      shot('pristine-dental', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال'),
      shot('pristine-dental', 'soins', 'desktop', 'Les soins', 'Treatments', 'العلاجات'),
    ],
  },
  {
    slug: 'tl-global',
    name: 'TL Global',
    featured: false,
    draft: true,
    year: '2025',
    sector: null, // learning project, not a client
    url: 'https://toufaiq.vercel.app/',
    repos: [],
    type: { fr: 'Projet personnel · Apprentissage', en: 'Personal project · Learning', ar: 'مشروع شخصي · للتعلّم' },
    summary: {
      fr: "Site vitrine d'entreprise d'aménagement intérieur réalisé pour m'exercer : réalisations filtrables et animations écrites entièrement en CSS.",
      en: 'Interior design company website built for practice: filterable projects and animations written entirely in CSS.',
      ar: 'موقع تعريفي لشركة تهيئة داخلية أنجزتُه للتدرّب: أعمال قابلة للتصفية، وحركات مكتوبة بالكامل بـ CSS.',
    },
    client: null,
    role: { fr: "Conception et développement, en projet personnel d'apprentissage.", en: 'Designed and built as a personal learning project.', ar: 'تصميم وتطوير، ضمن مشروع شخصي للتعلّم.' },
    stack: ['React 19', 'Create React App', 'CSS', 'Vercel'],
    context: {
      fr: "Projet fait pour pratiquer l'UI et le responsive avec React, sans framework CSS ni bibliothèque d'animation : le site vitrine d'une entreprise d'aménagement intérieur, avec ses services et une galerie de réalisations.",
      en: 'A project to practise UI and responsive design with React, with no CSS framework or animation library: an interior design company website, with its services and a gallery of projects.',
      ar: 'مشروع للتدرّب على الواجهات والتصميم المتجاوب باستخدام React، دون إطار CSS ولا مكتبة حركات: الموقع التعريفي لشركة تهيئة داخلية، بخدماتها ومعرض لأعمالها.',
    },
    built: {
      fr: [
        '6 services : aménagement intérieur, rénovation, design, mobilier sur mesure, finitions, gestion de projet',
        "Présentation de l'entreprise et de l'équipe",
        '6 réalisations filtrables par catégorie (résidentiel, commercial, rénovation)',
        'Animations en CSS pur (@keyframes)',
        'Mise en page responsive',
      ],
      en: [
        '6 services: interior fit-out, renovation, design, custom furniture, finishes, project management',
        'Company and team presentation',
        '6 projects filterable by category (residential, commercial, renovation)',
        'Pure CSS animations (@keyframes)',
        'Responsive layout',
      ],
      ar: [
        '6 خدمات: التهيئة الداخلية، والتجديد، والتصميم، والأثاث حسب الطلب، والتشطيبات، وإدارة المشاريع',
        'تقديم الشركة والفريق',
        '6 أعمال قابلة للتصفية حسب الفئة (سكني، تجاري، تجديد)',
        'حركات بـ CSS خالص (‎@keyframes)',
        'تخطيط متجاوب',
      ],
    },
    challenges: [
      {
        title: { fr: 'Des réalisations faciles à parcourir', en: 'Projects that are easy to browse', ar: 'أعمال سهلة التصفّح' },
        text: {
          fr: 'Les réalisations se filtrent par catégorie sans rechargement de page : le filtre actif est un simple état React, et la grille se met à jour instantanément.',
          en: 'Projects can be filtered by category without reloading the page: the active filter is plain React state, and the grid updates instantly.',
          ar: 'تُصفّى الأعمال حسب الفئة دون إعادة تحميل الصفحة: الفلتر النشط مجرّد حالة (state) في React، والشبكة تتحدّث فورًا.',
        },
      },
      {
        title: { fr: 'Des animations sans bibliothèque', en: 'Animations without a library', ar: 'حركات دون مكتبة' },
        text: {
          fr: "Toutes les animations (apparitions, effets de survol, flottements) sont écrites en CSS avec des @keyframes, sans bibliothèque d'animation, ce qui garde le JavaScript léger.",
          en: 'Every animation (reveals, hover effects, floating elements) is written in CSS with @keyframes, with no animation library, which keeps the JavaScript light.',
          ar: 'كل الحركات (الظهور، وتأثيرات مرور المؤشر، والطفو) مكتوبة بـ CSS عبر ‎@keyframes، دون مكتبة حركات، مما يُبقي JavaScript خفيفًا.',
        },
      },
    ],
    result: { fr: "Projet d'apprentissage, en ligne sur Vercel.", en: 'Learning project, live on Vercel.', ar: 'مشروع للتعلّم، منشور على Vercel.' },
    cover: shot('tl-global', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
    gallery: [
      shot('tl-global', 'accueil', 'desktop', 'Accueil', 'Home page', 'الصفحة الرئيسية'),
      shot('tl-global', 'accueil-mobile', 'mobile', 'Accueil sur mobile', 'Home page on mobile', 'الصفحة الرئيسية على الجوّال'),
      shot('tl-global', 'realisations', 'desktop', 'Réalisations filtrables', 'Filterable projects', 'أعمال قابلة للتصفية'),
    ],
  },
];
