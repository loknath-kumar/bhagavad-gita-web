import Link from 'next/link';
import { connection } from 'next/server';
import { Suspense } from 'react';

import { getChapters, getDailyVerse, lines, verseHref } from '@/lib/api';

/** Today's date in India, where the verse of the day turns over. */
function todayInIndia(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
}

async function DailyVerse() {
  await connection();
  const v = await getDailyVerse(todayInIndia());
  return (
    <section className="hero" aria-labelledby="daily">
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <h2 id="daily" className="label" style={{ fontFamily: 'inherit', fontSize: '0.72rem' }}>Verse of the day</h2>
        <span style={{ color: 'var(--hero-muted)', fontSize: '0.85rem' }}>Chapter {v.chapter} · Verse {v.verse}</span>
      </div>
      <div className="sanskrit" lang="sa">{lines(v.sanskrit).map((l) => <div key={l}>{l}</div>)}</div>
      <p>{v.translations.en}</p>
      <div><Link className="button" href={verseHref(v.chapter, v.verse)}>Read verse {v.chapter}.{v.verse}</Link></div>
    </section>
  );
}

async function Chapters() {
  const chapters = await getChapters();
  return (
    <div className="chapter-grid">
      {chapters.map((c) => (
        <Link key={c.number} href={`/chapters/${c.number}`} className="card chapter-card">
          <span className="chapter-num">{c.number}</span>
          <strong>{c.nameTransliterated}</strong>
          <span className="hindi muted" lang="hi">{c.name}</span>
          <span className="muted" style={{ fontSize: '0.85rem' }}>{c.verseCount} verses</span>
        </Link>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="stack" style={{ gap: 40 }}>
      <div className="stack" style={{ gap: 8 }}>
        <h1>Read. Listen. Understand. Reflect.</h1>
        <p className="muted" style={{ margin: 0, maxWidth: 620 }}>
          The complete Bhagavad Gita: every verse in Sanskrit with transliteration, word-by-word meaning, and
          Hindi and English translations.
        </p>
      </div>
      <Suspense fallback={<div className="skeleton" />}>
        <DailyVerse />
      </Suspense>
      <section className="stack" aria-labelledby="chapters">
        <h2 id="chapters">All 18 chapters</h2>
        <Suspense fallback={<div className="skeleton" />}>
          <Chapters />
        </Suspense>
      </section>
    </div>
  );
}
