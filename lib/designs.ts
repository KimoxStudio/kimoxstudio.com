// Graphic designs shown on the hidden /design page (app/[locale]/design/page.tsx).
//
// To add a design:
//   1. Copy its files into public/design/<slug>/: one PDF per version and one
//      WebP preview per version (about 1200 px wide, under 250 KB).
//   2. Add an entry to DESIGNS below. Paths start with /design/<slug>/.
//
// The page maps over this array, so no component changes are needed. It reads
// each PDF's size from public/ at render time (statSync), so nothing here
// stores a size.

export type DesignVersion = {
  name: string;
  description: string;
  recommended?: boolean;
  pdf: string;
  preview: string;
  previewWidth: number;
  previewHeight: number;
  alt: string;
};

export type Design = {
  slug: string;
  title: string;
  /** ISO date (YYYY-MM-DD), as stored. */
  date: string;
  format: string;
  versions: DesignVersion[];
};

export const DESIGNS: Design[] = [
  {
    slug: "panfleto-fichaje-a5",
    title: "Panfleto A5 · Registro de jornada (fichaje)",
    date: "2026-11-29",
    format: "A5 con 3 mm de sangrado · 154 × 216 mm",
    versions: [
      {
        name: "Blanca",
        description: "Fondo blanco. Contraste AAA (7:1 o más) y ningún texto por debajo de 8,5 pt.",
        recommended: true,
        pdf: "/design/panfleto-fichaje-a5/panfleto-A5-blanco.pdf",
        preview: "/design/panfleto-fichaje-a5/blanca.webp",
        previewWidth: 1200,
        previewHeight: 1665,
        alt: "Panfleto de Kimox Studio sobre fondo blanco. Titular: «¿Tu fichaje aguantaría una inspección mañana?». Destaca la cifra de 7.500 €, la multa máxima por no llevar bien el registro de jornada, y avisa de que Trabajo prepara un decreto para que solo valga el registro digital. Debajo, cuatro ventajas: fichaje en un toque, listo para la Inspección, vacaciones y ausencias, y horas extra bajo control. Precios sin IGIC: implantación con formación incluida, pago único de 300 €, 9,99 € por empleado al mes hasta 10 empleados y 6,99 € con más de 10. Al pie, el teléfono 618 41 03 78 y el botón «Pide información».",
      },
      {
        name: "Oscura",
        description: "Fondo oscuro con detalles en azul.",
        pdf: "/design/panfleto-fichaje-a5/panfleto-A5-sangrado.pdf",
        preview: "/design/panfleto-fichaje-a5/oscura.webp",
        previewWidth: 1200,
        previewHeight: 1665,
        alt: "Panfleto de Kimox Studio sobre fondo oscuro con detalles en azul. Titular: «¿Tu fichaje aguantaría una inspección mañana?». Destaca la cifra de 7.500 €, la multa máxima por no llevar bien el registro de jornada, obligatorio desde 2019, y avisa de que Trabajo prepara un decreto para que solo valga el registro digital. Debajo, cuatro ventajas: fichaje en un toque, listo para la Inspección, vacaciones y ausencias, y horas extra bajo control. Precios sin IGIC: implantación más formación, pago único de 300 €, 9,99 € por empleado al mes hasta 10 empleados y 6,99 € con más de 10. Al pie, el teléfono 618 41 03 78 y el botón «Pide información».",
      },
    ],
  },
];
