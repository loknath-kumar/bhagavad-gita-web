function Vine({ flip }: { flip?: boolean }) {
  return (
    <svg width="54" height="14" viewBox="0 0 54 14" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"
      aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M2 7h40" />
      <path d="M12 7c2-4 6-5 9-4-2 3-6 4-9 4zM12 7c2 4 6 5 9 4-2-3-6-4-9-4zM26 7c2-4 6-5 9-4-2 3-6 4-9 4zM26 7c2 4 6 5 9 4-2-3-6-4-9-4z" />
      <circle cx="47" cy="7" r="2.2" />
    </svg>
  );
}

/** Section heading flanked by leaf-vine flourishes. */
export function Ornament({ children, hindi }: { children: string; hindi?: boolean }) {
  return (
    <h2 className="ornament" style={{ fontSize: 'inherit' }}>
      <Vine />
      <span className={hindi ? 'hindi' : undefined}>{children}</span>
      <Vine flip />
    </h2>
  );
}
