import Image from "next/image";
import { whatsappUrl, business } from "@/lib/business";
import { Petals } from "@/components/Petals";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-rose-50 via-cream-50 to-cream-50"
    >
      <Petals density="high" />

      <div className="container-fluid relative grid items-center gap-12 py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
        <div className="relative z-10">
          <span className="smallcaps text-[11px] text-gold-500">Spa Premium · Roma Norte</span>
          <div className="mt-3 hairline" />

          <h1 className="mt-8 font-display text-5xl font-medium leading-[1.05] tracking-tight text-balance text-gold-600 sm:text-6xl lg:text-7xl">
            ¡Que tu piel <em className="not-italic gradient-gold-text">brille tanto</em>
            <br />como tu esencia!
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-700">
            Faciales especializados, limpiezas profundas y masajes premium en el corazón
            de la Roma Norte. Atención personalizada para que salgas sintiéndote increíble.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon />
              Agenda tu cita
            </a>
            <a href="#promo" className="btn-secondary">
              30% OFF tu primera visita
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-gold-300/30 pt-8">
            <Stat label="Años cuidando piel" value="10+" />
            <Stat label="Clientas felices" value="1.2k" />
            <Stat label="Tratamientos" value="20+" />
          </dl>
        </div>

        <div className="relative z-10">
          <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-cream-50 shadow-[var(--shadow-rose)]">
            <Image
              src="/hero-model.png"
              alt="Tratamiento facial premium en Divas Spa Roma Norte"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
          </div>

          {/* Badge precio promocional */}
          <div className="absolute -bottom-6 left-4 rotate-[-4deg] rounded-full bg-cream-50 px-6 py-4 shadow-[var(--shadow-soft)] sm:-left-6">
            <div className="text-center">
              <p className="smallcaps text-[9px] text-gold-500">Facial Hidratante</p>
              <p className="font-display text-3xl font-medium text-gold-500">$850</p>
              <p className="text-[10px] text-ink-700/60 line-through">Lista $1,500</p>
            </div>
          </div>

          {/* Badge ubicación */}
          <div className="absolute -right-3 top-8 rotate-[4deg] rounded-2xl bg-gold-500/95 px-4 py-3 text-cream-50 shadow-[var(--shadow-gold)] sm:-right-6">
            <p className="smallcaps text-[9px] text-cream-200">Ubicación</p>
            <p className="font-display text-base font-medium leading-tight">{business.zone}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="smallcaps text-[10px] text-gold-500">{label}</dt>
      <dd className="mt-2 font-display text-3xl text-ink-900">{value}</dd>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.5 14.4c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5s0-.4 0-.5c-.1-.2-.7-1.6-.9-2.2-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .1.2 2 3.1 4.9 4.4 1.7.7 2.4.8 3.3.6.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.4 1.3 4.9L2 22l5.3-1.4c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2.8.9-3.1-.2-.3C4 14.9 3.7 13.5 3.7 12 3.7 7.5 7.4 3.8 12 3.8s8.3 3.7 8.3 8.2-3.7 8.2-8.3 8.2z" />
    </svg>
  );
}
