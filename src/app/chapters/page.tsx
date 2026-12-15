import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

import { getChapters } from '@/lib/api';

export const metadata: Metadata = { title: 'All 18 chapters' };

async function List() {
  const chapters = await getChapters();
  return (
    <ol className="stack" style={{ listStyle: 'none', padding: 0, margin: 0, gap: 12 }}>
      {chapters.map((c) => (
        <li key={c.number}>
          <Link href={`/chapters/${c.number}`} className="card row" style={{ color: 'var(--ink)', gap: 16, alignItems: 'flex-start' }}>
            <span className="chapter-num" style={{ minWidth: 44 }}>{c.number}</span>
            <span className="stack" style={{ gap: 2 }}>
              <strong className="display" style={{ fontSize: '1.3rem' }}>{c.nameTransliterated}</strong>
              <span className="hindi muted" lang="hi">{c.name} · {c.nameMeaning}</span>
              <span className="muted" style={{ fontSize: '0.85rem' }}>{c.verseCount} verses</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export default function ChaptersPage() {
  return (
    <div className="stack narrow" style={{ gap: 24 }}>
      <h1>All 18 chapters</h1>
      <Suspense fallback={<div className="skeleton" />}>
        <List />
      </Suspense>
    </div>
  );
}
