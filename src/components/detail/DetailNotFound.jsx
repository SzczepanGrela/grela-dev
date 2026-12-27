import { useApp } from '../../context/AppContext';

export function DetailNotFound() {
  const { t } = useApp();

  return (
    <div className="content-width project-detail">
      <header className="detail-header">
        <h1 tabIndex={-1}>{t('project_not_found_title')}</h1>
        <p>{t('project_not_found_desc')}</p>
        <a href="#work" className="cv-cta primary">{t('back_to_work')}</a>
      </header>
    </div>
  );
}
