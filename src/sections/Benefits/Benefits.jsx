import "./Benefits.css";
import { useLocation } from "react-router-dom";

const BENEFITS = [
  {
    title: "Professora altamente qualificada",
    desc: "Formação profissional e anos de experiência no ensino.",
  },
  {
    title: "Aulas personalizadas",
    desc: "Atenção individual para cada aluno e seu desenvolvimento.",
  },
  {
    title: "Estúdio climatizado e equipado",
    desc: "Ambiente confortável com toda infraestrutura necessária.",
  },
  {
    title: "Evolução real",
    desc: "Resultados visíveis desde as primeiras semanas de aula.",
  },
  {
    title: "Horários flexíveis",
    desc: "Turmas em diversos horários para sua rotina.",
  },
  {
    title: "Bem-estar e confiança",
    desc: "Postura, coordenação, disciplina e leveza em cada movimento.",
  },
];

export default function Benefits() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const handleScrollToTrial = () => {
    if (!isHome) return;
    const el = document.querySelector("#aula");
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="gj-ben" id="diferenciais">
      <div className="gj-ben__container">
        <header className="gj-ben__header">
          <p className="gj-ben__kicker">Por que escolher o Grand Jeté?</p>
          <h2 className="gj-ben__title">
            Um método claro. Um ambiente acolhedor.
          </h2>
          <p className="gj-ben__subtitle">
            Técnica, cuidado e consistência para você evoluir com segurança —
            seja no clássico, seja no fitness.
          </p>
        </header>

        <div className="gj-ben__grid">
          {BENEFITS.map((b) => (
            <article className="gj-benCard" key={b.title}>
              <div className="gj-benCard__icon" aria-hidden="true" />
              <h3 className="gj-benCard__title">{b.title}</h3>
              <p className="gj-benCard__desc">{b.desc}</p>
            </article>
          ))}
        </div>

        <div className="gj-ben__cta">
          <div className="gj-ben__ctaBox">
            <p className="gj-ben__ctaText">
              Quer sentir na prática? Agende uma aula experimental.
            </p>
            <button className="gj-ben__ctaBtn" onClick={handleScrollToTrial}>
              Agendar agora
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
