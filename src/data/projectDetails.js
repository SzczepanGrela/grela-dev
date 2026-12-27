import { PROJECTS } from './portfolioData';

export const DETAILS = {
  "movie-rag": {
    project: PROJECTS.find(project => project.id === "movie-rag"),
    context: { en: "Independent project", pl: "Projekt własny" },
    contribution: {
      en: "Built the data ingestion pipeline, the FastAPI backend and the search interface.",
      pl: "Zbudowałem pipeline przygotowania danych, backend w FastAPI i interfejs wyszukiwarki.",
    },
    decision: {
      en: "Vector search ranks films directly from the index. Ask AI uses a separate, rate-limited endpoint to produce answers with links to films in the catalog. In the demo you can describe a scene, browse matching films and open the cast and credits.",
      pl: "Wyszukiwanie wektorowe porządkuje filmy bezpośrednio na podstawie indeksu. Ask AI korzysta z osobnego endpointu z limitem i podaje odpowiedzi z linkami do filmów w katalogu. W demie możesz opisać scenę, przejrzeć pasujące filmy i otworzyć informacje o obsadzie i źródłach.",
    },
  },
  netfilmx: {
    project: PROJECTS.find(project => project.id === "netfilmx"),
    context: { en: "Portfolio project and deployment", pl: "Projekt portfolio i wdrożenie" },
    contribution: {
      en: "Worked on the catalog deployment, adaptive playback, subtitles and the media access gateway.",
      pl: "Pracowałem nad wdrożeniem katalogu, adaptacyjnym odtwarzaniem, napisami i bramą dostępu do plików.",
    },
    decision: {
      en: "Viewers can watch without an account. The application checks Cloudflare Turnstile before granting playback access. A Cloudflare Worker then checks that access and serves HLS from private object storage. The demo catalog contains nine short films with license information on their pages.",
      pl: "Filmy można oglądać bez konta. Aplikacja sprawdza Cloudflare Turnstile przed przyznaniem dostępu do odtwarzania. Cloudflare Worker weryfikuje przyznany dostęp i dostarcza HLS z prywatnego magazynu plików. Katalog demonstracyjny obejmuje dziewięć krótkich filmów z informacją o licencji na stronie każdego filmu.",
    },
  },
  "smakosz-web-app": {
    project: PROJECTS.find(project => project.id === "smakosz-web-app"),
    context: { en: "Engineering thesis and portfolio demo", pl: "Praca inżynierska i demo w portfolio" },
    contribution: {
      en: "I worked on the Blazor interface, the ASP.NET Core API and the deployment of the catalog on Coolify. PostgreSQL holds the catalog and Cloudflare R2 serves photos.",
      pl: "Pracowałem nad interfejsem w Blazorze, API w ASP.NET Core i wdrożeniem katalogu na Coolify. Dane katalogu przechowuje PostgreSQL, a zdjęcia udostępnia Cloudflare R2.",
    },
    decision: {
      en: "The public demo includes fuzzy search, restaurant menus and dish pages. An optional account lets you save dishes and favorite restaurants and enable email two-factor authentication. The thesis explored personalized recommendations with PyTorch and ONNX. Model training and personalized recommendations are disabled in this deployment.",
      pl: "W publicznym demie można wyszukiwać z tolerancją literówek, przeglądać menu restauracji i otwierać strony dań. Konto pozwala zapisywać dania, dodawać restauracje do ulubionych i włączyć dwuetapowe logowanie przez e-mail. W pracy inżynierskiej badaliśmy spersonalizowane rekomendacje z użyciem PyTorch i ONNX. W demie trening modelu i spersonalizowane rekomendacje są wyłączone.",
    },
  },
};
