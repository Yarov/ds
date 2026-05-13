import { whatsappUrl } from "@/lib/business";

const services = [
  {
    category: "Faciales especializados",
    description: "Tratamientos diseñados para restaurar, hidratar y rejuvenecer tu piel.",
    items: [
      "Limpieza facial profunda",
      "Facial antiacné",
      "Facial anti-manchas",
      "Facial hidratante",
      "Facial anti-edad",
      "Tratamientos personalizados",
    ],
    featured: "Facial Hidratante · $850",
  },
  {
    category: "Masajes relajantes",
    description: "Libera tensión y recupera tu bienestar físico y mental.",
    items: ["Masaje relajante", "Masaje descontracturante", "Experiencias premium"],
    featured: "Sesión 60 min",
  },
  {
    category: "Vagacial",
    description: "Tratamiento especializado para cuidado íntimo y bienestar femenino.",
    items: ["Limpieza profunda", "Hidratación íntima", "Bienestar femenino"],
    featured: "Cuidado íntimo",
  },
];

export function Services() {
  return (
    <section id="servicios" className="relative bg-rose-50/40 py-24 lg:py-32">
      <div className="container-fluid">
        <div className="mx-auto max-w-2xl text-center">
          <span className="smallcaps text-[11px] text-gold-500">Nuestros servicios</span>
          <div className="mx-auto mt-4 hairline" />
          <h2 className="mt-8 section-title text-balance">
            Tratamientos pensados para resaltar <em className="not-italic gradient-gold-text">tu mejor versión</em>
          </h2>
          <p className="mt-5 text-lg text-ink-700">
            Cada servicio es una experiencia diseñada con atención al detalle y productos profesionales.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.category}
              className="flex flex-col rounded-3xl bg-cream-50 p-8 shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-1"
            >
              <div className="mb-6 hairline" />
              <h3 className="font-display text-3xl text-ink-900">{s.category}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">{s.description}</p>

              <ul className="mt-7 space-y-3">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink-700">
                    <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-gold-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-2xl border border-gold-300/40 bg-rose-50/60 px-4 py-3 text-center">
                <p className="smallcaps text-[9px] text-gold-500">Destacado</p>
                <p className="mt-1 font-display text-lg text-gold-600">{s.featured}</p>
              </div>

              <a
                href={whatsappUrl(`Hola, me interesa el servicio de ${s.category}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 smallcaps text-[10px] text-gold-600 transition-colors hover:text-gold-500"
              >
                Reservar este servicio
                <span aria-hidden>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
