import type { SymptomId } from '../data/symptoms';

/** Illustrazioni vettoriali originali per i 6 tasselli sintomi (viewBox 100×100) */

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

const ART: Record<SymptomId, () => JSX.Element> = {
  febbre: Febbre,
  testa: Testa,
  respiro: Respiro,
  pancia: Pancia,
  pelle: Pelle,
  pianto: Pianto,
};

export function SymptomArt({ id, size = 84, className }: { id: SymptomId; size?: number; className?: string }) {
  const Art = ART[id];
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}
