import type { SymptomId } from '../data/symptoms';

/** Illustrazioni vettoriali originali per le schede sintomi (viewBox 100×100) */

const INK = '#2B2340';
const SKIN = '#FFD9B8';
const SKIN_DARK = '#F5B98F';
const BLUSH = '#FF8A8A';

function Sparkle({ x, y, s = 1, color = '#fff' }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0-6C.8-1.6 1.6-.8 6 0 1.6.8.8 1.6 0 6-.8 1.6-1.6.8-6 0-1.6-.8-.8-1.6 0-6z"
      fill={color}
    />
  );
}

function Febbre() {
  return (
    <>
      <Sparkle x={18} y={22} s={1.1} />
      <Sparkle x={84} y={60} s={0.8} />
      <path d="M14 50c3-3 3-6 0-9M22 54c3-3 3-6 0-9" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".75" />
      {/* termometro */}
      <rect x="35" y="8" width="30" height="64" rx="15" fill="#fff" />
      <circle cx="50" cy="76" r="18" fill="#fff" />
      <rect x="45" y="40" width="10" height="36" rx="5" fill="#FF4F5E" />
      <circle cx="50" cy="76" r="12" fill="#FF4F5E" />
      <ellipse cx="45.5" cy="72" rx="3" ry="4" fill="#fff" opacity=".55" />
      <path d="M59 44h3M59 51h3M59 58h3" stroke="#C7D2E0" strokeWidth="2.4" strokeLinecap="round" />
      {/* faccina */}
      <circle cx="44" cy="23" r="2.6" fill={INK} />
      <circle cx="56" cy="23" r="2.6" fill={INK} />
      <path d="M45.5 29q4.5 3.8 9 0" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <ellipse cx="40" cy="28.5" rx="3" ry="2" fill={BLUSH} opacity=".7" />
      <ellipse cx="60" cy="28.5" rx="3" ry="2" fill={BLUSH} opacity=".7" />
      {/* goccia di sudore */}
      <path d="M76 14c3.5 5 5.5 8 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.5 2-5.5 5.5-10.5z" fill="#BDF3FF" />
    </>
  );
}

function Testa() {
  return (
    <>
      <Sparkle x={14} y={20} s={0.9} />
      <circle cx="21" cy="57" r="8.5" fill={SKIN} />
      <circle cx="79" cy="57" r="8.5" fill={SKIN} />
      <circle cx="21" cy="57" r="4" fill={SKIN_DARK} />
      <circle cx="79" cy="57" r="4" fill={SKIN_DARK} />
      <circle cx="50" cy="55" r="30" fill={SKIN} />
      {/* ciuffo */}
      <path d="M38 30c2-10 14-14 22-8 5 4 3 11-3 10-4-1-4-6 0-7" fill="none" stroke="#8B5A3C" strokeWidth="5" strokeLinecap="round" />
      {/* cerotto */}
      <g transform="rotate(-25 36 38)">
        <rect x="26" y="34" width="20" height="8" rx="4" fill="#FFE7A8" />
        <rect x="33" y="34" width="6" height="8" fill="#FFD36B" />
      </g>
      {/* occhi preoccupati */}
      <path d="M37 47l7 2M63 47l-7 2" stroke="#8B5A3C" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="41" cy="55" r="3.2" fill={INK} />
      <circle cx="59" cy="55" r="3.2" fill={INK} />
      <ellipse cx="50" cy="69" rx="4" ry="3.3" fill="#C2384B" />
      <ellipse cx="35" cy="64" rx="4.5" ry="2.8" fill={BLUSH} opacity=".6" />
      <ellipse cx="65" cy="64" rx="4.5" ry="2.8" fill={BLUSH} opacity=".6" />
      {/* "ahi" all'orecchio */}
      <path d="M89 47l5-5M91 57h7M89 67l5 5" stroke="#FFE45C" strokeWidth="3.4" strokeLinecap="round" />
    </>
  );
}

function Respiro() {
  return (
    <>
      <Sparkle x={86} y={78} s={0.9} />
      {/* trachea */}
      <rect x="46.5" y="8" width="7" height="30" rx="3.5" fill="#fff" />
      <path d="M50 36l-9 9M50 36l9 9" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      {/* polmoni */}
      <path d="M44 34c-9-4-22 6-24 26-2 16 8 22 18 18 6-3 7-10 7-18z" fill="#FF8FAB" />
      <path d="M56 34c9-4 22 6 24 26 2 16-8 22-18 18-6-3-7-10-7-18z" fill="#FF8FAB" />
      <path d="M28 48c3-4 7-6 10-6" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".5" fill="none" />
      <path d="M41 45l-7 8M59 45l7 8" stroke="#E86C8C" strokeWidth="2.6" strokeLinecap="round" />
      {/* faccine */}
      <circle cx="29" cy="62" r="2.4" fill={INK} />
      <circle cx="38" cy="62" r="2.4" fill={INK} />
      <path d="M30.5 67q3 2.5 6 0" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="62" cy="62" r="2.4" fill={INK} />
      <circle cx="71" cy="62" r="2.4" fill={INK} />
      <ellipse cx="66.5" cy="68" rx="2.6" ry="2.2" fill="#C2384B" />
      {/* nuvoletta tosse */}
      <g fill="#fff">
        <circle cx="80" cy="24" r="7" />
        <circle cx="89" cy="20" r="6" />
        <circle cx="90" cy="29" r="5.5" />
        <circle cx="74" cy="30" r="4.5" />
      </g>
    </>
  );
}

function Pancia() {
  return (
    <>
      <text x="12" y="32" fontSize="22" fontWeight="900" fill="#fff" fontFamily="Nunito, system-ui, sans-serif">?</text>
      <text x="80" y="22" fontSize="16" fontWeight="900" fill="#fff" opacity=".85" fontFamily="Nunito, system-ui, sans-serif">?</text>
      {/* stomaco */}
      <path
        d="M33 8h11c0 10 2 16 10 16 18 0 32 14 30 34-2 20-20 30-38 26-14-3-22-14-16-24 4-7 4-14 3-22-1-8 0-20 0-30z"
        fill="#FF9EB1"
      />
      <path d="M33 8h11" stroke="#E8748E" strokeWidth="3" strokeLinecap="round" />
      <path d="M71 40c4 4 6 9 5 14" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" fill="none" opacity=".55" />
      <circle cx="51" cy="54" r="3" fill={INK} />
      <circle cx="64" cy="54" r="3" fill={INK} />
      <path d="M52.5 61.5q5 4 10 0" stroke={INK} strokeWidth="2.3" strokeLinecap="round" fill="none" />
      <ellipse cx="46" cy="61" rx="4" ry="2.5" fill={BLUSH} opacity=".75" />
      <ellipse cx="70" cy="61" rx="4" ry="2.5" fill={BLUSH} opacity=".75" />
      {/* braccini */}
      <path d="M30 66c-6 0-9-4-10-8M84 62c5 2 8 0 10-4" stroke="#FF9EB1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    </>
  );
}

function Pelle() {
  return (
    <>
      <Sparkle x={86} y={18} s={1} />
      <Sparkle x={14} y={84} s={0.7} />
      <circle cx="44" cy="46" r="32" fill={SKIN} />
      <path d="M22 36c3-8 10-13 18-14" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity=".6" />
      <g fill="#FF5C6C">
        <circle cx="33" cy="42" r="4.2" />
        <circle cx="48" cy="33" r="3.2" />
        <circle cx="28" cy="58" r="3.4" />
        <circle cx="44" cy="52" r="2.6" />
        <circle cx="57" cy="47" r="3.6" />
        <circle cx="40" cy="66" r="3" />
      </g>
      {/* lente */}
      <path d="M74 74l14 14" stroke="#5B3E96" strokeWidth="9" strokeLinecap="round" />
      <circle cx="63" cy="63" r="17" fill="#fff" fillOpacity=".35" stroke="#fff" strokeWidth="6" />
      <circle cx="63" cy="63" r="5" fill="#FF5C6C" />
      <path d="M55 56a10 10 0 0 1 6-4" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
    </>
  );
}

function Pianto() {
  return (
    <>
      <path d="M82 18a10 10 0 0 1 4 12M88 12a17 17 0 0 1 6 20" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M18 18a10 10 0 0 0-4 12" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity=".7" />
      <circle cx="20" cy="56" r="7.5" fill={SKIN} />
      <circle cx="80" cy="56" r="7.5" fill={SKIN} />
      <circle cx="50" cy="55" r="30" fill={SKIN} />
      <path d="M44 27c-1-7 6-11 11-7 3 3 0 7-3 5" fill="none" stroke="#8B5A3C" strokeWidth="5" strokeLinecap="round" />
      {/* occhi strizzati */}
      <path d="M33 47l8 4-8 4M67 47l-8 4 8 4" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* lacrime */}
      <path d="M30 58c2.5 4 4 6.5 4 8.5a4 4 0 0 1-8 0c0-2 1.5-4.5 4-8.5zM70 58c2.5 4 4 6.5 4 8.5a4 4 0 0 1-8 0c0-2 1.5-4.5 4-8.5z" fill="#7FD8FF" />
      {/* bocca */}
      <path d="M40 66c0-5 4-7 10-7s10 2 10 7-4 10-10 10-10-5-10-10z" fill="#C2384B" />
      <ellipse cx="50" cy="72" rx="5.5" ry="2.8" fill="#FF8A9A" />
      <ellipse cx="38" cy="64" rx="4" ry="2.4" fill={BLUSH} opacity=".55" />
      <ellipse cx="62" cy="64" rx="4" ry="2.4" fill={BLUSH} opacity=".55" />
    </>
  );
}

/* ---------------------------------------------------------------- */
/* Nuove illustrazioni (schede basate sui protocolli pediatrici ospedalieri)          */
/* ---------------------------------------------------------------- */
const FONT = 'Nunito, system-ui, sans-serif';
const RED = '#FF4F5E';

function FebbreLunga() {
  return (
    <>
      <Sparkle x={88} y={88} s={0.8} />
      {/* calendario */}
      <rect x="8" y="20" width="60" height="64" rx="10" fill="#fff" />
      <path d="M8 30a10 10 0 0 1 10-10h40a10 10 0 0 1 10 10v7H8z" fill={RED} />
      <rect x="21" y="13" width="6" height="14" rx="3" fill={INK} />
      <rect x="49" y="13" width="6" height="14" rx="3" fill={INK} />
      <text x="38" y="75" textAnchor="middle" fontSize="34" fontWeight="900" fill={INK} fontFamily={FONT}>
        5
      </text>
      {/* termometro */}
      <rect x="72" y="20" width="18" height="52" rx="9" fill="#fff" />
      <circle cx="81" cy="74" r="12" fill="#fff" />
      <rect x="77.5" y="38" width="7" height="36" rx="3.5" fill={RED} />
      <circle cx="81" cy="74" r="7.5" fill={RED} />
    </>
  );
}

function Convulsione() {
  return (
    <>
      <path d="M10 36l6 6-6 6 6 6-6 6" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M90 36l-6 6 6 6-6 6 6 6" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* cronometro */}
      <rect x="43" y="9" width="14" height="9" rx="3" fill="#fff" />
      <rect x="47" y="16" width="6" height="9" fill="#fff" />
      <path d="M69 33l5-5" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <circle cx="50" cy="56" r="30" fill="#fff" />
      <circle cx="50" cy="56" r="23" fill="#E9F7FA" />
      <path d="M50 36v5M50 71v5M30 56h5M65 56h5" stroke="#9DB0C6" strokeWidth="3" strokeLinecap="round" />
      <path d="M50 56V42" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M50 56l11 7" stroke={RED} strokeWidth="4" strokeLinecap="round" />
      <circle cx="50" cy="56" r="4" fill={INK} />
    </>
  );
}

function Orecchio() {
  return (
    <>
      <Sparkle x={86} y={84} s={0.8} />
      <path d="M12 38l9 4M10 52h10M12 66l9-4" stroke="#FFE45C" strokeWidth="3.6" strokeLinecap="round" />
      <path
        d="M52 10c19 0 34 14 34 33 0 13-7 20-13 26-5 5-6 9-8 14-3 8-10 12-17 11-8-1-12-8-10-15 1-4 4-7 6-10 2-3 1-6-2-9-5-5-10-11-10-21 0-17 9-29 20-29z"
        fill={SKIN}
      />
      <path d="M50 34c2-8 10-12 17-9 7 3 9 11 6 18-2 5-7 8-10 11-3 3-4 7-4 11" stroke={SKIN_DARK} strokeWidth="5" strokeLinecap="round" fill="none" />
      <ellipse cx="53" cy="50" rx="5" ry="6" fill="#E0956A" />
    </>
  );
}

function Gola() {
  return (
    <>
      <Sparkle x={14} y={18} s={0.9} />
      <circle cx="50" cy="43" r="29" fill={SKIN} />
      <path d="M41 17c0-7 8-10 13-6 3 3 0 7-3 5" fill="none" stroke="#8B5A3C" strokeWidth="5" strokeLinecap="round" />
      {/* occhi sofferenti */}
      <path d="M34 35l7 3M66 35l-7 3" stroke="#8B5A3C" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="40" cy="42" r="3" fill={INK} />
      <circle cx="60" cy="42" r="3" fill={INK} />
      {/* bocca aperta */}
      <ellipse cx="50" cy="57" rx="9" ry="8" fill="#C2384B" />
      <path d="M50 49.5v5" stroke="#FF8A9A" strokeWidth="3.4" strokeLinecap="round" />
      <ellipse cx="50" cy="62" rx="5" ry="2.4" fill="#FF8A9A" />
      {/* sciarpa */}
      <rect x="20" y="69" width="60" height="15" rx="7.5" fill="#fff" />
      <path d="M34 69v15M48 69v15M62 69v15" stroke={RED} strokeWidth="4" />
      <path d="M62 80h12v14a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3z" fill="#fff" />
      <path d="M62 88h12" stroke={RED} strokeWidth="4" />
    </>
  );
}

function Germe({ x, y, r }: { x: number; y: number; r: number }) {
  const spikes = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
    const rad = (a * Math.PI) / 180;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    return `M${x + c * r} ${y + s * r}L${x + c * (r + 4)} ${y + s * (r + 4)}`;
  });
  return (
    <g>
      <path d={spikes.join('')} stroke="#4CAF50" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx={x} cy={y} r={r} fill="#7ED957" />
      <circle cx={x - r / 3} cy={y - r / 4} r={r / 4.5} fill={INK} />
      <circle cx={x + r / 3} cy={y - r / 4} r={r / 4.5} fill={INK} />
    </g>
  );
}

function Bronchiolite() {
  return (
    <>
      <Germe x={80} y={20} r={8} />
      <Germe x={17} y={27} r={6} />
      {/* bimbo con il ciuccio */}
      <circle cx="50" cy="58" r="30" fill={SKIN} />
      <path d="M46 30c-2-7 5-11 10-8 3 2 1 7-3 5" fill="none" stroke="#8B5A3C" strokeWidth="5" strokeLinecap="round" />
      <path d="M35 52q4.5 4 9 0M56 52q4.5 4 9 0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <ellipse cx="34" cy="64" rx="4.5" ry="2.6" fill={BLUSH} opacity=".6" />
      <ellipse cx="66" cy="64" rx="4.5" ry="2.6" fill={BLUSH} opacity=".6" />
      <ellipse cx="50" cy="71" rx="11" ry="7" fill="#8FD3FF" />
      <circle cx="50" cy="71" r="4.5" fill="#fff" />
      <circle cx="50" cy="71" r="2" fill="#8FD3FF" />
    </>
  );
}

function Laringite() {
  return (
    <>
      <Sparkle x={84} y={16} s={0.9} />
      <Sparkle x={66} y={34} s={0.6} />
      {/* luna */}
      <path d="M31.9 12.1A22 22 0 1 0 52.3 46.2A20 20 0 0 1 31.9 12.1z" fill="#FFF3C4" />
      {/* fumetto */}
      <path d="M44 52h40a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H64l-10 9v-9H44a8 8 0 0 1-8-8V60a8 8 0 0 1 8-8z" fill="#fff" />
      <text x="64" y="74.5" textAnchor="middle" fontSize="18" fontWeight="900" fill={INK} fontFamily={FONT}>
        bau!
      </text>
    </>
  );
}

function Asma() {
  return (
    <>
      <Sparkle x={18} y={22} s={0.9} />
      <Sparkle x={84} y={86} s={0.7} />
      {/* distanziatore */}
      <rect x="24" y="38" width="48" height="28" rx="14" fill="#fff" />
      <rect x="30" y="44" width="36" height="16" rx="8" fill="#E3F4FF" />
      <g fill="#fff">
        <circle cx="40" cy="52" r="3" />
        <circle cx="50" cy="49" r="2.4" />
        <circle cx="58" cy="54" r="2.8" />
      </g>
      {/* mascherina */}
      <path d="M24 42c-6-2-14 2-14 10s8 12 14 10z" fill="#8FD3FF" />
      {/* spray */}
      <rect x="69" y="46" width="12" height="12" rx="3" fill="#5B3E96" />
      <rect x="74" y="20" width="16" height="38" rx="6" fill="#5B3E96" />
      <rect x="77" y="13" width="10" height="9" rx="3" fill="#8B6CC4" />
    </>
  );
}

function Stipsi() {
  return (
    <>
      <Sparkle x={18} y={20} s={0.9} />
      <Sparkle x={84} y={18} s={0.7} />
      {/* vasino */}
      <path d="M82 54c9 0 11 10 5 15" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M18 48h64l-7 30a10 10 0 0 1-10 8H35a10 10 0 0 1-10-8z" fill="#fff" />
      <ellipse cx="50" cy="48" rx="34" ry="10" fill="#fff" />
      <ellipse cx="50" cy="48" rx="24" ry="5.5" fill="#E3E8F0" />
      <circle cx="42" cy="65" r="2.6" fill={INK} />
      <circle cx="58" cy="65" r="2.6" fill={INK} />
      <path d="M45 72q5 3.5 10 0" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <ellipse cx="36" cy="71" rx="3.5" ry="2.2" fill={BLUSH} opacity=".7" />
      <ellipse cx="64" cy="71" rx="3.5" ry="2.2" fill={BLUSH} opacity=".7" />
    </>
  );
}

function Pipi() {
  return (
    <>
      <Sparkle x={14} y={22} s={0.9} />
      <Sparkle x={86} y={86} s={0.7} />
      <path d="M80 8c5 7 8 11.5 8 15a8 8 0 0 1-16 0c0-3.5 3-8 8-15z" fill="#FFE27A" />
      {/* barattolo sterile */}
      <rect x="22" y="22" width="48" height="14" rx="5" fill={RED} />
      <path d="M26 36h40v46a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8z" fill="#fff" />
      <path d="M26 62c7-3 13 3 20 0s13-3 20 0v20a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8z" fill="#FFE27A" />
      <rect x="32" y="42" width="28" height="12" rx="3" fill="#E3E8F0" />
      <path d="M37 48h14" stroke="#9DB0C6" strokeWidth="2.6" strokeLinecap="round" />
    </>
  );
}

function Macchie() {
  return (
    <>
      <Sparkle x={14} y={18} s={0.9} />
      <circle cx="44" cy="54" r="32" fill={SKIN} />
      <path d="M22 44c3-8 10-13 18-14" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity=".6" />
      <g fill="#A61E4D">
        <circle cx="30" cy="50" r="3" />
        <circle cx="42" cy="44" r="2.4" />
        <circle cx="26" cy="64" r="2.6" />
        <circle cx="40" cy="58" r="3.2" />
        <circle cx="36" cy="74" r="2.2" />
        <circle cx="62" cy="40" r="2.6" />
        <circle cx="66" cy="56" r="3" />
        <circle cx="58" cy="66" r="2.4" />
      </g>
      {/* bicchiere premuto sulla pelle */}
      <path d="M52 16h36l-5 56H57z" fill="#fff" fillOpacity=".3" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
      <path d="M60 24l3 38" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    </>
  );
}

function Allergia() {
  return (
    <>
      <Sparkle x={14} y={22} s={0.9} />
      {/* arachide */}
      <g transform="rotate(-30 40 62)">
        <path
          d="M40 36c10 0 16 7 16 14 0 5-3 7-3 12s3 7 3 12c0 7-6 14-16 14s-16-7-16-14c0-5 3-7 3-12s-3-7-3-12c0-7 6-14 16-14z"
          fill="#F2C27B"
        />
        <g fill="#D99A4E">
          <circle cx="34" cy="46" r="1.8" />
          <circle cx="44" cy="50" r="1.8" />
          <circle cx="38" cy="56" r="1.6" />
          <circle cx="36" cy="72" r="1.8" />
          <circle cx="45" cy="78" r="1.8" />
          <circle cx="40" cy="83" r="1.6" />
        </g>
      </g>
      {/* ape */}
      <ellipse cx="74" cy="21" rx="8" ry="6" fill="#fff" opacity=".92" transform="rotate(-20 74 21)" />
      <ellipse cx="85" cy="21" rx="7" ry="5" fill="#fff" opacity=".92" transform="rotate(20 85 21)" />
      <ellipse cx="78" cy="34" rx="13" ry="9.5" fill="#FFD43B" />
      <path d="M74 25.5v17M81 25v18" stroke={INK} strokeWidth="3.6" />
      <circle cx="88" cy="32" r="2" fill={INK} />
      <path d="M65 35l-5 1" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </>
  );
}

function Soffocamento() {
  return (
    <>
      <path d="M50 10L90 80H10z" fill="#fff" stroke="#fff" strokeWidth="8" strokeLinejoin="round" />
      {/* acino d'uva */}
      <path d="M50 43c0-5 2-8 6-10" stroke="#3E8E3E" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M56 33c4-1 7 1 8 4-4 1-7 0-8-4z" fill="#5CC96B" />
      <circle cx="50" cy="57" r="14" fill="#8E4FD1" />
      <ellipse cx="45" cy="52" rx="4" ry="3" fill="#fff" opacity=".45" />
      {/* mattoncino */}
      <rect x="69" y="69" width="7" height="6" rx="2" fill="#FFE45C" />
      <rect x="83" y="69" width="7" height="6" rx="2" fill="#FFE45C" />
      <rect x="66" y="73" width="27" height="16" rx="3" fill="#FFE45C" />
    </>
  );
}

function Intossicazione() {
  return (
    <>
      <Sparkle x={14} y={24} s={0.9} />
      <path d="M85 28c3 4.5 4.5 7 4.5 9a4.5 4.5 0 0 1-9 0c0-2 1.5-4.5 4.5-9z" fill="#BDF3FF" />
      {/* flacone */}
      <rect x="42" y="8" width="16" height="11" rx="3" fill={INK} />
      <path d="M40 18h20v8c10 4 16 12 16 22v34a10 10 0 0 1-10 10H34a10 10 0 0 1-10-10V48c0-10 6-18 16-22z" fill="#fff" />
      {/* simbolo di pericolo */}
      <rect x="36" y="47" width="28" height="28" rx="4" transform="rotate(45 50 61)" fill="#fff" stroke={RED} strokeWidth="4" />
      <path d="M50 52v11" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <circle cx="50" cy="70" r="3" fill={INK} />
    </>
  );
}

function Ustioni() {
  return (
    <>
      <Sparkle x={14} y={18} s={0.9} />
      {/* fiamma */}
      <path d="M40 12c4 12 18 18 18 38a20 20 0 0 1-40 0c0-9 5-15 9-19 1 6 4 9 7 10-2-11 2-21 6-29z" fill="#FFD43B" />
      <path d="M38 42c3 6 10 9 10 16a10 10 0 0 1-20 0c0-6 4-9 6-12 1 3 2 5 4 6-1-4-1-6 0-10z" fill="#FFF3C4" />
      {/* acqua fresca */}
      <path d="M75 38c7 10 11 16 11 21a11 11 0 0 1-22 0c0-5 4-11 11-21z" fill="#BDF3FF" />
      <path d="M70 58a6 6 0 0 0 4 6" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M64 80h22M69 87h12" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" opacity=".8" />
    </>
  );
}

function Svenimento() {
  return (
    <>
      <Sparkle x={18} y={22} s={1} color="#FFE45C" />
      <Sparkle x={82} y={18} s={0.9} color="#FFE45C" />
      <Sparkle x={52} y={10} s={0.7} color="#FFE45C" />
      <circle cx="50" cy="58" r="30" fill={SKIN} />
      <path d="M44 31c-1-7 6-11 11-7 3 3 0 7-3 5" fill="none" stroke="#8B5A3C" strokeWidth="5" strokeLinecap="round" />
      {/* occhi a spirale */}
      <path
        d="M40 54a1.5 1.5 0 0 1 3 0a3 3 0 0 1-6 0a4.5 4.5 0 0 1 9 0a6 6 0 0 1-12 0M60 54a1.5 1.5 0 0 1 3 0a3 3 0 0 1-6 0a4.5 4.5 0 0 1 9 0a6 6 0 0 1-12 0"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="50" cy="72" rx="4" ry="5" fill="#C2384B" />
      <ellipse cx="33" cy="68" rx="4" ry="2.4" fill={BLUSH} opacity=".55" />
      <ellipse cx="67" cy="68" rx="4" ry="2.4" fill={BLUSH} opacity=".55" />
    </>
  );
}

function Favismo() {
  return (
    <>
      <g transform="rotate(-35 50 52)">
        <path d="M20 52c0-9 9-14 30-14s30 5 30 14-9 14-30 14-30-5-30-14z" fill="#B5F09A" />
        <g fill="#5DB84A">
          <ellipse cx="35" cy="52" rx="7" ry="6.5" />
          <ellipse cx="50" cy="52" rx="7" ry="6.5" />
          <ellipse cx="65" cy="52" rx="7" ry="6.5" />
        </g>
        <path d="M80 52c3 0 6-2 6-5" stroke="#5DB84A" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      {/* divieto */}
      <circle cx="50" cy="52" r="36" fill="none" stroke={RED} strokeWidth="7" />
      <path d="M25 27l50 50" stroke={RED} strokeWidth="7" strokeLinecap="round" />
    </>
  );
}

const ART: Record<SymptomId, () => JSX.Element> = {
  febbre: Febbre,
  'febbre-lunga': FebbreLunga,
  convulsione: Convulsione,
  orecchio: Orecchio,
  gola: Gola,
  respiro: Respiro,
  bronchiolite: Bronchiolite,
  laringite: Laringite,
  asma: Asma,
  pancia: Pancia,
  stipsi: Stipsi,
  pipi: Pipi,
  pelle: Pelle,
  macchie: Macchie,
  allergia: Allergia,
  testa: Testa,
  soffocamento: Soffocamento,
  intossicazione: Intossicazione,
  ustioni: Ustioni,
  pianto: Pianto,
  svenimento: Svenimento,
  favismo: Favismo,
};

export function SymptomArt({ id, size = 84, className }: { id: SymptomId; size?: number; className?: string }) {
  const Art = ART[id];
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}
