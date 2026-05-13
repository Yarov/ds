import { whatsappUrl } from "@/lib/business";
import { Petals } from "@/components/Petals";

export function Promo() {
  return (
    <section id="promo" className="bg-cream-50 py-24 lg:py-32">
      <div className="container-fluid">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink-900 px-8 py-16 sm:px-16 sm:py-20">
          <Petals density="low" className="opacity-30" />
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-gold-400/15 blur-3xl" />
          <div className="absolute -left-24 -bottom-24 h-96 w-96 rounded-full bg-rose-300/15 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <span className="smallcaps text-[11px] text-gold-300">Promoción de bienvenida</span>
              <div className="mt-4 hairline bg-gold-300/60" />
              <h2 className="mt-8 font-display text-5xl font-light leading-tight text-cream-50 sm:text-6xl">
                <span className="gradient-gold-text">30% OFF</span><br />
                en tu primer tratamiento
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-100/80">
                Agenda hoy y aprovecha tu descuento de bienvenida. Válido para nuevas clientas
                que reservan vía WhatsApp.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={whatsappUrl("Hola, quiero aprovechar el 30% OFF de bienvenida.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  Reservar ahora
                </a>
                <span className="text-sm text-cream-100/60">
                  · No requiere código, solo agenda por WhatsApp
                </span>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="rotate-3 rounded-3xl bg-gradient-to-br from-gold-400 via-rose-300 to-gold-500 p-[2px] shadow-[var(--shadow-gold)]">
                <div className="rounded-3xl bg-ink-900 p-8">
                  <p className="font-display text-2xl italic text-cream-50">Cupón válido para:</p>
                  <ul className="mt-4 space-y-2 text-sm text-cream-100/80">
                    <li>· Cualquier facial</li>
                    <li>· Masajes seleccionados</li>
                    <li>· Tratamientos premium</li>
                  </ul>
                  <div className="mt-6 border-t border-gold-300/30 pt-4 smallcaps text-[9px] text-gold-300">
                    Solo para nuevas clientas
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
