import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import Link from '../router/Link';
import { projectPath } from '../router/navigation';
import { trackEvent } from '../lib/analytics';

// Compact list for the projects that aren't featured: one row each, linking to its case study
const OtherProjects = ({ projects }) => {
  const { pick } = useLanguage();

  return (
    <ul className="m-0 grid list-none gap-x-8 p-0 md:grid-cols-2">
      {projects.map((project) => (
        <li key={project.slug} className="border-b border-[var(--border)]">
          <Link
            to={projectPath(project.slug)}
            onClick={() => trackEvent('project_click', { project_name: project.name, link_location: 'list' })}
            className="group flex items-center gap-4 py-4 no-underline"
          >
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="font-display text-[1.05rem] font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent-light)]">
                <bdi>{project.name}</bdi>
              </span>
              <span className="truncate text-[0.8rem] text-[var(--text-2)]">{pick(project.type)}</span>
            </span>
            <span className="shrink-0 text-[0.75rem] text-[var(--text-2)] tabular-nums"><bdi>{project.year}</bdi></span>
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="flip-rtl shrink-0 text-[var(--text-3)] transition-all group-hover:translate-x-0.5 group-hover:text-[var(--accent-light)] rtl:group-hover:-translate-x-0.5"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default OtherProjects;
