/**
 * Landing Page — BATUTA AI.
 *
 * Business context: Marketing homepage with hero section, feature cards,
 * and call-to-action. First thing users see when visiting the platform.
 *
 * Visual: Dark theme inspired by LangChain. Cyan accents, card-based layout.
 * Functionality: Inspired by OpenClaw — persistent agents, multi-channel.
 */

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: "1.5rem",
          }}
        >
          La IA que{" "}
          <span style={{ color: "var(--accent-cyan)" }}>construye contigo</span>
        </h1>
        <p
          style={{
            fontSize: "1.25rem",
            color: "var(--text-secondary)",
            maxWidth: "600px",
            marginBottom: "2rem",
          }}
        >
          Conecta con agentes AI personalizados que recuerdan tu contexto,
          entienden tu proyecto, y trabajan desde cualquier canal.
        </p>
        <div style={{ display: "flex", gap: "1rem" }}>
          <a
            href="/register"
            style={{
              padding: "0.75rem 2rem",
              backgroundColor: "var(--accent-cyan)",
              color: "var(--bg-primary)",
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "1rem",
            }}
          >
            Comenzar gratis
          </a>
          <a
            href="/docs"
            style={{
              padding: "0.75rem 2rem",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontWeight: 500,
              fontSize: "1rem",
            }}
          >
            Documentacion
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section
        style={{
          padding: "4rem 2rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontSize: "2rem",
            textAlign: "center",
            marginBottom: "3rem",
          }}
        >
          Todo lo que necesitas para trabajar con IA
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {[
            {
              title: "Agentes Persistentes",
              description:
                "Tus agentes recuerdan tu contexto, proyecto y preferencias entre sesiones.",
            },
            {
              title: "Multi-Canal",
              description:
                "Conecta desde WhatsApp, Slack, Discord, o directamente en el browser.",
            },
            {
              title: "Marketplace de Skills",
              description:
                "Explora, instala y configura skills especializadas para tus agentes.",
            },
            {
              title: "Claude Agent SDK",
              description:
                "Potenciado por Claude — los agentes mas capaces del mercado.",
            },
            {
              title: "Seguridad Primero",
              description:
                "Tu data en tu infraestructura. Sin compartir contexto entre usuarios.",
            },
            {
              title: "Open Source",
              description:
                "Basado en batuta-dots — el framework open source de desarrollo con IA.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              style={{
                padding: "2rem",
                backgroundColor: "var(--bg-card)",
                borderRadius: "12px",
                border: "1px solid var(--border)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
            >
              <h3
                style={{
                  fontSize: "1.25rem",
                  marginBottom: "0.75rem",
                  color: "var(--accent-cyan)",
                }}
              >
                {feature.title}
              </h3>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
