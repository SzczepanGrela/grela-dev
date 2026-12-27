import { useApp } from '../../context/AppContext';

export function NoResults() {
  const { t } = useApp();
  return <p className="project-empty">{t('no_results')}</p>;
}
