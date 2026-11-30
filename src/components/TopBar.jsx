import { useEffect, useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import MoSugarLogo from './MoSugarLogo';

// Fixed logo over the home page, back to top on click.
// Nothing on the right: the menu button (phones) and the scrolled nav (desktop) take that corner
const TopBar = () => {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  // Once the page moves, content slides under the bar: give it a background so the logo stays readable
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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
    </div>
  );
};

export default TopBar;
