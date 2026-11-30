import { motion } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';
import { useMediaQuery } from '../hooks/useMediaQuery';
import MoSugarLogo from './MoSugarLogo';

// Fixed bar over the home page: logo (back to top) on the left, availability badge on the right
const TopBar = () => {
  const { t } = useLanguage();
  const isMobile = useMediaQuery('(max-width: 767px)');

  return (
    <div className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-[clamp(1.5rem,6vw,6rem)] py-6">
      <a
        href="/"
        aria-label={t.a11y.backToTop}
        onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        className="cursor-pointer rounded-md text-[var(--text)] opacity-90 [transition:color_0.2s,opacity_0.2s,transform_0.2s] hover:-translate-y-[1px] hover:text-[var(--accent-light)] hover:opacity-100 focus-visible:text-[var(--accent-light)]"
      >
        <MoSugarLogo />
      </a>
      {/* On phones the menu button takes this corner */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex items-center gap-2 rounded-full border border-[rgba(34,197,94,0.3)] bg-[rgba(34,197,94,0.07)] px-[0.9rem] py-[0.4rem]"
        >
          <span className="inline-block size-[7px] animate-status-pulse rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e]" />
          <span className="text-[0.72rem] font-medium tracking-[0.03em] text-[#86efac]">
            {t.hero.available}
          </span>
        </motion.div>
      )}
    </div>
  );
};

export default TopBar;
