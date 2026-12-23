/** Hero illustration: a lone pharmacy at the end of a red earth road. Light comes from the right. */
export function Landscape() {
  return (
    <svg className="landscape" viewBox="0 0 1440 620" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Illustration of a small pharmacy with a green cross, standing alone beside a red earth road among green hills">
      <defs>
        <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#9cc9c0" /><stop offset="1" stopColor="#b9dbc4" /></linearGradient>
        <linearGradient id="mid" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#5fa588" /><stop offset="1" stopColor="#7dbb8c" /></linearGradient>
        <linearGradient id="field" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4d9a55" /><stop offset="1" stopColor="#2c7443" /></linearGradient>
        <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#dd7a4c" /><stop offset="1" stopColor="#b9462a" /></linearGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#eadfcb" /><stop offset="1" stopColor="#fffaf0" /></linearGradient>
        <linearGradient id="roof" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#9c3b25" /><stop offset="1" stopColor="#cf5a37" /></linearGradient>
        <clipPath id="canopy"><path d="M40 210c-20-62 42-112 104-96 30-58 130-62 166-8 66-22 128 30 112 88 40 40 4 98-52 90-40 34-104 30-130 0-50 34-112 22-134-12-56 6-92-28-66-62Z" /></clipPath>
      </defs>

      <circle cx="1205" cy="150" r="74" fill="#ffd166" />
      <path d="M0 250C150 170 270 160 420 220s270 40 420-30 330-40 600 60v370H0Z" fill="url(#far)" />
      <g stroke="#6fa79b" strokeWidth="4" fill="none"><path d="M512 250V122M500 250l12-70 12 70M504 212h16" /><path d="M498 132a20 20 0 0 1 0-24M526 132a20 20 0 0 0 0-24" /></g>
      <path d="M0 330c180-70 330-60 520-10s330 20 500-30 290-20 420 20v310H0Z" fill="url(#mid)" />
      <g fill="#3f8a68">
        {[[60, 318, 30], [110, 312, 40], [168, 306, 28], [560, 330, 26], [604, 332, 36], [1130, 288, 30], [1184, 284, 42], [1246, 288, 32], [1340, 300, 38], [1396, 306, 30]].map(([x, y, r]) => (
          <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.86} />
        ))}
      </g>
      <path d="M0 392c260-60 480-46 720-30s480-6 720-36v294H0Z" fill="url(#field)" />

      <path d="M812 436h72c6 34-30 50-86 72S650 566 640 620h330c-24-44 8-70 0-104-8-30-70-44-86-80Z" fill="url(#road)" />
      <path d="M884 436c16 36 78 50 86 80 8 34-24 60 0 104h-46c-18-44 6-66-4-96-10-28-52-46-62-88Z" fill="#9f3a22" opacity=".45" />

      {/* Pharmacy */}
      <path d="M560 440h410l-60 24H470Z" fill="#1f5c36" opacity=".55" />
      <path d="M650 252h330v190H650Z" fill="url(#wall)" />
      <path d="M650 372h330v70H650Z" fill="#1c7f5c" />
      <path d="M650 252h330v26H650Z" fill="#c9b99c" />
      <path d="M676 186h278l56 72H620Z" fill="url(#roof)" />
      <g stroke="#7f2d1b" strokeWidth="3" opacity=".5">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${700 + i * 33} 186L${662 + i * 44} 258`} />)}</g>
      <path d="M620 258h390v8H620Z" fill="#7f2d1b" />
      <path d="M822 198h92l16 38h-96Z" fill="#17324a" /><path d="M852 198l8 38M884 198l12 38M828 216h94" stroke="#6fa3c4" strokeWidth="2" />

      <rect x="672" y="286" width="210" height="34" rx="4" fill="#0f4a39" />
      <text x="777" y="311" textAnchor="middle" fill="#fff" fontSize="24" fontWeight="700" letterSpacing="3" style={{ fontFamily: "var(--display)" }}>PHARMACY</text>
      <rect x="816" y="334" width="64" height="108" fill="#0f4a39" /><rect x="822" y="340" width="52" height="102" fill="#17342b" /><path d="M822 340h26v102h-26Z" fill="#ffd98a" />
      <rect x="676" y="334" width="118" height="70" fill="#0f4a39" /><rect x="682" y="340" width="106" height="58" fill="#ffe3a3" />
      <path d="M682 367h106M682 396h106" stroke="#a8763a" strokeWidth="4" />
      {[[688, 350, "#d64545"], [700, 346, "#fff"], [712, 352, "#2c7fb8"], [724, 348, "#1c7f5c"], [740, 351, "#fff"], [752, 346, "#d64545"], [766, 350, "#2c7fb8"]].map(([x, y, c]) => <path key={x} d={`M${x} ${y}h9V365h-9Z`} fill={c as string} />)}
      {[[690, 378, "#2c7fb8"], [706, 382, "#d64545"], [720, 377, "#fff"], [738, 380, "#f08a4b"], [756, 378, "#1c7f5c"], [770, 382, "#fff"]].map(([x, y, c]) => <path key={x} d={`M${x} ${y}h11V394h-11Z`} fill={c as string} />)}
      <path d="M898 416h70v8h-70ZM904 424h6v18h-6ZM956 424h6v18h-6Z" fill="#7a4a2b" />

      {/* Cross sign */}
      <path d="M1040 300h8v146h-8Z" fill="#4a5a52" /><circle cx="1044" cy="280" r="42" fill="#fff" /><path d="M1034 252h20v18h18v20h-18v18h-20v-18h-18v-20h18Z" fill="#12a06a" /><path d="M1054 252v18h18v20h-18v18h-10V252Z" fill="#2cc084" />

      {/* Foreground tree */}
      <g transform="translate(-60 96)">
        <path d="M60 470h400l-90 30H-20Z" fill="#1f5c36" opacity=".5" />
        <path d="M214 480c14-80 10-140-4-210l24-4 14 60 34-62 22 8-40 96c-6 40-4 80 12 112Z" fill="#6b3d26" /><path d="M250 330l32-66 22 8-40 96c-6 40-4 80 12 112h-22c-8-50-10-100-4-150Z" fill="#8f5635" />
        <path d="M40 210c-20-62 42-112 104-96 30-58 130-62 166-8 66-22 128 30 112 88 40 40 4 98-52 90-40 34-104 30-130 0-50 34-112 22-134-12-56 6-92-28-66-62Z" fill="#1f6b45" />
        <g clipPath="url(#canopy)" fill="#3c9a5b"><circle cx="370" cy="150" r="92" /><circle cx="240" cy="96" r="66" /><circle cx="130" cy="150" r="48" /></g>
        <g clipPath="url(#canopy)" fill="#5fb96c"><circle cx="398" cy="138" r="52" /><circle cx="262" cy="80" r="36" /></g>
      </g>
      <g fill="#1f6b45"><path d="M1130 620c10-60 40-90 60-100-6 40 0 60 10 74 6-50 40-80 70-90-14 40-12 70-4 90 20-34 50-46 84-48-30 24-40 50-42 74Z" /></g>
      <path d="M1200 594c6-50 40-80 70-90-14 40-12 70-4 90l-6 26h-60Z" fill="#3c9a5b" />
    </svg>
  );
}
