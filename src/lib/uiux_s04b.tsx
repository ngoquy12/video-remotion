import React from 'react';
import {Easing, useCurrentFrame} from 'remotion';
import {C, MONO, SHADOW} from './theme';
import {ClickCursor} from './web';

// Bộ hình cho IT103 Session 04 Lesson 03-04: bảng Layers của Figma, biểu tượng loại lớp, hộp thoại đổi tên.
// Hàm thuần của props, chỉ dùng màu C.*.

export const FIGMA_PURPLE = '#9747FF'; // màu thật của component trong Figma (nội dung bài, không phải màu trang trí)

export type LayerKind ='frame' | 'auto' | 'group' | 'rect' | 'text' | 'instance' | 'component';
export type LayerTone = 'plain' | 'bad' | 'good' | 'dim' | 'hot';
export type LayerRow = {name: string; depth?: number; kind: LayerKind; tone?: LayerTone; hidden?: boolean};

/** Biểu tượng loại lớp, phỏng theo bảng Layers: khung (#), khung bố cục tự động, nhóm nét đứt, hình, chữ T, hình thoi rỗng (Instance), hình thoi đặc (component gốc). */
export const LayerIcon: React.FC<{kind: LayerKind; size?: number; color?: string}> = ({kind, size = 24, color = C.muted}) => {
  const box: React.CSSProperties = {width: size, height: size, boxSizing: 'border-box', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'};
  if (kind === 'text') return <span style={{...box, fontFamily: MONO, fontWeight: 700, fontSize: size * 0.9, color}}>T</span>;
  if (kind === 'instance' || kind === 'component') {
    const s = size * 0.62;
    return (
      <span style={box}>
        <span style={{width: s, height: s, transform: 'rotate(45deg)', border: `3px solid ${kind === 'component' ? FIGMA_PURPLE : color}`, background: kind === 'component' ? FIGMA_PURPLE : 'transparent', borderRadius: 2}} />
      </span>
    );
  }
  if (kind === 'group') return <span style={{...box, border: `3px dashed ${color}`, borderRadius: 4, width: size * 0.8, height: size * 0.8}} />;
  if (kind === 'rect') return <span style={{...box, background: color, opacity: 0.6, borderRadius: 3, width: size * 0.8, height: size * 0.8}} />;
  if (kind === 'auto')
    return (
      <span style={{...box, border: `3px solid ${color}`, borderRadius: 4, width: size * 0.85, height: size * 0.85, flexDirection: 'column', gap: 3, padding: 3}}>
        <i style={{display: 'block', width: '100%', height: 3, background: color}} />
        <i style={{display: 'block', width: '100%', height: 3, background: color}} />
      </span>
    );
  return <span style={{...box, fontFamily: MONO, fontWeight: 700, fontSize: size * 0.95, color}}>#</span>;
};

const toneColor = (t: LayerTone | undefined) =>
  t === 'bad' ? C.red : t === 'good' ? C.green : t === 'dim' ? C.muted : t === 'hot' ? '#fff' : C.ink;

/** Bảng Layers: tiêu đề nhỏ + các dòng lớp thụt theo depth. */
export const LayerPanel: React.FC<{title?: string; rows: LayerRow[]; width?: number; size?: number; accent?: string}> = ({title = 'Layers', rows, width = 520, size = 28, accent = C.line}) => (
  <div style={{width, background: '#fff', border: `2px solid ${accent}`, borderRadius: 20, boxShadow: SHADOW, padding: '18px 14px', boxSizing: 'border-box'}}>
    <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.muted, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 10px 10px'}}>{title}</div>
    {rows.map((r, i) => {
      const c = toneColor(r.tone);
      return (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, padding: `8px 12px 8px ${12 + (r.depth ?? 0) * 34}px`, borderRadius: 10, background: r.tone === 'hot' ? C.red : r.tone === 'good' ? C.greenSoft : r.tone === 'bad' ? C.redSoft : 'transparent', opacity: r.hidden ? 0.45 : 1, marginTop: 4}}>
          <LayerIcon kind={r.kind} size={size * 0.9} color={r.tone === 'hot' ? '#fff' : c === C.ink ? C.muted : c} />
          <span style={{fontFamily: MONO, fontSize: size, fontWeight: 600, color: c, whiteSpace: 'nowrap', textDecoration: r.hidden ? 'line-through' : 'none'}}>{r.name}</span>
        </div>
      );
    })}
  </div>
);

/** Phím tắt dạng phím bấm. */
export const Keys: React.FC<{keys: string[]; size?: number}> = ({keys, size = 28}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}>
    {keys.map((k, i) => (
      <React.Fragment key={k + i}>
        {i > 0 ? <span style={{fontSize: size, color: C.muted, fontWeight: 700}}>+</span> : null}
        <span style={{fontFamily: MONO, fontSize: size, fontWeight: 700, color: C.ink, background: '#fff', border: `2px solid ${C.line}`, borderBottomWidth: 5, borderRadius: 10, padding: '4px 14px'}}>{k}</span>
      </React.Fragment>
    ))}
  </span>
);

/** Ô nhập kiểu hộp thoại Figma: nhãn nhỏ + ô có chữ. */
export const FieldBox: React.FC<{label: string; value: React.ReactNode; on?: boolean; width?: number}> = ({label, value, on, width = 420}) => (
  <div style={{width}}>
    <div style={{fontFamily: MONO, fontSize: 24, color: C.muted, marginBottom: 6}}>{label}</div>
    <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.ink, border: `2px solid ${on ? C.sky : C.line}`, borderRadius: 10, padding: '10px 14px', background: '#fff'}}>{value}</div>
  </div>
);

/* ------------------------------------------------------------------------------------------------
 * Mô phỏng cửa sổ Figma cho bài Thực hành (§3C): khung 3 cột (bảng trái, canvas, bảng Design),
 * con trỏ chuột chạy theo các điểm mốc, phím tắt hiện thành phím bấm, hộp thoại/menu nổi.
 * Tọa độ con trỏ và hộp nổi tính theo góc trên trái của FigmaShell (dùng hằng SH).
 * ---------------------------------------------------------------------------------------------- */
export const SH = {W: 1680, H: 600, L: 430, R: 420, HEAD: 56, ROW: 48};
export const CANVAS_X = SH.L;
export const CANVAS_W = SH.W - SH.L - SH.R;
/** Tâm dọc của dòng thứ i (0-based) trong bảng trái. */
export const rowY = (i: number) => SH.HEAD + 12 + i * SH.ROW + SH.ROW / 2;
/** Vị trí ngang của chữ trong dòng có độ thụt depth. */
export const rowX = (depth = 0) => 70 + depth * 30;

export const FigmaShell: React.FC<{
  tab?: 'File' | 'Assets';
  left?: React.ReactNode;
  canvas?: React.ReactNode;
  right?: React.ReactNode;
  overlay?: React.ReactNode;
  zoom?: string;
  rightTitle?: string;
}> = ({tab = 'File', left, canvas, right, overlay, zoom = '100%', rightTitle = 'Design'}) => (
  <div style={{position: 'relative', width: SH.W, height: SH.H, borderRadius: 18, overflow: 'hidden', border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, margin: '0 auto'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: SH.L, height: SH.H, borderRight: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
      <div style={{height: SH.HEAD, display: 'flex', alignItems: 'center', gap: 26, padding: '0 22px', borderBottom: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
        {(['File', 'Assets'] as const).map((t) => (
          <span key={t} style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: t === tab ? C.ink : C.muted, borderBottom: t === tab ? `3px solid ${C.ink}` : '3px solid transparent', paddingBottom: 4}}>{t}</span>
        ))}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: SH.HEAD, bottom: 0}}>{left}</div>
    </div>
    <div style={{position: 'absolute', left: SH.L, width: CANVAS_W, top: 0, height: SH.H, background: C.panel}}>{canvas}</div>
    <div style={{position: 'absolute', right: 0, top: 0, width: SH.R, height: SH.H, borderLeft: `2px solid ${C.line}`, boxSizing: 'border-box', background: '#fff'}}>
      <div style={{height: SH.HEAD, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px', borderBottom: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
        <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.ink}}>{rightTitle}</span>
        <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.muted, border: `2px solid ${C.line}`, borderRadius: 8, padding: '2px 10px'}}>{zoom}</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: SH.HEAD, bottom: 0, padding: '14px 22px', boxSizing: 'border-box'}}>{right}</div>
    </div>
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>{overlay}</div>
  </div>
);

/** Danh sách lớp trong bảng trái: dòng chọn nền xanh nhạt; edit: dòng đang sửa tên (ô viền xanh + con nháy); drag: dòng đang kéo. */
export const LayerList: React.FC<{rows: LayerRow[]; sel?: number[]; edit?: {i: number; text: string}; drag?: {i: number; dy: number}}> = ({rows, sel = [], edit, drag}) => (
  <div style={{paddingTop: 12}}>
    {rows.map((r, i) => {
      const on = sel.includes(i);
      const c = toneColor(r.tone);
      const isEdit = edit !== undefined && edit.i === i;
      const isDrag = drag !== undefined && drag.i === i;
      return (
        <div key={i} style={{height: SH.ROW, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 22 + (r.depth ?? 0) * 30, background: on ? C.skySoft : r.tone === 'good' ? C.greenSoft : isDrag ? '#fff' : 'transparent', opacity: r.hidden ? 0.45 : 1, transform: isDrag ? `translateY(${drag ? drag.dy : 0}px)` : undefined, boxShadow: isDrag ? SHADOW : undefined, position: 'relative', zIndex: isDrag ? 2 : 1, boxSizing: 'border-box'}}>
          <LayerIcon kind={r.kind} size={24} color={on ? C.sky : c === C.ink ? C.muted : c} />
          {isEdit && edit ? (
            <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 600, color: C.ink, border: `2px solid ${C.sky}`, borderRadius: 6, padding: '1px 8px', background: '#fff', whiteSpace: 'nowrap'}}>{edit.text}<span style={{color: C.sky}}>|</span></span>
          ) : (
            <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 600, color: on ? C.sky : c, whiteSpace: 'nowrap', textDecoration: r.hidden ? 'line-through' : 'none'}}>{r.name}</span>
          )}
        </div>
      );
    })}
  </div>
);

export type CurPt = {at: number; x: number; y: number; click?: boolean};
/** Con trỏ chạy giữa các điểm mốc (tới điểm k đúng frame pts[k].at, di chuyển trong `move` frame trước đó); vòng bấm hiện 10 frame. */
export const CursorTrack: React.FC<{pts: CurPt[]; move?: number; size?: number}> = ({pts, move = 14, size = 40}) => {
  const frame = useCurrentFrame();
  if (!pts.length) return null;
  const sorted = [...pts].sort((a, b) => a.at - b.at);
  let k = 0;
  for (let i = 0; i < sorted.length; i++) if (frame >= sorted[i].at) k = i;
  let x = sorted[k].x;
  let y = sorted[k].y;
  const nx = sorted[k + 1];
  if (frame >= sorted[0].at && nx && frame > nx.at - move) {
    const t = Easing.inOut(Easing.cubic)(Math.min(1, (frame - (nx.at - move)) / move));
    x = sorted[k].x + (nx.x - sorted[k].x) * t;
    y = sorted[k].y + (nx.y - sorted[k].y) * t;
  }
  const clickOn = sorted.some((p) => p.click && frame >= p.at && frame < p.at + 10);
  return <ClickCursor x={x} y={y} size={size} ring={clickOn} />;
};

/** Phím tắt nổi ở giữa đáy canvas trong `dur` frame kể từ `from`. */
export const KeyToast: React.FC<{keys: string[]; from: number; dur?: number; note?: string}> = ({keys, from, dur = 75, note}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > from + dur) return null;
  const o = Math.min(1, (frame - from) / 6, (from + dur - frame) / 6);
  return (
    <div style={{position: 'absolute', left: CANVAS_X + CANVAS_W / 2, top: SH.H - 120, transform: 'translateX(-50%)', opacity: o, background: C.ink, borderRadius: 16, padding: '12px 22px', display: 'flex', gap: 14, alignItems: 'center', whiteSpace: 'nowrap', zIndex: 6}}>
      <Keys keys={keys} size={28} />
      {note ? <span style={{fontFamily: MONO, fontSize: 22, color: '#fff'}}>{note}</span> : null}
    </div>
  );
};

/** Hộp nổi (menu, hộp thoại, chú thích) tại (x, y) trong FigmaShell. */
export const Popup: React.FC<{x: number; y: number; w?: number; title?: string; children: React.ReactNode; tone?: 'plain' | 'dark'}> = ({x, y, w = 420, title, children, tone = 'plain'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, background: tone === 'dark' ? C.ink : '#fff', color: tone === 'dark' ? '#fff' : C.ink, border: `2px solid ${tone === 'dark' ? C.ink : C.line}`, borderRadius: 14, boxShadow: '0 22px 54px rgba(23,23,25,.22)', padding: '14px 18px', boxSizing: 'border-box', zIndex: 5}}>
    {title ? <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: tone === 'dark' ? '#fff' : C.muted, marginBottom: 10}}>{title}</div> : null}
    {children}
  </div>
);

/** Dòng trong menu/hộp nổi: on = đang trỏ/chọn (nền xanh), check = có dấu tích. */
export const MenuItem: React.FC<{children: React.ReactNode; on?: boolean; check?: boolean; muted?: boolean}> = ({children, on, check, muted}) => (
  <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 600, padding: '7px 10px', borderRadius: 8, background: on ? C.sky : 'transparent', color: on ? '#fff' : muted ? C.muted : C.ink, display: 'flex', gap: 10, whiteSpace: 'nowrap'}}>
    <span style={{width: 22}}>{check ? '✓' : ''}</span>
    {children}
  </div>
);

/** Hàng thuộc tính trong bảng Design: nhãn mono xám + giá trị. hot: viền đỏ. */
export const PropRow: React.FC<{label: string; value?: React.ReactNode; hot?: boolean; dim?: boolean}> = ({label, value, hot, dim}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '8px 10px', marginBottom: 6, borderRadius: 10, border: `2px solid ${hot ? C.red : 'transparent'}`, background: hot ? C.redSoft : 'transparent', opacity: dim ? 0.35 : 1}}>
    <span style={{fontFamily: MONO, fontSize: 22, color: C.muted, whiteSpace: 'nowrap'}}>{label}</span>
    {value !== undefined ? <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap'}}>{value}</span> : null}
  </div>
);

/** Chữ gõ dần: hiện `text` từng ký tự từ frame `from`, `cps` ký tự mỗi giây (30 fps). */
export const typed = (text: string, frame: number, from: number, cps = 14) =>
  frame < from ? '' : text.slice(0, Math.min(text.length, Math.floor(((frame - from) / 30) * cps)));
