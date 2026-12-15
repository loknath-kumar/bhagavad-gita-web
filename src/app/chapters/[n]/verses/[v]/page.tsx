import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { Ornament } from '@/components/Ornament';
import { getChapter, getVerse, lines, verseHref } from '@/lib/api';

type Params = PageProps<'/chapters/[n]/verses/[v]'>['params'];

const idOf = async (params: Params) => {
  const { n, v } = await params;
  return { n: Number(n), v: Number(v), id: `BG${Number(n)}.${Number(v)}` };
};

export async function generateMetadata({ params }: PageProps<'/chapters/[n]/verses/[v]'>): Promise<Metadata> {
  const { id } = await idOf(params);
  const verse = await getVerse(id);
  if (!verse) return {};
  return {
    title: `Bhagavad Gita ${verse.chapter}.${verse.verse}`,
    description: verse.translations.en,
  };
}

async function VerseView({ params }: { params: Params }) {
  const { n, v, id } = await idOf(params);
  const [verse, chapter] = await Promise.all([getVerse(id), getChapter(n)]);
  if (!verse || !chapter) notFound();
  const others = (verse.allTranslations ?? []).filter(
    (t) => t.text !== verse.translations[t.language],
  );

  return (
    <article className="verse narrow" style={{ margin: '0 auto' }}>
      <div className="stack" style={{ gap: 4, alignItems: 'center' }}>
        <Link href={`/chapters/${n}`} className="label">Chapter {n} · {chapter.nameTransliterated}</Link>
        <h1>{n}.{v}</h1>
      </div>

      <div className="sanskrit" lang="sa">{lines(verse.sanskrit).map((l) => <div key={l}>{l}</div>)}</div>

      <section>
        <Ornament>TRANSLITERATION</Ornament>
        <div className="translit">{lines(verse.transliteration).map((l) => <div key={l}>{l}</div>)}</div>
      </section>

      {verse.wordMeanings ? (
        <section>
          <Ornament>WORD MEANINGS</Ornament>
          <p style={{ margin: 0 }}>{verse.wordMeanings}</p>
        </section>
      ) : null}

      {verse.translations.hi ? (
        <section>
          <Ornament hindi>हिन्दी अनुवाद</Ornament>
          <p className="hindi" lang="hi" style={{ margin: 0 }}>{verse.translations.hi}</p>
          <span className="muted" style={{ fontSize: '0.8rem' }}>Swami Ramsukhdas</span>
        </section>
      ) : null}

      {verse.translations.en ? (
        <section>
          <Ornament>TRANSLATION</Ornament>
          <p className="english" style={{ margin: 0 }}>{verse.translations.en}</p>
          <span className="muted" style={{ fontSize: '0.8rem' }}>Swami Sivananda</span>
        </section>
      ) : null}

      {others.length > 0 ? (
        <section style={{ width: '100%' }}>
          <details className="card">
            <summary>Other translations ({others.length})</summary>
            <div className="stack" style={{ marginTop: 12 }}>
              {others.map((t) => (
                <div key={`${t.author}-${t.language}`}>
                  <div className="label">{t.author} · {t.language === 'hi' ? 'हिन्दी' : 'English'}</div>
                  <p className={t.language === 'hi' ? 'hindi' : undefined} lang={t.language} style={{ margin: '4px 0 0' }}>{t.text}</p>
                </div>
              ))}
            </div>
          </details>
        </section>
      ) : null}

      <nav className="pager" aria-label="Verses" style={{ width: '100%' }}>
        {v > 1 ? <Link className="button secondary" href={verseHref(n, v - 1)}>← {n}.{v - 1}</Link>
          : n > 1 ? <Link className="button secondary" href={`/chapters/${n - 1}`}>← Chapter {n - 1}</Link> : <span />}
        {v < chapter.verseCount ? <Link className="button" href={verseHref(n, v + 1)}>{n}.{v + 1} →</Link>
          : n < 18 ? <Link className="button" href={verseHref(n + 1, 1)}>Chapter {n + 1} →</Link> : <span />}
      </nav>
    </article>
  );
}

export default function VersePage(props: PageProps<'/chapters/[n]/verses/[v]'>) {
  return (
    <Suspense fallback={<div className="skeleton" />}>
      <VerseView params={props.params} />
    </Suspense>
  );
}
