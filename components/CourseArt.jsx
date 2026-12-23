// Themed full-bleed background art per discipline. Colours come from CSS vars.
const M = "'Cambria Math','STIX Two Math',Georgia,serif";

function spiral(cx, cy, turns, step) {
  let d = '';
  for (let a = 0; a < turns * Math.PI * 2; a += 0.08) {
    const r = step * a;
    d += `${d ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)} `;
  }
  return d;
}
function wave(y, amp, len, phase = 0) {
  let d = '';
  for (let x = -20; x <= 1220; x += 10) d += `${d ? 'L' : 'M'}${x} ${(y + amp * Math.sin((x / len) * Math.PI * 2 + phase)).toFixed(1)} `;
  return d;
}

const ART = {
  math: () => (
    <>
      <g stroke="currentColor" strokeOpacity=".08">
        {Array.from({ length: 31 }, (_, i) => <line key={'v' + i} x1={i * 40} x2={i * 40} y1="0" y2="700" />)}
        {Array.from({ length: 18 }, (_, i) => <line key={'h' + i} y1={i * 40} y2={i * 40} x1="0" x2="1200" />)}
      </g>
      <g fill="none" stroke="var(--acc)" strokeWidth="2" className="art-draw">
        <path d="M900 350 a 55 55 0 0 1 55 -55 a 89 89 0 0 1 89 89 a 144 144 0 0 1 -144 144 a 233 233 0 0 1 -233 -233" />
        <path d="M620 560 L 820 210 L 1080 560 Z" strokeOpacity=".5" />
        <circle cx="850" cy="440" r="120" strokeOpacity=".35" />
      </g>
      <g fill="currentColor" fontFamily={M} fontStyle="italic" opacity=".5">
        <text x="560" y="190" fontSize="34">f′(x) = lim (f(x+h) − f(x)) / h</text>
        <text x="1000" y="640" fontSize="30">φ = (1+√5)/2</text>
        <text x="600" y="660" fontSize="26">∫ₐᵇ f(x) dx</text>
      </g>
    </>
  ),
  physics: () => (
    <>
      {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 197) % 1200} cy={(i * 113) % 700} r={i % 7 === 0 ? 1.8 : 1} fill="currentColor" opacity=".5" />)}
      <g fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.2" className="art-spin-slow" style={{ transformOrigin: '860px 340px' }}>
        <ellipse cx="860" cy="340" rx="260" ry="90" />
        <ellipse cx="860" cy="340" rx="260" ry="90" transform="rotate(60 860 340)" />
        <ellipse cx="860" cy="340" rx="260" ry="90" transform="rotate(-60 860 340)" />
      </g>
      <circle cx="860" cy="340" r="22" fill="var(--acc)" />
      <circle cx="860" cy="340" r="60" fill="var(--acc)" opacity=".12" />
      <path d={wave(610, 22, 140)} fill="none" stroke="var(--acc)" strokeWidth="2" opacity=".7" />
      <g fill="currentColor" fontFamily={M} fontStyle="italic" opacity=".45">
        <text x="620" y="110" fontSize="38">E = hν</text>
        <text x="1010" y="150" fontSize="30">ΔxΔp ≥ ħ/2</text>
      </g>
    </>
  ),
  music: () => (
    <>
      {[0, 1, 2].map(s => (
        <g key={s} stroke="currentColor" strokeOpacity=".25">
          {[0, 1, 2, 3, 4].map(i => <path key={i} fill="none" d={wave(150 + s * 170 + i * 14, 18, 900, s)} />)}
        </g>
      ))}
      <text x="820" y="470" fontSize="360" fill="var(--acc)" fontFamily="serif" opacity=".9">𝄞</text>
      <g fill="currentColor" opacity=".55">
        {[[620, 170], [700, 150], [780, 340], [1040, 300], [1110, 330], [660, 500], [1000, 520]].map(([x, y], i) => (
          <g key={i} className="art-float" style={{ animationDelay: `${i * -0.8}s` }}>
            <ellipse cx={x} cy={y} rx="11" ry="8" transform={`rotate(-20 ${x} ${y})`} />
            <line x1={x + 10} x2={x + 10} y1={y} y2={y - 50} stroke="currentColor" strokeWidth="2.2" />
          </g>
        ))}
      </g>
      <g opacity=".5">
        {Array.from({ length: 30 }, (_, i) => <rect key={i} x={i * 40} y="640" width="38" height="60" fill="currentColor" opacity=".25" />)}
        {Array.from({ length: 30 }, (_, i) => [0, 1, 3, 4, 5].includes(i % 7) && <rect key={'b' + i} x={i * 40 + 27} y="640" width="24" height="36" fill="var(--paper)" />)}
      </g>
    </>
  ),
  growth: () => (
    <>
      <circle cx="980" cy="170" r="90" fill="var(--acc)" opacity=".18" />
      <circle cx="980" cy="170" r="50" fill="var(--acc)" opacity=".35" />
      <path className="art-draw" d="M560 640 C 700 620, 760 560, 840 500 S 980 330, 1180 120" fill="none" stroke="var(--acc)" strokeWidth="3" />
      {[[640, 626], [760, 566], [870, 470], [990, 330], [1110, 190]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="7" fill="var(--paper)" stroke="var(--acc)" strokeWidth="3" />
      ))}
      <g fill="none" stroke="currentColor" strokeOpacity=".22">
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${600 + i * 90} 700 L ${600 + i * 90} ${640 - i * 70} L ${690 + i * 90} ${640 - i * 70}`} />)}
      </g>
      <g fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.5">
        <path d="M720 330 q 30 -50 0 -100 q -30 50 0 100 M720 330 v 60" />
        <path d="M640 420 q 24 -40 0 -80 q -24 40 0 80 M640 420 v 50" />
      </g>
    </>
  ),
  hypnosis: () => (
    <>
      <g className="art-spin" style={{ transformOrigin: '860px 350px' }}>
        <path d={spiral(860, 350, 7, 9)} fill="none" stroke="var(--acc)" strokeWidth="2" opacity=".75" />
        <path d={spiral(860, 350, 7, 9)} fill="none" stroke="currentColor" strokeWidth="1" opacity=".25" transform="rotate(180 860 350)" />
      </g>
      {[80, 160, 240, 320].map((r, i) => <circle key={r} cx="860" cy="350" r={r} fill="none" stroke="currentColor" strokeOpacity={0.12 - i * 0.02} />)}
      <circle cx="860" cy="350" r="10" fill="var(--acc)" />
    </>
  ),
  control: () => (
    <>
      <circle cx="880" cy="320" r="150" fill="var(--acc)" opacity=".12" className="art-breathe" style={{ transformOrigin: '880px 320px' }} />
      <circle cx="880" cy="320" r="90" fill="var(--acc)" opacity=".2" className="art-breathe" style={{ transformOrigin: '880px 320px', animationDelay: '-2s' }} />
      <circle cx="880" cy="320" r="38" fill="var(--acc)" opacity=".7" />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={wave(520 + i * 26, 8 - i, 400 + i * 60, i)} fill="none" stroke="currentColor" strokeOpacity={0.3 - i * 0.04} strokeWidth="1.5" />
      ))}
    </>
  )
};

export default function CourseArt({ discipline }) {
  const Art = ART[discipline] || ART.math;
  return (
    <svg className="course-art" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Art />
    </svg>
  );
}
