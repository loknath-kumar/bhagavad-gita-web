import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter, Noto_Serif_Devanagari, Tiro_Devanagari_Sanskrit } from 'next/font/google';
import Link from 'next/link';

import './globals.css';

const display = Cormorant_Garamond({ subsets: ['latin', 'latin-ext'], weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--font-display' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const sanskrit = Tiro_Devanagari_Sanskrit({ subsets: ['devanagari', 'latin'], weight: '400', variable: '--font-sanskrit' });
const hindi = Noto_Serif_Devanagari({ subsets: ['devanagari'], weight: ['400', '500'], variable: '--font-hindi' });

export const metadata: Metadata = {
  title: { default: 'Bhagavad Gita — read, listen, reflect', template: '%s · Bhagavad Gita' },
  description: 'All 18 chapters of the Bhagavad Gita with Sanskrit, transliteration, word meanings, Hindi and English translations.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${inter.variable} ${sanskrit.variable} ${hindi.variable}`}>
      <body>
        <header className="site-header">
          <div className="container">
            <Link href="/" className="brand">Bhagavad Gita</Link>
            <nav aria-label="Main">
              <Link href="/chapters">Chapters</Link>
              <Link href="/search">Search</Link>
              <Link href="/about">About</Link>
            </nav>
          </div>
        </header>
        <main className="container" style={{ paddingTop: 32 }}>{children}</main>
        <footer className="site-footer">
          <div className="container muted">
            Text from the public-domain <a href="https://github.com/gita/gita">gita/gita</a> dataset.
            Hindi translation by Swami Ramsukhdas, English by Swami Sivananda. <Link href="/about">Sources</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
