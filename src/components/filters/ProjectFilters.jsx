import { useApp } from '../../context/AppContext';
import { PROJECTS, TAGS, TAG_CATEGORIES } from '../../data/portfolioData';

export function ProjectFilters({ filter }) {
  const { lang, t } = useApp();
  const hasFilters = filter.active.size > 0 || Boolean(filter.query);

  return (
    <div className="project-filters">
      <div className="filter-toolbar">
        <input
          type="search"
          value={filter.query}
          onChange={event => filter.setQuery(event.target.value)}
          placeholder={t('search_placeholder')}
          aria-label={t('search_placeholder')}
        />
        <div className="filter-feedback">
          {hasFilters && (
            <>
              <span role="status">{t('project_count').replace('{count}', filter.filtered.length).replace('{total}', PROJECTS.length)}</span>
              <button type="button" className="text-link" onClick={filter.clear}>{t('filter_clear')}</button>
            </>
          )}
        </div>
      </div>
      <details className="technology-filters">
        <summary>{t('technology_filters')}</summary>
        <div className="technology-groups">
          {Object.entries(filter.tagsByCat).filter(([, ids]) => ids.length > 0).map(([category, ids]) => (
            <fieldset key={category}>
              <legend>{TAG_CATEGORIES[category][lang]}</legend>
              {ids.map(id => {
                const active = filter.active.has(id);
                return (
                  <label key={id}>
                    <input type="checkbox" checked={active} disabled={!active && filter.tagCounts[id] === 0} onChange={() => filter.toggle(id)} />
                    {TAGS[id].label}
                  </label>
                );
              })}
            </fieldset>
          ))}
        </div>
      </details>
    </div>
  );
}
