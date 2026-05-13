const testimonials = [
  {
    quote: "La atención es increíble, mi piel cambió desde la primera sesión.",
    author: "María F.",
    service: "Facial anti-manchas",
  },
  {
    quote: "El mejor facial que me he hecho en CDMX. Salí radiante y súper relajada.",
    author: "Andrea L.",
    service: "Limpieza facial profunda",
  },
  {
    quote: "Un espacio hermoso y súper profesional. Ya soy clienta fija.",
    author: "Sofía R.",
    service: "Masaje relajante",
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="bg-rose-50/40 py-24 lg:py-32">
      <div className="container-fluid">
        <div className="mx-auto max-w-2xl text-center">
          <span className="smallcaps text-[11px] text-gold-500">Lo que dicen de nosotras</span>
          <div className="mx-auto mt-4 hairline" />
          <h2 className="mt-8 section-title text-balance">
            Historias reales de mujeres que <em className="not-italic gradient-gold-text">ya se consintieron</em>
          </h2>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.author}
              className="flex h-full flex-col rounded-3xl bg-cream-50 p-8 shadow-[var(--shadow-soft)]"
            >
              <div className="flex gap-1 text-gold-400">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} />
                ))}
              </div>
              <blockquote className="mt-6 flex-1 font-display text-xl italic leading-relaxed text-ink-800">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 border-t border-gold-300/30 pt-5">
                <div className="font-display text-lg text-ink-900">{t.author}</div>
                <div className="mt-1 smallcaps text-[10px] text-gold-500">
                  {t.service}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Star() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
