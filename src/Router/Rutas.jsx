import { Routes, Route, BrowserRouter } from "react-router-dom";
import Nav from "../components/layout/Nav";
import Header from "../components/layout/Header";
import Articulos from "../components/pages/Articulos";
import CrearArticulo from "../components/pages/CrearArticulo";
import SideBar from "../components/layout/SideBar";
import Footer from "../components/layout/Footer";

const Rutas = () => {
  return (
    <BrowserRouter>
      <Header />
      <Nav />

      <main
        style={{
          flex: 1,
          maxWidth: 1280,
          width: "100%",
          margin: "0 auto",
          padding: "1.5rem 1rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            alignItems: "flex-start",
          }}
          className="layout-grid"
        >
          {/* Main content */}
          <section style={{ flex: 1, minWidth: 0 }}>
            <Routes>
              <Route path="/"               element={<Articulos />} />
              <Route path="/articulos"      element={<Articulos />} />
              <Route path="/crear-articulo" element={<CrearArticulo />} />
            </Routes>
          </section>

          {/* Sidebar */}
          <aside className="layout-sidebar" style={{ flexShrink: 0, width: 280 }}>
            <SideBar />
          </aside>
        </div>
      </main>

      <Footer />

      <style>{`
        @media (max-width: 1023px) {
          .layout-grid    { flex-direction: column !important; }
          .layout-sidebar { width: 100% !important; }
        }
      `}</style>
    </BrowserRouter>
  );
};

export default Rutas;
