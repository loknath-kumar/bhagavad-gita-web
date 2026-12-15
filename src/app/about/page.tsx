import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Sources' };

export default function About() {
  return (
    <div className="stack narrow" style={{ gap: 16 }}>
      <h1>Sources and attribution</h1>
      <p>
        The text comes from the <a href="https://github.com/gita/gita">gita/gita</a> dataset, released into the
        public domain under The Unlicense. The Sanskrit verses, Roman transliteration and word meanings are shown
        exactly as published, with chapter and verse numbering preserved.
      </p>
      <p>
        The main Hindi translation is by Swami Ramsukhdas and the main English translation by Swami Sivananda.
        Each verse page also lists the other translations in the dataset, each with its translator.
      </p>
      <p className="muted">
        Corrections go through editorial review before publication. Audio recitations will be added once licensed
        recordings are available.
      </p>
    </div>
  );
}
