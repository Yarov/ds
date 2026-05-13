const tiles = [
  { label: "Entrada del spa", gradient: "from-rose-200 via-rose-100 to-cream-100", tall: true },
  { label: "Cabinas", gradient: "from-gold-300 via-cream-200 to-rose-100" },
  { label: "Camillas", gradient: "from-rose-100 via-cream-100 to-cream-200" },
  { label: "Productos", gradient: "from-cream-200 via-gold-200 to-rose-100", tall: true },
  { label: "Facial en proceso", gradient: "from-rose-200 via-cream-100 to-rose-100" },
  { label: "Masaje", gradient: "from-gold-200 via-rose-100 to-cream-100" },
];

export function Gallery() {
  return (
    <section id="galeria" className="bg-cream-50 py-24 lg:py-32">
      <div className="container-fluid">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="smallcaps text-[11px] text-gold-500">Conoce el espacio</span>
            <div className="mt-4 hairline" />
            <h2 className="mt-8 section-title text-balance">
              Un ambiente diseñado para que <em className="not-italic gradient-gold-text">disfrutes</em> cada visita
            </h2>
          </div>
          <p className="text-sm text-ink-700">
            Sigue nuestro día a día en{" "}
            <a
              href="https://www.instagram.com/divasspa.mx/"
              className="font-medium text-gold-500 hover:text-gold-600"
              target="_blank"
              rel="noopener noreferrer"
            >
              @divasspa.mx
            </a>
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
          {tiles.map((tile) => (
            <figure
              key={tile.label}
              className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${tile.gradient} ${
                tile.tall ? "aspect-[3/4] sm:row-span-2 sm:aspect-auto" : "aspect-square"
              }`}
            >
              <div className="absolute inset-0 bg-ink-900/0 transition-colors hover:bg-ink-900/10" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-cream-50/90 px-3 py-1 smallcaps text-[9px] text-ink-800 backdrop-blur">
                {tile.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
