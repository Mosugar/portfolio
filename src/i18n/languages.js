// Languages offered on the site and how each one is reached by URL (?lang=…, French has the bare URL)
import translations from './translations';

// Language shown for any text that isn't translated yet, and the one at the bare URL
export const FALLBACK_LANG = 'fr';

export const LANGUAGES = Object.keys(translations);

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

export const LANG_STORAGE_KEY = 'lang';

// The language in the URL (?lang=…) first, then the visitor's last choice if storage holds one offered here
export const initialLang = () => {
  const fromUrl = langFromUrl();
  if (fromUrl) return fromUrl;
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return LANGUAGES.includes(saved) ? saved : FALLBACK_LANG;
  } catch {
    return FALLBACK_LANG;
  }
};

// Before the first render: save the language and put it in the URL right away. Saving it first matters,
// because a French link loses its ?lang=fr here, and the provider then finds French in storage
export const settleInitialLang = () => {
  const lang = initialLang();
  try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch { /* private mode: the URL alone carries it */ }
  syncUrlLang(lang);
};

// The ?lang= of the current page, to carry over to the next one
export const currentLangParam = () => new URLSearchParams(window.location.search).get(PARAM);
export const LANG_PARAM = PARAM;
