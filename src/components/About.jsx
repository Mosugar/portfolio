import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { projectCount, sectorCount } from '../data/stats';
import { AVATAR_URL, isEmailLink, socialLinks } from '../data/profile';
import { trackEvent } from '../lib/analytics';
import { scrollToId } from '../router/navigation';
import AvailabilityBadge from './AvailabilityBadge';
import { fadeUp } from '../lib/motion';

const About = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      ref={ref}
      className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-[var(--surface)] px-[clamp(1.5rem,6vw,6rem)] pt-24 pb-16"
    >
      {/* SVG dot-grid background */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.18]">
        <defs>
          <pattern id="about-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.5" fill="rgba(139,92,246,0.6)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#about-dots)" />
      </svg>
      <motion.div
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        // w-full: in the centered flex column, mx-auto would otherwise shrink it and collapse the two columns
        className="relative z-[1] mx-auto w-full max-w-[1100px]"
      >
        {/* Label */}
        <motion.p variants={fadeUp} className="section-label mb-4">
          {t.about.label}
        </motion.p>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-16">
          {/* Left: photo + info */}
          <motion.div variants={fadeUp} className="flex flex-col gap-6">
            {/* Photo */}
            <div className="relative w-full max-w-[340px]">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--border)]">
                <img
                  src={AVATAR_URL}
                  alt="Mohamed Sekkar"
                  width={900}
                  height={892}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <AvailabilityBadge className="absolute start-3 bottom-3" />
            </div>

            {/* Meta info */}
            <div className="flex flex-col gap-[0.6rem]">
              <div className="flex items-center gap-2 text-[0.9rem] text-[var(--text-2)]">
                <MapPin size={14} className="text-[var(--accent)]" aria-hidden="true" />
                {t.about.location}
              </div>
              <div className="flex items-center gap-2 text-[0.9rem] text-[var(--text-2)]">
                <span aria-hidden="true" className="text-[14px] text-[var(--accent)]">✦</span>
                {t.about.age}
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  onClick={isEmailLink(href) ? () => trackEvent('contact_email_click', { link_location: 'about' }) : undefined}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  title={label}
                  aria-label={href.startsWith('http') ? `${label} (${t.a11y.newTab})` : label}
                  className="flex size-10 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--border)] text-[var(--text-2)] no-underline [transition:color_0.2s,border-color_0.2s,background-color_0.2s,transform_0.2s] hover:-translate-y-[2px] hover:border-[rgba(139,92,246,0.5)] hover:bg-[rgba(139,92,246,0.12)] hover:text-[var(--accent-light)] focus-visible:border-[rgba(139,92,246,0.5)] focus-visible:text-[var(--accent-light)]"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: text */}
          {/* @container: the name is sized from this column's width (cqi), so it stays on one line on desktop */}
          <motion.div variants={fadeUp} className="@container flex flex-col gap-6">
            {/* First screen of the page: the name is its main heading, styled like the old Hero title */}
            <div className="flex flex-col gap-4">
              <h1 className="m-0 font-display text-[clamp(2.75rem,11cqi,5rem)] leading-[1] font-bold tracking-[-0.04em] text-[var(--accent-light)]">
                {/* <bdi>: in Arabic (RTL) the final period would otherwise jump to the start of the name */}
                <bdi>Mohamed Sekkar.</bdi>
              </h1>
              <h2 className="m-0 font-display text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.2] font-bold tracking-[-0.02em] text-[var(--text)]">
                {t.about.h2a} <span className="text-[var(--accent-light)]">{t.about.h2b}</span>
              </h2>
            </div>

            <div className="flex flex-col gap-3 text-[0.95rem] leading-[1.65] text-[var(--text-2)]">
              <p className="m-0" dangerouslySetInnerHTML={{ __html: t.about.p1 }} />
              <p className="m-0" dangerouslySetInnerHTML={{ __html: t.about.p2 }} />
              <p className="m-0" dangerouslySetInnerHTML={{ __html: t.about.p3 }} />
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="#works"
                onClick={e => { e.preventDefault(); scrollToId('works'); }}
                className="btn-electric inline-flex cursor-pointer items-center gap-2 rounded-[10px] px-5 py-3 text-[0.875rem] font-semibold text-[var(--text)] no-underline"
              >
                {t.about.ctaProjects}
                <ArrowRight size={16} aria-hidden="true" className="flip-rtl" />
              </a>
              <a
                href="#contact"
                onClick={e => { e.preventDefault(); scrollToId('contact'); }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[10px] border border-[var(--border)] px-5 py-3 text-[0.875rem] font-semibold text-[var(--text-2)] no-underline [transition:all_0.2s] hover:border-[var(--border-accent)] hover:text-[var(--text)]"
              >
                {t.about.ctaContact}
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-[repeat(3,1fr)] gap-4">
              {[
                { value: '3+', label: t.about.stat1 },
                { value: String(projectCount), label: t.about.stat2 },
                { value: String(sectorCount), label: t.about.stat3 },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4"
                >
                  <div className="font-display text-[1.75rem] leading-none font-bold text-[var(--accent-light)]"><bdi dir="ltr">{value}</bdi></div>
                  <div className="mt-[0.3rem] text-[0.78rem] text-[var(--text-3)]">{label}</div>
                </div>
              ))}
            </div>

          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
