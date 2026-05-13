import { business, whatsappUrl } from "@/lib/business";
import { Logo } from "@/components/Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink-900 py-16 text-cream-100/80">
      <div className="container-fluid grid gap-10 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-start gap-4">
            <Logo size={88} />
            <div className="pt-2">
              <p className="smallcaps text-[10px] text-gold-300/70">Roma Norte · CDMX</p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-sm leading-relaxed">
            Faciales, masajes y experiencias premium en Roma Norte. Atención personalizada
            con productos profesionales para que salgas radiante.
          </p>
        </div>

        <div>
          <h4 className="smallcaps text-[10px] text-gold-300">Contacto</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>{business.address}</li>
            <li>
              <a href={whatsappUrl()} className="hover:text-gold-300">
                WhatsApp: {business.phone}
              </a>
            </li>
            <li>
              <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
                @divasspa.mx
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="smallcaps text-[10px] text-gold-300">Horarios</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {business.hours.map((h) => (
              <li key={h.day}>
                <span className="text-cream-100/60">{h.day}:</span> {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-fluid mt-12 flex flex-col items-start justify-between gap-3 border-t border-gold-300/10 pt-6 text-xs text-cream-100/60 sm:flex-row sm:items-center">
        <p>© {year} {business.name}. Todos los derechos reservados.</p>
        <p>Hecho con cuidado en Roma Norte, CDMX</p>
      </div>
    </footer>
  );
}
