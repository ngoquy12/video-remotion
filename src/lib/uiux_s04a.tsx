import React from 'react';
import {C, HEAD, MONO, SHADOW} from './theme';

// Hình cho IT103 Session 04 (Figma, Frame, Constraints, Auto Layout). Hàm thuần của props, chỉ màu C.*.

export type HCons = 'left' | 'right' | 'leftRight' | 'center' | 'scale';
export type VCons = 'top' | 'bottom' | 'topBottom' | 'center' | 'scale';

/** Vị trí và kích thước một phần tử khi khung cha đổi từ (W0,H0) sang (W,H) theo ràng buộc. */
export const constrain = (
  b: {x: number; y: number; w: number; h: number},
  h: HCons,
  v: VCons,
  W0: number,
  H0: number,
  W: number,
  H: number,
) => {
  const right0 = W0 - b.x - b.w;
  const bottom0 = H0 - b.y - b.h;
  let x = b.x, w = b.w, y = b.y, hh = b.h;
  if (h === 'right') x = W - right0 - b.w;
  if (h === 'leftRight') w = W - b.x - right0;
  if (h === 'center') x = b.x + (W - W0) / 2;
  if (h === 'scale') {
    x = (b.x / W0) * W;
    w = (b.w / W0) * W;
  }
  if (v === 'bottom') y = H - bottom0 - b.h;
  if (v === 'topBottom') hh = H - b.y - bottom0;
  if (v === 'center') y = b.y + (H - H0) / 2;
  if (v === 'scale') {
    y = (b.y / H0) * H;
    hh = (b.h / H0) * H;
  }
  return {x, y, w, h: hh};
};

export type SchemaBlock = {x: number; y: number; w: number; h: number; label?: string; tone?: 'ink' | 'red' | 'sky' | 'green' | 'amber' | 'panel'; note?: string; hot?: boolean};

const TONE: Record<string, {bg: string; fg: string; line: string}> = {
  ink: {bg: C.ink, fg: '#fff', line: C.ink},
  red: {bg: C.redSoft, fg: C.red, line: C.redLine},
  sky: {bg: C.skySoft, fg: C.sky, line: C.sky},
  green: {bg: C.greenSoft, fg: C.green, line: C.green},
  amber: {bg: C.amberSoft, fg: C.amber, line: C.amber},
  panel: {bg: C.panel, fg: C.text, line: C.line},
};

/** Sơ đồ một khung (Frame) kích thước W x H vẽ theo tỉ lệ `scale`, chứa các khối tọa độ tuyệt đối. */
export const FrameSchema: React.FC<{W: number; H: number; scale: number; blocks: SchemaBlock[]; label?: string; gaps?: {x: number; w: number; text: string}[]}> = ({W, H, scale, blocks, label, gaps = []}) => (
  <div style={{position: 'relative', width: W * scale, height: H * scale, background: '#fff', border: `3px solid ${C.ink}`, borderRadius: 10, boxShadow: SHADOW, flexShrink: 0}}>
    {label ? <div style={{position: 'absolute', top: -44, left: 0, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.ink}}>{label}</div> : null}
    {blocks.map((b, i) => {
      const t = TONE[b.tone ?? 'panel'];
      const flat = b.h * scale < 64; // khối thấp (thanh tiêu đề): nhãn và ghi chú nằm cùng một dòng
      return (
        <div key={i} style={{position: 'absolute', left: b.x * scale, top: b.y * scale, width: b.w * scale, height: b.h * scale, background: t.bg, border: `2px solid ${b.hot ? C.red : t.line}`, boxShadow: b.hot ? `0 0 0 4px ${C.redLine}` : 'none', boxSizing: 'border-box', display: 'flex', flexDirection: flat ? 'row' : 'column', gap: flat ? 14 : 0, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: 4}}>
          {b.label ? <div style={{fontSize: flat ? Math.min(26, b.h * scale * 0.7) : 26, fontWeight: 700, color: t.fg, textAlign: 'center', lineHeight: 1.15}}>{b.label}</div> : null}
          {b.note ? <div style={{fontFamily: MONO, fontSize: flat ? Math.min(22, b.h * scale * 0.6) : 22, color: t.fg, marginTop: flat ? 0 : 4, opacity: 0.85, textAlign: 'center'}}>{b.note}</div> : null}
        </div>
      );
    })}
    {gaps.map((g, i) => (
      <div key={`g${i}`} style={{position: 'absolute', left: g.x * scale, top: 0, width: g.w * scale, height: '100%', background: C.redSoft, border: `3px dashed ${C.red}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.red}}>{g.text}</div>
      </div>
    ))}
  </div>
);

/** Cửa sổ Figma giản lược với bốn vùng; `hot` là chỉ số vùng đang nói (0..3), -1 không vùng nào. */
export const FigmaWindow: React.FC<{hot: number; shown?: number; width?: number; height?: number}> = ({hot, shown = 4, width = 1300, height = 560}) => {
  const regions = [
    {en: 'Toolbar', vi: 'Thanh công cụ', style: {left: 0, top: 0, right: 0, height: 70}},
    {en: 'Canvas', vi: 'Vùng vẽ', style: {left: 260, top: 70, right: 300, bottom: 0}},
    {en: 'Layers Panel', vi: 'Bảng lớp', style: {left: 0, top: 70, width: 260, bottom: 0}},
    {en: 'Design Panel', vi: 'Bảng thiết kế', style: {right: 0, top: 70, width: 300, bottom: 0}},
  ];
  return (
    <div style={{position: 'relative', width, height, border: `3px solid ${C.ink}`, borderRadius: 16, overflow: 'hidden', background: C.panel, boxShadow: SHADOW}}>
      {regions.map((r, i) => {
        const on = i === hot;
        const vis = i < shown;
        return (
          <div key={r.en} style={{position: 'absolute', ...r.style, boxSizing: 'border-box', border: `2px solid ${on ? C.red : C.line}`, background: on ? C.redSoft : i === 1 ? '#fff' : C.panel, opacity: vis ? 1 : 0.25, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
            <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: on ? C.red : C.muted}}>{r.en}</div>
            <div style={{fontFamily: HEAD, fontSize: i === 0 ? 26 : 32, fontWeight: 700, color: on ? C.red : C.ink}}>{r.vi}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Hộp bố cục tự động: vẽ padding (vùng sọc), gap (vạch đỏ) giữa các con. */
export const AutoBox: React.FC<{dir?: 'row' | 'column'; padding: number; gap: number; scale?: number; width?: number; height?: number; children: React.ReactNode; guides?: boolean; label?: string}> = ({dir = 'column', padding, gap, scale = 1, width, height, children, guides = true, label}) => (
  <div style={{position: 'relative', display: 'flex', flexDirection: dir, gap: gap * scale, padding: padding * scale, width, height, boxSizing: 'border-box', background: guides ? C.skySoft : '#fff', border: `3px solid ${C.sky}`, borderRadius: 14, alignItems: 'stretch'}}>
    {label ? <div style={{position: 'absolute', top: -38, left: 0, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.sky}}>{label}</div> : null}
    {children}
  </div>
);

/** Phần tử con trong AutoBox; mode quyết định co giãn (fixed: đúng w; hug: ôm nội dung; fill: flex 1). */
export const AutoItem: React.FC<{mode: 'fixed' | 'hug' | 'fill'; w?: number; h?: number; tone?: 'ink' | 'red' | 'sky' | 'green' | 'amber' | 'panel'; children?: React.ReactNode; hot?: boolean; style?: React.CSSProperties}> = ({mode, w, h, tone = 'panel', children, hot, style}) => {
  const t = TONE[tone];
  return (
    <div style={{flex: mode === 'fill' ? 1 : 'none', width: mode === 'fixed' ? w : undefined, height: h, minWidth: 0, background: t.bg, color: t.fg, border: `2px solid ${hot ? C.red : t.line}`, boxShadow: hot ? `0 0 0 4px ${C.redLine}` : 'none', borderRadius: 10, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700, padding: mode === 'hug' ? '4px 12px' : 0, whiteSpace: 'nowrap', overflow: 'hidden', ...style}}>{children}</div>
  );
};

/** Nhãn ràng buộc / thông số dạng mono. */
export const Spec: React.FC<{children: React.ReactNode; color?: string; bg?: string; size?: number}> = ({children, color = C.sky, bg = C.skySoft, size = 24}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: size, fontWeight: 700, color, background: bg, padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap'}}>{children}</span>
);
