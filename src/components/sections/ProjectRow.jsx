import { useApp } from '../../context/AppContext';
import { TAGS } from '../../data/portfolioData';
import { DemoLink } from '../common/DemoLink';

export function ProjectRow({ project }) {
  const { lang } = useApp();
  const headingId = `project-title-${project.id}`;
  const stack = project.tags.slice(0, 3).map(id => TAGS[id].label).join(', ');

  return (
    <article className="project-row" aria-labelledby={headingId}>
      <div className="project-row-copy">
        <h3 id={headingId}><a href={`#project-${project.id}`}>{project.name}</a></h3>
        <p className="project-stack">{stack}</p>
        <p className="project-summary">{project.summary[lang]}</p>
      </div>
      {project.previewAlt && (
        <img
          className="project-preview"
          src={`/previews/${project.id}.jpg`}
          alt={project.previewAlt[lang]}
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
        />
      )}
      <DemoLink project={project} className="text-link project-demo" />
    </article>
  );
}
