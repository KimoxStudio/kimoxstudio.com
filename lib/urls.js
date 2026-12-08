// Server-safe URL helpers for the locale-prefixed routing scheme.
//
// Spanish (the default locale) lives at the unprefixed URLs the site has
// always had (/, /blog, /blog/<slug>, /projects/<slug>); English and Japanese live under
// /en and /ja. The /es-prefixed routes exist internally (app/[locale]/*)
// but are never exposed: next.config.js rewrites / -> /es and 308-redirects
// any direct /es/* request back to the unprefixed URL.

export const BASE_URL = 'https://www.kimoxstudio.com';

// Single source of truth for the studio's public contact address. Every
// place that renders or references it imports this constant — a hand-typed
// duplicate is exactly how the original wrong-email bug happened.
export const CONTACT_EMAIL = 'info@kimoxstudio.com';

// Company phone, reachable by call and WhatsApp. E.164 for tel:, wa.me and JSON-LD,
// spaced form for display.
export const CONTACT_PHONE = '+34618410378';
export const CONTACT_PHONE_DISPLAY = '+34 618 41 03 78';

export const LOCALES = ['es', 'en', 'ja'];

export const DEFAULT_LOCALE = 'es';

/** Public path for `path` in `locale` — es stays unprefixed. */
export function localePath(locale, path = '/') {
  if (locale === DEFAULT_LOCALE) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

/**
 * Strip a locale prefix from a pathname. en/ja are public prefixes; /es is
 * internal (usePathname() reports it while prerendering the rewritten es
 * pages), so it is stripped too.
 */
export function stripLocale(pathname) {
  return (pathname || '/').replace(/^\/(es|en|ja)(?=\/|$)/, '') || '/';
}

/** Locale a public pathname belongs to: /en/* and /ja/* are prefixed, anything else is es. */
export function localeFromPath(pathname) {
  const match = /^\/(en|ja)(?=\/|$)/.exec(pathname || '/');
  return match ? match[1] : DEFAULT_LOCALE;
}

/** Same page as `pathname` (any locale), in `locale`. */
export function switchLocalePath(pathname, locale) {
  return localePath(locale, stripLocale(pathname));
}

/** Absolute public URL for `path` in `locale`. */
export function localeUrl(locale, path = '/') {
  return `${BASE_URL}${localePath(locale, path)}`;
}

/**
 * `alternates.languages` map for a path: every locale it exists in points at
 * its own public URL, plus x-default on the Spanish (primary) version.
 * Undefined for a page with a single language, which needs no hreflang.
 */
export function languageAlternates(path = '/', locales = LOCALES) {
  if (locales.length < 2) return undefined;
  const languages = {};
  for (const locale of locales) languages[locale] = localeUrl(locale, path);
  languages['x-default'] = localeUrl(DEFAULT_LOCALE, path);
  return languages;
}

/** Open Graph locale code per route locale. */
export const OG_LOCALES = { es: 'es_ES', en: 'en_US', ja: 'ja_JP' };

// Stable @id anchors for the site-wide JSON-LD graph (app/[locale]/layout.jsx).
// Page-level nodes (BlogPosting, ...) reference these instead of repeating
// the organization.
export const ORG_ID = `${BASE_URL}/#org`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
