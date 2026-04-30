const cardStyle = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius)",
  padding: "1rem",
  transition: "border-color var(--trans), transform var(--trans)",
  cursor: "default",
};

const tagStyle = {
  fontSize: "0.6rem",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "var(--accent)",
  display: "inline-block",
  marginBottom: "0.35rem",
};

const dotStyle = (live) => ({
  width: 7,
  height: 7,
  borderRadius: "50%",
  background: live ? "var(--accent)" : "var(--border)",
  flexShrink: 0,
});

const items = [
  {
    tag: "Fichajes",
    title: "Mercado de transferencias",
    body: "Mbappé suena con fuerza para el City. El PSG pide 180M y el jugador ya habría dado el sí.",
    time: "Actualizado hace 12 min",
    live: true,
  },
  {
    tag: "Táctica",
    title: "Análisis del fin de semana",
    body: "El 4-3-3 de Ancelotti sigue dominando en Europa. Cómo neutralizarlo con línea de cinco.",
    time: "Actualizado hace 1 h",
    live: true,
  },
  {
    tag: "Resultados",
    title: "Jornada 34 — LaLiga",
    body: "Real Madrid 3 – 1 Atlético. Doblete de Vinicius y golazo de Bellingham desde fuera del área.",
    time: "Finalizado",
    live: false,
  },
  {
    tag: "Partidos",
    title: "Jornada 4 — BetPlay",
    body: "DeporTapitas 3 – 1 Cali. Contundente actuación local con tres goles en el primer tiempo.",
    time: "Finalizado",
    live: false,
  },
];

const SideBar = () => {
  return (
    <aside style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      {/* Section label */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          marginBottom: "0.25rem",
        }}
      >
        <span
          style={{
            width: 3,
            height: 18,
            borderRadius: 2,
            background: "var(--accent)",
            display: "inline-block",
          }}
        />
        <span
          style={{
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}
        >
          En tendencia
        </span>
      </div>

      {/* Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "0.75rem",
        }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            style={cardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.transform = "none";
            }}
          >
            <span style={tagStyle}>{item.tag}</span>
            <h3
              style={{
                fontSize: "0.85rem",
                fontWeight: 700,
                color: "var(--text)",
                lineHeight: 1.3,
                marginBottom: "0.4rem",
              }}
            >
              {item.title}
            </h3>
            <p
              style={{
                fontSize: "0.75rem",
                color: "var(--text-muted)",
                lineHeight: 1.5,
                marginBottom: "0.75rem",
              }}
            >
              {item.body}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <span style={dotStyle(item.live)} />
              <span style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default SideBar;
