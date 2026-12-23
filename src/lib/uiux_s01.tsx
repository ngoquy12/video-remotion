import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT, HEAD} from './theme';
import {ease} from './ui';

// Sơ đồ luồng người dùng (User Flow) và khung xương (wireframe) cho IT103 Session 01.
// Hàm thuần của frame; mỗi nút/cạnh có mốc `at` (frame) để hiện dần theo lời đọc.

export type FlowKind = 'oval' | 'rect' | 'diamond';
export type FlowTone = 'plain' | 'warn' | 'ok' | 'calc';
export type FlowNode = {id: string; x: number; y: number; w?: number; h?: number; kind: FlowKind; text: string; tone?: FlowTone; at: number};
export type FlowEdge = {from: string; to: string; label?: string; at?: number; pts?: [number, number][]; fromSide?: Side; toSide?: Side; bad?: boolean};
type Side = 'top' | 'bottom' | 'left' | 'right';

const TONE: Record<FlowTone, {bg: string; line: string; ink: string}> = {
  plain: {bg: '#fff', line: C.ink, ink: C.ink},
  warn: {bg: C.redSoft, line: C.red, ink: C.ink},
  ok: {bg: C.greenSoft, line: C.green, ink: C.ink},
  calc: {bg: C.amberSoft, line: C.amber, ink: C.ink},
};

const size = (n: FlowNode) => ({w: n.w ?? (n.kind === 'diamond' ? 270 : 250), h: n.h ?? (n.kind === 'diamond' ? 160 : 100)});

const anchor = (n: FlowNode, side: Side): [number, number] => {
  const {w, h} = size(n);
  if (side === 'top') return [n.x, n.y - h / 2];
  if (side === 'bottom') return [n.x, n.y + h / 2];
  if (side === 'left') return [n.x - w / 2, n.y];
  return [n.x + w / 2, n.y];
};

const autoSides = (a: FlowNode, b: FlowNode): [Side, Side] => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? ['right', 'left'] : ['left', 'right'];
  return dy >= 0 ? ['bottom', 'top'] : ['top', 'bottom'];
};

const Shape: React.FC<{n: FlowNode; t: number; fontSize: number}> = ({n, t, fontSize}) => {
  const {w, h} = size(n);
  const tone = TONE[n.tone ?? 'plain'];
  const x0 = n.x - w / 2;
  const y0 = n.y - h / 2;
  const lines = n.text.split('\n');
  const common = {fill: tone.bg, stroke: tone.line, strokeWidth: 3};
  return (
    <g opacity={t} transform={`translate(0 ${(1 - t) * 18})`}>
      {n.kind === 'oval' ? <rect x={x0} y={y0} width={w} height={h} rx={h / 2} {...common} /> : null}
      {n.kind === 'rect' ? <rect x={x0} y={y0} width={w} height={h} rx={10} {...common} /> : null}
      {n.kind === 'diamond' ? <polygon points={`${n.x},${y0} ${x0 + w},${n.y} ${n.x},${y0 + h} ${x0},${n.y}`} {...common} /> : null}
      {lines.map((ln, i) => (
        <text key={i} x={n.x} y={n.y + (i - (lines.length - 1) / 2) * fontSize * 1.2 + fontSize * 0.36} textAnchor="middle" fontFamily={FONT} fontSize={fontSize} fontWeight={600} fill={tone.ink}>{ln}</text>
      ))}
    </g>
  );
};

/** Sơ đồ luồng vẽ bằng SVG: nút hiện tại mốc `at`, cạnh hiện khi cả hai đầu đã hiện (hoặc tại `at` riêng). */
export const FlowChart: React.FC<{nodes: FlowNode[]; edges: FlowEdge[]; width: number; height: number; fontSize?: number; labelSize?: number}> = ({nodes, edges, width, height, fontSize = 28, labelSize = 24}) => {
  const frame = useCurrentFrame();
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{overflow: 'visible'}}>
      <defs>
        <marker id="fc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={C.muted} />
        </marker>
      </defs>
      {edges.map((e, i) => {
        const a = byId[e.from];
        const b = byId[e.to];
        const start = e.at ?? Math.max(a.at, b.at);
        const t = ease(frame, start, 12);
        if (t <= 0) return null;
        const [sa, sb] = autoSides(a, b);
        const p0 = anchor(a, e.fromSide ?? sa);
        const p1 = anchor(b, e.toSide ?? sb);
        const pts = [p0, ...(e.pts ?? []), p1];
        const d = pts.map((p, k) => `${k ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
        const mid = pts[Math.floor((pts.length - 1) / 2)];
        const nxt = pts[Math.floor((pts.length - 1) / 2) + 1];
        const lx = (mid[0] + nxt[0]) / 2;
        const ly = (mid[1] + nxt[1]) / 2;
        return (
          <g key={i} opacity={t}>
            <path d={d} fill="none" stroke={e.bad ? C.red : C.muted} strokeWidth={3} strokeDasharray={e.bad ? '8 6' : undefined} markerEnd="url(#fc-arrow)" />
            {e.label ? (
              <g>
                <rect x={lx - e.label.length * labelSize * 0.32 - 10} y={ly - labelSize * 0.8} width={e.label.length * labelSize * 0.64 + 20} height={labelSize * 1.6} rx={8} fill={C.bg} />
                <text x={lx} y={ly + labelSize * 0.36} textAnchor="middle" fontFamily={FONT} fontSize={labelSize} fontWeight={700} fill={C.text}>{e.label}</text>
              </g>
            ) : null}
          </g>
        );
      })}
      {nodes.map((n) => {
        const t = ease(frame, n.at, 12);
        return t > 0 ? <Shape key={n.id} n={n} t={t} fontSize={fontSize} /> : null;
      })}
    </svg>
  );
};

/** Ô ký hiệu đơn lẻ (dùng cho bảng bốn ký hiệu). */
export const FlowSymbol: React.FC<{kind: FlowKind | 'arrow'; w?: number; h?: number}> = ({kind, w = 150, h = 90}) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
    {kind === 'oval' ? <rect x={4} y={10} width={w - 8} height={h - 20} rx={(h - 20) / 2} fill="#fff" stroke={C.ink} strokeWidth={4} /> : null}
    {kind === 'rect' ? <rect x={4} y={10} width={w - 8} height={h - 20} rx={8} fill="#fff" stroke={C.ink} strokeWidth={4} /> : null}
    {kind === 'diamond' ? <polygon points={`${w / 2},4 ${w - 4},${h / 2} ${w / 2},${h - 4} 4,${h / 2}`} fill="#fff" stroke={C.ink} strokeWidth={4} /> : null}
    {kind === 'arrow' ? (
      <g>
        <line x1={10} y1={h / 2} x2={w - 24} y2={h / 2} stroke={C.ink} strokeWidth={5} />
        <polygon points={`${w - 30},${h / 2 - 14} ${w - 6},${h / 2} ${w - 30},${h / 2 + 14}`} fill={C.ink} />
      </g>
    ) : null}
  </svg>
);

/** Khung xương (wireframe) đen trắng: khối xám có nhãn. img: khung gạch chéo. */
export const WfBox: React.FC<{h?: number; label?: string; img?: boolean; dark?: boolean; style?: React.CSSProperties; size?: number}> = ({h = 48, label, img, dark, style, size = 24}) => (
  <div style={{position: 'relative', height: h, borderRadius: 8, border: `3px solid ${C.muted}`, background: dark ? C.text : C.panel, display: 'flex', alignItems: 'center', justifyContent: img ? 'center' : 'flex-start', padding: '0 14px', boxSizing: 'border-box', overflow: 'hidden', fontSize: size, fontWeight: 700, color: dark ? '#fff' : C.text, ...style}}>
    {img ? (
      <svg style={{position: 'absolute', inset: 0}} width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
        <line x1="0" y1="0" x2="100" y2="100" stroke={C.muted} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke={C.muted} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      </svg>
    ) : null}
    <span style={{position: 'relative', background: img ? C.panel : 'transparent', padding: img ? '0 6px' : 0, fontFamily: img ? HEAD : FONT}}>{label}</span>
  </div>
);

/** Dòng chữ/giá trong wireframe (đen xám). */
export const WfLine: React.FC<{left: string; right?: string; bold?: boolean; size?: number}> = ({left, right, bold, size = 24}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', padding: '6px 4px', borderBottom: `2px dashed ${C.line}`, fontSize: bold ? size * 1.15 : size, fontWeight: bold ? 800 : 500, color: C.ink}}>
    <span>{left}</span>
    {right ? <span style={{fontWeight: 700}}>{right}</span> : null}
  </div>
);
