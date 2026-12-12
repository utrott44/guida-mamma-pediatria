import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { PERCENTILES, type ChartPoint, type CurveDef } from '../lib/growth';

/* Geometria (unità viewBox) */
const W = 360;
const H = 310;
const PAD = { l: 38, r: 34, t: 16, b: 38 };
const PW = W - PAD.l - PAD.r;
const PH = H - PAD.t - PAD.b;

const BAND_COLORS = ['#FFE3BA', '#CDF3EE', '#C9EEF7', '#E9DDF8'];
export const BAND_LEGEND = [
  { label: '3°–15°', color: BAND_COLORS[0] },
  { label: '15°–50°', color: BAND_COLORS[1] },
  { label: '50°–85°', color: BAND_COLORS[2] },
  { label: '85°–97°', color: BAND_COLORS[3] },
];

const nf = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 1, minimumFractionDigits: 1 });
const nfAuto = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 2 });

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

/** Passo "gradevole" per avere ~`target` tick nell'intervallo visibile */
function niceStep(span: number, candidates: number[], target: number) {
  const raw = span / target;
  for (const s of candidates) if (s >= raw - 1e-9) return s;
  return candidates[candidates.length - 1];
}
const Y_STEPS = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10, 20, 50];
const X_STEPS_AGE = [1, 2, 3, 6, 12, 24];
const X_STEPS_CM = [1, 2, 5, 10, 20];

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);

/** Percentili interpolati linearmente alla x data (per le etichette sul bordo visibile) */
function percentilesAt(def: CurveDef, x: number): number[] {
  const segs = def.segments;
  let seg = segs[segs.length - 1];
  for (const s of segs) {
    if (x >= s.xs[0] && x <= s.xs[s.xs.length - 1]) seg = s;
  }
  const { xs, rows } = seg;
  if (x <= xs[0]) return [...rows[0]];
  if (x >= xs[xs.length - 1]) return [...rows[rows.length - 1]];
  let i = 0;
  while (i < xs.length - 2 && xs[i + 1] < x) i++;
  const t = (x - xs[i]) / (xs[i + 1] - xs[i]);
  return rows[i].map((v, k) => v + (rows[i + 1][k] - v) * t);
}

interface View {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}
interface Domain {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

const MAX_ZOOM = 12;

function clampView(v: View, d: Domain): View {
  const sx = clamp(v.x1 - v.x0, (d.xMax - d.xMin) / MAX_ZOOM, d.xMax - d.xMin);
  const sy = clamp(v.y1 - v.y0, (d.yMax - d.yMin) / MAX_ZOOM, d.yMax - d.yMin);
  const x0 = clamp(v.x0, d.xMin, d.xMax - sx);
  const y0 = clamp(v.y0, d.yMin, d.yMax - sy);
  return { x0, x1: x0 + sx, y0, y1: y0 + sy };
}

/** Zoom attorno al punto (fx, fy) ∈ [0,1]² dell'area del grafico (fy=0 in alto) */
function zoomAbout(v: View, d: Domain, fx: number, fy: number, factor: number): View {
  const sx = v.x1 - v.x0;
  const sy = v.y1 - v.y0;
  const px = v.x0 + fx * sx;
  const py = v.y1 - fy * sy;
  const nsx = sx * factor;
  const nsy = sy * factor;
  return clampView({ x0: px - fx * nsx, x1: px + (1 - fx) * nsx, y0: py - (1 - fy) * nsy, y1: py + fy * nsy }, d);
}

interface Props {
  def: CurveDef;
  points: ChartPoint[];
  accent: string;
  ariaLabel: string;
}

export function GrowthChart({ def, points, accent, ariaLabel }: Props) {
  /* ---- dominio completo dei dati ---- */
  const domain = useMemo<Domain>(() => {
    let lo = Infinity;
    let hi = -Infinity;
    for (const seg of def.segments) for (const r of seg.rows) { lo = Math.min(lo, r[0]); hi = Math.max(hi, r[4]); }
    for (const p of points) { lo = Math.min(lo, p.y); hi = Math.max(hi, p.y); }
    const step = niceStep(hi - lo, Y_STEPS, 7);
    return {
      xMin: def.xMin,
      xMax: def.xMax,
      yMin: Math.floor((lo - step * 0.3) / step) * step,
      yMax: Math.ceil((hi + step * 0.3) / step) * step,
    };
  }, [def, points]);

  const [view, setView] = useState<View | null>(null);
  const viewRef = useRef<View | null>(null);
  const domRef = useRef(domain);
  domRef.current = domain;
  const commit = useCallback((v: View | null) => {
    viewRef.current = v;
    setView(v);
  }, []);

  // cambiando curva/sesso/intervallo si torna alla vista intera
  useEffect(() => {
    commit(null);
  }, [def, commit]);

  const full: View = { x0: domain.xMin, x1: domain.xMax, y0: domain.yMin, y1: domain.yMax };
  const cur = view ? clampView(view, domain) : full;
  const zoomedIn = cur.x1 - cur.x0 < domain.xMax - domain.xMin - 1e-6 || cur.y1 - cur.y0 < domain.yMax - domain.yMin - 1e-6;
  const zoomLevel = (domain.xMax - domain.xMin) / (cur.x1 - cur.x0);

  /* ---- trasformazioni dati → viewBox ---- */
  const x = (v: number) => PAD.l + ((v - cur.x0) / (cur.x1 - cur.x0)) * PW;
  const y = (v: number) => PAD.t + (1 - (v - cur.y0) / (cur.y1 - cur.y0)) * PH;

  const isCm = def.kind === 'wfl';
  const xStep = niceStep(cur.x1 - cur.x0, isCm ? X_STEPS_CM : X_STEPS_AGE, 6);
  const xTicks: number[] = [];
  for (let v = Math.ceil((cur.x0 - 1e-9) / xStep) * xStep; v <= cur.x1 + 1e-9; v += xStep) xTicks.push(Math.round(v * 100) / 100);
  const yStep = niceStep(cur.y1 - cur.y0, Y_STEPS, 6);
  const yTicks: number[] = [];
  for (let v = Math.ceil((cur.y0 - 1e-9) / yStep) * yStep; v <= cur.y1 + 1e-9; v += yStep) yTicks.push(Math.round(v * 1000) / 1000);
  const yFmt = (v: number) => (yStep >= 1 && Number.isInteger(v) ? String(v) : yStep >= 1 ? nf.format(v) : nfAuto.format(v));

  /* ---- fasce e curve (si ricalcolano con la vista) ---- */
  const segs = def.segments.map((seg) => {
    const curves = PERCENTILES.map((_, k) => seg.xs.map((xv, i) => [x(xv), y(seg.rows[i][k])] as [number, number]));
    const bands = [0, 1, 2, 3].map((k) => `${smooth(curves[k + 1])} ${smooth([...curves[k]].reverse(), false)} Z`);
    return { curves, bands, label: seg.label, x0: x(seg.xs[0]), x1: x(seg.xs[seg.xs.length - 1]) };
  });

  /* ---- etichette dei percentili sul bordo destro visibile (anti-sovrapposizione) ---- */
  const lastSegEnd = def.segments[def.segments.length - 1].xs.slice(-1)[0];
  const edgeX = Math.min(cur.x1, lastSegEnd);
  const edgeVals = percentilesAt(def, edgeX);
  const rawLabels = edgeVals.map((v, k) => ({ k, y: clamp(y(v), PAD.t + 5, H - PAD.b - 3), off: v < cur.y0 || v > cur.y1 }));
  const labels = [...rawLabels].sort((a, b) => a.y - b.y);
  const GAP = 11;
  for (let i = 1; i < labels.length; i++) if (labels[i].y - labels[i - 1].y < GAP) labels[i].y = labels[i - 1].y + GAP;
  for (let i = labels.length - 2; i >= 0; i--) if (labels[i + 1].y > H - PAD.b + 2) labels[i].y = Math.min(labels[i].y, labels[i + 1].y - GAP);

  const last = points[points.length - 1];
  const traj = points.map((p) => `${x(p.x).toFixed(1)},${y(p.y).toFixed(1)}`).join(' ');
  const tipW = 76;
  const lastIn = last && x(last.x) >= PAD.l - 4 && x(last.x) <= W - PAD.r + 4 && y(last.y) >= PAD.t - 4 && y(last.y) <= H - PAD.b + 4;
  const tip = last && {
    x: clamp(x(last.x), PAD.l + tipW / 2, W - PAD.r - tipW / 2),
    y: clamp(y(last.y) > PAD.t + 46 ? y(last.y) - 28 : y(last.y) + 28, PAD.t + 12, H - PAD.b - 12),
  };

  /* ---- azioni dei pulsanti ---- */
  const zoomBy = (factor: number) => {
    const base = viewRef.current ? clampView(viewRef.current, domRef.current) : { x0: domRef.current.xMin, x1: domRef.current.xMax, y0: domRef.current.yMin, y1: domRef.current.yMax };
    commit(zoomAbout(base, domRef.current, 0.5, 0.5, factor));
  };
  const centerOnChild = () => {
    if (!last) return;
    const d = domain;
    const halfX = isCm ? 8 : def.kind === 'bmi' ? 6 : 4.5; // ≈ ±3–6 mesi (±8 cm per peso/lunghezza)
    const edge = percentilesAt(def, clamp(last.x, d.xMin, d.xMax));
    // percentili vicini (subito sotto e sopra il valore): le loro curve devono restare visibili in tutta la finestra
    let kLow = 0;
    let kHigh = edge.length - 1;
    edge.forEach((v, k) => {
      if (v <= last.y) kLow = k;
    });
    for (let k = edge.length - 1; k >= 0; k--) if (edge[k] >= last.y) kHigh = k;
    const xa = clamp(last.x - halfX, d.xMin, d.xMax);
    const xb = clamp(last.x + halfX, d.xMin, d.xMax);
    const sample = [percentilesAt(def, xa), edge, percentilesAt(def, xb)];
    let lo = Math.min(last.y, ...sample.map((r) => r[kLow]));
    let hi = Math.max(last.y, ...sample.map((r) => r[kHigh]));
    // includi anche gli altri punti del bambino nella finestra
    for (const p of points) if (Math.abs(p.x - last.x) <= halfX) { lo = Math.min(lo, p.y); hi = Math.max(hi, p.y); }
    const margin = Math.max((hi - lo) * 0.35, (d.yMax - d.yMin) / 24);
    lo -= margin;
    hi += margin;
    const minSy = (d.yMax - d.yMin) / 8;
    if (hi - lo < minSy) {
      const mid = last.y;
      lo = mid - minSy / 2;
      hi = mid + minSy / 2;
    }
    commit(clampView({ x0: last.x - halfX, x1: last.x + halfX, y0: lo, y1: hi }, d));
  };

  /* ---- gesti: drag/pan, pinch, rotella ---- */
  const wrapRef = useRef<HTMLDivElement>(null);
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const [dragging, setDragging] = useState(false);
  const raf = useRef(0);
  const pending = useRef<View | null>(null);
  const schedule = (v: View) => {
    viewRef.current = v;
    pending.current = v;
    if (!raf.current)
      raf.current = requestAnimationFrame(() => {
        raf.current = 0;
        if (pending.current) setView(pending.current);
      });
  };
  const baseView = (): View => {
    const d = domRef.current;
    return viewRef.current ? clampView(viewRef.current, d) : { x0: d.xMin, x1: d.xMax, y0: d.yMin, y1: d.yMax };
  };
  const frac = (clientX: number, clientY: number) => {
    const r = wrapRef.current!.getBoundingClientRect();
    return {
      fx: clamp(((clientX - r.left) * (W / r.width) - PAD.l) / PW, 0, 1),
      fy: clamp(((clientY - r.top) * (H / r.height) - PAD.t) / PH, 0, 1),
      sx: W / r.width,
    };
  };

  const onPointerDown = (e: React.PointerEvent) => {
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    wrapRef.current?.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const prev = ptrs.current.get(e.pointerId);
    if (!prev) return;
    const d = domRef.current;
    const v = baseView();
    const pts = ptrs.current;
    if (pts.size >= 2) {
      const [a, b] = [...pts.values()];
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const [na, nb] = [...pts.values()];
      const prevDist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const newDist = Math.hypot(na.x - nb.x, na.y - nb.y) || 1;
      const prevMid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const mid = { x: (na.x + nb.x) / 2, y: (na.y + nb.y) / 2 };
      // pan del punto medio, poi zoom attorno ad esso
      const r = wrapRef.current!.getBoundingClientRect();
      const sx = v.x1 - v.x0;
      const sy = v.y1 - v.y0;
      const dx = ((mid.x - prevMid.x) * (W / r.width) / PW) * sx;
      const dy = ((mid.y - prevMid.y) * (H / r.height) / PH) * sy;
      const panned = clampView({ x0: v.x0 - dx, x1: v.x1 - dx, y0: v.y0 + dy, y1: v.y1 + dy }, d);
      const f = frac(mid.x, mid.y);
      schedule(zoomAbout(panned, d, f.fx, f.fy, prevDist / newDist));
      return;
    }
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const r = wrapRef.current!.getBoundingClientRect();
    const sx = v.x1 - v.x0;
    const sy = v.y1 - v.y0;
    const dx = (((e.clientX - prev.x) * (W / r.width)) / PW) * sx;
    const dy = (((e.clientY - prev.y) * (H / r.height)) / PH) * sy;
    schedule(clampView({ x0: v.x0 - dx, x1: v.x1 - dx, y0: v.y0 + dy, y1: v.y1 + dy }, d));
  };
  const onPointerEnd = (e: React.PointerEvent) => {
    ptrs.current.delete(e.pointerId);
    if (ptrs.current.size === 0) setDragging(false);
  };

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const f = frac(e.clientX, e.clientY);
      schedule(zoomAbout(baseView(), domRef.current, f.fx, f.fy, Math.exp(e.deltaY * 0.0015)));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const clipId = `clip-${def.kind}`;

  return (
    <div className="chart-block">
      <div
        ref={wrapRef}
        className={`chart-svg-wrap ${dragging ? 'is-dragging' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onDoubleClick={() => zoomBy(1 / 1.6)}
      >
        <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel}>
          <defs>
            <clipPath id={clipId}>
              <rect x={PAD.l} y={PAD.t} width={PW} height={PH} />
            </clipPath>
          </defs>

          {/* griglia */}
          {yTicks.map((v) => (
            <g key={`y${v}`}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="chart__grid" />
              <text x={PAD.l - 6} y={y(v) + 4} className="chart__tick" textAnchor="end">
                {yFmt(v)}
              </text>
            </g>
          ))}
          {xTicks.map((v) => (
            <g key={`x${v}`}>
              <line x1={x(v)} x2={x(v)} y1={PAD.t} y2={H - PAD.b} className="chart__grid chart__grid--v" />
              <text x={x(v)} y={H - PAD.b + 16} className="chart__tick" textAnchor="middle">
                {v}
              </text>
            </g>
          ))}
          <text x={(PAD.l + W - PAD.r) / 2} y={H - 5} className="chart__axis" textAnchor="middle">
            {def.xLabel}
          </text>
          <text x={6} y={PAD.t - 4} className="chart__axis">
            {def.yLabel}
          </text>

          <g clipPath={`url(#${clipId})`}>
            {/* fasce e curve per ogni tratto */}
            {segs.map((s, si) => (
              <g key={`${def.kind}-${si}`}>
                {s.bands.map((d, i) => (
                  <path key={i} d={d} fill={BAND_COLORS[i]} className="chart__band" />
                ))}
                {s.curves.map((pts, k) => (
                  <path key={k} d={smooth(pts)} className={`chart__line ${k === 2 ? 'chart__line--p50' : ''}`} />
                ))}
                {s.label && s.x1 > PAD.l && s.x0 < W - PAD.r && (
                  <text x={clamp((s.x0 + s.x1) / 2, PAD.l + 40, W - PAD.r - 40)} y={H - PAD.b - 6} className="chart__seg" textAnchor="middle">
                    {s.label}
                  </text>
                )}
              </g>
            ))}

            {/* traiettoria del bimbo */}
            {points.length > 1 && <polyline points={traj} className="chart__traj" style={{ stroke: accent }} />}
            {points.slice(0, -1).map((p) => (
              <circle key={p.id} cx={x(p.x)} cy={y(p.y)} r="4.6" className="chart__pt" style={{ fill: accent }}>
                <title>{`${p.date.split('-').reverse().join('/')}: ${nf.format(p.y)} ${def.unit}`}</title>
              </circle>
            ))}
            {last && lastIn && (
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
          </g>

          {/* nomi dei percentili: sempre sul bordo destro visibile */}
          {labels.map((l) => (
            <text key={l.k} x={W - PAD.r + 4} y={l.y + 4} className={`chart__plabel ${l.k === 2 ? 'is-p50' : ''}`} opacity={l.off ? 0.55 : 1}>
              {PERCENTILES[l.k]}°
            </text>
          ))}
        </svg>
      </div>

      <div className="chart-tools" role="group" aria-label="Zoom del grafico">
        <button type="button" className="chart-tool" aria-label="Riduci zoom" onClick={() => zoomBy(1.6)} disabled={!zoomedIn}>
          −
        </button>
        <button type="button" className="chart-tool" aria-label="Aumenta zoom" onClick={() => zoomBy(1 / 1.6)} disabled={zoomLevel >= MAX_ZOOM - 1e-6}>
          +
        </button>
        <button type="button" className="chart-tool" onClick={() => commit(null)} disabled={!zoomedIn}>
          Reset
        </button>
        <button type="button" className="chart-tool chart-tool--wide" onClick={centerOnChild} disabled={!last}>
          🎯 Centra sul bambino
        </button>
      </div>
      <p className="chart-zoom-hint">
        {zoomedIn ? `Zoom ×${nfAuto.format(Math.round(zoomLevel * 10) / 10)} · trascina per spostarti` : 'Pizzica o usa + / − per ingrandire, trascina per spostarti'}
      </p>
    </div>
  );
}
