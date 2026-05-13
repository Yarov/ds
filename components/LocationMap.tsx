import { business, whatsappUrl } from "@/lib/business";

const mapsQuery = encodeURIComponent(business.address);
const mapsEmbed = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
const mapsLink = `https://www.google.com/maps?q=${mapsQuery}`;

export function LocationMap() {
  return (
    <section id="contacto" className="bg-rose-50/40 py-24 lg:py-32">
      <div className="container-fluid grid gap-10 lg:grid-cols-2">
        <div>
          <span className="smallcaps text-[11px] text-gold-500">Visítanos</span>
          <div className="mt-4 hairline" />
          <h2 className="mt-8 section-title text-balance">
            En el corazón de la <em className="not-italic gradient-gold-text">Roma Norte</em>
          </h2>

          <dl className="mt-10 space-y-6 border-t border-gold-300/30 pt-8">
            <Row label="Dirección" value={business.address} />
            <Row label="WhatsApp" value={business.phone} href={whatsappUrl()} />
            <Row label="Instagram" value="@divasspa.mx" href={business.instagram} />
            <div>
              <dt className="smallcaps text-[10px] text-gold-500">Horarios</dt>
              <dd className="mt-3 space-y-1.5">
                {business.hours.map((h) => (
                  <div key={h.day} className="flex justify-between text-sm text-ink-700">
                    <span>{h.day}</span>
                    <span className="font-medium text-ink-900">{h.time}</span>
                  </div>
                ))}
              </dd>
            </div>
          </dl>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-10"
          >
            Agendar por WhatsApp
          </a>
        </div>

        <div className="overflow-hidden rounded-3xl border border-gold-300/30 shadow-[var(--shadow-soft)]">
          <iframe
            src={mapsEmbed}
            title={`Mapa de ${business.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-square w-full lg:aspect-auto lg:h-full"
          />
        </div>
      </div>

      <div className="container-fluid mt-4">
        <a
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="smallcaps text-[10px] text-gold-600 hover:text-gold-500"
        >
          Abrir en Google Maps →
        </a>
      </div>
    </section>
  );
}

function Row({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div>
      <dt className="smallcaps text-[10px] text-gold-500">{label}</dt>
      <dd className="mt-1">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-xl text-ink-900 transition-colors hover:text-gold-500"
          >
            {value}
          </a>
        ) : (
          <span className="font-display text-xl text-ink-900">{value}</span>
        )}
      </dd>
    </div>
  );
}
