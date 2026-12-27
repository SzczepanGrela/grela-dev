import { Fragment } from 'react';
import { useApp } from '../../context/AppContext';
import { PROJECTS, SKILL_GROUPS, TAGS } from '../../data/portfolioData';
import { useProjectFilter } from '../../hooks/useProjectFilter';

export function Skills() {
  const { t, lang } = useApp();
  const filter = useProjectFilter();

  function showProjects(tag) {
    filter.clear();
    filter.toggle(tag);
    if (window.location.hash === '#work') {
      document.getElementById('work-heading')?.focus();
    } else {
      window.location.hash = '#work';
    }
  }

  return (
    <section id="skills" className="content-width page-section">
      <h2 tabIndex={-1}>{t('section_skills')}</h2>
      <dl className="skill-list">
        {SKILL_GROUPS.map(group => (
          <div key={group.title.en}>
            <dt>{group.title[lang]}</dt>
            <dd>{group.tags.map((tag, index) => {
              const label = TAGS[tag].label;
              const hasProject = PROJECTS.some(project => project.tags.includes(tag));
              return (
                <Fragment key={tag}>
                  {index > 0 && ', '}
                  {hasProject ? (
                    <button className="skill-filter" type="button" onClick={() => showProjects(tag)} aria-label={t('projects_with').replace('{technology}', label)}>{label}</button>
                  ) : label}
                </Fragment>
              );
            })}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
