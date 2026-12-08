import { statSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import "./design.css";
import ServiceNav from "@/components/ServiceNav";
import { DESIGNS } from "@/lib/designs";
import { BASE_URL, localeUrl } from "@/lib/urls";
import { requireSpanish } from "../_shared/service-page";

// Hidden, Spanish-only gallery of the studio's graphic designs. Reached by its
// direct link only: no nav, footer or sitemap entry, and noindex.

export const metadata: Metadata = {
  title: "Diseños — Kimox Studio",
  description: "Diseños gráficos del estudio, como panfletos y carteles, para verlos y descargarlos en PDF.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Diseños — Kimox Studio",
    description: "Diseños gráficos del estudio, como panfletos y carteles, para verlos y descargarlos en PDF.",
    url: localeUrl("es", "/design"),
    siteName: "Kimox Studio",
    locale: "es_ES",
    type: "website",
    images: [{ url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: "Diseños — Kimox Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diseños — Kimox Studio",
    description: "Diseños gráficos del estudio, como panfletos y carteles, para verlos y descargarlos en PDF.",
    images: [{ url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: "Diseños — Kimox Studio" }],
  },
};

// "Blanca" -> "blanca", "Oscura" -> "oscura": lowercase, no accents.
const slugify = (name: string) => name.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");

const pdfKb = (pdf: string) => Math.round(statSync(path.join(process.cwd(), "public", pdf)).size / 1024);

const formatDate = new Intl.DateTimeFormat("es-ES", { dateStyle: "long", timeZone: "UTC" });

export default async function DesignPage({ params }: { params: Promise<{ locale: string }> }) {
  await requireSpanish(params);
  return (
    <>
      <ServiceNav />
      <main className="dg">
        <div className="wrap">
          <h1>Diseños</h1>
          <p className="dg-intro">
            Diseños gráficos del estudio, como panfletos y carteles, para verlos y descargarlos en PDF.
          </p>
          {DESIGNS.map((design) => (
            <article className="dg-card" key={design.slug} aria-labelledby={`dg-${design.slug}`}>
              <h2 id={`dg-${design.slug}`}>{design.title}</h2>
              <dl className="dg-meta">
                <div>
                  <dt>Fecha</dt>
                  <dd>
                    <time dateTime={design.date}>{formatDate.format(new Date(design.date))}</time>
                  </dd>
                </div>
                <div>
                  <dt>Formato</dt>
                  <dd>{design.format}</dd>
                </div>
                <div>
                  <dt>Versiones</dt>
                  <dd>{design.versions.map((v) => v.name).join(", ")}</dd>
                </div>
              </dl>
              <ul className="dg-versions">
                {design.versions.map((v) => (
                  <li key={v.name}>
                    <a
                      className="dg-preview"
                      href={v.preview}
                      aria-label={`Ver la versión ${v.name} a tamaño completo`}
                    >
                      <img
                        src={v.preview}
                        width={v.previewWidth}
                        height={v.previewHeight}
                        alt={v.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                    <h3>
                      {v.name}{" "}
                      {v.recommended && <span className="dg-badge">Recomendada</span>}
                    </h3>
                    <p>{v.description}</p>
                    <a
                      className="dg-link"
                      href={v.pdf}
                      download={`panfleto-fichaje-A5-${slugify(v.name)}.pdf`}
                    >
                      Descargar PDF
                      <span className="dg-sr">
                        {" "}de la versión {v.name} del {design.title}, {pdfKb(v.pdf)} KB
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
