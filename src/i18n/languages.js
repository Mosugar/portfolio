// Languages offered on the site and how each one is reached by URL (?lang=…, French has the bare URL)
import translations from './translations';

// Language shown for any text that isn't translated yet, and the one at the bare URL
export const FALLBACK_LANG = 'fr';

// Arabic is being reviewed: offered in development and on Vercel previews (see vite.config.js), not in production yet
const SHOW_ARABIC = import.meta.env.DEV || import.meta.env.VITE_SHOW_ARABIC === 'true';
export const LANGUAGES = Object.keys(translations).filter((l) => l !== 'ar' || SHOW_ARABIC);

export const RTL_LANGUAGES = new Set(['ar']);

export const OG_LOCALES = { fr: 'fr_FR', en: 'en_US', ar: 'ar_AR' };

const PARAM = 'lang';

// The language asked for in the current URL, if it's one offered here
export const langFromUrl = () => {
  const asked = new URLSearchParams(window.location.search).get(PARAM);
  return LANGUAGES.includes(asked) ? asked : null;
};

// The address of a page (absolute or relative, without query) in a given language
export const urlForLang = (url, lang) => (lang === FALLBACK_LANG ? url : `${url}?${PARAM}=${lang}`);

// Keep ?lang= in the address bar in step with the language shown, so a shared link opens in that language
export const syncUrlLang = (lang) => {
  const url = new URL(window.location.href);
  if (lang === FALLBACK_LANG) url.searchParams.delete(PARAM);
  else url.searchParams.set(PARAM, lang);
  const next = url.pathname + url.search + url.hash;
  if (next !== window.location.pathname + window.location.search + window.location.hash) {
    window.history.replaceState(window.history.state, '', next);
  }
};

// The ?lang= of the current page, to carry over to the next one
export const currentLangParam = () => new URLSearchParams(window.location.search).get(PARAM);
export const LANG_PARAM = PARAM;
