import { useEffect, useMemo, useState } from 'react';
import translations from '../i18n/translations';
import { LanguageContext } from './useLanguage';

const STORAGE_KEY = 'lang';

// Language shown for any text that isn't translated yet
const FALLBACK_LANG = 'fr';

// Arabic is being translated: offered in development only until every text has been reviewed
const SHOW_ARABIC = import.meta.env.DEV;
const LANGUAGES = Object.keys(translations).filter((l) => l !== 'ar' || SHOW_ARABIC);

const RTL_LANGUAGES = new Set(['ar']);

// The visitor's last choice, if storage is available and holds a language offered here
const savedLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.includes(saved) ? saved : FALLBACK_LANG;
  } catch {
    return FALLBACK_LANG;
  }
};

const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

// The fallback texts with every translated one laid over them, so a missing key shows French, never nothing.
// Arrays are merged by position: a translated list entry only needs its texts, the other fields come from French
const withFallback = (base, translated) => {
  if (Array.isArray(base) && Array.isArray(translated)) {
    return base.map((item, i) => (i in translated ? withFallback(item, translated[i]) : item));
  }
  if (!isPlainObject(base) || !isPlainObject(translated)) return translated;
  const merged = { ...base };
  for (const [key, value] of Object.entries(translated)) {
    merged[key] = key in base ? withFallback(base[key], value) : value;
  }
  return merged;
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(savedLang);
  const t = useMemo(
    () => (lang === FALLBACK_LANG ? translations[lang] : withFallback(translations[FALLBACK_LANG], translations[lang])),
    [lang]
  );
  // Text from the data files ({ fr, en, … }) in the current language, French until it's translated
  const pick = (field) => field[lang] ?? field[FALLBACK_LANG];

  // Keep <html lang> and dir in sync so screen readers, search engines and right-to-left layout follow the language
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL_LANGUAGES.has(lang) ? 'rtl' : 'ltr';
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* private mode: the choice just isn't remembered */ }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, languages: LANGUAGES, setLang, t, pick }}>
      {children}
    </LanguageContext.Provider>
  );
};
