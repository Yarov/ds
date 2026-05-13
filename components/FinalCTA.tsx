import { whatsappUrl } from "@/lib/business";
import { Petals } from "@/components/Petals";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-rose-100 via-cream-50 to-cream-100 py-24 lg:py-32">
      <Petals density="medium" />
      <div className="container-fluid relative text-center">
        <span className="smallcaps text-[11px] text-gold-500">Tu turno</span>
        <div className="mx-auto mt-4 hairline" />
        <h2 className="mx-auto mt-8 max-w-3xl font-display text-5xl font-light leading-tight text-balance text-ink-900 sm:text-6xl">
          Tu piel merece <em className="not-italic gradient-gold-text">este cuidado</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ink-700">
          Agenda tu cita ahora y descubre por qué nuestras clientas regresan una y otra vez.
        </p>
        <div className="mt-10 flex justify-center">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base"
          >
            Agenda por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
