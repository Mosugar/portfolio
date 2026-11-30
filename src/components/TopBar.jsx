import { useEffect, useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useMediaQuery } from '../hooks/useMediaQuery';
import MoSugarLogo from './MoSugarLogo';

const LANGS = ['fr', 'en'];

// Fixed bar over the home page: logo (back to top) on the left, FR/EN switch on the right.
// On desktop the switch steps aside once the scrolled nav (which has its own) shows up
const TopBar = () => {
  const { lang, toggle, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [navShown, setNavShown] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const switchHidden = isDesktop && navShown;

  // Once the page moves, content slides under the bar: give it a background so the logo stays readable
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // Same threshold as the desktop nav in CyberpunkNavigation
      setNavShown(window.scrollY > 60);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 right-0 left-0 z-50 flex items-center justify-between border-b px-[clamp(1.5rem,6vw,6rem)] py-6 [transition:background-color_0.3s,border-color_0.3s,backdrop-filter_0.3s] ${
        scrolled
          ? 'border-[var(--border)] bg-[rgba(9,9,15,0.72)] backdrop-blur-[16px]'
          : 'border-transparent bg-transparent'
      }`}
    >
      <a
        href="/"
        aria-label={t.a11y.backToTop}
        onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        className="cursor-pointer rounded-md text-[var(--text)] opacity-90 [transition:color_0.2s,opacity_0.2s,transform_0.2s] hover:-translate-y-[1px] hover:text-[var(--accent-light)] hover:opacity-100 focus-visible:text-[var(--accent-light)]"
      >
        <MoSugarLogo />
      </a>

      {/* max-md:mr: leaves room for the fixed menu button in the corner on phones */}
      <button
        type="button"
        onClick={toggle}
        aria-label={t.a11y.switchLang}
        tabIndex={switchHidden ? -1 : undefined}
        aria-hidden={switchHidden || undefined}
        className={`flex cursor-pointer items-center gap-0.5 rounded-[10px] border border-[rgba(139,92,246,0.2)] bg-[rgba(17,17,24,0.6)] p-[3px] text-[0.7rem] font-semibold tracking-[0.06em] [transition:opacity_0.3s] max-md:mr-12 ${
          switchHidden ? 'pointer-events-none opacity-0' : ''
        }`}
      >
        {LANGS.map((l) => (
          <span
            key={l}
            className={`rounded-[7px] px-2 py-1 uppercase [transition:background-color_0.2s,color_0.2s] ${
              l === lang ? 'bg-[rgba(139,92,246,0.22)] text-[#f4f4f8]' : 'text-[var(--text-2)]'
            }`}
          >
            {l}
          </span>
        ))}
      </button>
    </div>
  );
};

export default TopBar;
