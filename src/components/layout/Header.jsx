const Header = () => {
  return (
    <header
      style={{
        background: "linear-gradient(135deg, #1a1d27 0%, #0f1117 100%)",
        borderBottom: "1px solid #2d3148",
        padding: "0 1.5rem",
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        height: "64px",
        position: "sticky",
        top: 0,
        zIndex: 50,
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Logo mark */}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: "var(--accent)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="#0f1117" strokeWidth="2"/>
          <path d="M12 2C12 2 8 7 8 12s4 10 4 10" stroke="#0f1117" strokeWidth="2" strokeLinecap="round"/>
          <path d="M12 2c0 0 4 5 4 10s-4 10-4 10" stroke="#0f1117" strokeWidth="2" strokeLinecap="round"/>
          <path d="M2 12h20" stroke="#0f1117" strokeWidth="2" strokeLinecap="round"/>
          <path d="M3 7h18M3 17h18" stroke="#0f1117" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>

      {/* Brand */}
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        <span
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
            color: "var(--text)",
            letterSpacing: "0.04em",
            lineHeight: 1.1,
            textTransform: "uppercase",
          }}
        >
          El Pulso del Fútbol
        </span>
        <span
          style={{
            fontSize: "0.65rem",
            color: "var(--accent)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          Noticias · Análisis · Resultados
        </span>
      </div>

      {/* Live pill */}
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "0.4rem" }}>
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "var(--accent)",
            display: "inline-block",
            animation: "pulse 1.8s infinite",
          }}
        />
        <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.08em" }}>
          EN VIVO
        </span>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: .5; transform: scale(1.4); }
        }
      `}</style>
    </header>
  );
};

export default Header;