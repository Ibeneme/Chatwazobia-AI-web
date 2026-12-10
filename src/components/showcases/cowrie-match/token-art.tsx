import type { TokenType } from './engine';

export function TokenArt({ type }: { type: TokenType }) {
  const svg = 'size-full drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]';
  switch (type) {
    case 'cowrie':
      return (
        <svg viewBox="0 0 40 40" className={svg} aria-hidden>
          <ellipse cx="20" cy="20.5" rx="12.5" ry="16.5" fill="#cdb98f" />
          <ellipse cx="20" cy="19.5" rx="11.6" ry="15.6" fill="#f1e6cc" />
          <ellipse cx="15.2" cy="12" rx="3.2" ry="5.4" fill="#fffaf0" opacity="0.85" />
          <path d="M20.2 6.5C18.6 13 18.6 26 20.2 33.5" stroke="#a48a5c" strokeWidth="1.7" fill="none" strokeLinecap="round" />
          {[11, 14.5, 18, 21.5, 25, 28.5].map((y) => (
            <path key={y} d={`M17.2 ${y}h1.7M20.9 ${y}h1.7`} stroke="#b59a6a" strokeWidth="1.1" strokeLinecap="round" />
          ))}
        </svg>
      );
    case 'chalk':
      return (
        <svg viewBox="0 0 40 40" className={svg} aria-hidden>
          <path d="M20 6c8 0 14 5.5 14 13.5S28.5 34 20 34 6 28 6 20.5 12 6 20 6Z" fill="#cbc5bd" />
          <path d="M20 6.6c7.6 0 13 5 13 12.8S27.8 32.6 20 32.6 7 27.2 7 20 12.4 6.6 20 6.6Z" fill="#f3f1ee" />
          <ellipse cx="14.5" cy="13" rx="4" ry="3" fill="#ffffff" />
          {[
            [16, 22],
            [23, 16.5],
            [25.5, 24.5],
            [19.5, 27.5],
            [27.5, 19.5],
            [13, 18],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="0.95" fill="#b4ada4" />
          ))}
        </svg>
      );
    case 'kola':
      return (
        <svg viewBox="0 0 40 40" className={svg} aria-hidden>
          <path d="M20 6.5c7.8 0 13.5 5.8 13.5 13.7 0 7.6-6 13.3-13.5 13.3S6.5 27.8 6.5 20.2C6.5 12.3 12.2 6.5 20 6.5Z" fill="#991b1b" />
          <path d="M20 6.5c7.2 0 12.5 5.5 12.5 13 0 7-5.4 12.4-12.5 12.4S7.5 26.5 7.5 19.5C7.5 12 12.8 6.5 20 6.5Z" fill="#dc2626" />
          <path d="M21.5 8c-3.2 5-3.2 18 0 24" stroke="#8f1515" strokeWidth="1.6" fill="none" opacity="0.8" strokeLinecap="round" />
          <ellipse cx="14" cy="13" rx="3.6" ry="4.6" fill="#fca5a5" opacity="0.75" />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 40 40" className={svg} aria-hidden>
          <path d="M20 4c8 6 11 13 10 19-1 6-5 10.5-10 13-5-2.5-9-7-10-13-1-6 2-13 10-19Z" fill="#166534" />
          <path
            d="M20 5.5c7 5.6 9.6 12 8.7 17.4-.9 5.4-4.4 9.4-8.7 11.7-4.3-2.3-7.8-6.3-8.7-11.7C10.4 17.5 13 11.1 20 5.5Z"
            fill="#22a447"
          />
          <path d="M20 8.5v25" stroke="#bbf7d0" strokeWidth="1.2" opacity="0.85" />
          <path
            d="M20 14l-4.5-3M20 14l4.5-3M20 19.5l-6-3.5M20 19.5l6-3.5M20 25l-5.5-3M20 25l5.5-3"
            stroke="#bbf7d0"
            strokeWidth="1"
            opacity="0.7"
            strokeLinecap="round"
          />
          <path d="M15 12c-2 3-3 6-2.5 9" stroke="#86efac" strokeWidth="1.4" opacity="0.5" fill="none" strokeLinecap="round" />
        </svg>
      );
  }
}

/** Self-playing match-3 session: hint → swap → match → cascade → score. */
