import { Petals } from "@/components/Petals";

export function EmotionalSection() {
  return (
    <section className="bg-cream-50 py-24 lg:py-32">
      <div className="container-fluid">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-rose-100 via-cream-100 to-cream-50 px-8 py-16 text-center sm:px-16 sm:py-24">
          <Petals density="low" />
          <div className="relative z-10">
            <span className="smallcaps text-[11px] text-gold-500">Bienestar</span>
            <div className="mx-auto mt-4 hairline" />
            <h2 className="mt-8 section-title text-balance">
              Tu momento para <em className="not-italic gradient-gold-text">desconectar y consentirte</em>
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink-700">
              En Divas Spa creemos que cuidar tu piel también es cuidar tu bienestar. Cada
              sesión está diseñada para ayudarte a sentirte más segura, relajada y radiante.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
