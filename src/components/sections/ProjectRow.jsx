import { useApp } from '../../context/AppContext';
import { TAGS } from '../../data/portfolioData';

export function ProjectRow({ project }) {
  const { lang, t } = useApp();
  const headingId = `project-title-${project.id}`;
  const stack = project.tags.slice(0, 3).map(id => TAGS[id].label).join(', ');

  return (
    <article className="project-row" aria-labelledby={headingId}>
      <div>
        <h3 id={headingId}><a href={`#project-${project.id}`}>{project.name}</a></h3>
        <p className="project-stack">{stack}</p>
      </div>
      <p className="project-summary">{project.summary[lang]}</p>
      {project.links.live && (
        <a className="text-link project-demo" href={project.links.live} aria-label={`${t('visit_site')} ${project.name}`}>
          {t('visit_site')}
        </a>
      )}
    </article>
  );
}
