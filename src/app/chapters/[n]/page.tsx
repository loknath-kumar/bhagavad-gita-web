import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { getChapter, getChapterVerses, verseHref } from '@/lib/api';

export function generateStaticParams() {
  return Array.from({ length: 18 }, (_, i) => ({ n: String(i + 1) }));
}

export async function generateMetadata({ params }: PageProps<'/chapters/[n]'>): Promise<Metadata> {
  const c = await getChapter(Number((await params).n));
  return c ? { title: `Chapter ${c.number}: ${c.nameTransliterated}`, description: c.summary.en?.slice(0, 160) } : {};
}

async function Chapter({ params }: { params: PageProps<'/chapters/[n]'>['params'] }) {
  const n = Number((await params).n);
  const chapter = await getChapter(n);
  if (!chapter) notFound();
  const verses = await getChapterVerses(n);
  return (
    <div className="stack narrow" style={{ gap: 24 }}>
      <div className="stack" style={{ gap: 8 }}>
        <span className="label">Chapter {chapter.number}</span>
        <h1>{chapter.nameTransliterated}</h1>
        <p className="hindi muted" lang="hi" style={{ margin: 0 }}>{chapter.name} · {chapter.nameMeaning}</p>
        {chapter.summary.en ? <p style={{ margin: 0, whiteSpace: 'pre-line' }}>{chapter.summary.en}</p> : null}
        <div><Link className="button" href={verseHref(n, 1)}>Start reading</Link></div>
      </div>
      <ol className="verse-list" aria-label={`Verses of chapter ${n}`}>
        {verses.map((v) => (
          <li key={v.id}>
            <Link href={verseHref(v.chapter, v.verse)}>
              <span className="ref">{v.chapter}.{v.verse}</span>
              <span>{v.translations.en}</span>
            </Link>
          </li>
        ))}
      </ol>
      <nav className="pager" aria-label="Chapters">
        {n > 1 ? <Link href={`/chapters/${n - 1}`}>← Chapter {n - 1}</Link> : <span />}
        {n < 18 ? <Link href={`/chapters/${n + 1}`}>Chapter {n + 1} →</Link> : <span />}
      </nav>
    </div>
  );
}

export default function ChapterPage(props: PageProps<'/chapters/[n]'>) {
  return (
    <Suspense fallback={<div className="skeleton" />}>
      <Chapter params={props.params} />
    </Suspense>
  );
}
