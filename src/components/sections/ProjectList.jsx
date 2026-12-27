import { useApp } from '../../context/AppContext';
import { useProjectFilter } from '../../hooks/useProjectFilter';
import { ProjectFilters } from '../filters/ProjectFilters';
import { ProjectRow } from './ProjectRow';
import { NoResults } from '../common/NoResults';

export function ProjectList() {
  const { t } = useApp();
  const filter = useProjectFilter();

  return (
    <section id="work" className="content-width page-section" aria-labelledby="work-heading">
      <h2 id="work-heading" tabIndex={-1}>{t('section_work')}</h2>
      <ProjectFilters filter={filter} />
      {filter.filtered.length === 0 ? (
        <NoResults />
      ) : (
        <div className="project-list">
          {filter.filtered.map(project => <ProjectRow key={project.id} project={project} />)}
        </div>
      )}
    </section>
  );
}
