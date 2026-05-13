import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Benefits } from "@/components/Benefits";
import { Services } from "@/components/Services";
import { EmotionalSection } from "@/components/EmotionalSection";
import { Testimonials } from "@/components/Testimonials";
import { Promo } from "@/components/Promo";
import { FAQ } from "@/components/FAQ";
import { LocationMap } from "@/components/LocationMap";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { business } from "@/lib/business";

const ldJson = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: business.name,
  image: "https://divasspa.mx/og-image.jpg",
  url: "https://divasspa.mx",
  telephone: `+${business.phoneRaw}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Colima 323",
    addressLocality: "Cuauhtémoc",
    addressRegion: "CDMX",
    addressCountry: "MX",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "15:00",
    },
  ],
  sameAs: [business.instagram],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
      />
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Services />
        <EmotionalSection />
        <Testimonials />
        <Promo />
        <FAQ />
        <LocationMap />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
