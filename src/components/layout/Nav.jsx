 import { useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/",               label: "Articulos" },
  { to: "/crear-articulo", label: "Crear Artículo" },
];

const Nav = () => {
  const [open, setOpen] = useState(false);

  const linkBase = {
    fontSize: "0.82rem",
    fontWeight: 600,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    padding: "0.35rem 0.9rem",
    borderRadius: 8,
    transition: "color .18s, background .18s",
    textDecoration: "none",
    color: "var(--text-muted)",
  };

  const getLinkClass = (isActive) => ({
    ...linkBase,
    color: isActive ? "#0f1117" : "var(--text-muted)",
    background: isActive ? "var(--accent)" : "transparent",
  });

  return (
    <nav
      style={{
        background: "var(--surface)",
        borderBottom: "1px solid var(--border)",
        position: "sticky",
        top: 64,
        zIndex: 40,
      }}
    >
      {/* Desktop bar */}
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 48,
        }}
      >
        {/* Desktop links */}
        <ul
          style={{
            display: "flex",
            gap: "0.25rem",
            listStyle: "none",
            alignItems: "center",
          }}
          className="hidden-mobile"
        >
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                style={({ isActive }) => getLinkClass(isActive)}
                onMouseEnter={(e) => {
                  if (e.currentTarget.style.background !== "var(--accent)") {
                    e.currentTarget.style.color = "var(--text)";
                    e.currentTarget.style.background = "var(--surface-2)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (e.currentTarget.getAttribute("aria-current")) return;
                  // let React-Router re-apply the style
                }}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile: title + hamburger */}
        <span
          style={{
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}
          className="show-mobile"
        >
          Menú
        </span>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
          className="show-mobile"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 5,
            padding: "0.4rem",
            background: "none",
            border: "none",
            cursor: "pointer",
            borderRadius: 6,
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: 22,
                height: 2,
                borderRadius: 2,
                background: "var(--text)",
                transition: "transform .25s, opacity .25s",
                transform:
                  open
                    ? i === 0 ? "rotate(45deg) translate(5px,5px)"
                    : i === 1 ? "scaleX(0)"
                    : "rotate(-45deg) translate(5px,-5px)"
                    : "none",
                opacity: open && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        style={{
          overflow: "hidden",
          maxHeight: open ? 200 : 0,
          transition: "max-height .3s cubic-bezier(.4,0,.2,1)",
          background: "var(--surface)",
          borderTop: open ? "1px solid var(--border)" : "none",
        }}
        className="show-mobile"
      >
        <ul style={{ display: "flex", flexDirection: "column", padding: "0.5rem 1rem 1rem", gap: "0.25rem", listStyle: "none" }}>
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                onClick={() => setOpen(false)}
                style={({ isActive }) => ({
                  ...linkBase,
                  display: "block",
                  textAlign: "center",
                  padding: "0.6rem 1rem",
                  color: isActive ? "#0f1117" : "var(--text)",
                  background: isActive ? "var(--accent)" : "var(--surface-2)",
                })}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .hidden-mobile { display: flex !important; }
        .show-mobile   { display: none !important; }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
        }
      `}</style>
    </nav>
  );
};

export default Nav;
