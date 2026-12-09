import { useApp } from '../../context/AppContext';

export function Hero() {
  const { t, lang } = useApp();

  return (
    <section style={{ padding: "100px 64px 96px", borderBottom: "1px solid var(--border)" }}>
      {/* 1. Kicker */}
      <div style={{
        fontFamily: "var(--mono)", fontSize: 12, letterSpacing: "0.16em",
        textTransform: "uppercase", color: "var(--accent)",
        display: "flex", alignItems: "center", gap: 12, marginBottom: 28,
      }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--accent)", boxShadow: "0 0 16px var(--accent)" }} />
        {lang === "en" ? "SZCZEPAN GRELA · JUNIOR SOFTWARE ENGINEER · OPEN TO ROLES" : "SZCZEPAN GRELA · JUNIOR SOFTWARE ENGINEER · SZUKAM PRACY"}
      </div>

      {/* 2. Headline */}
      <h1 style={{
        fontFamily: "var(--display)",
        fontSize: "clamp(48px, 6vw, 80px)",
        lineHeight: 0.96,
        letterSpacing: "-0.035em",
        fontWeight: 500,
        margin: 0,
        color: "var(--fg)",
        textWrap: "balance",
        maxWidth: 1100,
      }}>
        {lang === "en" ? (
          <>Backend & process automation. <span style={{ color: "var(--fg-dim)" }}>Practical ML/AI deployments.</span></>
        ) : (
          <>Backend i automatyzacja procesów. <span style={{ color: "var(--fg-dim)" }}>Praktyczne wdrożenia ML/AI.</span></>
        )}
      </h1>

      {/* 3. Bio paragraph */}
      <p style={{
        marginTop: 28, maxWidth: 720,
        fontSize: 17, lineHeight: 1.6,
        color: "var(--fg-dim)",
        textWrap: "pretty",
      }}>
        {lang === "en" ? (
          <>I build backend services in <strong>Python</strong> and <strong>C#</strong>. My projects include film search with pgvector, an AI lab for comparing game-playing agents and a video catalog with adaptive streaming.</>
        ) : (
          <>Buduję usługi backendowe w <strong>Pythonie</strong> i <strong>C#</strong>. Moje projekty to między innymi wyszukiwarka filmów z pgvector, laboratorium do porównywania agentów grających i katalog z adaptacyjnym streamingiem.</>
        )}
      </p>

      {/* 5. CTAs */}
      <div style={{ marginTop: 40, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <a href="#work" className="cv-cta primary" data-cursor="pointer">
          {t("nav_work")} →
        </a>
        <a href="#contact" className="cv-cta" data-cursor="pointer">
          {t("nav_contact")}
        </a>
      </div>
    </section>
  );
}
