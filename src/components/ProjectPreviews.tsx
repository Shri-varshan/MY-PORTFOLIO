/** Procedural SVG previews for each project — tuned to the pure black & crimson Psycho palette. */

export function ErpPreview() {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="640" height="400" fill="#080808" />
      <rect width="640" height="44" fill="#111111" />
      <circle cx="22" cy="22" r="5" fill="#ff0a0a" />
      <circle cx="40" cy="22" r="5" fill="#3a1212" />
      <rect x="60" y="17" width="120" height="10" rx="2" fill="#242424" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="24" y={76 + i * 34} width={i === 0 ? 110 : 88} height="14" rx="2" fill={i === 0 ? '#ff0a0a' : '#1f1f1f'} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={170 + i * 152} y="70" width="138" height="70" rx="4" fill="#101010" stroke={i === 1 ? '#ff0a0a' : '#242424'} />
          <rect x={184 + i * 152} y="84" width="56" height="8" rx="2" fill="#454545" />
          <rect x={184 + i * 152} y="102" width={70 + i * 14} height="14" rx="2" fill={i === 1 ? '#ff0a0a' : '#b5b5b5'} />
        </g>
      ))}
      <polyline
        points="180,270 240,240 300,258 360,205 420,225 480,170 540,185 600,140"
        fill="none"
        stroke="#ff0a0a"
        strokeWidth="2.5"
      />
      {[[180, 270], [300, 258], [420, 225], [540, 185], [600, 140]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#080808" stroke="#ff0a0a" strokeWidth="2" />
      ))}
      {[150, 200, 250, 300].map((y) => (
        <line key={y} x1="170" y1={y} x2="616" y2={y} stroke="#1a1a1a" strokeWidth="1" />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="170" y={316 + i * 26} width="270" height="18" rx="2" fill="#111111" />
          <rect x="452" y={316 + i * 26} width="80" height="18" rx="2" fill={i === 0 ? '#ff0a0a33' : '#111111'} />
          <rect x="544" y={316 + i * 26} width="72" height="18" rx="2" fill="#111111" />
        </g>
      ))}
    </svg>
  );
}

export function HealthPreview() {
  const beds = Array.from({ length: 24 });
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="640" height="400" fill="#080808" />
      <rect width="640" height="44" fill="#111111" />
      <rect x="20" y="16" width="10" height="12" fill="#ff0a0a" />
      <rect x="33" y="16" width="16" height="12" fill="#ffffff" />
      <rect x="60" y="17" width="130" height="10" rx="2" fill="#262626" />
      {beds.map((_, i) => {
        const col = i % 8;
        const row = Math.floor(i / 8);
        const occupied = [0, 2, 3, 5, 6, 9, 11, 13, 14, 18, 20, 21].includes(i);
        return (
          <rect
            key={i}
            x={200 + col * 40}
            y={80 + row * 78}
            width="30"
            height="60"
            rx="4"
            fill={occupied ? '#ff0a0a24' : '#111111'}
            stroke={occupied ? '#ff0a0a' : '#262626'}
            strokeWidth="1.5"
          />
        );
      })}
      <rect x="30" y="84" width="130" height="10" rx="2" fill="#3a3a3a" />
      <rect x="30" y="108" width="160" height="26" rx="3" fill="#111111" stroke="#ff0a0a55" />
      <text x="42" y="126" fontSize="11" fill="#ff4d4d" fontFamily="monospace">BEDS 12/24 OCCUPIED</text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx={46} cy={196 + i * 44} r="14" fill="#222222" />
          <rect x="72" y={188 + i * 44} width={120 - i * 12} height="9" rx="2" fill="#636363" />
          <rect x="72" y={203 + i * 44} width="70" height="7" rx="2" fill="#262626" />
          <rect x="176" y={188 + i * 44} width="44" height="20" rx="10" fill={i === 1 ? '#ff0a0a' : '#111111'} stroke={i === 1 ? '#ff0a0a' : '#262626'} />
        </g>
      ))}
    </svg>
  );
}

export function FleetPreview() {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="640" height="400" fill="#080808" />
      <g stroke="#181818" strokeWidth="1">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={'v' + i} x1={i * 80} y1="0" x2={i * 80} y2="400" />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={'h' + i} x1="0" y1={i * 80} x2="640" y2={i * 80} />
        ))}
      </g>
      <path d="M 60,340 C 160,300 180,160 320,140 S 540,120 590,70" fill="none" stroke="#ff0a0a" strokeWidth="2.5" strokeDasharray="7 7">
        <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.4s" repeatCount="indefinite" />
      </path>
      <path d="M 90,90 C 200,120 240,240 380,260 S 560,320 600,340" fill="none" stroke="#555555" strokeWidth="2" strokeDasharray="5 9">
        <animate attributeName="stroke-dashoffset" from="28" to="0" dur="2s" repeatCount="indefinite" />
      </path>
      <path d="M 320,140 L 380,260" fill="none" stroke="#999999" strokeWidth="1.5" strokeDasharray="3 6" />
      {[[60, 340], [90, 90], [320, 140], [380, 260], [590, 70], [600, 340]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="16" fill="#101010" stroke={i === 2 || i === 0 ? '#ff0a0a' : '#3a3a3a'} strokeWidth="2" />
          <circle cx={x} cy={y} r="5" fill={i === 2 || i === 0 ? '#ff0a0a' : '#636363'} />
          {i === 2 && <circle cx={x} cy={y} r="24" fill="none" stroke="#ff0a0a" strokeWidth="1" opacity="0.45" />}
        </g>
      ))}
      {[[150, 292, 0.8], [450, 108, -0.3], [500, 300, 0.4]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${(r * 180) / Math.PI})`}>
          <rect x="-11" y="-6" width="22" height="12" rx="3" fill="#080808" stroke="#ff0a0a" strokeWidth="1.5" />
          <circle cx="-5" cy="6" r="2.5" fill="#636363" />
          <circle cx="5" cy="6" r="2.5" fill="#636363" />
        </g>
      ))}
      <rect x="24" y="24" width="188" height="30" rx="3" fill="#111111" stroke="#ff0a0a66" />
      <text x="38" y="44" fontSize="11" fill="#ff0a0a" fontFamily="monospace">CENTRAL COORDINATOR · AI</text>
    </svg>
  );
}

export function ObdPreview() {
  const gauges = [
    { label: 'RPM', val: 'x1000', arc: 0.62 },
    { label: 'SPEED', val: 'km/h', arc: 0.45 },
  ];
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="640" height="400" fill="#080808" />
      {gauges.map((g, gi) => {
        const cx = 200 + gi * 240;
        const cy = 190;
        const r = 100;
        const a0 = Math.PI * 0.75;
        const a1 = a0 + Math.PI * 1.5 * g.arc;
        const large = Math.PI * 1.5 * g.arc > Math.PI ? 1 : 0;
        const pt = (a: number, rr: number) => `${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`;
        return (
          <g key={g.label}>
            <path d={`M ${pt(a0, r)} A ${r} ${r} 0 ${large} 1 ${pt(a0 + Math.PI * 1.5, r)}`} fill="none" stroke="#222222" strokeWidth="10" strokeLinecap="round" />
            <path d={`M ${pt(a0, r)} A ${r} ${r} 0 ${large} 1 ${pt(a1, r)}`} fill="none" stroke="#ff0a0a" strokeWidth="10" strokeLinecap="round" />
            <line x1={cx} y1={cy} x2={cx + (r - 22) * Math.cos(a1)} y2={cy + (r - 22) * Math.sin(a1)} stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <circle cx={cx} cy={cy} r="7" fill="#ff0a0a" />
            <text x={cx} y={cy + 46} textAnchor="middle" fontSize="13" fill="#9a9a9a" fontFamily="monospace" letterSpacing="3">{g.label}</text>
          </g>
        );
      })}
      {['P0301', 'P0420', 'P0171'].map((code, i) => (
        <g key={code}>
          <rect x={140 + i * 130} y={318} width="110" height="34" rx="3" fill="#111111" stroke={i === 0 ? '#ff0a0a' : '#262626'} />
          <text x={195 + i * 130} y={340} textAnchor="middle" fontSize="13" fill={i === 0 ? '#ff0a0a' : '#636363'} fontFamily="monospace">{code}</text>
        </g>
      ))}
      <text x="320" y="70" textAnchor="middle" fontSize="12" fill="#636363" fontFamily="monospace" letterSpacing="4">OBD2 · LIVE DIAGNOSTIC STREAM</text>
    </svg>
  );
}

export function MidnightPreview() {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="640" height="400" fill="#080808" />
      <rect width="640" height="44" fill="#111111" />
      <text x="24" y="27" fontSize="13" fill="#ff0a0a" fontFamily="sans-serif" fontWeight="700" letterSpacing="2">MIDNIGHT CRAVINGS</text>
      <circle cx="556" cy="22" r="5" fill="#ff0a0a" />
      <text x="568" y="26" fontSize="9" fill="#9a9a9a" fontFamily="monospace">LIVE SITE</text>
      {['MENU', 'TRACK', 'CART'].map((t, i) => (
        <text key={t} x={220 + i * 65} y="27" fontSize="9" fill="#737373" fontFamily="monospace">{t}</text>
      ))}
      <text x="40" y="148" fontSize="42" fill="#ffffff" fontFamily="sans-serif" fontWeight="700">Cravings don&apos;t</text>
      <text x="40" y="198" fontSize="42" fill="#ff0a0a" fontFamily="sans-serif" fontWeight="700">keep office hours.</text>
      <rect x="40" y="228" width="150" height="38" fill="#ff0a0a" />
      <text x="74" y="252" fontSize="11" fill="#000000" fontFamily="monospace" fontWeight="700" letterSpacing="2">ORDER NOW</text>
      {[
        { x: 320, img: '#290808' },
        { x: 490, img: '#1e0606' },
      ].map((c, i) => (
        <g key={i}>
          <rect x={c.x} y="90" width="130" height="176" rx="4" fill="#111111" stroke="#262626" />
          <rect x={c.x} y="90" width="130" height="86" rx="4" fill={c.img} />
          <rect x={c.x + 12} y="190" width="90" height="9" rx="2" fill="#d4d4d4" />
          <rect x={c.x + 12} y="208" width="60" height="8" rx="2" fill="#3a3a3a" />
          <rect x={c.x + 12} y="232" width="56" height="22" fill="#ff0a0a" />
          <text x={c.x + 22} y="247" fontSize="10" fill="#000000" fontFamily="monospace" fontWeight="700">ADD +</text>
        </g>
      ))}
      <rect x="320" y="292" width="300" height="72" rx="4" fill="#111111" stroke="#262626" />
      {['PLACED', 'COOKING', 'OUT'].map((s, i) => (
        <g key={s}>
          <circle cx={356 + i * 90} cy="320" r="7" fill={i < 2 ? '#ff0a0a' : '#262626'} />
          {i < 2 && <line x1={363 + i * 90} y1="320" x2={441 + i * 90} y2="320" stroke={i === 0 ? '#ff0a0a' : '#262626'} strokeWidth="2" />}
          <text x={340 + i * 90} y="348" fontSize="8" fill="#737373" fontFamily="monospace">{s}</text>
        </g>
      ))}
      <text x="40" y="330" fontSize="10" fill="#636363" fontFamily="monospace">OPEN 9 PM — 4 AM</text>
      <text x="40" y="350" fontSize="10" fill="#636363" fontFamily="monospace">DELIVERY · PICKUP · BILLING</text>
    </svg>
  );
}
