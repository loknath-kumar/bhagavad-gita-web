import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { search, verseHref } from '@/lib/api';

export const metadata: Metadata = { title: 'Search' };

const SCOPES = [['all', 'Everywhere'], ['sanskrit', 'Sanskrit'], ['hindi', 'हिन्दी'], ['english', 'English']] as const;

function highlight(text: string, q: string) {
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return text.length > 220 ? `${text.slice(0, 220)}…` : text;
  const start = Math.max(0, i - 80);
  const end = Math.min(text.length, i + q.length + 120);
  return (
    <>
      {start > 0 ? '…' : ''}{text.slice(start, i)}<mark>{text.slice(i, i + q.length)}</mark>{text.slice(i + q.length, end)}{end < text.length ? '…' : ''}
    </>
  );
}

async function Results({ searchParams }: { searchParams: PageProps<'/search'>['searchParams'] }) {
  const sp = await searchParams;
  const q = (typeof sp.q === 'string' ? sp.q : '').trim();
  const scope = typeof sp.scope === 'string' && SCOPES.some(([s]) => s === sp.scope) ? sp.scope : 'all';

  const form = (
    <form className="search-form" action="/search" role="search">
      <input type="search" name="q" defaultValue={q} placeholder="A word, कर्म, or a verse like 2.47" aria-label="Search the Gita" />
      <select name="scope" defaultValue={scope} aria-label="Where to search">
        {SCOPES.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </select>
      <button className="button" type="submit">Search</button>
    </form>
  );
  if (!q) return form;

  const result = await search(q, scope);
  if (result.reference && result.hits.length === 0) {
    const [, c, v] = /^BG(\d+)\.(\d+)$/.exec(result.reference)!;
    redirect(verseHref(Number(c), Number(v)));
  }

  return (
    <div className="stack">
      {form}
      {result.reference ? (
        <Link className="card" href={verseHref(Number(result.reference.split('.')[0].slice(2)), Number(result.reference.split('.')[1]))}>
          Go to verse {result.reference.slice(2)}
        </Link>
      ) : null}
      <p className="muted" style={{ margin: 0 }}>{result.hits.length === 60 ? '60+' : result.hits.length} results for “{q}”</p>
      {result.hits.map((h) => (
        <Link key={h.verseId} href={verseHref(h.chapter, h.verse)} className="card stack" style={{ gap: 4, color: 'var(--ink)' }}>
          <span className="row" style={{ justifyContent: 'space-between' }}>
            <span className="label">Chapter {h.chapter} · Verse {h.verse}</span>
            <span className="muted" style={{ fontSize: '0.8rem' }}>{h.field}</span>
          </span>
          <span className={h.field === 'Sanskrit' || h.field === 'Hindi' ? 'hindi' : undefined}>{highlight(h.text, q)}</span>
        </Link>
      ))}
    </div>
  );
}

export default function SearchPage(props: PageProps<'/search'>) {
  return (
    <div className="stack narrow" style={{ gap: 24 }}>
      <h1>Search</h1>
      <Suspense fallback={<div className="skeleton" />}>
        <Results searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
