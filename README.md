# Divas Spa — Landing Page

Landing page premium para [@divasspa.mx](https://www.instagram.com/divasspa.mx/), spa de belleza ubicado en Roma Norte, CDMX.

## Stack

- **Next.js 15** (App Router, React 19)
- **Tailwind CSS 4** (con `@theme` directive)
- **TypeScript**
- Tipografías: Cormorant Garamond (display) + Inter (sans) vía `next/font`

## Estructura

```
app/
  layout.tsx       # Metadatos SEO + fuentes
  page.tsx         # Composición de la landing + JSON-LD
  globals.css      # Tailwind 4 theme (rosa polvo + dorado + crema)
components/
  Header.tsx
  Hero.tsx
  Benefits.tsx
  Services.tsx
  EmotionalSection.tsx
  Testimonials.tsx
  Promo.tsx
  Gallery.tsx       # Placeholders con gradientes — reemplazar con fotos reales
  FAQ.tsx
  LocationMap.tsx   # Google Maps embed
  FinalCTA.tsx
  Footer.tsx
  FloatingWhatsApp.tsx
lib/
  business.ts      # Datos centrales del negocio (teléfono, dirección, horarios)
```

## Instalación

```bash
npm install
npm run dev
```

Abre <http://localhost:3000>.

## Configuración del negocio

Toda la información del spa vive en `lib/business.ts` — edítalo para actualizar teléfono, dirección, horarios o mensaje de WhatsApp en una sola pieza.

```ts
export const business = {
  name: "Divas Spa",
  address: "Colima 323, Roma Norte, Cuauhtémoc, CDMX",
  phone: "55 2175 1132",
  phoneRaw: "5215521751132", // formato para wa.me
  // ...
};
```

## Pendientes / reemplazos

- **Galería**: los tiles son gradientes placeholder. Reemplazar por fotos reales del spa en `components/Gallery.tsx` usando `next/image`.
- **Testimonios**: reseñas de muestra. Sustituir por reseñas reales (Google, Instagram).
- **OG image**: añadir `public/og-image.jpg` (1200×630) para previews en redes.
- **Favicon**: añadir `app/icon.png` o `app/favicon.ico`.
- **Dominio**: actualizar `metadataBase` en `app/layout.tsx` y URLs en el JSON-LD de `app/page.tsx` cuando se compre el dominio definitivo.

## Deploy

### Coolify (Nixpacks)

El proyecto incluye `nixpacks.toml` — Coolify lo detecta automáticamente.

1. En Coolify → **+ New** → **Application** → **Public Repository** o **GitHub App**
2. Source: `git@github.com:Yarov/ds.git` · Branch: `main`
3. **Build pack**: `Nixpacks` (detectado automáticamente)
4. **Port**: `3000` (el `nixpacks.toml` pasa `$PORT` a Next)
5. Sin variables de entorno requeridas.

Nixpacks hace todo: instala Node 22, corre `npm ci`, `npm run build` y arranca con `npm run start -- -p $PORT`.

### Vercel (alternativa)

```bash
vercel deploy
```

### Local

```bash
npm run build
npm run start
```

## Paleta de diseño

| Token | Valor | Uso |
|-------|-------|-----|
| `cream-50` | `#fdfaf6` | Fondo base |
| `rose-500` | `#b8636b` | CTA principal |
| `gold-400` | `#c9a961` | Acentos, líneas |
| `ink-900` | `#1a0f0e` | Texto display |

Tipografía display: serif elegante (Cormorant Garamond). Body: sans-serif neutra (Inter).
