const faqs = [
  {
    q: "¿Necesito cita previa?",
    a: "Sí, trabajamos exclusivamente con cita para garantizar atención personalizada. Agenda fácilmente por WhatsApp.",
  },
  {
    q: "¿Cómo sé qué tratamiento necesito?",
    a: "No te preocupes — al llegar, nuestras especialistas evalúan tu piel y te recomiendan el tratamiento ideal según tus objetivos.",
  },
  {
    q: "¿Aceptan pago con tarjeta?",
    a: "Sí, aceptamos tarjetas de crédito y débito, además de efectivo y transferencia. Pregunta por nuestras opciones al confirmar tu cita.",
  },
  {
    q: "¿Hay estacionamiento cerca?",
    a: "Estamos en Colima 323, Roma Norte. Hay opciones de estacionamiento público en la zona y la ubicación es accesible por transporte público.",
  },
  {
    q: "¿Cuánto dura cada sesión?",
    a: "Depende del tratamiento: faciales entre 60 y 90 minutos, masajes entre 50 y 80 minutos. Te confirmamos la duración al agendar.",
  },
  {
    q: "¿Puedo agendar para una experiencia con una amiga?",
    a: "¡Claro! Podemos coordinar sesiones en paralelo o consecutivas para que vivan juntas la experiencia. Avísanos al agendar.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-cream-50 py-24 lg:py-32">
      <div className="container-fluid grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <span className="smallcaps text-[11px] text-gold-500">Preguntas frecuentes</span>
          <div className="mt-4 hairline" />
          <h2 className="mt-8 section-title text-balance">
            Lo que necesitas saber antes de <em className="not-italic gradient-gold-text">tu visita</em>
          </h2>
          <p className="mt-5 text-ink-700">
            ¿Tienes otra duda? Escríbenos por WhatsApp y resolvemos cualquier pregunta antes de tu sesión.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-gold-300/30 bg-cream-50 p-6 transition-colors hover:border-gold-400/60 open:border-gold-400 open:bg-rose-50/40"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-xl text-ink-900 marker:hidden [&::-webkit-details-marker]:hidden">
                <span>{f.q}</span>
                <span className="text-gold-500 transition-transform group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-ink-700">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
