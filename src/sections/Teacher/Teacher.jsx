import "./Teacher.css";
import { useEffect, useRef } from "react";

export default function Teacher() {
  const imgRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    if (imgRef.current) observer.observe(imgRef.current);
  }, []);

  return (
    <section className="gj-teacher" id="sobre">
      <div className="gj-teacher__container">
        <div className="gj-teacher__media">
          <img
            className="gj-teacher__img gj-reavel"
            src="https://instagram.faax1-1.fna.fbcdn.net/v/t51.82787-15/540010351_18096958660723379_8524892479318430692_n.webp?stp=dst-webp_p1080x1080&_nc_cat=108&ig_cache_key=MzcxMDg1NzM3NDE0NTI0OTYzOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=mCURkpRvqT0Q7kNvwHn2d3J&_nc_oc=Adn5XWgwFmRLv7NdptclcgY5Q7waEyfZlWWVWLZTXshb57FUkNlDec2iuNwl4jlu1n0&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.faax1-1.fna&_nc_gid=kVdpiHPmjQ_bOlj_39gbvg&oh=00_AfpYZ8CICtQ45obKvctde6RZgXwR7pvbJ6SquGs34LACqA&oe=697D93ED"
            alt="Júlia Pimentel – Professora do Studio Grand Jeté"
          />
        </div>

        <div className="gj-teacher__content">
          <p className="gj-teacher__kicker">Quem conduz as aulas</p>

          <h2 className="gj-teacher__title">Júlia Pimentel</h2>

          <p className="gj-teacher__text">
            Professora de Ballet Clássico com foco em técnica, musicalidade e
            desenvolvimento progressivo. As aulas são estruturadas para
            respeitar o ritmo de cada aluno, com disciplina e leveza — do baby
            class ao adulto.
          </p>

          <ul className="gj-teacher__list">
            <li>Experiência no ensino para diferentes faixas etárias</li>
            <li>
              Didática clara, correções cuidadosas e acompanhamento individual
            </li>
            <li>Trabalho de base técnica, postura, coordenação e expressão</li>
          </ul>

          <div className="gj-teacher__highlights">
            <div className="gj-teacher__card">
              <span className="gj-teacher__cardTop">Foco</span>
              <strong className="gj-teacher__cardMain">Ballet Clássico</strong>
              <span className="gj-teacher__cardSub">técnica e arte</span>
            </div>

            <div className="gj-teacher__card">
              <span className="gj-teacher__cardTop">Metodologia</span>
              <strong className="gj-teacher__cardMain">Evolução Real</strong>
              <span className="gj-teacher__cardSub">passo a passo</span>
            </div>

            <div className="gj-teacher__card">
              <span className="gj-teacher__cardTop">Aulas</span>
              <strong className="gj-teacher__cardMain">Para todos</strong>
              <span className="gj-teacher__cardSub">
                do iniciante ao avançado
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
