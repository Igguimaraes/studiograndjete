import { useEffect, useRef } from "react";
import "./Modalities.css";

const MODALITIES = [
  {
    title: "Baby Class",
    audience: "A partir de 3 anos",
    desc: "Introdução lúdica ao ballet com coordenação, ritmo e postura.",
    img: "/img/modalidades/baby.jpg",
  },
  {
    title: "Ballet Infantil",
    audience: "Crianças",
    desc: "Base técnica com leveza: musicalidade, disciplina e evolução contínua.",
    img: "/img/modalidades/infantil.jpg",
  },
  {
    title: "Ballet Juvenil",
    audience: "Jovens",
    desc: "Aprimoramento técnico, força e flexibilidade com foco em repertório.",
    img: "/img/modalidades/juvenil.jpg",
  },
  {
    title: "Ballet Adulto",
    audience: "Iniciantes e avançados",
    desc: "Técnica e condicionamento com respeito ao ritmo do aluno.",
    img: "/img/modalidades/adulto.jpg",
  },
  {
    title: "Ballet 60+",
    audience: "Idosos",
    desc: "Mobilidade, equilíbrio e postura em um ambiente acolhedor e seguro.",
    img: "/img/modalidades/idosos.jpg",
  },
  {
    title: "Ballet Fitness",
    audience: "Condicionamento",
    desc: "Treino inspirado no ballet para resistência, tônus e bem-estar.",
    img: "/img/modalidades/fitness.jpg",
  },
];

const GALLERY = [
  "/img/studio/01.jpeg",
  "/img/studio/02.jpg",
  "/img/studio/03.webp",
];

export default function Modalities() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const els = cardsRef.current.filter(Boolean);
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 },
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="gj-mod" id="modalidades">
      <div className="gj-mod__container">
        <div className="gj-mod__divider" />
        <header className="gj-mod__header">
          <p className="gj-mod__kicker">Modalidades</p>
          <h2 className="gj-mod__title">Aulas para cada fase e objetivo</h2>
          <p className="gj-mod__subtitle">
            Do clássico ao fitness, com turmas para crianças, jovens, adultos e
            idosos.
          </p>
        </header>

        <div className="gj-mod__grid">
          {MODALITIES.map((m, index) => (
            <article
              ref={(el) => (cardsRef.current[index] = el)}
              className="gj-modCard gj-revealCard"
              style={{ "--d": `${index * 70}ms` }}
              key={m.title}
            >
              <div className="gj-modCard__media">
                <img className="gj-modCard__img" src={m.img} alt={m.title} />
              </div>

              <div className="gj-modCard__body">
                <div className="gj-modCard__top">
                  <h3 className="gj-modCard__title">{m.title}</h3>
                  <span className="gj-modCard__pill">{m.audience}</span>
                </div>

                <p className="gj-modCard__desc">{m.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="gj-mod__divider" />

        <header className="gj-mod__header">
          <p className="gj-mod__kicker">O estúdio</p>
          <h3 className="gj-mod__title gj-mod__title--sm">
            Um espaço acolhedor.
          </h3>
        </header>

        <div className="gj-gallery">
          {GALLERY.map((src) => (
            <img className="gj-gallery__img" key={src} src={src} alt="Studio" />
          ))}
        </div>

        <p className="gj-mod__note">
          ótimo ambiente para fazer novas amizades.
        </p>
      </div>
    </section>
  );
}
