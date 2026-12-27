import { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { TopBar } from './components/layout/TopBar';
import { Hero } from './components/sections/Hero';
import { ProjectList } from './components/sections/ProjectList';
import { Skills } from './components/sections/Skills';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { DetailSplit } from './components/detail/DetailSplit';

function Page() {
  const { theme } = useApp();
  const [hash, setHash] = useState(() => window.location.hash);
  const projectId = hash.startsWith('#project-') ? hash.slice('#project-'.length) : null;

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    window.addEventListener('hashchange', updateHash);
    return () => window.removeEventListener('hashchange', updateHash);
  }, []);

  useEffect(() => {
    if (projectId !== null) {
      window.scrollTo(0, 0);
      document.querySelector('main h1')?.focus({ preventScroll: true });
    } else if (hash) {
      const section = document.getElementById(hash.slice(1));
      if (hash === '#home') window.scrollTo(0, 0);
      else section?.scrollIntoView();
      section?.querySelector('h1, h2')?.focus({ preventScroll: true });
    }
  }, [hash, projectId]);

  return (
    <div className="cv-root" data-theme={theme}>
      <TopBar />
      <main>
        {projectId === null ? (
          <>
            <Hero />
            <ProjectList />
            <Skills />
            <About />
            <Contact />
          </>
        ) : <DetailSplit projectId={projectId} />}
      </main>
    </div>
  );
}

export function App() {
  return <AppProvider><Page /></AppProvider>;
}
