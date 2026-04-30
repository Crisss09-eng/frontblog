import { useState, useEffect } from "react";

const BASE_URL = "http://localhost:3000/articulos";

/* ── Shared micro-styles ── */
const card = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius)",
  overflow: "hidden",
  transition: "border-color var(--trans), box-shadow var(--trans)",
};

const btnPrimary = {
  background: "var(--accent)",
  color: "#0f1117",
  border: "none",
  borderRadius: "var(--radius-sm)",
  padding: "0.45rem 1rem",
  fontSize: "0.78rem",
  fontWeight: 700,
  cursor: "pointer",
  transition: "opacity var(--trans), transform var(--trans)",
  letterSpacing: "0.04em",
};

const btnDanger = {
  background: "transparent",
  color: "var(--danger)",
  border: "1px solid rgba(255,77,77,.3)",
  borderRadius: "var(--radius-sm)",
  padding: "0.45rem 0.9rem",
  fontSize: "0.78rem",
  fontWeight: 600,
  cursor: "pointer",
  transition: "background var(--trans), border-color var(--trans)",
};

const inputStyle = {
  width: "100%",
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-sm)",
  color: "var(--text)",
  fontSize: "0.85rem",
  padding: "0.55rem 0.75rem",
  outline: "none",
  transition: "border-color var(--trans)",
};

const labelStyle = {
  display: "block",
  fontSize: "0.68rem",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "var(--text-muted)",
  marginBottom: "0.35rem",
};

const Articulos = () => {
  const [articulos, setArticulos] = useState([]);
  const [articuloEditando, setArticuloEditando] = useState(null);
  const [formEdit, setFormEdit] = useState({});
  const [guardando, setGuardando] = useState(false);

  useEffect(() => { consumirApi(); }, []);

  async function consumirApi() {
    try {
      const peticion = await fetch(BASE_URL, { method: "GET" });
      const datos = await peticion.json();
      if (Array.isArray(datos.result))    setArticulos(datos.result);
      else if (Array.isArray(datos.articulos)) setArticulos(datos.articulos);
    } catch (error) {
      console.error("Error al cargar artículos:", error);
    }
  }

  const handleEditar = (articulo) => {
    setArticuloEditando(articulo.id);
    setFormEdit({
      titulo:    articulo.titulo    || "",
      contenido: articulo.contenido || "",
      fecha:     articulo.fecha     ? articulo.fecha.slice(0, 10) : "",
      imagen:    articulo.imagen    || "",
    });
  };

  const handleCancelar = () => { setArticuloEditando(null); setFormEdit({}); };

  const handleCambio = ({ target }) => {
    const { name, value } = target;
    setFormEdit((prev) => ({ ...prev, [name]: value }));
  };

  const handleGuardar = async (id) => {
    setGuardando(true);
    try {
      const response = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formEdit),
      });
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "No se pudo actualizar el artículo");
      }
      setArticulos((prev) => prev.map((a) => a.id === id ? { ...a, ...formEdit } : a));
      setArticuloEditando(null);
      setFormEdit({});
    } catch (error) {
      console.error("Error al actualizar:", error.message);
      alert(error.message);
    } finally {
      setGuardando(false);
    }
  };

  const eliminarArticulo = async (id) => {
    if (!window.confirm("¿Quieres eliminar este artículo?")) return;
    try {
      const response = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No se pudo eliminar el artículo");
      setArticulos((prev) => prev.filter((a) => a.id !== id));
    } catch (error) {
      alert(error.message || "Ocurrió un error al eliminar el artículo");
    }
  };

  return (
    <>
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.25rem" }}>
        <span style={{ width: 3, height: 22, borderRadius: 2, background: "var(--accent)", display: "inline-block" }} />
        <h1 style={{ fontFamily: "'Oswald', sans-serif", fontSize: "1.2rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--text)" }}>
          Artículos
        </h1>
        <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginLeft: "0.5rem", background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 99, padding: "0.15rem 0.6rem" }}>
          {articulos.length}
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1rem" }}>
        {articulos.length === 0 ? (
          <div style={{ ...card, padding: "3rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.85rem" }}>
            No hay artículos para mostrar.
          </div>
        ) : (
          articulos.map((articulo) => (
            <div key={articulo.id}>

              {/* ── TARJETA NORMAL ── */}
              {articuloEditando !== articulo.id && (
                <article
                  style={card}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.boxShadow = "0 0 0 1px var(--accent)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", height: "100%" }} className="article-inner">
                    {/* Imagen */}
                    <div
                      style={{
                        width: "100%",
                        flexShrink: 0,
                        background: "var(--surface-2)",
                        position: "relative",
                        height: 180,
                      }}
                      className="article-img"
                    >
                      {articulo.imagen ? (
                        <img
                          src={articulo.imagen}
                          alt={articulo.titulo}
                          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      ) : (
                        <div
                          style={{
                            position: "absolute", inset: 0,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: "0.7rem", color: "var(--text-muted)",
                          }}
                        >
                          Sin imagen
                        </div>
                      )}
                    </div>

                    {/* Contenido */}
                    <div style={{ flex: 1, padding: "1rem", display: "flex", flexDirection: "column", gap: "0.35rem", minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "0.65rem", color: "var(--accent)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                          #{articulo.id}
                        </span>
                        {articulo.fecha && (
                          <span style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>
                            {new Date(articulo.fecha).toLocaleDateString("es-ES")}
                          </span>
                        )}
                      </div>
                      <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text)", lineHeight: 1.3 }}>
                        {articulo.titulo}
                      </h3>
                      <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.55, flex: 1, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                        {articulo.contenido}
                      </p>
                      <div style={{ display: "flex", gap: "0.5rem", marginTop: "auto", paddingTop: "0.5rem" }}>
                        <button
                          style={btnPrimary}
                          onClick={() => handleEditar(articulo)}
                          onMouseEnter={(e) => e.currentTarget.style.opacity = ".85"}
                          onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
                        >
                          Editar
                        </button>
                        <button
                          style={btnDanger}
                          onClick={() => eliminarArticulo(articulo.id)}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "var(--danger-bg)";
                            e.currentTarget.style.borderColor = "var(--danger)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.borderColor = "rgba(255,77,77,.3)";
                          }}
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              {/* ── FORMULARIO DE EDICIÓN ── */}
              {articuloEditando === articulo.id && (
                <div
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--accent)",
                    borderRadius: "var(--radius)",
                    overflow: "hidden",
                    boxShadow: "0 0 0 1px var(--accent), var(--shadow)",
                  }}
                >
                  {/* Cabecera */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "0.75rem 1rem",
                      background: "rgba(201,241,61,.06)",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <div>
                      <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--accent)" }}>
                        Editando artículo #{articulo.id}
                      </p>
                      <p style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>
                        Modifica los campos y guarda los cambios
                      </p>
                    </div>
                    <button
                      onClick={handleCancelar}
                      style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "1.2rem", lineHeight: 1, padding: "0.25rem 0.5rem", borderRadius: 6 }}
                    >
                      ✕
                    </button>
                  </div>

                  {/* Fields */}
                  <div style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {/* Image preview */}
                    {formEdit.imagen && (
                      <div style={{ width: "100%", height: 140, borderRadius: "var(--radius-sm)", overflow: "hidden", background: "var(--surface-2)" }}>
                        <img
                          src={formEdit.imagen}
                          alt="Vista previa"
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          onError={(e) => { e.target.style.display = "none"; }}
                        />
                      </div>
                    )}

                    <div>
                      <label htmlFor={`titulo-${articulo.id}`} style={labelStyle}>Título</label>
                      <input
                        id={`titulo-${articulo.id}`} name="titulo" type="text"
                        value={formEdit.titulo} onChange={handleCambio}
                        style={inputStyle}
                        onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                        onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                      />
                    </div>

                    <div>
                      <label htmlFor={`contenido-${articulo.id}`} style={labelStyle}>Contenido</label>
                      <textarea
                        id={`contenido-${articulo.id}`} name="contenido" rows="4"
                        value={formEdit.contenido} onChange={handleCambio}
                        style={{ ...inputStyle, resize: "vertical" }}
                        onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                        onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                      />
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }} className="edit-grid">
                      <div>
                        <label htmlFor={`fecha-${articulo.id}`} style={labelStyle}>Fecha</label>
                        <input
                          id={`fecha-${articulo.id}`} name="fecha" type="date"
                          value={formEdit.fecha} onChange={handleCambio}
                          style={inputStyle}
                          onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                          onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                        />
                      </div>
                      <div>
                        <label htmlFor={`imagen-${articulo.id}`} style={labelStyle}>URL Imagen</label>
                        <input
                          id={`imagen-${articulo.id}`} name="imagen" type="text"
                          value={formEdit.imagen} onChange={handleCambio}
                          placeholder="https://..."
                          style={inputStyle}
                          onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                          onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                        />
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "0.75rem" }}>
                      <button
                        style={{ ...btnPrimary, flex: 1, padding: "0.65rem" }}
                        onClick={() => handleGuardar(articulo.id)}
                        disabled={guardando}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = ".85"}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
                      >
                        {guardando ? "Guardando…" : "Guardar cambios"}
                      </button>
                      <button
                        style={{
                          flex: 1, padding: "0.65rem",
                          background: "transparent",
                          border: "1px solid var(--border)",
                          borderRadius: "var(--radius-sm)",
                          color: "var(--text-muted)",
                          fontSize: "0.78rem", fontWeight: 600, cursor: "pointer",
                          transition: "background var(--trans)",
                        }}
                        onClick={handleCancelar}
                        onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface-2)"}
                        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .edit-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
};

export default Articulos;
