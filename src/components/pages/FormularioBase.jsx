import useFormulario from "../../hooks/useFormulario";

const inputStyle = {
  width: "100%",
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-sm)",
  color: "var(--text)",
  fontSize: "0.85rem",
  padding: "0.6rem 0.8rem",
  outline: "none",
  transition: "border-color var(--trans)",
  fontFamily: "inherit",
};

const labelStyle = {
  display: "block",
  fontSize: "0.68rem",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "var(--text-muted)",
  marginBottom: "0.4rem",
};

const FormularioBase = ({ onSubmit }) => {
  const [formulario, obtenrDatos, cambiado] = useFormulario();

  return (
    <>
      {/* Page heading */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.5rem" }}>
        <span
          style={{
            width: 3,
            height: 22,
            borderRadius: 2,
            background: "var(--accent)",
            display: "inline-block",
          }}
        />
        <h1
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontSize: "1.2rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "var(--text)",
          }}
        >
          Nuevo Artículo
        </h1>
      </div>

      <form
        onSubmit={obtenrDatos}
        encType="multipart/form-data"
        style={{
          maxWidth: 560,
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          overflow: "hidden",
        }}
      >
        {/* Header strip */}
        <div
          style={{
            padding: "1rem 1.25rem",
            borderBottom: "1px solid var(--border)",
            background: "rgba(201,241,61,.04)",
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "var(--accent)",
            }}
          />
          <div>
            <p style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text)" }}>
              Nuevo post
            </p>
            <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 2 }}>
              Completa los campos para agregar una entrada
            </p>
          </div>
        </div>

        {/* Fields */}
        <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "1rem" }}>

          {/* Título */}
          <div>
            <label htmlFor="titulo" style={labelStyle}>Título</label>
            <input
              id="titulo"
              name="titulo"
              type="text"
              placeholder="Escribe el título del artículo"
              onChange={cambiado}
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e)  => (e.target.style.borderColor = "var(--border)")}
            />
          </div>

          {/* Contenido */}
          <div>
            <label htmlFor="contenido" style={labelStyle}>Contenido</label>
            <textarea
              id="contenido"
              name="contenido"
              rows="5"
              placeholder="Escribe el contenido del artículo…"
              onChange={cambiado}
              style={{ ...inputStyle, resize: "vertical" }}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e)  => (e.target.style.borderColor = "var(--border)")}
            />
          </div>

          {/* Fecha + Imagen en grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0.75rem",
            }}
            className="form-grid"
          >
            <div>
              <label htmlFor="fecha" style={labelStyle}>Fecha</label>
              <input
                id="fecha"
                name="fecha"
                type="date"
                onChange={cambiado}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e)  => (e.target.style.borderColor = "var(--border)")}
              />
            </div>
            <div>
              <label htmlFor="imagen" style={labelStyle}>URL de imagen</label>
              <input
                id="imagen"
                name="imagen"
                type="text"
                placeholder="https://..."
                onChange={cambiado}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e)  => (e.target.style.borderColor = "var(--border)")}
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            style={{
              marginTop: "0.25rem",
              width: "100%",
              background: "var(--accent)",
              color: "#0f1117",
              border: "none",
              borderRadius: "var(--radius-sm)",
              padding: "0.75rem 1rem",
              fontSize: "0.82rem",
              fontWeight: 800,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "opacity var(--trans), transform var(--trans)",
              fontFamily: "inherit",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = "0.88";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = "1";
              e.currentTarget.style.transform = "none";
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(.98)")}
            onMouseUp={(e)   => (e.currentTarget.style.transform = "translateY(-1px)")}
          >
            Agregar artículo
          </button>
        </div>
      </form>

      <style>{`
        @media (max-width: 480px) {
          .form-grid { grid-template-columns: 1fr !important; }
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(0.6);
        }
      `}</style>
    </>
  );
};

export default FormularioBase;
