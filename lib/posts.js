import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { LOCALES } from './urls';

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };
  return { data: yaml.load(match[1]) || {}, content: match[2] };
}

export function getAllPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
      const { data, content } = parseFrontmatter(raw);
      return {
        slug: data.slug || file.replace(/\.md$/, ''),
        ...data,
        content,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Locales a post is written in. Articles on local topics are Spanish-only. */
export function postLocales(post) {
  return LOCALES.filter((locale) => post.title?.[locale] && post.body?.[locale]);
}

/** Posts that exist in `locale`, newest first. */
export function getPostsFor(locale) {
  return getAllPosts().filter((p) => postLocales(p).includes(locale));
}

export function getFeaturedAndOthers(locale) {
  const all = getPostsFor(locale);
  const featured = all.find((p) => p.featured) || all[0] || null;
  const others = all.filter((p) => p.slug !== featured?.slug);
  return { featured, others };
}

export function getPost(slug, locale) {
  return getPostsFor(locale).find((p) => p.slug === slug) || null;
}
