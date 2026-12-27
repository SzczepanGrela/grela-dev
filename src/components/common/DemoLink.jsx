import { useApp } from '../../context/AppContext';

export function DemoLink({ project, className }) {
  const { t } = useApp();
  if (!project.links.live) return null;

  return (
    <a
      className={`${className} demo-link`}
      href={project.links.live}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t('visit_site')} ${project.name} (${t('new_tab')})`}
    >
      {t('visit_site')} <span aria-hidden="true">↗</span>
    </a>
  );
}
