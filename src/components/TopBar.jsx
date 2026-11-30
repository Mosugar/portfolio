import { motion } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';
import { useMediaQuery } from '../hooks/useMediaQuery';
import MoSugarLogo from './MoSugarLogo';
import AvailabilityBadge from './AvailabilityBadge';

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
      {/* On phones the menu button takes this corner: the badge sits next to the About CTAs instead */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <AvailabilityBadge />
        </motion.div>
      )}
    </div>
  );
};

export default TopBar;
