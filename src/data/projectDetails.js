import { PROJECTS } from './portfolioData';

export const DETAILS = {
  "movie-rag": {
    project: PROJECTS[0],
    context: { en: "Independent project", pl: "Projekt własny" },
    contribution: {
      en: "Built the data ingestion pipeline, the FastAPI backend and the search interface.",
      pl: "Zbudowałem pipeline przygotowania danych, backend w FastAPI i interfejs wyszukiwarki.",
    },
    decision: {
      en: "The vector search ranks matches directly from the index. Ask AI is a separate, rate-limited path that uses an LLM to explore the catalog and cite films. Ordinary searches need no LLM call.",
      pl: "Wyszukiwanie wektorowe porządkuje wyniki bezpośrednio na podstawie indeksu. Osobna funkcja Ask AI korzysta z limitowanego endpointu, a model językowy przeszukuje katalog i cytuje filmy. Zwykłe wyszukiwanie działa bez wywoływania LLM.",
    },
  },
  "tic-tac-toe-ai": {
    project: PROJECTS[1],
    context: { en: "Collaborative project", pl: "Projekt zespołowy" },
    contribution: {
      en: "Extended the original project with variable board sizes, streamed AI series and replay. The project README credits the original team.",
      pl: "Rozszerzyłem projekt o plansze o zmiennych rozmiarach, serie gier AI przesyłane strumieniowo i powtórki. README wskazuje zespół oryginalnego projektu.",
    },
    decision: {
      en: "Monte Carlo Tree Search runs on 3×3 and 5×5 boards. The repository records the simulation budget, measured latency and results against the random and rule-based agents.",
      pl: "Monte Carlo Tree Search działa na planszach 3×3 i 5×5. W repozytorium opisałem budżet symulacji, zmierzone czasy i wyniki rozgrywek z agentem losowym i regułowym.",
    },
  },
  netfilmx: {
    project: PROJECTS[2],
    context: { en: "Portfolio project and deployment", pl: "Projekt portfolio i wdrożenie" },
    contribution: {
      en: "Worked on the catalog deployment, adaptive playback, subtitles and the media access gateway.",
      pl: "Pracowałem nad wdrożeniem katalogu, adaptacyjnym odtwarzaniem, napisami i bramą dostępu do plików.",
    },
    decision: {
      en: "Viewers can watch without an account. The application checks Cloudflare Turnstile before issuing playback access, while the gateway controls delivery from private object storage.",
      pl: "Użytkownicy mogą oglądać filmy bez konta. Aplikacja sprawdza Cloudflare Turnstile przed przyznaniem dostępu do odtwarzania, a brama kontroluje dostarczanie plików z prywatnego magazynu.",
    },
  },
};
