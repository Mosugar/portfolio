import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';
import { navigate, usePathname, labRouteFrom, LAB_PATH } from '../router/navigation';
import { useMediaQuery } from '../hooks/useMediaQuery';
import LanguageSwitch from './LanguageSwitch';

const NAV_ITEMS = [
  // The About section opens the page, so "home" (back to top) also covers it
  { id: 'home',       key: 'home' },
  { id: 'skills',     key: 'skills' },
  { id: 'experience', key: 'experience' },
  { id: 'resume',     key: 'resume' },
  { id: 'works',      key: 'works' },
  // A page of its own, not a section of the home page
  { id: 'lab',        key: 'lab', path: LAB_PATH },
  { id: 'contact',    key: 'contact' },
];

const BottomNavigation = () => {
  const { t } = useLanguage();
  const [scrollSection, setScrollSection] = useState('home');
  const onLab = labRouteFrom(usePathname()) !== null;
  // On a Lab page no home section is in view, except the footer (contact)
  const activeSection = onLab && scrollSection === 'home' ? 'lab' : scrollSection;
  const [scrolled, setScrolled] = useState(false);
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 60);
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) current = item.id;
        }
      }
      setScrollSection(current);
    };
    // Scroll can fire several times per frame: measure the sections at most once per frame
    const handleScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (!menuOpen) return () => { document.body.style.overflow = ''; };
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const page = NAV_ITEMS.find((item) => item.id === id)?.path;
    setTimeout(() => {
      if (page) {
        navigate(page);
        return;
      }
      const onHome = window.location.pathname === '/';
      const el = document.getElementById(id);
      // On a project page, sections other than the footer live on the home page
      if (!onHome && (id === 'home' || !el)) navigate(id === 'home' ? '/' : `/#${id}`);
      else if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
      else el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setScrollSection(id);
    }, menuOpen ? 300 : 0);
  };

  if (isMobile) {
    return (
      <>
        {/* Burger button — always visible on mobile */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="fixed top-[1.1rem] end-5 z-[1002] flex size-[42px] cursor-pointer flex-col items-center justify-center gap-[5px] rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(17,17,24,0.9)] p-0 shadow-[0_4px_20px_rgba(0,0,0,0.4)] backdrop-blur-[16px]"
        >
          <motion.span aria-hidden="true" animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }}
            className="block h-[2px] w-[18px] rounded-[2px] bg-[#f4f4f8]" />
          <motion.span aria-hidden="true" animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} transition={{ duration: 0.2 }}
            className="me-1 block h-[2px] w-[14px] self-end rounded-[2px] bg-[#8888a8]" />
          <motion.span aria-hidden="true" animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }}
            className="block h-[2px] w-[18px] rounded-[2px] bg-[#f4f4f8]" />
        </motion.button>

        {/* Full-screen overlay menu, above Sugar (z-999) and the cookie banner (z-1000) */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-menu"
              aria-label={t.a11y.mainNav}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[1001] flex flex-col items-center justify-center gap-1 bg-[rgba(9,9,15,0.97)] backdrop-blur-[24px]"
            >
              {NAV_ITEMS.map((item, i) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: i * 0.05, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => scrollTo(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`cursor-pointer rounded-xl border-none bg-none px-6 py-2 font-display text-[clamp(1.6rem,7vw,2.2rem)] font-bold tracking-[-0.02em] [transition:color_0.2s] ${
                      isActive ? 'text-[#a78bfa] opacity-100' : 'text-[#f4f4f8] opacity-70'
                    }`}
                  >
                    {t.nav[item.key]}
                  </motion.button>
                );
              })}

              {/* Language switch */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: NAV_ITEMS.length * 0.05 + 0.1 }}
                className="mt-6"
              >
                <LanguageSwitch large />
              </motion.div>
            </motion.nav>
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <AnimatePresence>
      {scrolled && (
        // No -translate-x-1/2: framer's y animation owns `transform`, so the nav renders from left: 50% (right: 50% in RTL, mirrored)
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          aria-label={t.a11y.mainNav}
          className="fixed top-5 left-1/2 z-[100] rtl:right-1/2 rtl:left-auto flex items-center gap-[2px] rounded-[14px] border border-[rgba(255,255,255,0.07)] bg-[rgba(17,17,24,0.85)] p-[5px] shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-[20px]"
        >
          {NAV_ITEMS.map(item => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative cursor-pointer rounded-[10px] border-none bg-none px-[0.9rem] py-[0.45rem] text-[0.8rem] whitespace-nowrap [transition:color_0.2s] ${
                  isActive ? 'font-semibold text-[#f4f4f8]' : 'font-normal text-[#8888a8]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-[10px] border border-[rgba(139,92,246,0.3)] bg-[rgba(139,92,246,0.18)]"
                    transition={{ type: 'spring', duration: 0.4, bounce: 0.2 }}
                  />
                )}
                <span className="relative z-[1]">{t.nav[item.key]}</span>
              </button>
            );
          })}

          <div aria-hidden="true" className="mx-1 h-5 w-px bg-[rgba(255,255,255,0.08)]" />

          <LanguageSwitch />
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default BottomNavigation;
