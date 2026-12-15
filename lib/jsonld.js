import { BASE_URL, CONTACT_EMAIL, CONTACT_PHONE, LOCALES, ORG_ID, WEBSITE_ID } from './urls';

// Site-wide structured data: the studio (Organization) and the site (WebSite)
// as one @graph, localized per route locale. Only confirmed facts: the studio
// is remote with NO physical premises, so the address is city-level only (no
// street, postal code, geo or opening hours) and the type is not
// LocalBusiness/ProfessionalService. sameAs lists the studio's public directory
// profiles (Google Business Profile, LinkedIn, Clutch, Cylex) so search
// engines and AI assistants tie them to this site.

const SAME_AS = [
  'https://maps.google.com/?cid=8165241748350642721',
  'https://www.linkedin.com/company/kimox-studio/',
  'https://clutch.co/profile/kimox-studio',
  'https://www.cylex.es/las-palmas-de-gran-canaria/kimox-studio-14673719.html',
];

const L = (locale, values) => values[locale] ?? values.es;

const DESCRIPTION = {
  es: 'Estudio independiente de software con base en Las Palmas de Gran Canaria. Diseñamos y desarrollamos webs, aplicaciones web y móviles a medida, y ofrecemos consultoría de IA. Trabajamos en remoto con clientes de cualquier país.',
  en: 'Independent software studio based in Las Palmas de Gran Canaria. We design and build custom websites, web and mobile apps, and offer AI consulting. We work remotely with clients worldwide.',
  ja: 'ラス・パルマス・デ・グラン・カナリアを拠点とする独立系ソフトウェアスタジオ。ウェブサイト、ウェブ・モバイルアプリのオーダーメイド開発とAIコンサルティングを提供し、世界中のお客様とリモートで仕事をしています。',
};

const REGION = { es: 'Islas Canarias', en: 'Canary Islands', ja: 'カナリア諸島' };

const FOUNDERS = [
  {
    name: 'Jesé Romero Arbelo',
    jobTitle: {
      es: 'Fundador · Swiss-stack developer',
      en: 'Founder · Swiss-stack developer',
      ja: '創業者 · スイス・スタック開発者',
    },
  },
  {
    name: 'Adrián Mujica González',
    jobTitle: { es: 'Fundador · Arquitecto', en: 'Founder · Architect', ja: '創業者 · アーキテクト' },
  },
];

const KNOWS_ABOUT = {
  es: ['Diseño web', 'Desarrollo web a medida', 'Aplicaciones web', 'Aplicaciones móviles', 'Tiendas online', 'SEO técnico', 'Consultoría de IA', 'Next.js', 'TypeScript'],
  en: ['Web design', 'Custom web development', 'Web applications', 'Mobile applications', 'Online stores', 'Technical SEO', 'AI consulting', 'Next.js', 'TypeScript'],
  ja: ['ウェブデザイン', 'カスタムWeb開発', 'ウェブアプリケーション', 'モバイルアプリケーション', 'オンラインストア', 'テクニカルSEO', 'AIコンサルティング', 'Next.js', 'TypeScript'],
};

const monthly = (price, minimum) => ({
  '@type': 'UnitPriceSpecification',
  [minimum ? 'minPrice' : 'price']: price,
  priceCurrency: 'EUR',
  valueAddedTaxIncluded: false,
  referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
});

const oneOff = (price, minimum) => ({
  '@type': 'PriceSpecification',
  [minimum ? 'minPrice' : 'price']: price,
  priceCurrency: 'EUR',
  valueAddedTaxIncluded: false,
});

function offers(locale) {
  const landing = {
    '@type': 'Service',
    name: L(locale, { es: 'Landing page a medida', en: 'Custom landing page', ja: 'オーダーメイドのランディングページ' }),
    description: L(locale, {
      es: 'Páginas hechas a mano, rápidas y optimizadas para SEO. Diseño a medida y SEO técnico incluido.',
      en: 'Hand-crafted pages, fast and SEO-tuned. Custom design and technical SEO included.',
      ja: '手作りで高速、SEOに最適化されたページ。カスタムデザインとテクニカルSEO込み。',
    }),
  };
  const app = {
    '@type': 'Service',
    name: L(locale, { es: 'Aplicación web a medida', en: 'Custom web application', ja: 'オーダーメイドのウェブアプリケーション' }),
    description: L(locale, {
      es: 'Apps web completas con base de datos, autenticación y panel propio. También tiendas online. El precio depende de las funcionalidades finales.',
      en: 'Full web apps with database, auth and admin panel. Online stores too. Price depends on the final feature set.',
      ja: 'データベース、認証、管理画面を備えた本格的なウェブアプリ。オンラインストアも承ります。料金は最終的な機能によって変わります。',
    }),
  };
  const ai = {
    '@type': 'Service',
    name: L(locale, { es: 'Consultoría de IA', en: 'AI consulting', ja: 'AIコンサルティング' }),
    description: L(locale, {
      es: 'Diagnóstico, formación, implantación y acompañamiento mensual.',
      en: 'Audit, training, implementation and ongoing monthly support.',
      ja: '診断、研修、導入、そして毎月の伴走。',
    }),
  };
  const custom = {
    '@type': 'Service',
    name: L(locale, { es: 'Aplicación móvil o proyecto a medida', en: 'Mobile app or custom project', ja: 'モバイルアプリ・個別開発' }),
    description: L(locale, {
      es: 'Aplicaciones móviles para iOS y Android, SaaS, integraciones y plataformas complejas. Presupuesto a medida.',
      en: 'Mobile apps for iOS and Android, SaaS, integrations and complex platforms. Custom quote.',
      ja: 'iOS・Android向けモバイルアプリ、SaaS、統合、複雑なプラットフォーム。個別見積もりです。',
    }),
  };
  return [
    { '@type': 'Offer', itemOffered: landing, priceSpecification: oneOff(500, true) },
    { '@type': 'Offer', itemOffered: landing, priceSpecification: monthly(80, true) },
    { '@type': 'Offer', itemOffered: app, priceSpecification: oneOff(1500, true) },
    { '@type': 'Offer', itemOffered: app, priceSpecification: monthly(120, true) },
    { '@type': 'Offer', itemOffered: custom },
    { '@type': 'Offer', itemOffered: ai },
  ];
}

export function siteGraph(locale) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'Kimox Studio',
        url: BASE_URL,
        sameAs: SAME_AS,
        // PNG, not SVG: Google doesn't reliably support SVG logos in
        // structured data (same reason the favicon moved to app/icon.png).
        logo: `${BASE_URL}/icon.png`,
        image: `${BASE_URL}/opengraph-image`,
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: CONTACT_PHONE,
          email: CONTACT_EMAIL,
          availableLanguage: ['es', 'en'],
        },
        description: L(locale, DESCRIPTION),
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Las Palmas de Gran Canaria',
          addressRegion: L(locale, REGION),
          addressCountry: 'ES',
        },
        areaServed: [
          { '@type': 'City', name: 'Las Palmas de Gran Canaria' },
          { '@type': 'AdministrativeArea', name: 'Gran Canaria' },
          'Worldwide',
        ],
        founder: FOUNDERS.map((f) => ({
          '@type': 'Person',
          name: f.name,
          jobTitle: L(locale, f.jobTitle),
        })),
        knowsAbout: L(locale, KNOWS_ABOUT),
        makesOffer: offers(locale),
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: 'Kimox Studio',
        alternateName: 'Kimox',
        url: BASE_URL,
        inLanguage: LOCALES,
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

/** JSON for an inline ld+json script: every `<` escaped so no value can close the tag early. */
export const serializeJsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

export const BREADCRUMB_LABELS = {
  home: { es: 'Inicio', en: 'Home', ja: 'ホーム' },
  projects: { es: 'Proyectos', en: 'Projects', ja: 'プロジェクト' },
};

/** BreadcrumbList JSON-LD, serialized for an inline script. `crumbs`: [{ name, url }]. */
export function breadcrumbJsonLd(crumbs) {
  return serializeJsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
  });
}

/**
 * Project JSON-LD, made by the studio. An app listing (App Store / Google Play link) is a MobileApplication;
 * any other project is a WebSite about the brand, whose profiles are the Organization's `sameAs`.
 */
export function projectJsonLd({ name, url, links }) {
  const urls = links.map((l) => l.url);
  const creator = { '@id': ORG_ID };
  const isApp = links.some((l) => l.kind === 'appstore' || l.kind === 'googleplay');
  const entity = isApp
    ? { '@type': 'MobileApplication', name, url, creator, sameAs: urls }
    : {
        '@type': 'WebSite',
        name,
        url,
        creator,
        ...(urls.length > 0 && { about: { '@type': 'Organization', name, sameAs: urls } }),
      };
  return serializeJsonLd({ '@context': 'https://schema.org', ...entity });
}
