import { useEffect } from "react";
import "./VideoModal.css";

export default function VideoModal({ open, onClose, embedUrl, title }) {
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // trava scroll quando aberto
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = prev);
  }, [open]);

  if (!open) return null;

  return (
    <div className="gj-vm" role="dialog" aria-modal="true" aria-label={title}>
      <button
        className="gj-vm__overlay"
        onClick={onClose}
        aria-label="Fechar"
      />

      <div className="gj-vm__panel">
        <div className="gj-vm__top">
          <p className="gj-vm__title">{title}</p>
          <button
            className="gj-vm__close"
            onClick={onClose}
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>

        <div className="gj-vm__video">
          <iframe
            title={title}
            src={embedUrl}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
