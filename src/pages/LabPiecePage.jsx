import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import GithubIcon from '../components/GithubIcon';
import { labPieces, labTitle } from '../data/lab';
import { useLanguage } from '../context/useLanguage';
import { useMediaQuery } from '../hooks/useMediaQuery';
import Link from '../router/Link';
import { LAB_PATH, labPath } from '../router/navigation';
import SEO from '../components/SEO';
import { fadeUpSmall } from '../lib/motion';

const SITE_URL = 'https://www.mohamedsekkar.com';

const BUTTON = 'inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium no-underline transition-colors';
// Darker than --accent so white text passes WCAG AA, like the case study buttons
const PRIMARY = `${BUTTON} border-[#7c3aed] bg-[#7c3aed] text-white hover:bg-[#6d28d9]`;
const SECONDARY = `${BUTTON} border-[var(--border-accent)] text-[var(--accent-light)] hover:border-[rgba(139,92,246,0.55)] hover:bg-[rgba(139,92,246,0.12)] hover:text-[#c4b5fd]`;

// The video only starts downloading once it comes near the screen; until then the poster stands in.
// With reduced motion it doesn't play on its own: the visitor gets the controls instead
const LabVideo = ({ piece, label }) => {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: '300px 0px' });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // React sets muted as a property, not an attribute: make sure it's on before asking to play
  useEffect(() => {
    const video = ref.current;
    if (!near || !video || reduced) return;
    video.muted = true;
    video.play().catch(() => { /* autoplay refused (e.g. low-power mode): the poster stays */ });
  }, [near, reduced]);

  return (
    <div className="mx-auto aspect-[9/16] w-full max-w-[calc(min(80svh,760px)*9/16)] overflow-hidden rounded-2xl border border-[var(--border)] bg-black shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
      <video
        ref={ref}
        src={near ? piece.video : undefined}
        poster={piece.poster}
        autoPlay={!reduced}
        controls={reduced}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="block size-full object-cover"
      />
    </div>
  );
};

const NotFound = ({ t }) => (
  <div className="mx-auto max-w-[700px] py-[clamp(6rem,14vw,10rem)] text-center">
    <SEO title={`${t.lab.notFound} | Mohamed Sekkar`} description={t.lab.notFoundText} index={false} />
    <h1 className="m-0 font-display text-4xl font-bold text-[var(--text)]">{t.lab.notFound}</h1>
    <p className="mt-4 text-[var(--text-2)]">{t.lab.notFoundText}</p>
    <Link to={LAB_PATH} className="mt-8 inline-flex items-center gap-2 text-sm text-[var(--accent-light)] no-underline hover:text-[#c4b5fd]">
      <ArrowLeft size={15} aria-hidden="true" className="flip-rtl" /> {t.lab.back}
    </Link>
  </div>
);

const LabPiecePage = ({ slug }) => {
  const { t, pick } = useLanguage();
  const piece = labPieces.find((p) => p.slug === slug);
  if (!piece) return <NotFound t={t} />;

  const title = labTitle(piece, pick(piece.title));

  return (
    <article className="relative px-[clamp(1.5rem,6vw,6rem)] pt-[clamp(2.5rem,6vw,4rem)] pb-[clamp(5rem,10vw,8rem)]">
      <SEO
        title={`${title} | ${t.lab.title} · Mohamed Sekkar`}
        description={pick(piece.line)}
        image={SITE_URL + piece.poster}
        url={SITE_URL + labPath(piece.slug)}
        type="article"
      />
      <div className="mx-auto max-w-[1100px]">
        <Link to={LAB_PATH} className="inline-flex items-center gap-2 text-sm text-[var(--text-2)] no-underline transition-colors hover:text-[var(--text)]">
          <ArrowLeft size={15} aria-hidden="true" className="flip-rtl" /> {t.lab.back}
        </Link>

        {/* Phones: title, video, then the text. Desktop: the video on one side, title and text next to it */}
        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          animate="show"
          className="mt-8 grid gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-14 md:gap-y-0"
        >
          <motion.header variants={fadeUpSmall} className="md:col-start-2 md:row-start-1 md:pt-6">
            <p className="section-label m-0 mb-3">
              {t.lab.title} · <bdi>{piece.year}</bdi>
            </p>
            <h1 className="m-0 font-display text-[clamp(2rem,4.6vw,3.2rem)] leading-[1.1] font-bold tracking-[-0.03em] text-[var(--text)]">
              {piece.word && <><bdi lang="ar" className="font-['IBM_Plex_Sans_Arabic',sans-serif] text-[var(--accent-light)]">{piece.word}</bdi> — </>}
              {pick(piece.title)}
            </h1>
          </motion.header>

          <motion.div variants={fadeUpSmall} className="md:col-start-1 md:row-span-2 md:row-start-1">
            <LabVideo piece={piece} label={title} />
          </motion.div>

          <motion.div variants={fadeUpSmall} className="md:col-start-2 md:row-start-2 md:pt-10">
            <h2 className="section-label m-0 mb-4">{t.lab.howItWorks}</h2>
            <p className="m-0 max-w-[620px] text-[1rem] leading-[1.75] text-[var(--text-2)]">
              {pick(piece.about).join(' ')}
            </p>

            <ul aria-label={t.project.stack} className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0">
              {piece.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-[var(--border-accent)] bg-[rgba(139,92,246,0.08)] px-3 py-1 text-xs font-medium text-[var(--accent-light)]">
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={piece.code} target="_blank" rel="noopener noreferrer" className={PRIMARY}>
                <GithubIcon size={15} aria-hidden="true" />
                {t.lab.viewCode}
              </a>
              <Link to={LAB_PATH} className={SECONDARY}>
                <ArrowLeft size={15} aria-hidden="true" className="flip-rtl" />
                {t.lab.back}
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </article>
  );
};

export default LabPiecePage;
