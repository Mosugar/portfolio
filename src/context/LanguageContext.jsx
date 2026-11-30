import { useEffect, useState } from 'react';
import translations from '../i18n/translations';
import { LanguageContext } from './useLanguage';

const STORAGE_KEY = 'lang';

// Language shown for any text that isn't translated yet
const FALLBACK_LANG = 'fr';

// The visitor's last choice, if storage is available and holds a known language
const savedLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved in translations ? saved : 'fr';
  } catch {
    return 'fr';
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(savedLang);
  const languages = Object.keys(translations);
  const t = translations[lang];
  // Text from the data files ({ fr, en, … }) in the current language, French until it's translated
  const pick = (field) => field[lang] ?? field[FALLBACK_LANG];

  // Keep <html lang> in sync so screen readers and search engines get the right language
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* private mode: the choice just isn't remembered */ }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, languages, setLang, t, pick }}>
      {children}
    </LanguageContext.Provider>
  );
};
