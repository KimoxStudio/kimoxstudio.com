import type { Metadata } from "next";
import "../../landing.css";
import "../../service.css";
import ServiceNav from "@/components/ServiceNav";
import type { PageNode } from "@/kx/template-types";
import { FooterWordmarkComponent } from "@/kx/templates/footer-wordmark/component";
import { CONTACT_EMAIL } from "@/lib/urls";
import { FOOTER_PROPS } from "../_shared/content";
import { requireSpanish } from "../_shared/service-page";

// Spanish-only cookie policy. noindex and out of the sitemap while the consent
// banner is gated (lib/cookie-consent.ts); drop `robots` and add it to the
// sitemap (app/sitemap.js) when the banner launches.
export const metadata: Metadata = {
  title: "Política de cookies | Kimox Studio",
  description: "Qué cookies usa kimoxstudio.com, para qué sirven y cómo cambiar tu elección.",
  robots: { index: false, follow: false },
};

const node: PageNode = { id: "footer", template: "footer-wordmark", props: {} };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  await requireSpanish(params);
  return (
    <>
      <ServiceNav />
      <main>
        <section className="svc-hero cookie-policy" id="top">
          <div className="wrap">
            <h1>Política de cookies</h1>
            <div className="cookie-policy-body">
              <p>Última actualización: 14 de diciembre de 2026.</p>

              <h2>Qué guardamos sin pedirte permiso</h2>
              <p>
                Esta web no instala cookies sin tu permiso. Guarda en tu navegador, en el almacenamiento local, dos
                datos que no salen de tu dispositivo: si prefieres el tema claro u oscuro y tu elección sobre las
                cookies.
              </p>

              <h2>Estadísticas de visitas</h2>
              <p>
                Medimos las visitas con Vercel Analytics, que no usa cookies y no puede reconocerte de un día para
                otro.
              </p>

              <h2>Cookies de publicidad de Google Ads</h2>
              <p>Solo se cargan si las aceptas. Sirven para medir si un anuncio de Google nos ha traído un contacto.</p>
              <ul>
                <li>
                  <strong>_gcl_au</strong> y <strong>_gcl_aw</strong>: cookies de Google que se guardan en nuestro
                  dominio. Guardan que llegaste desde un anuncio, para medir conversiones. Duran unos 90 días.
                </li>
                <li>Proveedor: Google Ireland Limited.</li>
              </ul>
              <p>
                Google también puede usar cookies en sus propios dominios; lo explica en{" "}
                <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">
                  su página sobre cookies
                </a>
                .
              </p>
              <p>
                Los datos pueden transferirse a Google LLC, en EE. UU., al amparo del Marco de Privacidad de Datos
                UE-EE. UU.
              </p>
              <p>Si las rechazas, no se carga ningún script de Google.</p>

              <h2>Cómo cambiar tu elección</h2>
              <p>
                Puedes aceptar o rechazar en cualquier momento desde el enlace «Ajustes de cookies» del pie de página.
                Para borrar las cookies que ya se hayan guardado, hazlo desde los ajustes de tu navegador.
              </p>

              <h2>Contacto</h2>
              <p>
                Si tienes dudas sobre esta política, escríbenos a <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <FooterWordmarkComponent props={FOOTER_PROPS} node={node} />
    </>
  );
}
