import { useApp } from '../../context/AppContext';

export function About() {
  const { t } = useApp();
  return (
    <section id="about" className="content-width page-section">
      <h2 tabIndex={-1}>{t('section_about')}</h2>
      <div className="section-copy">
        <p>{t('section_about_body_1')}</p>
        <p>{t('section_about_body_2')}</p>
      </div>
    </section>
  );
}
