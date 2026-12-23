import ServiceLanding, { type ServiceContent } from "@/components/ServiceLanding";
import { requireSpanish, serviceMetadata } from "../_shared/service-page";

// The calls for applications are closed (acelerapyme.gob.es, 2026-12-01: «Las
// convocatorias del Programa Kit Digital han finalizado»). When a new one is
// published, update the lede, priceHint and the first two FAQ answers with its
// dates and amounts.
const PATH = "/kit-digital-las-palmas";

export const generateMetadata = serviceMetadata(
  PATH,
  "Kit Digital en Las Palmas: tu web o tienda | Kimox Studio",
  "Kit Digital en Las Palmas de Gran Canaria: la convocatoria está cerrada y te avisamos cuando abra. O haz ya tu web, desde 500 € o 80 €/mes, sin IGIC.",
);

const CONTENT: ServiceContent = {
  path: PATH,
  serviceType: "Páginas web y tiendas online con Kit Digital",
  h1: "Kit Digital en Las Palmas de Gran Canaria",
  lede:
    "Si quieres hacer tu web o tu tienda online con el Kit Digital, la diseñamos y programamos nosotros, y nuestro agente digitalizador lleva el trámite de la ayuda. Las convocatorias publicadas hasta ahora han finalizado: déjalo preparado y te avisamos en cuanto salga la próxima.",
  priceHint: "Lista de aviso gratuita · sin compromiso · respuesta en menos de 24 h",
  ctaLabel: "Avísame cuando abra",
  includes: [
    {
      title: "Página web",
      body: "Una web a medida que carga rápido, se ve bien en el móvil y lleva el SEO técnico hecho. Sin plantillas.",
    },
    {
      title: "Tienda online",
      body: "Catálogo, carrito, pago y un panel propio para gestionar tus productos y tus pedidos.",
    },
    {
      title: "Salir en Google",
      body: "Estructura, velocidad, datos estructurados y sitemap, para que Google entienda qué haces y dónde.",
    },
    {
      title: "Aplicación de gestión",
      body: "Reservas, clientes o procesos internos en una aplicación web pensada para cómo trabajas.",
    },
    {
      title: "IA para tu empresa",
      body: "Automatizaciones y asistentes en las herramientas que ya usas, donde de verdad ahorren tiempo.",
    },
    {
      title: "El trámite",
      body: "Nuestro agente digitalizador revisa los requisitos, te dice qué documentos hacen falta y sigue el expediente.",
    },
  ],
  prices: [
    {
      name: "Landing page",
      body: "Una página hecha a mano para presentar tu negocio, optimizada para SEO. Entrega en 2-3 semanas.",
      oneOff: "500 €",
      monthly: "o 80 €/mes",
    },
    {
      name: "Tienda online o web con panel",
      body: "Web completa con base de datos, usuarios y un panel propio. Hosting incluido el primer año.",
      oneOff: "1.500 €",
      monthly: "o 120 €/mes",
    },
  ],
  priceNote:
    "Son nuestros precios sin ayuda, para que tengas una referencia. Con el Kit Digital, el importe y lo que cubre dependen de cada convocatoria.",
  priceLink: { href: "/blog/precio-pagina-web-gran-canaria", label: "Cuánto cuesta una página web en Gran Canaria: precios reales" },
  steps: [
    { title: "Nos cuentas qué necesitas", body: "Rellenas el formulario o nos escribes por WhatsApp. Respondemos en menos de 24 h." },
    { title: "Lo dejamos preparado", body: "Definimos contigo la web o la tienda, y el agente digitalizador te dice qué documentos tener a mano." },
    { title: "Te avisamos cuando abra", body: "En cuanto se publique la convocatoria, se comprueban los requisitos y se presenta la solicitud." },
    { title: "Diseñamos y programamos", body: "Con la ayuda concedida y el acuerdo firmado, hacemos tu proyecto." },
  ],
  local: {
    title: "Hablas con quien hace tu web",
    paragraphs: [
      "Kimox Studio tiene su base en Las Palmas de Gran Canaria. Hemos hecho webs para negocios de la ciudad como la Cafetería Bonita Vida, en el barrio de Schamann, o el centro Patri Santana Estética.",
      "El reparto es sencillo: nosotros diseñamos y programamos, y el agente digitalizador se ocupa de la ayuda. Y si no la consigues o no quieres esperar, puedes empezar igualmente en pago único o con cuota mensual.",
    ],
    links: [{ href: "/blog/fin-kit-digital-web", label: "¿Se acaba tu Kit Digital? Qué pasa con tu web y cuánto cuesta mantenerla" }],
  },
  projectsTitle: "Webs que hemos hecho.",
  projects: ["bonitavida", "patri-santana"],
  needs: ["Avisadme del Kit Digital", "Una página web", "Una tienda online", "Una app o aplicación web", "Otra cosa"],
  faq: [
    {
      q: "¿Se puede pedir el Kit Digital ahora?",
      a: "No. A 1 de diciembre de 2026, la web oficial, Acelera pyme, indica que las convocatorias del programa han finalizado. Si sale una nueva, avisamos a quien esté en la lista.",
    },
    {
      q: "¿Cuánto dinero da el Kit Digital?",
      a: "Lo fija cada convocatoria según el tamaño de la empresa. Hasta que se publique la próxima no hay importes confirmados, así que no te prometemos una cifra.",
    },
    {
      q: "¿Sois agentes digitalizadores?",
      a: "No. Kimox Studio diseña y programa la web, la tienda o la aplicación. La ayuda se gestiona a través de un agente digitalizador con el que trabajamos, que es quien firma el acuerdo contigo.",
    },
    {
      q: "¿Me aseguráis que me la conceden?",
      a: "No. La concesión la decide la Administración. Antes de presentarla se comprueba si cumples los requisitos de la convocatoria.",
    },
    {
      q: "¿Tengo que pagar algo por apuntarme?",
      a: "No. Apuntarte a la lista de aviso es gratis y no te compromete a nada.",
    },
    {
      q: "¿Qué pasa con mi web cuando se acaba el Kit Digital?",
      a: "Las bases cubren 12 meses de servicio y un mínimo de 12 meses de alojamiento, y el dominio es tuyo. Después, el alojamiento y el mantenimiento se pagan aparte: puedes seguir con tu proveedor, llevar la web a otro o rehacerla. En Kimox Studio, rehacerla empieza en 500 € u 80 €/mes, sin IGIC.",
    },
    {
      q: "¿Puedo hacer la web ya, sin esperar a la ayuda?",
      a: "Sí. Una landing page empieza en 500 € o 80 €/mes, y una tienda online o una web con panel en 1.500 € o 120 €/mes, sin IGIC. Si prefieres pedir la ayuda, consúltanos antes de empezar: un proyecto ya hecho puede quedar fuera.",
    },
  ],
};

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  await requireSpanish(params);
  return <ServiceLanding content={CONTENT} />;
}
