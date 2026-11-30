import { useEffect } from 'react';
import { visibleSkills } from '../data/skills';
import { EMAIL } from '../data/profile';
import { useLanguage } from '../context/useLanguage';
import { FALLBACK_LANG, OG_LOCALES, urlForLang } from '../i18n/languages';

// title / description: the page's own, or the site's in the current language (translations seo)
const SEO = ({
  title: pageTitle,
  description: pageDescription,
  keywords = "Mohamed Sekkar, Full Stack Developer, React Developer, Laravel Developer, React Native, alternance 2026, Web Developer Paris, Web Developer France, MoSugar",
  image = "https://www.mohamedsekkar.com/og-image.png",
  url = "https://www.mohamedsekkar.com/",
  type = "website",
  section = "",
  index = true,
  follow = true
}) => {
  const { lang, languages, t } = useLanguage();
  const title = pageTitle ?? t.seo.title;
  const description = pageDescription ?? t.seo.description;
  // url is the page in French (no ?lang=); the canonical and og:url are this language's version
  const pageUrl = urlForLang(url, lang);

  useEffect(() => {
    document.title = title;

    const updateMetaTag = (name, content, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);

      if (element) {
        element.setAttribute('content', content);
      } else {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        element.setAttribute('content', content);
        document.head.appendChild(element);
      }
    };

    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('robots', `${index ? 'index' : 'noindex'}, ${follow ? 'follow' : 'nofollow'}`);

    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', image, true);
    updateMetaTag('og:url', pageUrl, true);
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:locale', OG_LOCALES[lang], true);
    replaceTags('meta[property="og:locale:alternate"]', languages.filter((l) => l !== lang).map((l) => ({
      tag: 'meta', property: 'og:locale:alternate', content: OG_LOCALES[l],
    })));

    updateMetaTag('twitter:title', title, true);
    updateMetaTag('twitter:description', description, true);
    updateMetaTag('twitter:image', image, true);
    updateMetaTag('twitter:url', pageUrl, true);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', pageUrl);
    } else {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', pageUrl);
      document.head.appendChild(canonical);
    }

    // Every language this page exists in (only the ones offered: Arabic stays out until it's live),
    // and x-default for visitors whose language isn't one of them
    replaceTags('link[rel="alternate"][hreflang]', [
      ...languages.map((l) => ({ tag: 'link', rel: 'alternate', hreflang: l, href: urlForLang(url, l) })),
      { tag: 'link', rel: 'alternate', hreflang: 'x-default', href: urlForLang(url, FALLBACK_LANG) },
    ]);

    if (section) {
      addSectionStructuredData(section, title, description, url);
    }

  }, [title, description, keywords, image, url, pageUrl, lang, languages, type, section, index, follow]);

  return null;
};

// Remove every head tag matching selector, then add one per entry ({ tag, ...attributes })
const replaceTags = (selector, entries) => {
  document.head.querySelectorAll(selector).forEach((el) => el.remove());
  for (const { tag, ...attributes } of entries) {
    const el = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value);
    document.head.appendChild(el);
  }
};

const addSectionStructuredData = (section, title, description, url) => {
  const existingScript = document.querySelector(`script[data-section="${section}"]`);
  if (existingScript) {
    existingScript.remove();
  }

  let structuredData;

  switch (section) {
    case 'about':
      structuredData = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": title,
        "description": description,
        "url": url,
        "mainEntity": {
          "@type": "Person",
          "name": "Mohamed Sekkar",
          "jobTitle": "Full-Stack Developer",
          "description": "25-year-old Full-Stack Developer based in Paris, Île-de-France"
        }
      };
      break;

    case 'skills':
      structuredData = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Technical Skills",
        "description": description,
        "url": url,
        "itemListElement": visibleSkills.map((skill, i) => ({ "@type": "ListItem", "position": i + 1, "name": skill.name }))
      };
      break;

    case 'services':
      structuredData = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Web Development Services",
        "description": description,
        "url": url,
        "provider": {
          "@type": "Person",
          "name": "Mohamed Sekkar"
        },
        "serviceType": [
          "Web Development",
          "Frontend Development",
          "Backend Development",
          "UI/UX Design",
          "Full-Stack Development"
        ]
      };
      break;

    case 'works':
      structuredData = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": title,
        "description": description,
        "url": url,
        "about": {
          "@type": "CreativeWork",
          "name": "Portfolio Projects"
        }
      };
      break;

    case 'contact':
      structuredData = {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": title,
        "description": description,
        "url": url,
        "mainEntity": {
          "@type": "ContactPoint",
          "contactType": "Professional Services",
          "email": EMAIL,
          "areaServed": "Worldwide"
        }
      };
      break;

    default:
      return;
  }

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-section', section);
  script.textContent = JSON.stringify(structuredData);
  document.head.appendChild(script);
};

export default SEO;
