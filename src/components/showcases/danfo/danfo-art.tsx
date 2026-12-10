/* Top-down art for Danfo Rush. Front of every vehicle points up. */

export function DanfoBus() {
  return (
    <svg viewBox="0 0 40 72" className="size-full drop-shadow-[0_6px_6px_rgba(0,0,0,0.6)]" aria-hidden>
      <rect x="2" y="2" width="36" height="68" rx="7" fill="#facc15" stroke="#a16207" strokeWidth="1.5" />
      <circle cx="8" cy="4.5" r="2" fill="#fef9c3" />
      <circle cx="32" cy="4.5" r="2" fill="#fef9c3" />
      <rect x="6" y="7" width="28" height="11" rx="3" fill="#1f2937" />
      <rect x="8" y="8.5" width="10" height="3" rx="1.5" fill="#ffffff" opacity="0.25" />
      <rect x="2" y="27" width="36" height="4" fill="#111111" />
      <rect x="2" y="45" width="36" height="4" fill="#111111" />
      <rect x="9" y="21" width="22" height="38" rx="2" fill="none" stroke="#a16207" strokeWidth="1" strokeDasharray="2 2" />
      <rect x="6" y="61" width="28" height="6" rx="2" fill="#1f2937" />
      <rect x="0" y="14" width="3" height="5" rx="1" fill="#111111" />
      <rect x="37" y="14" width="3" height="5" rx="1" fill="#111111" />
    </svg>
  );
}

export function Okada() {
  return (
    <svg viewBox="0 0 20 34" className="size-full drop-shadow-[0_4px_4px_rgba(0,0,0,0.6)]" aria-hidden>
      <rect x="8" y="1" width="4" height="7" rx="2" fill="#111111" />
      <rect x="2" y="8" width="16" height="2.5" rx="1.2" fill="#525252" />
      <ellipse cx="10" cy="19" rx="4.5" ry="11" fill="#1f2937" />
      <circle cx="10" cy="16" r="5" fill="#dc2626" />
      <circle cx="10" cy="24" r="4.5" fill="#2563eb" />
      <rect x="8" y="28" width="4" height="6" rx="2" fill="#111111" />
    </svg>
  );
}

export function Car({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 36 60" className="size-full drop-shadow-[0_5px_5px_rgba(0,0,0,0.6)]" aria-hidden>
      <rect x="2" y="2" width="32" height="56" rx="9" fill={color} />
      <rect x="6" y="12" width="24" height="10" rx="3" fill="#0f172a" />
      <rect x="7" y="26" width="22" height="14" rx="2" fill="#ffffff" opacity="0.18" />
      <rect x="6" y="44" width="24" height="7" rx="3" fill="#0f172a" />
      <circle cx="8" cy="4.5" r="1.8" fill="#fef9c3" />
      <circle cx="28" cy="4.5" r="1.8" fill="#fef9c3" />
    </svg>
  );
}

export function Keke() {
  return (
    <svg viewBox="0 0 30 42" className="size-full drop-shadow-[0_5px_5px_rgba(0,0,0,0.6)]" aria-hidden>
      <rect x="12" y="1" width="6" height="6" rx="2" fill="#111111" />
      <path d="M8 8h14l5 30H3z" fill="#16a34a" />
      <rect x="6" y="14" width="18" height="22" rx="3" fill="#facc15" />
      <rect x="8" y="9" width="14" height="5" rx="2" fill="#1f2937" />
      <rect x="1" y="34" width="5" height="7" rx="2" fill="#111111" />
      <rect x="24" y="34" width="5" height="7" rx="2" fill="#111111" />
    </svg>
  );
}

export function Pothole() {
  return (
    <svg viewBox="0 0 40 24" className="size-full" aria-hidden>
      <ellipse cx="20" cy="12" rx="19" ry="11" fill="#57534e" />
      <ellipse cx="20" cy="12.5" rx="15.5" ry="8.5" fill="#0c0a09" />
      <ellipse cx="16" cy="13" rx="6" ry="3" fill="#38bdf8" opacity="0.35" />
    </svg>
  );
}

export function NairaCoin() {
  return (
    <svg viewBox="0 0 30 30" className="size-full drop-shadow-[0_0_8px_rgba(250,204,21,0.7)]" aria-hidden>
      <circle cx="15" cy="15" r="14" fill="#ca8a04" />
      <circle cx="15" cy="15" r="11.5" fill="#facc15" />
      <text x="15" y="20.5" textAnchor="middle" fontSize="15" fontWeight="700" fill="#854d0e" fontFamily="Lufga, sans-serif">
        ₦
      </text>
    </svg>
  );
}
