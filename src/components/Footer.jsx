import React, { useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Send, CheckCircle, AlertCircle } from 'lucide-react';
import MoSugarLogo from './MoSugarLogo';
import { useForm, ValidationError } from '@formspree/react';
import { useLanguage } from '../context/useLanguage';
import { isEmailLink, socialLinks } from '../data/profile';
import { fadeUp } from '../lib/motion';
import { analyticsEnabled, openConsent, trackEvent } from '../lib/analytics';

const inputClass =
  'w-full rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-[0.88rem] text-[var(--text)] outline-none [transition:border-color_0.2s] focus:border-[var(--border-accent)]';

const BUILT_WITH = [
  { name: 'React',         className: 'text-[#61dafb] bg-[#61dafb12] border-[#61dafb28]' },
  { name: 'Vite',          className: 'text-[#a78bfa] bg-[#a78bfa12] border-[#a78bfa28]' },
  { name: 'Framer Motion', className: 'text-[#ff4d9e] bg-[#ff4d9e12] border-[#ff4d9e28]' },
  { name: 'Tailwind CSS',  className: 'text-[#38bdf8] bg-[#38bdf812] border-[#38bdf828]' },
  { name: 'Formspree',     className: 'text-[#f97316] bg-[#f9731612] border-[#f9731628]' },
];

const Footer = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [state, handleSubmit] = useForm('xjyydkwn');

  return (
    <footer
      id="contact"
      ref={ref}
      className="bg-[var(--surface)] px-[clamp(1.5rem,6vw,6rem)] pt-[clamp(5rem,10vw,9rem)] pb-[clamp(2rem,4vw,3rem)]"
    >
      <motion.div
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        className="mx-auto max-w-[1100px]"
      >
        {/* Top */}
        <div className="mb-20 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-16">

          {/* Left — Contact form */}
          <div>
            <motion.p variants={fadeUp} className="section-label mb-4">
              {t.footer.label}
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="m-0 mb-4 font-display text-[clamp(2rem,4vw,2.8rem)] leading-[1.1] font-bold tracking-[-0.02em] text-[var(--text)]"
            >
              {t.footer.h2a}<br />
              <span className="text-[var(--accent-light)]">{t.footer.h2b}</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mb-7 text-[0.9rem] leading-[1.7] text-[var(--text-2)]">
              {t.footer.tagline}
            </motion.p>

            <AnimatePresence mode="wait">
              {state.succeeded ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3 rounded-xl border border-[rgba(34,197,94,0.3)] bg-[rgba(34,197,94,0.07)] p-5 text-[0.9rem] text-[#86efac]"
                >
                  <CheckCircle size={18} className="shrink-0" aria-hidden="true" />
                  {t.footer.form.success}
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  variants={fadeUp}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-3"
                >
                  <div className="grid grid-cols-[1fr_1fr] gap-3">
                    <input
                      name="name"
                      dir="auto"
                      type="text"
                      required
                      placeholder={t.footer.form.name}
                      aria-label={t.footer.form.name}
                      autoComplete="name"
                      className={inputClass}
                    />
                    <input
                      name="email"
                      dir="ltr"
                      type="email"
                      required
                      placeholder={t.footer.form.email}
                      aria-label={t.footer.form.email}
                      autoComplete="email"
                      className={`${inputClass} rtl:text-right`}
                    />
                    <ValidationError field="email" errors={state.errors} className="col-span-full text-[0.78rem] text-[#f87171]" />
                  </div>
                  <textarea
                    name="message"
                    dir="auto"
                    required
                    rows={4}
                    placeholder={t.footer.form.message}
                    aria-label={t.footer.form.message}
                    className={`${inputClass} min-h-[110px] resize-y`}
                  />
                  <ValidationError field="message" errors={state.errors} className="text-[0.78rem] text-[#f87171]" />

                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="btn-electric inline-flex w-fit cursor-pointer items-center justify-center gap-2 rounded-[10px] border-none bg-none px-7 py-[0.8rem] text-[0.9rem] font-semibold text-[var(--text)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <Send size={14} aria-hidden="true" />
                    {state.submitting ? t.footer.form.sending : t.footer.form.send}
                  </button>

                  {/* Field errors above come from Formspree (in English); this one is in the visitor's language */}
                  {state.errors && !state.submitting && (
                    <p role="alert" className="m-0 flex items-center gap-2 text-[0.82rem] text-[#f87171]">
                      <AlertCircle size={15} className="shrink-0" aria-hidden="true" />
                      {t.footer.form.error}
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right — Links */}
          <div>
            <motion.p variants={fadeUp} className="section-label mb-6">
              {t.footer.findMe}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col gap-3">
              {socialLinks.map(({ href, label, sub, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  onClick={isEmailLink(href) ? () => trackEvent('contact_email_click', { link_location: 'footer' }) : undefined}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex cursor-pointer items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-5 py-4 no-underline [transition:border-color_0.2s,background-color_0.2s,transform_0.2s] hover:-translate-y-[2px] hover:border-[rgba(139,92,246,0.5)] hover:bg-[rgba(139,92,246,0.06)] focus-visible:border-[rgba(139,92,246,0.5)]"
                >
                  <div className="flex size-9 items-center justify-center rounded-lg border border-[var(--border-accent)] bg-[rgba(139,92,246,0.1)] text-[var(--accent-light)] [transition:background-color_0.2s,color_0.2s] group-hover:bg-[var(--accent)] group-hover:text-white group-focus-visible:bg-[var(--accent)] group-focus-visible:text-white">
                    <Icon size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-[0.9rem] font-medium text-[var(--text)]">{label}</div>
                    <div className="text-[0.78rem] text-[var(--text-3)]">{sub}</div>
                  </div>
                  {href.startsWith('http') && <span className="sr-only">({t.a11y.newTab})</span>}
                  <ArrowUpRight size={14} className="flip-rtl ms-auto text-[var(--text-3)] [transition:color_0.2s,translate_0.2s] group-hover:translate-x-[2px] group-hover:-translate-y-[2px] rtl:group-hover:-translate-x-[2px] group-hover:text-[var(--accent-light)]" aria-hidden="true" />
                </a>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col gap-5 border-t border-[var(--border)] pt-8"
        >
          {/* Top row: logo + copyright */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="#"
              aria-label={t.a11y.backToTop}
              onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="cursor-pointer rounded-md text-[var(--text-3)] [transition:color_0.2s,transform_0.2s] hover:-translate-y-[1px] hover:text-[var(--accent-light)] focus-visible:text-[var(--accent-light)]"
            >
              <MoSugarLogo className="h-5" />
            </a>
            <p className="m-0 text-[0.8rem] text-[var(--text-3)]">
              <bdi>© {new Date().getFullYear()} Mohamed Sekkar</bdi> · {t.footer.copyright}
              {/* Lets visitors change their analytics choice at any time */}
              {analyticsEnabled && (
                <>
                  {' · '}
                  <button
                    type="button"
                    onClick={openConsent}
                    className="cursor-pointer border-none bg-transparent p-0 text-inherit underline-offset-2 [transition:color_0.2s] hover:text-[var(--accent-light)] hover:underline"
                  >
                    {t.consent.manage}
                  </button>
                </>
              )}
            </p>
          </div>

          {/* Built with */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[0.72rem] text-[var(--text-3)]">
              {t.footer.builtWith}
            </span>
            {BUILT_WITH.map(({ name, className }) => (
              <span
                key={name}
                className={`rounded-full border px-[0.55rem] py-[0.18rem] text-[0.68rem] font-medium tracking-[0.01em] ${className}`}
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
