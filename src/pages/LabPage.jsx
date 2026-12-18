import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Instagram } from 'lucide-react';
import { labPieces, labTitle } from '../data/lab';
import { useLanguage } from '../context/useLanguage';
import Link from '../router/Link';
import { LAB_PATH, labPath } from '../router/navigation';
import SEO from '../components/SEO';
import { fadeUpSmall } from '../lib/motion';

const SITE_URL = 'https://www.mohamedsekkar.com';
const INSTAGRAM_URL = 'https://www.instagram.com/mosugar.dev/';

// The whole card is clickable through the link's ::after overlay, like the featured project cards
const LabCard = ({ piece, t, pick }) => (
  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-300 hover:border-[var(--border-accent)]">
    {/* Portrait poster, cropped to the top where the visual lives */}
    <div className="relative aspect-[4/5] overflow-hidden bg-black">
      <img
        src={piece.poster}
        alt=""
        width={1080}
        height={1920}
        loading="lazy"
        decoding="async"
        className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--surface)] to-transparent" />
    </div>

    <div className="flex flex-1 flex-col gap-3 p-6">
      <h2 className="m-0 font-display text-xl font-bold tracking-[-0.01em] text-[var(--text)]">
        <Link
          to={labPath(piece.slug)}
          aria-label={`${t.lab.open} — ${labTitle(piece, pick(piece.title))}`}
          className="text-inherit no-underline transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-[var(--accent-light)]"
        >
          {piece.word && <><bdi lang="ar" className="font-['IBM_Plex_Sans_Arabic',sans-serif]">{piece.word}</bdi> — </>}
          {pick(piece.title)}
        </Link>
      </h2>
      <p className="m-0 text-[0.92rem] leading-[1.65] text-[var(--text-2)]">{pick(piece.line)}</p>

      <div className="mt-auto flex items-end justify-between gap-3 pt-1">
        <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {piece.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-[var(--border-accent)] bg-[rgba(139,92,246,0.08)] px-2.5 py-0.5 text-[0.7rem] font-medium text-[var(--accent-light)]">
              {tag}
            </li>
          ))}
        </ul>
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="flip-rtl mb-0.5 shrink-0 text-[var(--text-3)] transition-all group-hover:translate-x-0.5 group-hover:text-[var(--accent-light)] rtl:group-hover:-translate-x-0.5"
        />
      </div>
    </div>
  </article>
);

const LabPage = () => {
  const { t, pick } = useLanguage();

  return (
    <section className="relative px-[clamp(1.5rem,6vw,6rem)] pt-[clamp(2.5rem,6vw,4rem)] pb-[clamp(5rem,10vw,8rem)]">
      <SEO
        title={t.lab.seoTitle}
        description={t.lab.seoDescription}
        image={SITE_URL + labPieces[0].poster}
        url={SITE_URL + LAB_PATH}
      />
      <div className="mx-auto max-w-[1100px]">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-[var(--text-2)] no-underline transition-colors hover:text-[var(--text)]">
            <ArrowLeft size={15} aria-hidden="true" className="flip-rtl" /> {t.lab.home}
          </Link>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[var(--text-2)] no-underline transition-colors hover:text-[var(--accent-light)]"
          >
            <Instagram size={15} aria-hidden="true" /> Instagram
          </a>
        </div>

        <motion.header variants={{ show: { transition: { staggerChildren: 0.08 } } }} initial="hidden" animate="show" className="mt-8">
          <motion.p variants={fadeUpSmall} className="section-label m-0 mb-3">
            {t.lab.label}
          </motion.p>
          <motion.h1 variants={fadeUpSmall} className="m-0 font-display text-[clamp(2.4rem,6vw,4.2rem)] leading-[1.05] font-bold tracking-[-0.03em] text-[var(--text)]">
            {t.lab.title}
          </motion.h1>
          <motion.p variants={fadeUpSmall} className="mt-5 max-w-[720px] text-[1.05rem] leading-[1.7] text-[var(--text-2)]">
            {t.lab.intro}
          </motion.p>
        </motion.header>

        <motion.ul
          variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
          initial="hidden"
          animate="show"
          className="m-0 mt-12 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3"
        >
          {labPieces.map((piece) => (
            <motion.li key={piece.slug} variants={fadeUpSmall}>
              <LabCard piece={piece} t={t} pick={pick} />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default LabPage;
