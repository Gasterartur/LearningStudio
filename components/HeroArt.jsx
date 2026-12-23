// Pure SVG artwork: formulas + music staff + notes. No external assets.
const formulas = [
  { t: 'e^{iπ} + 1 = 0', x: 40, y: 90, s: 34, c: 'a' },
  { t: 'E = mc²', x: 430, y: 60, s: 44, c: 'b' },
  { t: 'iħ ∂ψ/∂t = Ĥψ', x: 330, y: 330, s: 30, c: 'a' },
  { t: '∫ e^{-x²} dx = √π', x: 20, y: 400, s: 28, c: 'b' },
  { t: '∇·E = ρ/ε₀', x: 470, y: 470, s: 26, c: 'a' },
  { t: 'Σ 1/n² = π²/6', x: 60, y: 250, s: 26, c: 'b' },
  { t: 'a² + b² = c²', x: 420, y: 200, s: 28, c: 'a' }
];
const notes = [
  [90, 0], [150, -1], [210, 1], [270, -2], [330, 0], [390, 2], [450, -1], [510, 1]
];

export default function HeroArt() {
  const staffY = 560; // top line
  return (
    <svg className="heroart" viewBox="0 0 640 700" role="img" aria-hidden="true">
      <defs>
        <radialGradient id="glow" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#7c5cff" stopOpacity=".55" />
          <stop offset="1" stopColor="#7c5cff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="320" cy="300" r="300" fill="url(#glow)" />
      <g fill="none" stroke="#fff" strokeOpacity=".12">
        {[0, 1, 2, 3, 4, 5, 6].map(i => <circle key={i} cx="320" cy="300" r={60 + i * 45} />)}
      </g>
      <g fontFamily="'Cambria Math','STIX Two Math',Georgia,serif" fontStyle="italic">
        {formulas.map((f, i) => (
          <text key={i} x={f.x} y={f.y + 60} fontSize={f.s}
            fill={f.c === 'a' ? '#c9bbff' : '#ffd479'} fillOpacity=".9"
            className="float" style={{ animationDelay: `${i * -1.3}s` }}>{f.t}</text>
        ))}
      </g>
      <g stroke="#fff" strokeOpacity=".55" strokeWidth="1.5">
        {[0, 1, 2, 3, 4].map(i => <line key={i} x1="20" x2="620" y1={staffY + i * 18} y2={staffY + i * 18} />)}
      </g>
      <text x="26" y={staffY + 56} fontSize="92" fill="#ffd479" fontFamily="serif">𝄞</text>
      <g fill="#fff">
        {notes.map(([x, p], i) => {
          const y = staffY + 72 - p * 9 - 9;
          return (
            <g key={i} className="float" style={{ animationDelay: `${i * -0.7}s` }}>
              <ellipse cx={x} cy={y} rx="9" ry="6.5" transform={`rotate(-20 ${x} ${y})`} />
              <line x1={x + 8} x2={x + 8} y1={y} y2={y - 42} stroke="#fff" strokeWidth="2" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
