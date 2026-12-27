import { useApp } from '../../context/AppContext';
import { DETAILS } from '../../data/projectDetails';
import { TAGS } from '../../data/portfolioData';
import { DetailNotFound } from './DetailNotFound';
import { DemoLink } from '../common/DemoLink';

export function DetailSplit({ projectId }) {
  const { lang, t } = useApp();
  const detail = Object.hasOwn(DETAILS, projectId) ? DETAILS[projectId] : null;
  if (!detail?.project) return <DetailNotFound />;

  const { project, context, contribution, decision } = detail;

  return (
    <div className="content-width project-detail">
      <header className="detail-header">
        <a href="#work" className="text-link back-link">{t('back_to_work')}</a>
        <h1 tabIndex={-1}>{project.name}</h1>
        <p>{project.summary[lang]}</p>
        <div className="detail-actions">
          <DemoLink project={project} className="cv-cta primary" />
          {project.links.repo && <a className="text-link" href={project.links.repo}>{t('view_repo')}</a>}
        </div>
      </header>
      <div className="detail-layout">
        <article className="case-study">
          <h2>{lang === 'pl' ? 'Mój wkład' : 'My contribution'}</h2>
          <p>{contribution[lang]}</p>
          <h2>{lang === 'pl' ? 'Decyzja techniczna' : 'Technical decision'}</h2>
          <p>{decision[lang]}</p>
        </article>
        <aside>
          <dl className="case-meta">
            <div>
              <dt>{t('project_context')}</dt>
              <dd>{context[lang]}</dd>
            </div>
            <div>
              <dt>{t('section_skills')}</dt>
              <dd>{project.tags.map(id => TAGS[id].label).join(', ')}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
