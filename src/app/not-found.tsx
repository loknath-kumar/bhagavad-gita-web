import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="stack narrow" style={{ gap: 12 }}>
      <h1>Not found</h1>
      <p className="muted">That chapter or verse doesn’t exist. The Gita has 18 chapters.</p>
      <div><Link className="button" href="/chapters">All chapters</Link></div>
    </div>
  );
}
