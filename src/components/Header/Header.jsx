import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);

  const scrollToId = (id) => {
    const el = document.querySelector(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleAnchorClick = async (e, id) => {
    e.preventDefault();
    setOpen(false);

    // Se estiver na Home, só rola
    if (isHome) {
      scrollToId(id);
      return;
    }

    // Se estiver em outra rota, volta pra Home e depois rola
    navigate("/", { replace: false });
    // espera a rota renderizar
    requestAnimationFrame(() => {
      setTimeout(() => scrollToId(id), 50);
    });
  };

  // trava scroll quando menu mobile aberto
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 981px)");

    const handle = () => {
      if (mq.matches) setOpen(false);
    };

    handle(); // roda uma vez
    mq.addEventListener("change", handle);
    return () => mq.removeEventListener("change", handle);
  }, []);

  return (
    <header className="gj-header">
      <div className="gj-header__container">
        {/* Brand / Logo */}
        <Link className="gj-brand" to="/" onClick={() => setOpen(false)}>
          <img
            className="gj-brand__img"
            src="/img/logo.png"
            alt="Studio Grand Jeté"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="gj-nav">
          <a
            href="#sobre"
            onClick={(e) => handleAnchorClick(e, "#sobre")}
            className="gj-nav__link"
          >
            Sobre
          </a>

          <a
            href="#modalidades"
            onClick={(e) => handleAnchorClick(e, "#modalidades")}
            className="gj-nav__link"
          >
            Modalidades
          </a>

          <a
            href="#diferenciais"
            onClick={(e) => handleAnchorClick(e, "#diferenciais")}
            className="gj-nav__link"
          >
            Diferenciais
          </a>

          <a
            href="#aula"
            onClick={(e) => handleAnchorClick(e, "#aula")}
            className="gj-nav__link"
          >
            Aula Experimental
          </a>

          <a
            href="#contato"
            onClick={(e) => handleAnchorClick(e, "#contato")}
            className="gj-nav__link"
          >
            Contato
          </a>
        </nav>

        <div className="gj-header__actions">
          <NavLink
            className="gj-cta"
            to="/curso"
            onClick={() => setOpen(false)}
          >
            Curso Online
          </NavLink>

          {/* Mobile button */}
          <button
            className="gj-burger"
            type="button"
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <div
        className={`gj-mobileOverlay ${open ? "is-open" : ""}`}
        onClick={() => setOpen(false)}
      />

      {/* Mobile drawer */}
      <aside className={`gj-mobileDrawer ${open ? "is-open" : ""}`}>
        <div className="gj-mobileDrawer__top">
          <p className="gj-mobileDrawer__title">Menu</p>
          <button
            className="gj-mobileDrawer__close"
            type="button"
            aria-label="Fechar menu"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className="gj-mobileDrawer__links">
          <a href="#sobre" onClick={(e) => handleAnchorClick(e, "#sobre")}>
            Sobre
          </a>
          <a
            href="#modalidades"
            onClick={(e) => handleAnchorClick(e, "#modalidades")}
          >
            Modalidades
          </a>
          <a
            href="#diferenciais"
            onClick={(e) => handleAnchorClick(e, "#diferenciais")}
          >
            Diferenciais
          </a>
          <a href="#aula" onClick={(e) => handleAnchorClick(e, "#aula")}>
            Aula Experimental
          </a>
          <a href="#contato" onClick={(e) => handleAnchorClick(e, "#contato")}>
            Contato
          </a>
        </div>

        <div className="gj-mobileDrawer__cta">
          <NavLink
            className="gj-cta gj-cta--block"
            to="/curso"
            onClick={() => setOpen(false)}
          >
            Curso Online
          </NavLink>
          <p className="gj-mobileDrawer__hint">
            Você será direcionado para a página do curso.
          </p>
        </div>
      </aside>
    </header>
  );
}
