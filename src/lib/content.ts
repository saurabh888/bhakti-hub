import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { ContentItem, ContentMeta } from './types';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function readMDXFiles(dir: string, slugPrefix: string = ''): ContentItem[] {
  if (!fs.existsSync(dir)) return [];
  const items: ContentItem[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      items.push(...readMDXFiles(fullPath, slugPrefix ? `${slugPrefix}/${entry.name}` : entry.name));
    } else if (entry.name.endsWith('.mdx') || entry.name.endsWith('.md')) {
      const raw = fs.readFileSync(fullPath, 'utf-8');
      const { data, content } = matter(raw);
      const slug = slugPrefix
        ? `${slugPrefix}/${entry.name.replace(/\.mdx?$/, '')}`
        : entry.name.replace(/\.mdx?$/, '');
      items.push({ meta: data as ContentMeta, slug, content });
    }
  }
  return items;
}

export function getAllContent(type: 'stories' | 'bhajans' | 'aartis'): ContentItem[] {
  const dir = path.join(CONTENT_DIR, type);
  return readMDXFiles(dir);
}

export function getContentBySlug(type: 'stories' | 'bhajans' | 'aartis', slug: string): ContentItem | undefined {
  const all = getAllContent(type);
  return all.find((item) => item.slug === slug);
}

export function getContentByDeity(deity: string): ContentItem[] {
  const all = [
    ...getAllContent('bhajans'),
    ...getAllContent('aartis'),
    ...getAllContent('stories'),
  ];
  return all.filter((item) => item.meta.deity === deity);
}

export function getContentByLanguage(type: 'stories' | 'bhajans' | 'aartis', language: string): ContentItem[] {
  return getAllContent(type).filter((item) => item.meta.language === language);
}
