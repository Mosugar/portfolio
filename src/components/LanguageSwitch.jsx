import { useLanguage } from '../context/useLanguage';

// Each language under its own name, so the button reads right whatever language the page is in
const LANGUAGE_NAMES = { fr: 'Français', en: 'English', ar: 'العربية' };

// Segmented FR | EN (| AR) control, one button per language
// large: the bigger version used in the full-screen mobile menu
const LanguageSwitch = ({ large = false, className = '' }) => {
  const { lang, languages, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      className={`flex items-center gap-0.5 rounded-[10px] border border-[rgba(139,92,246,0.2)] bg-[rgba(17,17,24,0.6)] p-[3px] font-semibold tracking-[0.06em] ${
        large ? 'text-[0.85rem]' : 'text-[0.7rem]'
      } ${className}`}
    >
      {languages.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => setLang(l)}
          aria-pressed={l === lang}
          aria-label={LANGUAGE_NAMES[l]}
          title={LANGUAGE_NAMES[l]}
          className={`cursor-pointer rounded-[7px] border-none uppercase [transition:background-color_0.2s,color_0.2s] ${
            large ? 'px-4 py-2' : 'px-2 py-1'
          } ${
            l === lang
              ? 'bg-[rgba(139,92,246,0.22)] text-[#f4f4f8]'
              : 'bg-transparent text-[var(--text-2)] hover:text-[var(--text)]'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitch;
