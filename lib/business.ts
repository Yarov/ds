export const business = {
  name: "Divas Spa",
  tagline: "Salud y belleza",
  address: "Colima 323, Roma Norte, Cuauhtémoc, CDMX",
  zone: "Roma Norte, Ciudad de México",
  phone: "55 2175 1132",
  phoneRaw: "5215521751132",
  instagram: "https://www.instagram.com/divasspa.mx/",
  whatsappMsg: "Hola, vengo de la página web y me gustaría agendar una cita.",
  hours: [
    { day: "Lunes – Viernes", time: "10:00 AM – 6:00 PM" },
    { day: "Sábado", time: "9:00 AM – 3:00 PM" },
    { day: "Domingo", time: "Cerrado" },
  ],
  promoBadge: "30% OFF en tu primer tratamiento",
} as const;

export const whatsappUrl = (msg: string = business.whatsappMsg): string =>
  `https://wa.me/${business.phoneRaw}?text=${encodeURIComponent(msg)}`;
