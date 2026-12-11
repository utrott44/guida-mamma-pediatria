import { useMemo, type CSSProperties } from 'react';
import { PERCENTILES, type ChartPoint, type CurveDef } from '../lib/growth';

/* Geometria (unità viewBox) */
const W = 360;
const H = 310;
const PAD = { l: 38, r: 34, t: 16, b: 38 };

const BAND_COLORS = ['#FFE3BA', '#CDF3EE', '#C9EEF7', '#E9DDF8'];
export const BAND_LEGEND = [
  { label: '3°–15°', color: BAND_COLORS[0] },
  { label: '15°–50°', color: BAND_COLORS[1] },
  { label: '50°–85°', color: BAND_COLORS[2] },
  { label: '85°–97°', color: BAND_COLORS[3] },
];

const nf = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 1, minimumFractionDigits: 1 });

/** Curva morbida (Catmull-Rom → Bézier) */
function smooth(pts: [number, number][], move = true): string {
  let d = `${move ? 'M' : 'L'}${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

function niceStep(span: number) {
  const raw = span / 7;
  for (const s of [0.5, 1, 2, 2.5, 5, 10, 20]) if (s >= raw) return s;
  return 20;
}

interface Props {
  def: CurveDef;
  points: ChartPoint[];
  accent: string;
  ariaLabel: string;
}

export function GrowthChart({ def, points, accent, ariaLabel }: Props) {
  const geo = useMemo(() => {
    let lo = Infinity;
    let hi = -Infinity;
    for (const seg of def.segments) for (const r of seg.rows) { lo = Math.min(lo, r[0]); hi = Math.max(hi, r[4]); }
    for (const p of points) { lo = Math.min(lo, p.y); hi = Math.max(hi, p.y); }
    const step = niceStep(hi - lo);
    const yMin = Math.floor((lo - step * 0.3) / step) * step;
    const yMax = Math.ceil((hi + step * 0.3) / step) * step;
    const x = (v: number) => PAD.l + ((v - def.xMin) / (def.xMax - def.xMin)) * (W - PAD.l - PAD.r);
    const y = (v: number) => PAD.t + (1 - (v - yMin) / (yMax - yMin)) * (H - PAD.t - PAD.b);
    const yTicks: number[] = [];
    for (let v = yMin; v <= yMax + 1e-9; v += step) yTicks.push(Math.round(v * 10) / 10);
    // al massimo ~8 etichette
    const every = Math.ceil(yTicks.length / 8);

    const segs = def.segments.map((seg) => {
      const curves = PERCENTILES.map((_, k) => seg.xs.map((xv, i) => [x(xv), y(seg.rows[i][k])] as [number, number]));
      const bands = [0, 1, 2, 3].map((k) => `${smooth(curves[k + 1])} ${smooth([...curves[k]].reverse(), false)} Z`);
      return { curves, bands, label: seg.label, x0: x(seg.xs[0]), x1: x(seg.xs[seg.xs.length - 1]) };
    });
    return { x, y, yTicks, every, segs };
  }, [def, points]);

  const { x, y, yTicks, every, segs } = geo;
  const last = points[points.length - 1];
  const traj = points.map((p) => `${x(p.x).toFixed(1)},${y(p.y).toFixed(1)}`).join(' ');
  const lastSeg = segs[segs.length - 1];
  const tipW = 76;
  const tip = last && {
    x: Math.min(Math.max(x(last.x), PAD.l + tipW / 2), W - PAD.r - tipW / 2),
    y: y(last.y) > PAD.t + 46 ? y(last.y) - 28 : y(last.y) + 28,
  };
  const xLabelEvery = def.xTicks.length > 12 ? 2 : 1;

  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel}>
      {/* griglia */}
      {yTicks.map((v, i) => (
        <g key={`y${v}`}>
          <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="chart__grid" />
          {i % every === 0 && (
            <text x={PAD.l - 6} y={y(v) + 4} className="chart__tick" textAnchor="end">
              {Number.isInteger(v) ? v : nf.format(v)}
            </text>
          )}
        </g>
      ))}
      {def.xTicks.map((v, i) => (
        <g key={`x${v}`}>
          <line x1={x(v)} x2={x(v)} y1={PAD.t} y2={H - PAD.b} className="chart__grid chart__grid--v" />
          {i % xLabelEvery === 0 && (
            <text x={x(v)} y={H - PAD.b + 16} className="chart__tick" textAnchor="middle">
              {v}
            </text>
          )}
        </g>
      ))}
      <text x={(PAD.l + W - PAD.r) / 2} y={H - 5} className="chart__axis" textAnchor="middle">
        {def.xLabel}
      </text>
      <text x={6} y={PAD.t - 4} className="chart__axis">
        {def.yLabel}
      </text>

      {/* fasce e curve per ogni tratto */}
      {segs.map((s, si) => (
        <g key={`${def.kind}-${si}`}>
          {s.bands.map((d, i) => (
            <path key={i} d={d} fill={BAND_COLORS[i]} className="chart__band" />
          ))}
          {s.curves.map((pts, k) => (
            <path key={k} d={smooth(pts)} className={`chart__line ${k === 2 ? 'chart__line--p50' : ''}`} />
          ))}
          {s.label && (
            <text x={(s.x0 + s.x1) / 2} y={H - PAD.b - 6} className="chart__seg" textAnchor="middle">
              {s.label}
            </text>
          )}
        </g>
      ))}
      {lastSeg.curves.map((pts, k) => (
        <text key={k} x={W - PAD.r + 4} y={pts[pts.length - 1][1] + 4} className={`chart__plabel ${k === 2 ? 'is-p50' : ''}`}>
          {PERCENTILES[k]}°
        </text>
      ))}

      {/* traiettoria del bimbo */}
      {points.length > 1 && <polyline points={traj} className="chart__traj" style={{ stroke: accent }} />}
      {points.slice(0, -1).map((p) => (
        <circle key={p.id} cx={x(p.x)} cy={y(p.y)} r="4.6" className="chart__pt" style={{ fill: accent }}>
          <title>{`${p.date.split('-').reverse().join('/')}: ${nf.format(p.y)} ${def.unit}`}</title>
        </circle>
      ))}
      {last && (
        <>
          <g className="chart__dot" style={{ transform: `translate(${x(last.x)}px, ${y(last.y)}px)`, '--dot': accent } as CSSProperties}>
            <circle r="13" className="chart__pulse" />
            <circle r="8" className="chart__core" />
          </g>
          {tip && (
            <g className="chart__tip" style={{ transform: `translate(${tip.x}px, ${tip.y}px)` }}>
              <rect x={-tipW / 2} y="-12" width={tipW} height="22" rx="11" />
              <text y="4" textAnchor="middle">
                {nf.format(last.y)} {def.unit === 'kg/m²' ? '' : def.unit}
              </text>
            </g>
          )}
        </>
      )}
    </svg>
  );
}
