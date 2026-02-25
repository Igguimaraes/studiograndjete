import { Link, useLocation } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  // ✅ Troque pelos dados reais
  const INSTAGRAM = "https://instagram.com/grandjete.julia";
  const WHATSAPP_NUMBER = "5534999999999";
  const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
  const EMAIL = "contato@seudominio.com"; // opcional
  const CITY = "Sua cidade - MG"; // opcional

  const handleAnchorClick = (e, id) => {
    if (!isHome) return;
    e.preventDefault();

    const el = document.querySelector(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="gj-footer" id="contato">
      <div className="gj-footer__container">
        <div className="gj-footer__top">
          <div className="gj-footer__brand">
            <p className="gj-footer__logo">Studio Grand Jeté</p>
            <p className="gj-footer__sub">por Júlia Pimentel</p>
            <p className="gj-footer__desc">
              Ballet clássico com técnica, arte e cuidado — com turmas para
              todas as idades e objetivos.
            </p>

            <div className="gj-footer__ctaRow">
              <Link className="gj-footer__cta" to="/curso">
                Ver Curso Online
              </Link>

              <a
                className="gj-footer__cta gj-footer__cta--ghost"
                href="#aula"
                onClick={(e) => handleAnchorClick(e, "#aula")}
              >
                Agendar aula
              </a>
            </div>
          </div>

          <div className="gj-footer__cols">
            <div className="gj-footer__col">
              <p className="gj-footer__colTitle">Contato</p>

              <a
                className="gj-footer__link"
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>

              <a
                className="gj-footer__link"
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>

              {EMAIL ? (
                <a className="gj-footer__link" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              ) : null}

              {CITY ? <p className="gj-footer__muted">{CITY}</p> : null}
            </div>

            <div className="gj-footer__col">
              <p className="gj-footer__colTitle">Navegação</p>

              <Link className="gj-footer__link" to="/">
                Home
              </Link>

              <a
                className="gj-footer__link"
                href="#sobre"
                onClick={(e) => handleAnchorClick(e, "#sobre")}
              >
                Sobre
              </a>

              <a
                className="gj-footer__link"
                href="#modalidades"
                onClick={(e) => handleAnchorClick(e, "#modalidades")}
              >
                Modalidades
              </a>

              <a
                className="gj-footer__link"
                href="#diferenciais"
                onClick={(e) => handleAnchorClick(e, "#diferenciais")}
              >
                Diferenciais
              </a>
            </div>

            <div className="gj-footer__col">
              <p className="gj-footer__colTitle">Atendimento</p>
              <p className="gj-footer__muted">
                Horários flexíveis e turmas em diferentes períodos.
              </p>
              <p className="gj-footer__muted">Resposta rápida via WhatsApp.</p>
            </div>
          </div>
        </div>

        <div className="gj-footer__bottom">
          <p className="gj-footer__copy">
            © {new Date().getFullYear()} Studio Grand Jeté. Todos os direitos
            reservados.
          </p>

          <p className="gj-footer__copy">Desenvolvedor Igor Guimarães.</p>
        </div>
      </div>
    </footer>
  );
}
