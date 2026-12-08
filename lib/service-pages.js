// Spanish-only service landing pages (app/[locale]/<path>). Listed once so
// the sitemap and the footer links can't drift from the routes; each path
// also needs its rewrite in next.config.js.
// `updated` is the sitemap <lastmod>: bump it whenever the page's visible text
// or metadata changes, so Google knows to crawl it again.
export const SERVICE_PAGES = [
  { path: '/diseno-web-las-palmas', label: 'Diseño web en Las Palmas', updated: '2026-12-07' },
  { path: '/desarrollo-apps-las-palmas', label: 'Desarrollo de apps en Las Palmas', updated: '2026-11-29' },
  { path: '/kit-digital-las-palmas', label: 'Kit Digital en Las Palmas', updated: '2026-12-07' },
];
