import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { scrollToId } from '../router/navigation';
import MoSugarLogo from './MoSugarLogo';

// matter-js physics — desktop only, so only fetched when it's actually shown
const FolderFloat = lazy(() => import('./FolderFloat'));

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const Hero = () => {
  const { t } = useLanguage();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isMobile = useMediaQuery('(max-width: 767px)');

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-visible bg-[var(--bg)] px-[clamp(1.5rem,6vw,6rem)]"
    >
      {/* Violet ambient glow */}
      <div className="pointer-events-none absolute top-[30%] left-1/2 z-0 h-[50vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.12)_0%,transparent_70%)]" />

      {/* Top bar: logo left + status right */}
      <div className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-[clamp(1.5rem,6vw,6rem)] py-6">
        <a
          href="#home"
          aria-label={t.a11y.backToTop}
          onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="cursor-pointer rounded-md text-[var(--text)] opacity-90 [transition:color_0.2s,opacity_0.2s,transform_0.2s] hover:-translate-y-[1px] hover:text-[var(--accent-light)] hover:opacity-100 focus-visible:text-[var(--accent-light)]"
        >
          <MoSugarLogo />
        </a>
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

      {/* Main content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-[1] max-w-[900px] pt-16"
      >
        {/* Badge — mobile only, sits in content flow */}
        {isMobile && (
          <motion.div
            variants={item}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[rgba(34,197,94,0.3)] bg-[rgba(34,197,94,0.07)] px-[0.85rem] py-[0.35rem]"
          >
            <span className="inline-block size-[6px] animate-status-pulse rounded-full bg-[#22c55e] shadow-[0_0_6px_#22c55e]" />
            <span className="text-[0.7rem] font-medium tracking-[0.03em] text-[#86efac]">{t.hero.available}</span>
          </motion.div>
        )}

        {/* Label */}
        <motion.p variants={item} className="section-label mb-6">
          {t.hero.label}
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={item}
          className="m-0 mb-8 font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.95] font-bold tracking-[-0.03em] text-[var(--text)]"
        >
          <span className="text-[var(--accent-light)]">Mohamed</span><br />
          <span className="text-[var(--accent-light)]">Sekkar.</span>
        </motion.h1>

        {/* Tagline: shown at once, no fade, since it's the page's largest text (LCP) */}
        <p className="mb-10 max-w-[520px] text-[clamp(1rem,2vw,1.2rem)] leading-[1.65] text-[var(--text-2)]">
          {t.hero.tagline}
        </p>

        {/* CTAs */}
        <motion.div variants={item} className="flex flex-wrap gap-4">
          <a
            href="#works"
            onClick={e => { e.preventDefault(); scrollToId('works'); }}
            className="btn-electric inline-flex cursor-pointer items-center gap-2 rounded-[10px] px-7 py-3 text-[0.9rem] font-semibold text-[var(--text)] no-underline [transition:opacity_0.2s]"
          >
            {t.hero.cta1}
            <ArrowRight size={16} aria-hidden="true" />
          </a>

          <a
            href="#contact"
            onClick={e => { e.preventDefault(); scrollToId('contact'); }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[10px] border border-[var(--border)] px-7 py-3 text-[0.9rem] font-semibold text-[var(--text-2)] no-underline [transition:all_0.2s] hover:border-[var(--border-accent)] hover:text-[var(--text)]"
          >
            {t.hero.cta2}
          </a>
        </motion.div>
      </motion.div>

      {/* Folder — desktop only */}
      {isDesktop && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-[28%] right-[clamp(3rem,10vw,10rem)] z-[2]"
        >
          <Suspense fallback={null}>
            <FolderFloat
              label={t.about.folderLabel}
              items={t.about.folderItems}
              trigger="hover"
              physics={true}
              folderColor="#1e1e28"
              frontColor="#2d2a3e"
              paperColor="#f4f0ff"
              itemColor="#ede9fe"
              itemTextColor="#3b1f6e"
              labelColor="#c4b5fd"
              width={200}
              height={148}
              radius={14}
              spread={160}
              lift={30}
              tilt={8}
              bounce={0.35}
            />
          </Suspense>
        </motion.div>
      )}

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-10 left-[clamp(1.5rem,6vw,6rem)] flex items-center gap-2 text-[0.75rem] tracking-[0.1em] text-[var(--text-2)] uppercase"
      >
        <span>{t.hero.scroll}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  );
};

export default Hero;
