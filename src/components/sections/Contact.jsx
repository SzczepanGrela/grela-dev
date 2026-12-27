import { useApp } from '../../context/AppContext';
import { ME } from '../../data/portfolioData';

export function Contact() {
  const { t } = useApp();
  return (
    <section id="contact" className="content-width page-section">
      <h2 tabIndex={-1}>{t('section_contact')}</h2>
      <a className="text-link" href={ME.ghUrl}>{t('contact_github')}</a>
    </section>
  );
}
