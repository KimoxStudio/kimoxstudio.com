import './project.css';
import { notFound } from 'next/navigation';
import { getAllProjects, getProject } from '@/lib/projects';
import { DEFAULT_LOCALE, localePath, localeUrl } from '@/lib/urls';
import { resolveLocalized } from '@/kx/localized';
import { BREADCRUMB_LABELS, breadcrumbJsonLd, projectJsonLd } from '@/lib/jsonld';
import { SITE_NAME, buildMetadata } from '@/lib/metadata';
import Nav from '@/components/Nav';
import BrandIcon from '@/components/BrandIcon';
import ProjectCursor from '@/components/ProjectCursor';
import ProjectSection from '@/components/ProjectSection';

// `{ es, en, ja }` field for the route's locale; missing values fall back to es, then to any defined locale.
const pick = (field, locale) => resolveLocalized(field, locale, DEFAULT_LOCALE) ?? '';

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

// <title>: name plus the localized category, so each locale gets its own title
// and it says what the project is. Like blog posts, the brand is only appended
// when the result still fits a search snippet.
const TITLE_MAX = 60;
function projectTitle(project, locale) {
  const bare = `${project.name}: ${pick(project.category, locale)}`;
  const branded = `${bare} | ${SITE_NAME}`;
  return branded.length <= TITLE_MAX ? branded : bare;
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return buildMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title: projectTitle(project, locale),
    description: pick(project.body, locale),
  });
}

// Page chrome copy. The project's own text lives in lib/projects.js.
const STR = {
  visitSite: { es: 'Visitar sitio', en: 'Visit site', ja: 'サイトを訪問' },
  newTab: { es: 'se abre en una pestaña nueva', en: 'opens in a new tab', ja: '新しいタブで開きます' },
  back: { es: 'Volver a proyectos', en: 'Back to projects', ja: 'プロジェクト一覧へ' },
  find: { es: 'Dónde encontrarlo', en: 'Find it on', ja: '関連リンク' },
  next: { es: 'Siguiente proyecto', en: 'Next project', ja: '次のプロジェクト' },
  noteMark: { es: '*', en: '*', ja: '※' },
  // Keyed by a section's `note` in lib/projects.js.
  notes: {
    prices: {
      es: 'Imágenes de muestra, precios no reales',
      en: 'Sample images; prices are not real',
      ja: 'サンプル画像です。価格は実際のものではありません。',
    },
    pricesDates: {
      es: 'Imágenes de muestra, precios no reales y fechas que pueden cambiar',
      en: 'Sample images; prices are not real and dates may change',
      ja: 'サンプル画像です。価格は実際のものではなく、日付は変わることがあります。',
    },
    demo: {
      es: 'Imágenes de muestra, datos no reales',
      en: 'Sample images; the data is not real',
      ja: 'サンプル画像です。データは実際のものではありません。',
    },
    exam: {
      es: 'Imágenes de muestra, las plazas, fechas y reglas pueden cambiar',
      en: 'Sample images; places, dates and rules may change',
      ja: 'サンプル画像です。募集人数、日程、ルールは変わることがあります。',
    },
  },
};
// Names of the `links` kinds in lib/projects.js, plus the project's own site; the same in every locale.
const KIND_NAME = { web: 'WEB', instagram: 'Instagram', tiktok: 'TikTok', appstore: 'App Store', googleplay: 'Google Play' };
// Intrinsic size of the WebP exports (public/projects/<slug>/<device>/*.webp).
const SIZE = {
  desktop: { width: 1600, height: 1000 },
  mobile: { width: 600, height: 1298 },
};

export default async function Page({ params }) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  // The layout's dynamicParams = false does not cascade to this segment.
  if (!project) notFound();

  const breadcrumbs = breadcrumbJsonLd([
    { name: pick(BREADCRUMB_LABELS.home, locale), url: localeUrl(locale, '/') },
    { name: pick(BREADCRUMB_LABELS.projects, locale), url: `${localeUrl(locale, '/')}#work` },
    { name: project.name, url: localeUrl(locale, `/projects/${project.slug}`) },
  ]);

  const all = getAllProjects();
  const next = all[(all.findIndex((p) => p.slug === project.slug) + 1) % all.length];
  const sections = project.sections.slice(0, 3);
  const siteHref = `https://${project.url}`;
  const newTab = `(${pick(STR.newTab, locale)})`;
  const links = project.links ?? [];
  // The site comes first in "Find it on"; it is not part of `links`, which feeds the JSON-LD as before.
  const findLinks = [{ kind: 'web', url: siteHref, handle: project.url.replace(/^www\./, '') }, ...links];
  const pad2 = (n) => String(n).padStart(2, '0');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbs }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: projectJsonLd({ name: project.name, url: siteHref, links }) }}
      />
      <ProjectCursor />
      <Nav lang={locale} mode="post" activeWork />
      <main className="pj">
        <header className="pj-hero" style={{ '--pj-hero-position': project.hero.position }}>
          <img
            className="pj-hero__img"
            src={project.hero.src}
            srcSet={`${project.hero.src} ${project.hero.width}w, ${project.hero.wide} 3840w`}
            sizes="100vw"
            alt=""
            width={project.hero.width}
            height={project.hero.height}
            fetchPriority="high"
            decoding="async"
          />
          {/* The image carries the project visually; the h1 is visually hidden and names the page for assistive tech and SEO. */}
          <h1 className="pj-sr">{project.name}</h1>
        </header>

        <section className="pj-intro wrap">
          <div className="pj-intro__meta">
            <p className="pj-eyebrow">{pick(project.category, locale)}</p>
            <p className="pj-year">{project.year}</p>
          </div>
          <div className="pj-intro__main">
            <p className="pj-lead">{pick(project.body, locale)}</p>
            <ul className="pj-tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </section>

        <div className="wrap">
          {sections.map((sec, i) => (
            <ProjectSection className="pj-sec" key={i} aria-labelledby={`pj-sec-${i}`}>
              <div>
                <p className="pj-num" aria-hidden="true">{pad2(i + 1)} / {pad2(sections.length)}</p>
                <h2 className="pj-h2" id={`pj-sec-${i}`}>{pick(sec.title, locale)}</h2>
                <p className="pj-body">{pick(sec.body, locale)}</p>
              </div>
              {/* The desktop shot from 600px (tablets too), the mobile shot below. The <img> is the mobile fallback and carries the alt. */}
              <figure className="pj-sec__fig">
                <picture>
                  <source media="(min-width: 600px)" srcSet={sec.shots.desktop} width={SIZE.desktop.width} height={SIZE.desktop.height} />
                  <img
                    className="pj-sec__img"
                    src={sec.shots.mobile}
                    alt={pick(sec.alt, locale)}
                    width={SIZE.mobile.width}
                    height={SIZE.mobile.height}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                {sec.note && (
                  <figcaption className="pj-note">
                    <span aria-hidden="true">{pick(STR.noteMark, locale)}</span>
                    {pick(STR.notes[sec.note], locale)}
                  </figcaption>
                )}
              </figure>
            </ProjectSection>
          ))}
        </div>

        <section className="pj-find wrap" aria-labelledby="pj-find">
          <h2 className="pj-eyebrow" id="pj-find">{pick(STR.find, locale)}</h2>
          <ul className="pj-find__list">
            {findLinks.map((l) => (
              <li key={l.kind}>
                <a className="pj-find__link" href={l.url} target="_blank" rel="noopener noreferrer">
                  <BrandIcon kind={l.kind} className="pj-find__icon" />
                  <span className="pj-find__name">{KIND_NAME[l.kind]}</span>
                  {l.handle && <span className="pj-find__handle">{l.handle}</span>}
                  <span className="pj-sr"> · {project.name} {newTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <footer className="pj-end wrap">
          <a className="pj-big" href={siteHref} target="_blank" rel="noopener noreferrer">
            {pick(STR.visitSite, locale)}
            <span className="pj-sr"> · {project.name} {newTab}</span>
          </a>
          <p className="pj-url">{project.url}</p>
          <div className="pj-links">
            <a className="pj-link" href={`${localePath(locale, '/')}#work`}>
              <span className="pj-eyebrow">{pick(STR.back, locale)}</span>
            </a>
            <a className="pj-link" href={localePath(locale, `/projects/${next.slug}`)}>
              <span className="pj-eyebrow">{pick(STR.next, locale)}</span>
              <span className="pj-link__name">{next.name}</span>
            </a>
          </div>
        </footer>
      </main>
    </>
  );
}
