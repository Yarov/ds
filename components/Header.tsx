import Link from "next/link";
import { whatsappUrl } from "@/lib/business";
import { Logo } from "@/components/Logo";

const nav = [
  { href: "#servicios", label: "Servicios" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gold-300/20 bg-cream-50/85 backdrop-blur-md">
      <div className="container-fluid flex h-20 items-center justify-between">
        <Link href="#top" aria-label="Divas Spa — Inicio" className="block">
          <Logo size={56} priority />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="smallcaps text-[11px] text-ink-700 transition-colors hover:text-gold-500"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-gold-500 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream-50 transition hover:bg-gold-600 md:inline-flex"
        >
          Agendar cita
        </a>

        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-gold-500 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-cream-50 md:hidden"
        >
          Agendar
        </a>
      </div>
    </header>
  );
}
