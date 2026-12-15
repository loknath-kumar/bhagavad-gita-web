import 'server-only';

import { cacheLife } from 'next/cache';

/** Base URL of bhagavad-gita-api. Server-side only. */
const API_URL = process.env.GITA_API_URL ?? 'http://localhost:8080';

export type Chapter = {
  number: number;
  name: string;
  nameTransliterated: string;
  nameTranslation: string;
  nameMeaning: string;
  summary: { en?: string; hi?: string };
  verseCount: number;
};

export type Translation = { language: 'hi' | 'en'; author: string; text: string };

export type Verse = {
  id: string;
  chapter: number;
  verse: number;
  sanskrit: string;
  transliteration: string;
  wordMeanings: string;
  translations: { hi?: string; en?: string };
  allTranslations?: Translation[];
};

export type SearchHit = { verseId: string; chapter: number; verse: number; field: string; text: string };
export type SearchResult = { query: string; reference: string | null; hits: SearchHit[] };

export class NotFoundError extends Error {}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}/api/v1${path}`, { headers: { Accept: 'application/json' } });
  if (res.status === 404 || res.status === 400) throw new NotFoundError(path);
  if (!res.ok) throw new Error(`API ${path} answered ${res.status}`);
  return res.json() as Promise<T>;
}

// The scripture never changes between editions, so content is cached for days.

export async function getChapters(): Promise<Chapter[]> {
  'use cache';
  cacheLife('days');
  return get('/chapters');
}

export async function getChapter(n: number): Promise<Chapter | null> {
  'use cache';
  cacheLife('days');
  return (await getChapters()).find((c) => c.number === n) ?? null;
}

export async function getChapterVerses(n: number): Promise<Verse[]> {
  'use cache';
  cacheLife('days');
  return get(`/chapters/${n}/verses`);
}

export async function getVerse(id: string): Promise<Verse | null> {
  'use cache';
  cacheLife('days');
  try {
    return await get<Verse>(`/verses/${encodeURIComponent(id)}`);
  } catch (e) {
    if (e instanceof NotFoundError) return null;
    throw e;
  }
}

export async function getDailyVerse(date: string): Promise<Verse> {
  'use cache';
  cacheLife('days');
  return get(`/verses/daily?date=${date}`);
}

export async function search(q: string, scope: string): Promise<SearchResult> {
  'use cache';
  cacheLife('hours');
  return get(`/search?q=${encodeURIComponent(q)}&scope=${encodeURIComponent(scope)}&limit=60`);
}

/** Display lines of a shloka without blank lines. Text is not altered. */
export const lines = (text: string) => text.split('\n').map((l) => l.trim()).filter(Boolean);

export const verseHref = (chapter: number, verse: number) => `/chapters/${chapter}/verses/${verse}`;
