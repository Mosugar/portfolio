import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import GithubIcon from '../components/GithubIcon';
import { projects } from '../data/projects';
import { useLanguage } from '../context/useLanguage';
import Link from '../router/Link';
import { projectPath } from '../router/navigation';
import ProjectShot from '../components/ProjectFrame';
import SEO from '../components/SEO';
import { fadeUpSmall } from '../lib/motion';
import { trackEvent } from '../lib/analytics';

const SITE_URL = 'https://www.mohamedsekkar.com';

// Drafts (texts not yet reviewed) are shown in full in dev only. In production a draft
// keeps its summary, stack, screenshots and links, and the unreviewed sections stay hidden.
const SHOW_DRAFTS = import.meta.env.DEV;

const Section = ({ title, children }) => (
  <motion.section variants={fadeUpSmall} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} className="mt-16">
    <h2 className="section-label m-0 mb-5">{title}</h2>
    {children}
  </motion.section>
);

const ButtonLink = ({ href, children, primary = false }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium no-underline transition-colors ${
      primary
        ? 'border-[#7c3aed] bg-[#7c3aed] text-white hover:bg-[#6d28d9]' // darker than --accent so white text passes WCAG AA
        : 'border-[var(--border-accent)] text-[var(--accent-light)] hover:border-[rgba(139,92,246,0.55)] hover:bg-[rgba(139,92,246,0.12)] hover:text-[#c4b5fd]'
    }`}
  >
    {children}
  </a>
);

const NotFound = ({ t }) => (
  <div className="mx-auto max-w-[700px] py-[clamp(6rem,14vw,10rem)] text-center">
    <SEO title={`${t.project.notFound} | Mohamed Sekkar`} description={t.project.notFoundText} index={false} />
    <h1 className="m-0 font-display text-4xl font-bold text-[var(--text)]">{t.project.notFound}</h1>
    <p className="mt-4 text-[var(--text-2)]">{t.project.notFoundText}</p>
    <Link to="/#works" className="mt-8 inline-flex items-center gap-2 text-sm text-[var(--accent-light)] no-underline hover:text-[#c4b5fd]">
      <ArrowLeft size={15} aria-hidden="true" className="flip-rtl" /> {t.project.back}
    </Link>
  </div>
);

// Previous / next project, looping around the list
const ProjectPager = ({ index, t, pick }) => {
  const at = (offset) => projects[(index + offset + projects.length) % projects.length];
  const links = [
    { project: at(-1), label: t.project.previous, Icon: ArrowLeft, align: 'items-start text-start' },
    { project: at(1), label: t.project.next, Icon: ArrowRight, align: 'items-end text-end' },
  ];
  return (
    <nav aria-label={`${t.project.previous} / ${t.project.next}`} className="mt-20 grid gap-4 border-t border-[var(--border)] pt-10 sm:grid-cols-2">
      {links.map(({ project, label, Icon, align }) => (
        <Link
          key={label}
          to={projectPath(project.slug)}
          onClick={() => trackEvent('project_click', { project_name: project.name, link_location: 'pager' })}
          className={`group flex flex-col gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 no-underline transition-colors hover:border-[var(--border-accent)] ${align}`}
        >
          <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-[0.12em] text-[var(--text-2)] uppercase">
            {Icon === ArrowLeft && <Icon size={13} aria-hidden="true" className="flip-rtl" />}
            {label}
            {Icon === ArrowRight && <Icon size={13} aria-hidden="true" className="flip-rtl" />}
          </span>
          <span className="font-display text-lg font-bold text-[var(--text)] transition-colors group-hover:text-[var(--accent-light)]"><bdi>{project.name}</bdi></span>
          <span className="text-xs text-[var(--text-2)]">{pick(project.type)}</span>
        </Link>
      ))}
    </nav>
  );
};

const CaseStudyPage = ({ slug }) => {
  const { t, pick } = useLanguage();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) return <NotFound t={t} />;

  const full = !project.draft || SHOW_DRAFTS;
  // A Behance link isn't the site's address, so screenshots don't show it in their browser bar
  const siteUrl = project.linkLabel ? null : project.url;
  // Design-only projects talk about the process and UX decisions, not what was built
  const design = project.discipline === 'design';
  const tp = t.project;
  // The cover is already shown above, so the gallery skips it
  const shots = project.gallery.filter((s) => s.src !== project.cover.src);
  const desktopShots = shots.filter((s) => s.kind === 'desktop');
  const mobileShots = shots.filter((s) => s.kind === 'mobile');
  const altOf = (shot) => (shot.alt ? pick(shot.alt) : `${project.name} — ${pick(shot.label)}`);

  return (
    <article className="relative px-[clamp(1.5rem,6vw,6rem)] pt-[clamp(2.5rem,6vw,4rem)] pb-[clamp(5rem,10vw,8rem)]">
      <SEO
        title={`${project.name} — ${pick(project.type)} | Mohamed Sekkar`}
        description={pick(project.summary)}
        image={`${SITE_URL}/images/projets/${project.slug}/og.jpg`}
        url={SITE_URL + projectPath(project.slug)}
        type="article"
      />
      <div className="mx-auto max-w-[1100px]">
        <Link to="/#works" className="inline-flex items-center gap-2 text-sm text-[var(--text-2)] no-underline transition-colors hover:text-[var(--text)]">
          <ArrowLeft size={15} aria-hidden="true" className="flip-rtl" /> {tp.back}
        </Link>

        {project.draft && SHOW_DRAFTS && (
          <p className="mt-6 rounded-lg border border-dashed border-amber-400/50 bg-amber-400/5 px-3 py-2 text-xs text-amber-300">
            {tp.draft}
          </p>
        )}

        {/* Header */}
        <motion.header variants={{ show: { transition: { staggerChildren: 0.08 } } }} initial="hidden" animate="show" className="mt-8">
          <motion.p variants={fadeUpSmall} className="section-label m-0 mb-3">
            {pick(project.type)} · <bdi>{project.year}</bdi>
          </motion.p>
          <motion.h1 variants={fadeUpSmall} className="m-0 font-display text-[clamp(2.4rem,6vw,4.2rem)] leading-[1.05] font-bold tracking-[-0.03em] text-[var(--text)]">
            <bdi>{project.name}</bdi>
          </motion.h1>
          <motion.p variants={fadeUpSmall} className="mt-5 max-w-[720px] text-[1.05rem] leading-[1.7] text-[var(--text-2)]">
            {pick(project.summary)}
          </motion.p>

          {full && (
            <motion.dl variants={fadeUpSmall} className="mt-8 grid gap-5 sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
              {[
                [tp.role, pick(project.role)],
                // Personal and learning projects have no client
                project.client && [tp.client, pick(project.client)],
              ].filter(Boolean).map(([label, value]) => (
                <div key={label} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <dt className="text-[0.7rem] font-semibold tracking-[0.12em] text-[var(--text-2)] uppercase">{label}</dt>
                  <dd className="m-0 mt-1.5 text-[0.92rem] leading-[1.6] text-[var(--text)]">{value}</dd>
                </div>
              ))}
            </motion.dl>
          )}

          <motion.ul variants={fadeUpSmall} aria-label={tp.stack} className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0">
            {project.stack.map((s) => (
              <li key={s} className="rounded-full border border-[var(--border-accent)] bg-[rgba(139,92,246,0.08)] px-3 py-1 text-xs font-medium text-[var(--accent-light)]">
                {s}
              </li>
            ))}
          </motion.ul>

          {(project.url || project.repos.length > 0) && (
            <motion.div variants={fadeUpSmall} className="mt-8 flex flex-wrap gap-3">
              {project.url && (
                <ButtonLink href={project.url} primary>
                  {tp[project.linkLabel] ?? tp.visit}
                  <ArrowUpRight size={15} aria-hidden="true" className="flip-rtl" />
                </ButtonLink>
              )}
              {project.repos.map((repo) => (
                <ButtonLink key={repo.url} href={repo.url}>
                  <GithubIcon size={15} aria-hidden="true" />
                  {project.repos.length > 1 ? `${tp.code} · ${repo.label}` : tp.code}
                </ButtonLink>
              ))}
            </motion.div>
          )}
        </motion.header>

        {/* Main screenshot */}
        <motion.div variants={fadeUpSmall} initial="hidden" animate="show" className={`mt-12 ${project.cover.kind === 'mobile' ? 'mx-auto max-w-[280px]' : ''}`}>
          <ProjectShot shot={project.cover} alt={altOf(project.cover)} url={siteUrl} eager />
        </motion.div>

        <div className="max-w-[760px] text-[1rem] leading-[1.75] text-[var(--text-2)]">
          {full && (
            <>
              <Section title={tp.context}>
                <p className="m-0">{pick(project.context)}</p>
              </Section>

              {project.steps && (
                <Section title={tp.steps}>
                  <ol className="m-0 flex list-none flex-col gap-4 p-0">
                    {project.steps.map((step, i) => (
                      <li key={step.title.en} className="flex gap-4">
                        <span aria-hidden="true" className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-accent)] font-display text-sm font-semibold text-[var(--accent-light)]">
                          {i + 1}
                        </span>
                        <div>
                          <h3 className="m-0 font-display text-base font-semibold text-[var(--text)]">{pick(step.title)}</h3>
                          <p className="m-0 mt-1 text-[0.95rem]">{pick(step.text)}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </Section>
              )}

              <Section title={design ? tp.process : tp.built}>
                <ul className="m-0 list-disc space-y-1.5 ps-5 marker:text-[var(--accent)]">
                  {pick(project.built).map((item) => <li key={item}>{item}</li>)}
                </ul>
                {project.quality && (
                  <>
                    <h3 className="mt-7 mb-3 font-display text-base font-semibold text-[var(--text)]">{tp.quality}</h3>
                    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                      {pick(project.quality).map((item) => (
                        <li key={item} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm">{item}</li>
                      ))}
                    </ul>
                  </>
                )}
              </Section>
            </>
          )}

          {full && project.challenges.length > 0 && (
            <Section title={design ? tp.uxChoices : tp.challenges}>
              <div className="flex flex-col gap-4">
                {project.challenges.map((c) => (
                  <div key={c.title.en} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                    <h3 className="m-0 font-display text-lg font-semibold text-[var(--text)]">{pick(c.title)}</h3>
                    <p className="m-0 mt-2 text-[0.95rem]">{pick(c.text)}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}
        </div>

        {/* Gallery: desktop shots two by two, phone shots side by side */}
        <Section title={tp.gallery}>
          {desktopShots.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {desktopShots.map((shot) => (
                <figure key={shot.src} className="m-0">
                  <ProjectShot shot={shot} alt={altOf(shot)} url={siteUrl} />
                  <figcaption className="mt-2 text-center text-xs text-[var(--text-2)]">{pick(shot.label)}</figcaption>
                </figure>
              ))}
            </div>
          )}
          {mobileShots.length > 0 && (
            <div className={`grid grid-cols-2 gap-4 sm:grid-cols-4 ${desktopShots.length > 0 ? 'mt-8' : ''}`}>
              {mobileShots.map((shot) => (
                <figure key={shot.src} className="m-0">
                  <ProjectShot shot={shot} alt={altOf(shot)} />
                  <figcaption className="mt-2 text-center text-xs text-[var(--text-2)]">{pick(shot.label)}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </Section>

        {full && (
          <div className="max-w-[760px] text-[1rem] leading-[1.75] text-[var(--text-2)]">
            {/* Unfinished projects list what comes next instead of a result */}
            {project.nextSteps ? (
              <Section title={tp.nextSteps}>
                <ul className="m-0 list-disc space-y-1.5 ps-5 marker:text-[var(--accent)]">
                  {pick(project.nextSteps).map((item) => <li key={item}>{item}</li>)}
                </ul>
              </Section>
            ) : (
              <Section title={tp.result}>
                <p className="m-0 text-[var(--text)]">{pick(project.result)}</p>
              </Section>
            )}
          </div>
        )}

        <ProjectPager index={index} t={t} pick={pick} />

        <Link to="/#works" className="mt-8 inline-flex items-center gap-2 text-sm text-[var(--text-2)] no-underline transition-colors hover:text-[var(--text)]">
          <ArrowLeft size={15} aria-hidden="true" className="flip-rtl" /> {tp.back}
        </Link>
      </div>
    </article>
  );
};

export default CaseStudyPage;
