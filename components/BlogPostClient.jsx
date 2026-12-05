'use client';

import React from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { I18N as I } from '../lib/i18n';
import { useLang, t } from '../lib/lang';
import { localePath } from '../lib/urls';
import { SERVICE_PAGES } from '../lib/service-pages';
import { useBlogCursor } from '../lib/cursor';
import Nav from './Nav';

// Tables scroll inside their own box so a wide one never widens the page.
const MD_COMPONENTS = {
  table: ({ node, ...props }) => (
    <div className="post-table">
      <table {...props} />
    </div>
  ),
};

function dedent(s) {
  if (!s) return '';
  const lines = s.split('\n');
  const indents = lines
    .filter((l) => l.trim().length > 0)
    .map((l) => l.match(/^ */)[0].length);
  const min = indents.length ? Math.min(...indents) : 0;
  return min > 0 ? lines.map((l) => l.slice(min)).join('\n') : s;
}

export default function BlogPostClient({ post, hideLangSwitch }) {
  const [lang] = useLang();
  useBlogCursor();

  return (
    <>
      <Nav lang={lang} mode="post" activeBlog hideLangSwitch={hideLangSwitch} />
      <main>
      <article>
        <div className="wrap" style={{ paddingTop: 48, paddingBottom: 24 }}>
          <Link
            href={localePath(lang, '/blog')}
            data-hover
            style={{
              fontFamily: 'IBM Plex Mono, monospace',
              fontSize: 11,
              letterSpacing: '.14em',
              textTransform: 'uppercase',
              color: 'var(--ink-3)',
            }}
          >
            ← {lang === 'ja' ? 'ブログ' : lang === 'en' ? 'Back to blog' : 'Volver al blog'}
          </Link>
        </div>
        <header
          className="wrap"
          style={{ paddingBottom: 40, borderBottom: '1px solid var(--rule)' }}
        >
          <div
            style={{
              display: 'flex',
              gap: 16,
              fontFamily: 'IBM Plex Mono, monospace',
              fontSize: 11,
              letterSpacing: '.08em',
              textTransform: 'uppercase',
              color: 'var(--ink-3)',
              marginBottom: 24,
            }}
          >
            <span style={{ color: 'var(--orange)', fontWeight: 600 }}>
              {t(post.category, lang)}
            </span>
            <span>{post.date}</span>
            {post.updated && (
              <span>· {t({ es: 'Actualizado', en: 'Updated', ja: '更新' }, lang)} {post.updated}</span>
            )}
            <span>· {post.read_time}</span>
          </div>
          <h1
            style={{
              fontFamily: 'Familjen Grotesk, sans-serif',
              fontSize: 'clamp(40px, 7vw, 110px)',
              lineHeight: 0.92,
              letterSpacing: '-0.045em',
              fontWeight: 700,
              margin: 0,
              textTransform: 'uppercase',
              textWrap: 'balance',
              color: 'var(--ink)',
            }}
          >
            {t(post.title, lang)}
          </h1>
        </header>
        <section
          className="wrap"
          style={{
            paddingTop: 56,
            maxWidth: 780,
            fontFamily: 'Familjen Grotesk, sans-serif',
            fontSize: 18,
            lineHeight: 1.6,
            color: 'var(--ink-2)',
          }}
        >
          <p
            style={{
              fontSize: 24,
              lineHeight: 1.4,
              marginBottom: 40,
              color: 'var(--ink)',
              fontWeight: 500,
            }}
          >
            {t(post.excerpt, lang)}
          </p>
          <div className="post-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={MD_COMPONENTS}>
              {dedent(t(post.body, lang) || post.content)}
            </ReactMarkdown>
          </div>
          {/* The service pages are Spanish-only, so only Spanish posts link to them. */}
          {lang === 'es' && (
            <nav className="post-services" aria-label="Servicios de Kimox Studio">
              <p>¿Necesitas una web o una app para tu negocio?</p>
              <ul>
                {SERVICE_PAGES.map(({ path, label }) => (
                  <li key={path}>
                    <Link href={path}>{label} →</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </section>
      </article>
      </main>
      <footer className="bot" style={{ marginTop: 100 }}>
        <div className="wrap">
          <div className="row">
            <div>{t(I.footer.rights, lang)}</div>
            <div style={{ display: 'flex', gap: 24 }}>
              <a href={`mailto:${I.meta.email}`}>{I.meta.email}</a>
              <Link href={localePath(lang, '/')}>← Home</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
