import './blog.css';
import { getFeaturedAndOthers } from '@/lib/posts';
import { BASE_URL, OG_LOCALES, languageAlternates, localeUrl } from '@/lib/urls';
import BlogClient from '@/components/BlogClient';

// Localized index metadata — based on BlogClient's hero copy; the Spanish one
// names Las Palmas and the pricing article for local searches.
const META = {
  es: {
    title: 'Blog de diseño y desarrollo web en Las Palmas — Kimox Studio',
    description:
      'Cuaderno de un estudio de Las Palmas de Gran Canaria: cuánto cuesta una página web, notas técnicas sobre desarrollo web, SEO, diseño de producto y migraciones.',
  },
  en: {
    title: 'Web Development & SEO Blog — Kimox Studio',
    description:
      "The studio's notebook: technical notes on web development, SEO, product design and migrations.",
  },
  ja: {
    title: 'ウェブ開発とSEOのブログ — Kimox Studio',
    description:
      'スタジオのノート: ウェブ開発、SEO、プロダクトデザイン、移行に関する技術メモ。',
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const m = META[locale] ?? META.es;
  const url = localeUrl(locale, '/blog');
  // Explicit openGraph/twitter: Next.js does not merge these objects field by
  // field across segments — without them this page would inherit the layout's
  // entire openGraph (home og:url/title/description) verbatim. Same pattern as
  // blog/[slug]/page.jsx; the image is the site-wide poster the layout uses.
  const ogImage = {
    url: `${BASE_URL}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: m.title,
  };
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: url,
      languages: languageAlternates('/blog'),
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      siteName: 'Kimox Studio',
      locale: OG_LOCALES[locale] ?? OG_LOCALES.es,
      type: 'website',
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: m.title,
      description: m.description,
      images: [ogImage.url],
    },
  };
}

// The list only renders these fields; passing whole posts would ship every
// body in every language to the client (~96 KB of unused RSC payload).
const card = (p) =>
  p && {
    slug: p.slug,
    date: p.date,
    read_time: p.read_time,
    glyph: p.glyph,
    category: p.category,
    title: p.title,
    excerpt: p.excerpt,
  };

export default async function Page({ params }) {
  const { locale } = await params;
  const { featured, others } = getFeaturedAndOthers(locale);
  return <BlogClient featured={card(featured)} others={others.map(card)} />;
}
