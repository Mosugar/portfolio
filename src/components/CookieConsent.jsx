import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';
import { CONSENT_OPEN_EVENT, analyticsEnabled, getConsent, setConsent } from '../lib/analytics';
import { EASE_OUT } from '../lib/motion';

// Asked once (CNIL): Accept and Refuse get the same size and weight, and the choice is kept in localStorage.
// The footer's "Cookies" link opens it again. Above Sugar (z-999) so the buttons are never covered on phones
const CookieConsent = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(() => analyticsEnabled && getConsent() === null);

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!analyticsEnabled) return null;

  const choose = (choice) => {
    setConsent(choice);
    setOpen(false);
  };

  const button = 'flex-1 cursor-pointer rounded-full border px-5 py-2.5 text-sm font-medium transition-colors';

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          role="region"
          aria-label={t.consent.label}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          className="fixed inset-x-3 bottom-3 z-[1000] rounded-2xl border border-[var(--border-accent)] bg-[rgba(17,17,24,0.92)] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-[20px] sm:inset-x-auto sm:start-6 sm:bottom-6 sm:max-w-[400px]"
        >
          <p className="section-label m-0 mb-2">{t.consent.label}</p>
          <p className="m-0 text-[0.85rem] leading-[1.6] text-[var(--text-2)]">{t.consent.text}</p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => choose('denied')}
              className={`${button} border-[var(--border-accent)] bg-transparent text-[var(--accent-light)] hover:border-[rgba(139,92,246,0.55)] hover:bg-[rgba(139,92,246,0.12)] hover:text-[#c4b5fd]`}
            >
              {t.consent.refuse}
            </button>
            {/* Darker than --accent so white text passes WCAG AA, like the other primary buttons */}
            <button
              type="button"
              onClick={() => choose('granted')}
              className={`${button} border-[#7c3aed] bg-[#7c3aed] text-white hover:bg-[#6d28d9]`}
            >
              {t.consent.accept}
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
