import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import VideoModal from "../../components/VideoModal/VideoModal";
import "./CoursePage.css";

const FAQ = [
  {
    q: "Preciso ter experiência para começar?",
    a: "Não. O curso é pensado para iniciantes e também para quem já pratica e quer reforçar base e consistência.",
  },
  {
    q: "Por quanto tempo terei acesso?",
    a: "O tempo de acesso é definido na Hotmart e aparece no checkout/página do produto.",
  },
  {
    q: "Consigo fazer no meu ritmo?",
    a: "Sim. As aulas ficam gravadas e você assiste quando quiser (dentro do período de acesso).",
  },
  {
    q: "Como tiro dúvidas?",
    a: "Você pode tirar dúvidas pelo WhatsApp (conforme a política do curso).",
  },
];

function useIsMobile(breakpoint = 900) {
  const [isMobile, setIsMobile] = useState(
    () => window.innerWidth <= breakpoint,
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= breakpoint);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [breakpoint]);

  return isMobile;
}

export default function CoursePage() {
  const isMobile = useIsMobile(900);
  const [openVideo, setOpenVideo] = useState(false);

  // ✅ troque aqui
  const HOTMART_CHECKOUT =
    "https://pay.hotmart.com/SEU_CHECKOUT_AQUI?utm_source=site&utm_medium=cta&utm_campaign=grandjete";

  const WHATSAPP_NUMBER = "5534999999999";
  const WHATSAPP_LINK = useMemo(() => {
    const text = encodeURIComponent(
      "Olá! Tenho interesse no Curso Online do Studio Grand Jeté. Pode me passar detalhes e valores?",
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  }, []);

  // ✅ Troque pelo seu embed real
  const VIDEO_EMBED = "https://www.youtube.com/embed/dQw4w9WgXcQ";

  // autoplay só no modal (desktop)
  const VIDEO_EMBED_AUTOPLAY = `${VIDEO_EMBED}${VIDEO_EMBED.includes("?") ? "&" : "?"}autoplay=1`;

  return (
    <section className="gj-courseSolo">
      <div className="gj-courseSolo__container">
        {/* Topbar clean: logo + voltar */}
        <div className="gj-courseSolo__top">
          <Link
            to="/"
            className="gj-courseSolo__logoLink"
            aria-label="Voltar ao site"
          >
            <img src="/img/logo.png" alt="Studio Grand Jeté" />
            <small className="gj-logo__text">Voltar início</small>
          </Link>

          <a
            className="gj-courseSolo__miniCta"
            href={HOTMART_CHECKOUT}
            target="_blank"
            rel="noreferrer"
          >
            Comprar
          </a>
        </div>

        <header className="gj-courseSolo__header">
          <p className="gj-courseSolo__kicker">Curso Online</p>
          <h1 className="gj-courseSolo__title">
            Assista ao vídeo e comece hoje
          </h1>
          <p className="gj-courseSolo__subtitle">
            Uma apresentação rápida do método e como você pode evoluir no seu
            ritmo.
          </p>
        </header>

        <div className="gj-courseSolo__grid">
          {/* VÍDEO */}
          <div className="gj-courseSolo__videoCard">
            {isMobile ? (
              // ✅ MOBILE: vídeo inline (sem modal)
              <div className="gj-courseSolo__video">
                <iframe
                  title="Apresentação do Curso"
                  src={VIDEO_EMBED}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              // ✅ DESKTOP: thumbnail que abre modal
              <button
                className="gj-courseSolo__thumb"
                type="button"
                onClick={() => setOpenVideo(true)}
                aria-label="Assistir vídeo"
              >
                <img
                  src="/img/curso-thumb.jpg"
                  alt="Vídeo de apresentação do curso"
                  className="gj-courseSolo__thumbImg"
                />
                <span className="gj-courseSolo__play" aria-hidden="true">
                  ▶
                </span>
                <span className="gj-courseSolo__thumbHint">
                  Clique para assistir
                </span>
              </button>
            )}

            <div className="gj-courseSolo__quick">
              <div className="gj-courseSolo__pill">
                <span>Nível</span>
                <strong>Todos</strong>
              </div>
              <div className="gj-courseSolo__pill">
                <span>Formato</span>
                <strong>Online</strong>
              </div>
              <div className="gj-courseSolo__pill">
                <span>Acesso</span>
                <strong>Hotmart</strong>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <aside className="gj-courseSolo__panel">
            <p className="gj-courseSolo__panelTitle">Comece agora</p>

            <a
              className="gj-courseSolo__btn gj-courseSolo__btn--primary"
              href={HOTMART_CHECKOUT}
              target="_blank"
              rel="noreferrer"
            >
              Comprar na Hotmart
            </a>

            <a
              className="gj-courseSolo__btn gj-courseSolo__btn--ghost"
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
            >
              Tirar dúvidas no WhatsApp
            </a>

            <p className="gj-courseSolo__note">
              Se estiver em dúvida sobre o nível, chame no WhatsApp antes de
              comprar.
            </p>
          </aside>
        </div>

        {/* FAQ */}
        <section className="gj-courseSolo__faq">
          <h2 className="gj-courseSolo__h2">Perguntas frequentes</h2>

          <div className="gj-courseSolo__faqGrid">
            {FAQ.map((item) => (
              <details className="gj-courseSolo__faqItem" key={item.q}>
                <summary className="gj-courseSolo__faqQ">{item.q}</summary>
                <p className="gj-courseSolo__faqA">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      {/* ✅ MODAL só no desktop */}
      {!isMobile && (
        <VideoModal
          open={openVideo}
          onClose={() => setOpenVideo(false)}
          embedUrl={VIDEO_EMBED_AUTOPLAY}
          title="Apresentação do Curso"
        />
      )}
    </section>
  );
}
