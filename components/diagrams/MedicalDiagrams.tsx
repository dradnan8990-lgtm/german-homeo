/**
 * Original medical-education diagrams, drawn for this site as simple schematic SVGs
 * (no photos, no people). Source, licence and review status live in lib/media/diagrams.ts.
 * Every diagram is "awaiting medical review" until Dr Adnan Ahmad or another registered
 * doctor checks it. Shared style: soft clinical palette, white panel, 14px labels.
 */
import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { title: string; desc: string };

const LABEL = { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 14, fontWeight: 600, fill: '#16304f' } as const;
const SMALL = { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, fontWeight: 500, fill: '#3d5574' } as const;
const HEAD = { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13, fontWeight: 700, fill: '#0b6a4b', letterSpacing: '0.04em' } as const;

function Frame({ title, desc, id, children, ...rest }: P & { id: string }) {
  return (
    <svg viewBox="0 0 400 250" role="img" aria-labelledby={`${id}-t ${id}-d`} preserveAspectRatio="xMidYMid meet" {...rest}>
      <title id={`${id}-t`}>{title}</title>
      <desc id={`${id}-d`}>{desc}</desc>
      {children}
    </svg>
  );
}

/* ---------------------------------------------------------------- Hair follicle */
export function HairFollicleDiagram(props: Omit<P, 'title' | 'desc'> & Partial<Pick<P, 'title' | 'desc'>>) {
  const id = 'dg-hair';
  const skin = (x: number) => (
    <g>
      <rect x={x} y="70" width="170" height="16" rx="3" fill={`url(#${id}-epi)`} />
      <rect x={x} y="86" width="170" height="92" fill={`url(#${id}-derm)`} />
      <rect x={x} y="178" width="170" height="44" rx="3" fill={`url(#${id}-fat)`} />
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={x + 16 + i * 28} cy={198 + (i % 2) * 8} r="9" fill="#fff4cf" stroke="#f1d58a" strokeWidth="1" />)}
    </g>
  );
  return (
    <Frame id={id} title={props.title ?? 'Diagram: healthy hair follicle and a thinning hair follicle'} desc={props.desc ?? 'Two cross-sections of scalp skin. On the left, a healthy follicle with a deep, round root and a thick hair. On the right, a shrunken follicle with a small root and a thin hair, as seen in pattern hair loss.'} {...props}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef4fb" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
        <linearGradient id={`${id}-epi`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9a98c" /><stop offset="1" stopColor="#d98e72" /></linearGradient>
        <linearGradient id={`${id}-derm`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8d4c3" /><stop offset="1" stopColor="#f3c4ae" /></linearGradient>
        <linearGradient id={`${id}-fat`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbe7b0" /><stop offset="1" stopColor="#f6dc95" /></linearGradient>
        <linearGradient id={`${id}-hair`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1f1712" /><stop offset=".5" stopColor="#4a372c" /><stop offset="1" stopColor="#1f1712" /></linearGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id}-bg)`} />
      {skin(15)}
      {skin(215)}
      {/* Healthy follicle */}
      <path d="M86 86 C80 120 78 150 80 168 C80 186 92 192 100 192 C108 192 120 186 120 168 C122 150 120 120 114 86 Z" fill="#f0b39a" stroke="#c97c63" strokeWidth="1.5" />
      <ellipse cx="100" cy="176" rx="15" ry="13" fill="#b5523f" />
      <circle cx="100" cy="179" r="6" fill="#e8846c" />
      <path d="M95 175 L92 20 C92 14 108 14 108 20 L105 175 Z" fill={`url(#${id}-hair)`} />
      <ellipse cx="128" cy="112" rx="11" ry="15" fill="#fde3a7" stroke="#e0b860" strokeWidth="1.2" />
      <path d="M70 186 C60 170 64 150 84 150 M130 186 C140 170 136 150 116 150" fill="none" stroke="#d2433b" strokeWidth="2" />
      {/* Thinning follicle */}
      <path d="M292 86 C289 104 288 118 289 128 C289 138 295 142 300 142 C305 142 311 138 311 128 C312 118 311 104 308 86 Z" fill="#f0b39a" stroke="#c97c63" strokeWidth="1.5" />
      <ellipse cx="300" cy="133" rx="7" ry="6" fill="#c2705e" />
      <path d="M298.4 132 L297.6 44 C297.6 40 302.4 40 302.4 44 L301.6 132 Z" fill="#6b5446" />
      <ellipse cx="318" cy="104" rx="9" ry="12" fill="#fde3a7" stroke="#e0b860" strokeWidth="1.2" />
      {/* Labels */}
      <text x="100" y="244" textAnchor="middle" style={HEAD}>HEALTHY FOLLICLE</text>
      <text x="300" y="244" textAnchor="middle" style={HEAD}>THINNING FOLLICLE</text>
      <g style={SMALL}>
        <line x1="140" y1="112" x2="164" y2="112" stroke="#3d5574" strokeWidth="1" /><text x="166" y="116" style={SMALL}>Oil gland</text>
        <line x1="116" y1="178" x2="138" y2="160" stroke="#3d5574" strokeWidth="1" /><text x="140" y="158" style={SMALL}>Root</text>
        <line x1="108" y1="40" x2="128" y2="40" stroke="#3d5574" strokeWidth="1" /><text x="131" y="44" style={SMALL}>Thick hair</text>
        <line x1="304" y1="56" x2="324" y2="56" stroke="#3d5574" strokeWidth="1" /><text x="327" y="60" style={SMALL}>Thin hair</text>
        <line x1="307" y1="136" x2="328" y2="150" stroke="#3d5574" strokeWidth="1" /><text x="330" y="156" style={SMALL}>Small root</text>
      </g>
    </Frame>
  );
}

/* ---------------------------------------------------------------- Skin layers */
export function SkinLayersDiagram(props: Omit<P, 'title' | 'desc'> & Partial<Pick<P, 'title' | 'desc'>>) {
  const id = 'dg-skin';
  const block = (x: number, kind: 'normal' | 'eczema' | 'psoriasis') => (
    <g>
      {/* dermis and fat */}
      <rect x={x} y="96" width="118" height="92" fill={`url(#${id}-derm)`} />
      <rect x={x} y="188" width="118" height="30" fill="#f8e2a4" />
      <path d={`M${x + 20} 188 C${x + 30} 150 ${x + 50} 150 ${x + 60} 188 M${x + 62} 188 C${x + 74} 150 ${x + 92} 150 ${x + 104} 188`} fill="none" stroke={kind === 'psoriasis' ? '#d0342c' : '#d2615a'} strokeWidth={kind === 'psoriasis' ? 3 : 1.8} />
      {kind === 'normal' && <path d={`M${x} 78 L${x + 118} 78 L${x + 118} 96 L${x} 96 Z`} fill={`url(#${id}-epi)`} />}
      {kind === 'eczema' && (
        <g>
          <path d={`M${x} 80 L${x + 26} 80 L${x + 30} 92 L${x + 34} 80 L${x + 70} 80 L${x + 75} 93 L${x + 80} 80 L${x + 118} 80 L${x + 118} 96 L${x} 96 Z`} fill="#e48f78" />
          {[18, 46, 62, 90, 104].map((d, i) => <circle key={d} cx={x + d} cy={108 + (i % 3) * 14} r="4" fill="#e0453c" opacity=".75" />)}
          {[30, 75].map((d) => <path key={d} d={`M${x + d} 74 L${x + d} 48 M${x + d - 5} 54 L${x + d} 46 L${x + d + 5} 54`} fill="none" stroke="#5aa9d8" strokeWidth="2" />)}
        </g>
      )}
      {kind === 'psoriasis' && (
        <g>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={x} y={52 + i * 11} width="118" height="11" fill={i === 3 ? '#e39d84' : ['#eef1f5', '#e2e7ee', '#d5dce6'][i]} stroke="#c3ccd8" strokeWidth=".8" />)}
          <rect x={x} y="96" width="118" height="0" />
        </g>
      )}
    </g>
  );
  return (
    <Frame id={id} title={props.title ?? 'Diagram: normal skin, eczema and psoriasis'} desc={props.desc ?? 'Three blocks of skin. Normal skin has a thin, smooth top layer. Eczema has a cracked, dry top layer with red spots of irritation and water escaping. Psoriasis has a thick, scaly top layer built up in silvery layers, with wider blood vessels below.'} {...props}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf7ee" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
        <linearGradient id={`${id}-epi`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0b8a0" /><stop offset="1" stopColor="#e3a088" /></linearGradient>
        <linearGradient id={`${id}-derm`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f9dccd" /><stop offset="1" stopColor="#f4c9b4" /></linearGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id}-bg)`} />
      <text x="200" y="26" textAnchor="middle" style={{ ...LABEL, fontSize: 15 }}>What happens under the surface</text>
      {block(10, 'normal')}
      {block(141, 'eczema')}
      {block(272, 'psoriasis')}
      <line x1="135.5" y1="44" x2="135.5" y2="222" stroke="#0e7f59" strokeWidth="1.5" />
      <line x1="266.5" y1="44" x2="266.5" y2="222" stroke="#0e7f59" strokeWidth="1.5" />
      <text x="69" y="242" textAnchor="middle" style={HEAD}>NORMAL</text>
      <text x="200" y="242" textAnchor="middle" style={HEAD}>ECZEMA</text>
      <text x="331" y="242" textAnchor="middle" style={HEAD}>PSORIASIS</text>
      <text x="69" y="70" textAnchor="middle" style={SMALL}>Smooth barrier</text>
      <text x="200" y="42" textAnchor="middle" style={SMALL}>Water loss</text>
      <text x="331" y="46" textAnchor="middle" style={SMALL}>Thick scales</text>
    </Frame>
  );
}

/* ---------------------------------------------------------------- Digestive system */
export function DigestiveDiagram(props: Omit<P, 'title' | 'desc'> & Partial<Pick<P, 'title' | 'desc'>>) {
  const id = 'dg-gut';
  return (
    <Frame id={id} title={props.title ?? 'Diagram: the digestive system'} desc={props.desc ?? 'The food pipe leads to the stomach. The liver sits above the stomach on the right side of the body. The small intestine is coiled in the middle, and the large intestine runs around it and ends at the rectum.'} {...props}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2f7fc" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
        <radialGradient id={`${id}-liver`} cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#b8473c" /><stop offset="1" stopColor="#7e2a24" /></radialGradient>
        <radialGradient id={`${id}-stom`} cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#f6b3a7" /><stop offset="1" stopColor="#d97c6d" /></radialGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id}-bg)`} />
      {/* soft torso outline (no face, no person detail) */}
      <path d="M120 6 C150 2 250 2 280 6 C292 60 298 140 292 246 L108 246 C102 140 108 60 120 6 Z" fill="#fde9e3" stroke="#f3c9bd" strokeWidth="1.5" />
      {/* food pipe */}
      <path d="M200 0 L200 46 C200 58 206 62 214 64" fill="none" stroke="#e59a8b" strokeWidth="9" strokeLinecap="round" />
      {/* liver */}
      <path d="M128 52 C150 36 210 38 228 54 C222 74 196 84 166 90 C146 94 128 84 128 52 Z" fill={`url(#${id}-liver)`} />
      <ellipse cx="190" cy="92" rx="8" ry="6" fill="#4fae5a" />
      {/* stomach */}
      <path d="M212 60 C240 50 270 64 266 96 C262 122 236 130 218 120 C210 114 216 104 228 104 C240 102 242 86 228 80 C220 76 214 72 212 60 Z" fill={`url(#${id}-stom)`} stroke="#c66a5c" strokeWidth="1.2" />
      {/* large intestine frame */}
      <path d="M150 210 L150 120 C150 112 156 108 164 108 L248 108 C256 108 262 112 262 120 L262 196 C262 210 252 214 240 214 L214 214 C206 214 204 222 204 232 L204 246" fill="none" stroke="#c98f62" strokeWidth="16" strokeLinejoin="round" />
      <path d="M150 210 L150 120 C150 112 156 108 164 108 L248 108 C256 108 262 112 262 120 L262 196 C262 210 252 214 240 214 L214 214 C206 214 204 222 204 232 L204 246" fill="none" stroke="#e1b07f" strokeWidth="10" strokeDasharray="6 4" strokeLinejoin="round" />
      {/* small intestine coils */}
      <path d="M172 130 C190 122 230 122 240 132 C248 142 228 148 206 148 C182 148 168 156 176 166 C186 176 230 170 240 178 C248 186 232 196 206 196 C186 196 172 192 172 184" fill="none" stroke="#f0a596" strokeWidth="9" strokeLinecap="round" />
      <path d="M172 130 C190 122 230 122 240 132 C248 142 228 148 206 148 C182 148 168 156 176 166 C186 176 230 170 240 178 C248 186 232 196 206 196 C186 196 172 192 172 184" fill="none" stroke="#f8c6bb" strokeWidth="3" strokeLinecap="round" />
      {/* labels */}
      <g>
        <line x1="204" y1="22" x2="300" y2="22" stroke="#3d5574" strokeWidth="1" /><text x="304" y="26" style={LABEL}>Food pipe</text>
        <line x1="266" y1="86" x2="300" y2="68" stroke="#3d5574" strokeWidth="1" /><text x="304" y="72" style={LABEL}>Stomach</text>
        <line x1="138" y1="62" x2="100" y2="52" stroke="#3d5574" strokeWidth="1" /><text x="96" y="56" textAnchor="end" style={LABEL}>Liver</text>
        <line x1="184" y1="92" x2="100" y2="96" stroke="#3d5574" strokeWidth="1" /><text x="96" y="100" textAnchor="end" style={SMALL}>Gallbladder</text>
        <line x1="238" y1="160" x2="300" y2="150" stroke="#3d5574" strokeWidth="1" /><text x="304" y="148" style={LABEL}>Small</text><text x="304" y="164" style={LABEL}>intestine</text>
        <line x1="150" y1="170" x2="100" y2="164" stroke="#3d5574" strokeWidth="1" /><text x="96" y="162" textAnchor="end" style={LABEL}>Large</text><text x="96" y="178" textAnchor="end" style={LABEL}>intestine</text>
        <line x1="210" y1="236" x2="300" y2="224" stroke="#3d5574" strokeWidth="1" /><text x="304" y="228" style={SMALL}>Rectum</text>
      </g>
    </Frame>
  );
}

/* ---------------------------------------------------------------- Respiratory system */
export function RespiratoryDiagram(props: Omit<P, 'title' | 'desc'> & Partial<Pick<P, 'title' | 'desc'>>) {
  const id = 'dg-lung';
  const tree = (side: 1 | -1) => {
    const x = 200 + side * 14;
    const s = side;
    return (
      <g fill="none" stroke="#2f6fb0" strokeLinecap="round">
        <path d={`M${x} 98 C${x + s * 20} 110 ${x + s * 40} 120 ${x + s * 56} 140`} strokeWidth="6" />
        <path d={`M${x + s * 30} 116 C${x + s * 44} 104 ${x + s * 60} 96 ${x + s * 72} 92`} strokeWidth="4" />
        <path d={`M${x + s * 44} 128 C${x + s * 54} 150 ${x + s * 60} 172 ${x + s * 58} 196`} strokeWidth="4" />
        <path d={`M${x + s * 56} 140 C${x + s * 74} 150 ${x + s * 86} 162 ${x + s * 94} 178`} strokeWidth="3" />
        <path d={`M${x + s * 60} 96 L${x + s * 74} 78 M${x + s * 72} 92 L${x + s * 90} 100 M${x + s * 58} 170 L${x + s * 74} 186 M${x + s * 52} 182 L${x + s * 40} 204 M${x + s * 86} 162 L${x + s * 100} 150 M${x + s * 90} 172 L${x + s * 92} 196`} strokeWidth="2" />
      </g>
    );
  };
  return (
    <Frame id={id} title={props.title ?? 'Diagram: the airways and lungs'} desc={props.desc ?? 'The windpipe splits into two main airways, one for each lung. These branch into smaller and smaller tubes. At the ends are tiny air sacs, shown enlarged in a circle, where oxygen passes into the blood.'} {...props}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2f7fc" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
        <radialGradient id={`${id}-lung`} cx=".5" cy=".4" r=".75"><stop offset="0" stopColor="#fbd2d4" /><stop offset="1" stopColor="#ee9ea6" /></radialGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id}-bg)`} />
      {/* lungs */}
      <path d="M186 74 C150 60 116 96 108 150 C102 196 116 226 150 226 C176 226 188 210 188 186 Z" fill={`url(#${id}-lung)`} stroke="#d97c86" strokeWidth="1.5" />
      <path d="M214 74 C250 60 284 96 292 150 C298 196 284 226 250 226 C224 226 212 210 212 186 Z" fill={`url(#${id}-lung)`} stroke="#d97c86" strokeWidth="1.5" />
      {/* windpipe with rings */}
      <rect x="192" y="16" width="16" height="84" rx="7" fill="#cfe3f6" stroke="#2f6fb0" strokeWidth="1.5" />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1="193" x2="207" y1={22 + i * 9} y2={22 + i * 9} stroke="#2f6fb0" strokeWidth="1.5" />)}
      {tree(-1)}
      {tree(1)}
      {/* air-sac inset */}
      <circle cx="338" cy="52" r="38" fill="#fff" stroke="#0e7f59" strokeWidth="2" />
      {[[324, 44], [342, 36], [352, 54], [334, 62], [318, 60], [350, 70]].map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="9" fill="#f6b3b8" stroke="#d26b77" strokeWidth="1" />)}
      <path d="M306 52 C316 50 322 48 330 50" fill="none" stroke="#2f6fb0" strokeWidth="3" />
      <line x1="304" y1="72" x2="276" y2="132" stroke="#0e7f59" strokeWidth="1" strokeDasharray="3 3" />
      {/* labels */}
      <line x1="190" y1="34" x2="110" y2="34" stroke="#3d5574" strokeWidth="1" /><text x="106" y="38" textAnchor="end" style={LABEL}>Windpipe</text>
      <line x1="170" y1="110" x2="70" y2="96" stroke="#3d5574" strokeWidth="1" /><text x="66" y="100" textAnchor="end" style={LABEL}>Airways</text>
      <line x1="120" y1="180" x2="70" y2="190" stroke="#3d5574" strokeWidth="1" /><text x="66" y="194" textAnchor="end" style={LABEL}>Lung</text>
      <text x="338" y="106" textAnchor="middle" style={SMALL}>Air sacs</text>
    </Frame>
  );
}

/* ---------------------------------------------------------------- Knee joint */
export function KneeJointDiagram(props: Omit<P, 'title' | 'desc'> & Partial<Pick<P, 'title' | 'desc'>>) {
  const id = 'dg-knee';
  const knee = (x: number, worn: boolean) => (
    <g>
      {/* thigh bone */}
      <path d={`M${x + 50} 10 L${x + 110} 10 L${x + 112} 70 C${x + 140} 80 ${x + 146} 108 ${x + 128} 118 C${x + 110} 112 ${x + 96} 112 ${x + 80} 118 C${x + 64} 112 ${x + 50} 112 ${x + 32} 118 C${x + 14} 108 ${x + 20} 80 ${x + 48} 70 Z`} fill={`url(#${id}-bone)`} stroke="#b8a27a" strokeWidth="1.5" />
      {/* shin bone */}
      <path d={`M${x + 30} ${worn ? 138 : 146} C${x + 50} ${worn ? 132 : 140} ${x + 110} ${worn ? 132 : 140} ${x + 130} ${worn ? 138 : 146} L${x + 124} 168 C${x + 112} 176 ${x + 110} 186 ${x + 110} 200 L${x + 110} 240 L${x + 52} 240 L${x + 52} 200 C${x + 52} 186 ${x + 48} 176 ${x + 36} 168 Z`} fill={`url(#${id}-bone)`} stroke="#b8a27a" strokeWidth="1.5" />
      {/* cartilage */}
      {worn ? (
        <g>
          <path d={`M${x + 34} 118 C${x + 50} 112 ${x + 62} 116 ${x + 70} 118`} fill="none" stroke="#8fc6e8" strokeWidth="3" />
          <path d={`M${x + 96} 118 C${x + 110} 113 ${x + 120} 114 ${x + 126} 117`} fill="none" stroke="#8fc6e8" strokeWidth="2" />
          <path d={`M${x + 40} 136 C${x + 60} 132 ${x + 80} 134 ${x + 90} 134`} fill="none" stroke="#8fc6e8" strokeWidth="2.5" />
          <path d={`M${x + 128} 138 l8 -6 l-2 10 Z M${x + 30} 138 l-8 -6 l2 10 Z`} fill="#d9c49a" stroke="#b8a27a" />
        </g>
      ) : (
        <g>
          <path d={`M${x + 30} 116 C${x + 50} 108 ${x + 64} 112 ${x + 80} 117 C${x + 96} 112 ${x + 112} 108 ${x + 130} 116 L${x + 130} 123 C${x + 112} 116 ${x + 96} 120 ${x + 80} 124 C${x + 64} 120 ${x + 50} 116 ${x + 30} 123 Z`} fill="#bfe1f5" stroke="#6cb2dc" strokeWidth="1" />
          <path d={`M${x + 32} 146 C${x + 50} 139 ${x + 110} 139 ${x + 128} 146 L${x + 128} 139 C${x + 110} 132 ${x + 50} 132 ${x + 32} 139 Z`} fill="#bfe1f5" stroke="#6cb2dc" strokeWidth="1" />
        </g>
      )}
    </g>
  );
  return (
    <Frame id={id} title={props.title ?? 'Diagram: a healthy knee and a knee with worn cartilage'} desc={props.desc ?? 'Two knee joints seen from the front. In the healthy knee, smooth cartilage covers the ends of the thigh bone and shin bone, with a clear gap between them. In the worn knee, the cartilage is thin and patchy, the gap is narrower, and small bony spurs have formed at the edges, as in osteoarthritis.'} {...props}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f7f2" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
        <linearGradient id={`${id}-bone`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#efe2c4" /><stop offset=".5" stopColor="#fbf4e3" /><stop offset="1" stopColor="#e8d8b4" /></linearGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id}-bg)`} />
      {knee(14, false)}
      {knee(226, true)}
      <rect x="58" y="6" width="72" height="20" rx="10" fill="#ffffff" stroke="#cfe3d8" />
      <text x="94" y="20" textAnchor="middle" style={HEAD}>HEALTHY</text>
      <rect x="276" y="6" width="60" height="20" rx="10" fill="#ffffff" stroke="#cfe3d8" />
      <text x="306" y="20" textAnchor="middle" style={HEAD}>WORN</text>
      <line x1="146" y1="60" x2="200" y2="60" stroke="#3d5574" /><text x="200" y="56" textAnchor="middle" style={SMALL}>Thigh bone</text>
      <line x1="146" y1="200" x2="200" y2="200" stroke="#3d5574" /><text x="200" y="196" textAnchor="middle" style={SMALL}>Shin bone</text>
      <line x1="146" y1="128" x2="196" y2="128" stroke="#3d5574" /><text x="200" y="124" textAnchor="middle" style={SMALL}>Cartilage</text>
      <line x1="260" y1="140" x2="206" y2="150" stroke="#3d5574" /><text x="200" y="164" textAnchor="middle" style={SMALL}>Narrow gap</text>
    </Frame>
  );
}

/* ---------------------------------------------------------------- Kidney and urinary system */
export function KidneyDiagram(props: Omit<P, 'title' | 'desc'> & Partial<Pick<P, 'title' | 'desc'>>) {
  const id = 'dg-kid';
  return (
    <Frame id={id} title={props.title ?? 'Diagram: kidney, ureter and bladder with kidney stones'} desc={props.desc ?? 'A kidney cut in half shows its outer layer, inner cone-shaped sections and the central collecting area. A small stone sits in the collecting area and another in the ureter, the tube that carries urine down to the bladder.'} {...props}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6f3fb" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
        <radialGradient id={`${id}-k`} cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#c45a4c" /><stop offset="1" stopColor="#8e3329" /></radialGradient>
        <radialGradient id={`${id}-bl`} cx=".5" cy=".4" r=".7"><stop offset="0" stopColor="#fbe1c4" /><stop offset="1" stopColor="#f0c08e" /></radialGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id}-bg)`} />
      {/* kidney outline */}
      <path d="M150 20 C196 14 224 50 214 86 C208 104 196 106 196 118 C196 130 210 136 212 156 C216 196 178 222 146 214 C108 206 94 168 96 120 C98 70 114 26 150 20 Z" fill={`url(#${id}-k)`} />
      {/* cortex inner */}
      <path d="M150 36 C186 32 204 58 198 84 C194 98 182 104 182 118 C182 132 196 140 196 158 C198 188 172 204 148 198 C120 192 110 164 112 120 C114 78 124 40 150 36 Z" fill="#d97b6c" />
      {/* pyramids */}
      {[[132, 62, -30], [124, 102, -10], [124, 142, 10], [136, 178, 30]].map(([cx, cy, r]) => (
        <path key={cx * cy} d="M0 -14 L22 0 L0 14 Z" transform={`translate(${cx} ${cy}) rotate(${r})`} fill="#a9433a" />
      ))}
      {/* renal pelvis */}
      <path d="M160 92 C176 96 186 106 188 120 C186 134 176 142 160 146 C168 132 170 108 160 92 Z" fill="#f1d0a8" stroke="#d6a979" />
      <ellipse cx="174" cy="120" rx="7" ry="6" fill="#efe7d0" stroke="#8c7a52" strokeWidth="1.5" />
      {/* ureter */}
      <path d="M186 124 C214 132 230 150 240 176 C248 194 256 200 268 204" fill="none" stroke="#e9b98c" strokeWidth="7" strokeLinecap="round" />
      <circle cx="238" cy="172" r="6" fill="#efe7d0" stroke="#8c7a52" strokeWidth="1.5" />
      {/* bladder */}
      <path d="M266 186 C290 170 336 176 344 200 C350 224 326 240 302 240 C276 240 258 222 266 186 Z" fill={`url(#${id}-bl)`} stroke="#d6a979" strokeWidth="1.5" />
      {/* labels */}
      <line x1="104" y1="70" x2="64" y2="56" stroke="#3d5574" /><text x="60" y="60" textAnchor="end" style={LABEL}>Kidney</text>
      <line x1="172" y1="126" x2="120" y2="236" stroke="#3d5574" /><text x="22" y="240" style={SMALL}>Stone in kidney</text>
      <line x1="244" y1="168" x2="284" y2="130" stroke="#3d5574" /><text x="288" y="128" style={SMALL}>Stone in ureter</text>
      <line x1="226" y1="150" x2="284" y2="96" stroke="#3d5574" /><text x="288" y="94" style={LABEL}>Ureter</text>
      <line x1="344" y1="210" x2="364" y2="210" stroke="#3d5574" /><text x="352" y="234" style={LABEL}>Bladder</text>
    </Frame>
  );
}
