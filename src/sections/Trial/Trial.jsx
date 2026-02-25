import { useEffect, useRef, useMemo, useState } from "react";

import "./Trial.css";

const MODALITIES = [
  "Baby Class",
  "Ballet Infantil",
  "Ballet Juvenil",
  "Ballet Adulto",
  "Ballet 60+",
  "Ballet Fitness",
];

export default function Trial() {
  // ✅ TROQUE PELO WHATSAPP REAL (com DDD e só números)
  const WHATSAPP_NUMBER = "553499050995";

  const [form, setForm] = useState({
    name: "",
    modality: "Ballet Clássico",
    audience: "Criança",
    availability: "Noite",
    phone: "",
    message: "",
  });

  const whatsappText = useMemo(() => {
    const baseMsg =
      `Olá! Gostaria de agendar uma aula experimental no Studio Grand Jeté.

Nome: ${form.name || "-"}
Modalidade: ${form.modality || "-"}
Público: ${form.audience || "-"}
Disponibilidade: ${form.availability || "-"}
WhatsApp: ${form.phone || "-"}

${form.message ? `Observações: ${form.message}` : ""}`.trim();

    return encodeURIComponent(baseMsg);
  }, [form]);

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // validação mínima
    if (!form.name.trim()) {
      alert("Por favor, informe seu nome.");
      return;
    }

    // abre whatsapp com mensagem pronta
    window.open(whatsappLink, "_blank", "noopener,noreferrer");
  };

  const revealRefs = useRef([]);

  useEffect(() => {
    const els = revealRefs.current.filter(Boolean);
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
    <section className="gj-trial" id="aula">
      <div className="gj-trial__container">
        <header className="gj-trial__header">
          <p className="gj-trial__kicker">Aula experimental</p>
          <h2 className="gj-trial__title">Viva a experiência do Grand Jeté</h2>
          <p className="gj-trial__subtitle">
            Preencha rapidinho e envie no WhatsApp. Assim já entendemos seu
            objetivo e sugerimos o melhor horário/turma.
          </p>
        </header>

        <div className="gj-trial__grid">
          {/* Lado esquerdo: CTA */}
          <aside
            ref={(el) => (revealRefs.current[0] = el)}
            className="gj-trial__side gj-revealBlock"
            style={{ "--d": "0ms" }}
          >
            <div className="gj-trial__sideCard">
              <h3 className="gj-trial__sideTitle">Agendamento rápido</h3>
              <p className="gj-trial__sideText">
                Se preferir, clique abaixo e mande uma mensagem direta.
              </p>

              <a
                className="gj-trial__waBtn"
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
              >
                Chamar no WhatsApp
              </a>

              <div className="gj-trial__tips">
                <p className="gj-trial__tipsTitle">O que levar?</p>
                <ul>
                  <li>Roupas confortáveis</li>
                  <li>Garrafinha de água</li>
                  <li>Vontade de aprender 🙂</li>
                </ul>
              </div>
            </div>
          </aside>

          {/* Lado direito: formulário */}
          <form
            ref={(el) => (revealRefs.current[1] = el)}
            className="gj-trial__form gj-revealBlock"
            style={{ "--d": "120ms" }}
            onSubmit={handleSubmit}
          >
            <div className="gj-trial__row">
              <label className="gj-trial__label">
                Nome
                <input
                  className="gj-trial__input"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Seu nome"
                />
              </label>

              <label className="gj-trial__label">
                WhatsApp
                <input
                  className="gj-trial__input"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="(DDD) 9xxxx-xxxx"
                />
              </label>
            </div>

            <div className="gj-trial__row">
              <label className="gj-trial__label">
                Modalidade
                <select
                  className="gj-trial__input"
                  name="modality"
                  value={form.modality}
                  onChange={handleChange}
                >
                  <option value="Ballet Clássico">Ballet Clássico</option>
                  {MODALITIES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>

              <label className="gj-trial__label">
                Público
                <select
                  className="gj-trial__input"
                  name="audience"
                  value={form.audience}
                  onChange={handleChange}
                >
                  <option>Baby</option>
                  <option>Criança</option>
                  <option>Jovem</option>
                  <option>Adulto</option>
                  <option>Idoso</option>
                </select>
              </label>
            </div>

            <div className="gj-trial__row">
              <label className="gj-trial__label">
                Disponibilidade
                <select
                  className="gj-trial__input"
                  name="availability"
                  value={form.availability}
                  onChange={handleChange}
                >
                  <option>Manhã</option>
                  <option>Tarde</option>
                  <option>Noite</option>
                </select>
              </label>

              <label className="gj-trial__label">
                Observações (opcional)
                <input
                  className="gj-trial__input"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Ex.: iniciante, objetivo, restrição, etc."
                />
              </label>
            </div>

            <button className="gj-trial__submit" type="submit">
              Enviar para WhatsApp
            </button>

            <p className="gj-trial__privacy">
              Ao enviar, você será direcionado para o WhatsApp com a mensagem
              pronta.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
