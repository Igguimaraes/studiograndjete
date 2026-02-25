import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";

import "./Hero.css";

export default function Hero() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const handleScrollToTrial = (e) => {
    if (!isHome) return;
    e.preventDefault();

    const el = document.querySelector("#aula");
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const heroRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 },
    );

    heroRefs.current.forEach((el) => el && observer.observe(el));
  }, []);

  return (
    <section className="gj-hero">
      <div className="gj-hero__container">
        <div
          ref={(el) => (heroRefs.current[0] = el)}
          className="gj-hero__content gj-reveal"
        >
          <p className="gj-hero__kicker">
            Studio Grand Jeté – por Júlia Pimentel
          </p>

          <h1 className="gj-hero__title">
            Ballet clássico com técnica, arte e cuidado.
          </h1>

          <p className="gj-hero__subtitle">
            Aulas para baby class, crianças, jovens, adultos e idosos — do nível
            iniciante ao avançado. Também com Ballet Fitness para
            condicionamento e bem-estar.
          </p>

          <div className="gj-hero__actions">
            <Link className="gj-btn gj-btn--primary" to="/curso">
              Conhecer o Curso Online
            </Link>

            <a
              className="gj-btn gj-btn--ghost"
              href="#aula"
              onClick={handleScrollToTrial}
            >
              Agendar aula experimental
            </a>
          </div>

          <div className="gj-hero__badges">
            <span className="gj-badge">Ballet Clássico</span>
            <span className="gj-badge">Baby Class</span>
            <span className="gj-badge">Ballet Fitness</span>
          </div>
        </div>

        <div
          ref={(el) => (heroRefs.current[1] = el)}
          className="gj-hero__media gj-reveal gj-delay"
          aria-label="Imagem ilustrativa do Studio"
        >
          <div className="gj-hero__mediaCard">
            <img
              className="gj-hero__mediaImage"
              src="https://instagram.faax1-1.fna.fbcdn.net/v/t51.82787-15/555433785_18004615889807137_1667096142233981077_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=MzczMjAyNTQ3NTM4NTYzMjMxOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4OTU5LnNkci5DMyJ9&_nc_ohc=O7-oN9X4BFoQ7kNvwFv1bC9&_nc_oc=AdnUrxfyAryKLQiF8gyWWaLaKUW6FQ5qfORPHMPV6xImey3Zw5NW2UYR6B_WJnDEqps&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.faax1-1.fna&_nc_gid=Cu2CegbWZd2GOBURzkDz5Q&oh=00_AfpHy6e6FzmTC0a0iuu7QSmj6Nre2bk82REQunLF7iv5SA&oe=697D6851"
              alt="Júlia Pimentel – Professora de Ballet Clássico"
            />

            <div className="gj-hero__mediaInfo">
              <strong className="gj-hero__mediaName">Júlia Pimentel</strong>
              <span className="gj-hero__mediaRole">
                Professora de Ballet Clássico
              </span>
              <span className="gj-hero__mediaExp">
                Mais de 15 anos de experiência
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
