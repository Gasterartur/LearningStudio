// Layered SVG "notebook" composition: formulas, music, handwritten text, diagrams.
// Layers carry data-depth for mouse parallax (see Experience.jsx).
const MATH = "'Cambria Math','STIX Two Math','Instrument Serif',Georgia,serif";

export default function HeroArt() {
  const sy = 470; // staff top line
  const notes = [[150, 1], [200, 3], [250, 2], [300, 5], [350, 4], [400, 6], [450, 3], [500, 2], [550, 4]];
  return (
    <svg className="heroart" viewBox="0 0 700 760" role="img" aria-hidden="true">
      {/* back layer: grid + big circle diagram */}
      <g data-depth="6" className="layer">
        <g stroke="currentColor" strokeOpacity=".08">
          {Array.from({ length: 20 }, (_, i) => <line key={'h' + i} x1="0" x2="700" y1={i * 40} y2={i * 40} />)}
          {Array.from({ length: 18 }, (_, i) => <line key={'v' + i} y1="0" y2="760" x1={i * 40} x2={i * 40} />)}
        </g>
        <circle className="draw" cx="470" cy="230" r="170" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path className="draw d2" d="M300 230 C 360 90, 420 90, 470 230 S 580 370, 640 230" fill="none" stroke="var(--acc)" strokeWidth="2.5" />
        <line className="draw" x1="280" x2="660" y1="230" y2="230" stroke="currentColor" strokeWidth="1" />
        <line className="draw" x1="470" x2="470" y1="40" y2="420" stroke="currentColor" strokeWidth="1" />
        <text x="600" y="215" fontFamily={MATH} fontStyle="italic" fontSize="22" fill="currentColor">sin θ</text>
      </g>

      {/* mid layer: formulas */}
      <g data-depth="14" className="layer" fontFamily={MATH} fill="currentColor">
        <text x="30" y="90" fontSize="54" fontStyle="italic">E = mc²</text>
        <text x="40" y="170" fontSize="30" fontStyle="italic">e<tspan dy="-14" fontSize="20">iπ</tspan><tspan dy="14"> + 1 = 0</tspan></text>
        <text x="40" y="250" fontSize="26" fontStyle="italic">iħ ∂ψ/∂t = Ĥψ</text>
        <text x="40" y="330" fontSize="34">∫<tspan fontSize="24" fontStyle="italic"> e</tspan><tspan dy="-12" fontSize="16">−x²</tspan><tspan dy="12" fontSize="24" fontStyle="italic"> dx = √π</tspan></text>
        <text x="330" y="455" fontSize="22" fontStyle="italic" opacity=".7">Σ 1/n² = π²/6</text>
        <text x="520" y="455" fontSize="22" fontStyle="italic" opacity=".7">∇·E = ρ/ε₀</text>
      </g>

      {/* staff + notes */}
      <g data-depth="20" className="layer">
        <g stroke="currentColor" strokeWidth="1.4">
          {[0, 1, 2, 3, 4].map(i => <line key={i} className="draw" x1="30" x2="670" y1={sy + 40 + i * 16} y2={sy + 40 + i * 16} />)}
        </g>
        <text x="34" y={sy + 128} fontSize="96" fill="var(--acc)" fontFamily="serif">𝄞</text>
        <g fill="currentColor">
          {notes.map(([x, p], i) => {
            const y = sy + 40 + 64 - p * 8;
            return (
              <g key={i} className="pop" style={{ animationDelay: `${1.6 + i * 0.08}s` }}>
                <ellipse cx={x} cy={y} rx="8.5" ry="6" transform={`rotate(-20 ${x} ${y})`} />
                <line x1={x + 7.5} x2={x + 7.5} y1={y} y2={y - 38} stroke="currentColor" strokeWidth="1.8" />
              </g>
            );
          })}
        </g>
        <line x1="30" x2="670" y1={sy + 40} y2={sy + 40} stroke="none" />
      </g>

      {/* front layer: handwritten text + annotations */}
      <g data-depth="30" className="layer">
        <g fontFamily="'Instrument Serif',Georgia,serif" fontStyle="italic" fill="currentColor" fontSize="26">
          <text x="40" y="650">“Was wir wissen, ist ein Tropfen;</text>
          <text x="70" y="684">was wir nicht wissen, ein Ozean.”</text>
          <text x="330" y="726" fontSize="18" opacity=".6">— Isaac Newton</text>
        </g>
        <ellipse className="draw d3" cx="140" cy="72" rx="128" ry="42" fill="none" stroke="var(--acc)" strokeWidth="2.2" transform="rotate(-4 140 72)" />
        <path className="draw d3" d="M275 300 q 60 -40 140 -20" fill="none" stroke="var(--acc)" strokeWidth="2" />
        <path className="draw d3" d="M405 272 l 12 9 l -14 6" fill="none" stroke="var(--acc)" strokeWidth="2" />
      </g>
    </svg>
  );
}
