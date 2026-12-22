import { getAllPosts, postLocales } from '../lib/posts';
import { getAllProjects } from '../lib/projects';
import { LOCALES, languageAlternates, localeUrl } from '../lib/urls';
import { SERVICE_PAGES } from '../lib/service-pages';

// One entry per language variant of every page (es unprefixed, /en, /ja),
// each carrying the full hreflang alternates map so the three variants
// cross-reference each other.
export default function sitemap() {
  const posts = getAllPosts();
  const latestPostDate = posts[0]?.date ? new Date(posts[0].date) : new Date();

  const perLocale = (path, extra, locales = LOCALES) => {
    const languages = languageAlternates(path, locales);
    return locales.map((locale) => ({
      url: localeUrl(locale, path),
      ...(languages && { alternates: { languages } }),
      ...extra,
    }));
  };

  return [
    ...perLocale('/', { changeFrequency: 'monthly', priority: 1 }),
    // Spanish-only service pages: no /en or /ja variant, so no alternates.
    ...SERVICE_PAGES.map(({ path, updated }) => ({
      url: localeUrl('es', path),
      ...(updated && { lastModified: new Date(updated) }),
      changeFrequency: 'monthly',
      priority: 0.9,
    })),
    // lastModified: the day the page stopped carrying noindex.
    {
      url: localeUrl('es', '/politica-cookies'),
      lastModified: new Date('2026-12-21'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    ...perLocale('/blog', {
      lastModified: latestPostDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    }),
    ...posts.flatMap((post) =>
      perLocale(`/blog/${post.slug}`, {
        lastModified: post.updated || post.date ? new Date(post.updated || post.date) : undefined,
        changeFrequency: 'yearly',
        priority: 0.6,
      }, postLocales(post))
    ),
    ...getAllProjects().flatMap((project) =>
      perLocale(`/projects/${project.slug}`, {
        changeFrequency: 'yearly',
        priority: 0.6,
      })
    ),
  ];
}
