import { useApp } from '../../context/AppContext';
import { ME } from '../../data/portfolioData';

export function TopBar() {
  const { theme, setTheme, lang, setLang, t } = useApp();

  return (
    <header className="site-topbar">
      <div className="site-topbar-inner content-width">
        <a className="site-name" href="#home">{ME.name}</a>
        <nav className="site-nav" aria-label={t('main_navigation')}>
          <a href="#work">{t('nav_work')}</a>
          <a href="#skills">{t('nav_skills')}</a>
          <a href="#about">{t('nav_about')}</a>
          <a href="#contact">{t('nav_contact')}</a>
        </nav>
        <div className="site-preferences">
          <div className="preference-group" role="group" aria-label={t('language')}>
            <button type="button" onClick={() => setLang('en')} aria-pressed={lang === 'en'} aria-label="Switch language to English">EN</button>
            <button type="button" onClick={() => setLang('pl')} aria-pressed={lang === 'pl'} aria-label="Przełącz język na polski">PL</button>
          </div>
          <div className="preference-group" role="group" aria-label={t('theme')}>
            <button type="button" onClick={() => setTheme('dark')} aria-pressed={theme === 'dark'} aria-label={t('dark_theme_action')}>{t('dark_theme')}</button>
            <button type="button" onClick={() => setTheme('light')} aria-pressed={theme === 'light'} aria-label={t('light_theme_action')}>{t('light_theme')}</button>
          </div>
        </div>
      </div>
    </header>
  );
}
