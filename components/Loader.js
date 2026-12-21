// Pure CSS loading screen: it fades by itself, so it can never get stuck.
export default function Loader() {
  return (
    <div className="loader" aria-hidden>
      <svg viewBox="0 0 120 140" width="90">
        <path d="M60 6C60 6 14 62 14 92a46 42 0 0 0 92 0C106 62 60 6 60 6Z" fill="#56D59D" stroke="#241c1a" strokeWidth="4" />
        <ellipse cx="46" cy="88" rx="5" ry="9" />
        <ellipse cx="74" cy="88" rx="5" ry="9" />
        <path d="M50 108q10 8 20 0" fill="none" stroke="#241c1a" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <p>Distilling…</p>
      <span />
    </div>
  );
}
