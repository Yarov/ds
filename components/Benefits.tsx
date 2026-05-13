const benefits = [
  {
    title: "Atención personalizada",
    body: "Cada tratamiento se diseña según tu tipo de piel y tus objetivos.",
  },
  {
    title: "Especialistas certificados",
    body: "Profesionales con formación dermatológica y experiencia comprobada.",
  },
  {
    title: "Tecnología avanzada",
    body: "Equipos de última generación para skincare con resultados visibles.",
  },
  {
    title: "Productos profesionales",
    body: "Líneas dermatológicas premium que cuidan tu piel a profundidad.",
  },
  {
    title: "Ambiente exclusivo",
    body: "Un espacio íntimo y relajante diseñado para desconectar del ritmo de la ciudad.",
  },
  {
    title: "Ubicación premium",
    body: "En el corazón de la Roma Norte, fácil acceso y rodeada de lo mejor de la CDMX.",
  },
];

export function Benefits() {
  return (
    <section id="beneficios" className="bg-cream-50 py-24 lg:py-32">
      <div className="container-fluid">
        <div className="mx-auto max-w-2xl text-center">
          <span className="smallcaps text-[11px] text-gold-500">Por qué elegirnos</span>
          <div className="mx-auto mt-4 hairline" />
          <h2 className="mt-8 section-title text-balance">
            Más que un spa, una experiencia <em className="not-italic gradient-gold-text">diseñada para ti</em>
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <article
              key={b.title}
              className="group rounded-3xl border border-gold-200/30 bg-cream-50 p-8 transition-all hover:border-gold-400/60 hover:shadow-[var(--shadow-soft)]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/60 font-display text-base italic text-gold-500 transition-all group-hover:bg-gold-500 group-hover:text-cream-50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-display text-2xl text-ink-900">{b.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">{b.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
