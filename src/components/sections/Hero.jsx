import { useApp } from '../../context/AppContext';

export function Hero() {
  const { t } = useApp();
  return (
    <section id="home" className="intro content-width">
      <h1 tabIndex={-1}>{t('hero_title')}</h1>
      <p>{t('hero_sub')}</p>
      <a href="#work" className="cv-cta primary">{t('hero_projects')}</a>
    </section>
  );
}
