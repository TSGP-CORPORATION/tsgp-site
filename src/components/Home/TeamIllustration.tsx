// Decorative drawing: two colleagues planning at a desk. Colours follow the site brand.
const DARK = 'var(--primary)'
const ACCENT = 'var(--secondary)'
const SOFT = 'var(--border)'

const Check = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke={ACCENT} strokeWidth="3">
    <circle r="14" />
    <path d="M-6 0l4 5 8-9" strokeLinecap="round" strokeLinejoin="round" />
  </g>
)

const TeamIllustration = () => (
  <svg viewBox="0 0 560 400" aria-hidden="true" focusable="false">
    <ellipse cx="280" cy="348" rx="262" ry="42" fill={SOFT} />

    {/* planning board */}
    <rect x="190" y="40" width="180" height="110" rx="8" fill="#fff" stroke={DARK} strokeWidth="3" />
    <path d="M250 52v86M310 52v86" stroke={SOFT} strokeWidth="3" />
    <g fill={ACCENT}>
      <rect x="204" y="58" width="32" height="20" rx="3" />
      <rect x="264" y="88" width="32" height="20" rx="3" />
      <rect x="324" y="58" width="32" height="20" rx="3" />
    </g>
    <g fill={DARK} opacity="0.25">
      <rect x="204" y="88" width="32" height="20" rx="3" />
      <rect x="264" y="58" width="32" height="20" rx="3" />
      <rect x="204" y="118" width="32" height="20" rx="3" />
    </g>
    <Check x={130} y={70} />
    <Check x={432} y={52} />
    <Check x={470} y={130} />

    {/* left colleague */}
    <path d="M100 262h70M112 262v86M158 262v86M100 262v-70" stroke={DARK} strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M132 254h66v90" stroke={DARK} strokeWidth="22" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M110 254c-2-52 8-80 30-80s34 28 30 80z" fill={ACCENT} />
    <path d="M150 200l24 34 38-4" stroke="#8d5a3b" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="142" cy="148" r="24" fill="#8d5a3b" />
    <path d="M117 150c-6-42 54-46 50-8-14-2-30-8-36-16-2 10-6 18-14 24z" fill="#222" />

    {/* right colleague */}
    <path d="M460 262h-70M448 262v86M402 262v86M460 262v-70" stroke={DARK} strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M428 254h-66v90" stroke="var(--muted)" strokeWidth="22" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M450 254c2-52-8-80-30-80s-34 28-30 80z" fill={DARK} />
    <path d="M410 200l-24 34-38-4" stroke="#6b4029" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="418" cy="148" r="24" fill="#6b4029" />
    <path d="M394 146c-4-38 54-36 48 2-12-14-34-18-48-2z" fill="#222" />
    <circle cx="436" cy="126" r="12" fill="#222" />

    {/* desk, laptops and plant */}
    <path d="M168 240h224M196 240l-14 108M364 240l14 108" stroke={DARK} strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M196 236h52l10-42h-52zM364 236h-52l-10-42h52z" fill="#bdbdbd" />
    <path d="M280 214v-30M280 200l-14-16M280 206l14-18" stroke={DARK} strokeWidth="3" fill="none" />
    <g fill={ACCENT}>
      <circle cx="280" cy="180" r="7" />
      <circle cx="264" cy="182" r="6" />
      <circle cx="296" cy="186" r="6" />
    </g>
    <path d="M268 214h24l-4 24h-16z" fill="#bdbdbd" />
  </svg>
)

export default TeamIllustration