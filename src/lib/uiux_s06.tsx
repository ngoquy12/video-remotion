import React from 'react';
import {C, HEAD, MONO, SHADOW} from './theme';

// Bộ hình cho IT103 Session 06 (Design System và Prototyping): ô màu token, bảng token, thẻ gói tập có màu
// theo Mode, mũi tên nối màn hình, bản đồ nhiệt điểm chú ý. Mã hex truyền vào là DỮ LIỆU của bài học;
// mọi màu trang trí còn lại lấy từ C.*.

/** Ô màu nhỏ kèm mã hex (dữ liệu bài học). */
export const Swatch: React.FC<{hex: string; size?: number; label?: string}> = ({hex, size = 34, label}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: 10}}>
    <span style={{width: size, height: size, borderRadius: 8, background: hex, border: `2px solid ${C.line}`, display: 'inline-block', flexShrink: 0}} />
    <span style={{fontFamily: MONO, fontSize: 22, color: C.text}}>{label ?? hex}</span>
  </span>
);

export type TokenRow = {name: string; light: string; dark: string; lightLabel?: string; darkLabel?: string};

/** Bảng Semantic Token hai cột Light/Dark. shown: số dòng đang hiện; hot: dòng nổi bật. */
export const TokenTable: React.FC<{rows: TokenRow[]; shown?: number; hot?: number; width?: number}> = ({rows, shown = rows.length, hot = -1, width = 980}) => (
  <div style={{width, background: '#fff', border: `2px solid ${C.line}`, borderRadius: 20, overflow: 'hidden', boxShadow: SHADOW}}>
    <div style={{display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', padding: '14px 24px', fontFamily: MONO, fontSize: 20, color: C.muted, letterSpacing: '0.1em', textTransform: 'uppercase', borderBottom: `2px solid ${C.line}`}}>
      <span>Semantic token</span><span>Light</span><span>Dark</span>
    </div>
    {rows.map((r, i) => (
      <div key={r.name} style={{display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', alignItems: 'center', padding: '12px 24px', borderBottom: i < rows.length - 1 ? `1px solid ${C.line}` : 'none', opacity: i < shown ? 1 : 0, background: i === hot ? C.redSoft : 'transparent'}}>
        <span style={{fontFamily: MONO, fontSize: 23, fontWeight: 600, color: C.ink}}>{r.name}</span>
        <Swatch hex={r.light} label={r.lightLabel} />
        <Swatch hex={r.dark} label={r.darkLabel} />
      </div>
    ))}
  </div>
);

/** Thẻ gói tập vẽ bằng màu dữ liệu (nền, chữ, nút, cảnh báo) để so sánh Light và Dark. */
export const PlanCard: React.FC<{bg: string; text: string; brand: string; title?: string; note?: string; badge?: boolean; width?: number}> = ({bg, text, brand, title = 'Gói 12 tháng', note, badge = true, width = 400}) => (
  <div style={{width, background: bg, borderRadius: 22, padding: 26, boxShadow: SHADOW, border: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10}}>
      <div style={{fontFamily: HEAD, fontSize: 34, fontWeight: 700, color: text}}>{title}</div>
      {badge ? <span style={{fontSize: 18, fontWeight: 700, color: '#1A1A1E', background: brand, padding: '6px 12px', borderRadius: 999, whiteSpace: 'nowrap'}}>Tặng 2 tháng</span> : null}
    </div>
    {note ? <div style={{fontSize: 22, color: text, opacity: 0.8, marginTop: 10}}>{note}</div> : null}
    <div style={{marginTop: 20, height: 56, borderRadius: 10, background: brand, color: '#1A1A1E', fontSize: 24, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Đăng ký ngay</div>
  </div>
);

/** Mũi tên ngang có nhãn, nối hai khối (ví dụ hai màn hình prototype). */
export const FlowArrow: React.FC<{label?: string; width?: number; color?: string; progress?: number}> = ({label, width = 160, color = C.red, progress = 1}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width}}>
    {label ? <span style={{fontFamily: MONO, fontSize: 20, fontWeight: 700, color, textAlign: 'center', lineHeight: 1.2}}>{label}</span> : null}
    <div style={{position: 'relative', width: '100%', height: 20}}>
      <div style={{position: 'absolute', left: 0, top: 8, height: 4, width: `${Math.max(0, progress) * 100}%`, background: color, borderRadius: 2}} />
      <div style={{position: 'absolute', right: -2, top: 0, width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: `16px solid ${color}`, opacity: progress >= 1 ? 1 : 0}} />
    </div>
  </div>
);

export type HeatSpot = {x: number; y: number; r: number; v: number};

/** Bản đồ tiêu điểm: phủ tối toàn khung, chừa sáng các vùng (tọa độ phần trăm, bán kính px). */
export const FocusMap: React.FC<{spots: HeatSpot[]; opacity?: number}> = ({spots, opacity = 1}) => {
  const masks = spots.map((s) => `radial-gradient(circle at ${s.x}% ${s.y}%, transparent ${s.r * 0.7}px, black ${s.r * 1.3}px)`).join(', ');
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity, background: C.ink,
      WebkitMaskImage: masks, maskImage: masks, WebkitMaskComposite: 'source-in', maskComposite: 'intersect'} as React.CSSProperties} />
  );
};

/** Lớp bản đồ nhiệt: các đốm đỏ mờ (v từ 0 đến 1) đặt theo tọa độ phần trăm trên khung cha. */
export const Heatmap: React.FC<{spots: HeatSpot[]; opacity?: number}> = ({spots, opacity = 1}) => (
  <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity}}>
    {spots.map((s, i) => (
      <div key={i} style={{position: 'absolute', left: `${s.x}%`, top: `${s.y}%`, width: s.r * 2, height: s.r * 2, marginLeft: -s.r, marginTop: -s.r, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(190,17,28,${0.75 * s.v}) 0%, rgba(168,101,0,${0.45 * s.v}) 45%, rgba(168,101,0,0) 72%)`}} />
    ))}
  </div>
);

/* ===================== Mô phỏng thao tác trên Figma (bài Thực hành, §3C) ===================== */

export const FIG = {W: 1720, H: 600, BAR: 56, PANEL: 540};
export const CANVAS_W = FIG.W - FIG.PANEL;
export const CANVAS_H = FIG.H - FIG.BAR;

/** Vị trí con trỏ nội suy giữa các mốc [frame, x, y] (tọa độ trong FigmaShell). */
export const cursorAt = (frame: number, keys: [number, number, number][]) => {
  if (frame <= keys[0][0]) return {x: keys[0][1], y: keys[0][2]};
  for (let i = 1; i < keys.length; i++) {
    const [f1, x1, y1] = keys[i];
    const [f0, x0, y0] = keys[i - 1];
    if (frame <= f1) {
      const t = (frame - f0) / Math.max(1, f1 - f0);
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      return {x: x0 + (x1 - x0) * e, y: y0 + (y1 - y0) * e};
    }
  }
  const last = keys[keys.length - 1];
  return {x: last[1], y: last[2]};
};

/** Con trỏ chuột có vòng sóng khi bấm (clicks: các frame bấm). Dáng như ClickCursor của web.tsx. */
export const Pointer: React.FC<{frame: number; keys: [number, number, number][]; clicks?: number[]; show?: boolean}> = ({frame, keys, clicks = [], show = true}) => {
  if (!show) return null;
  const p = cursorAt(frame, keys);
  const c = clicks.filter((f) => frame >= f && frame < f + 14).map((f) => (frame - f) / 14)[0];
  return (
    <div style={{position: 'absolute', left: p.x, top: p.y, zIndex: 50, pointerEvents: 'none'}}>
      {c !== undefined ? <div style={{position: 'absolute', left: -13, top: -13, width: 44, height: 44, borderRadius: 999, border: `4px solid ${C.sky}`, transform: `scale(${0.5 + c})`, opacity: 1 - c}} /> : null}
      <svg width={36} height={36} viewBox="0 0 40 40" style={{overflow: 'visible'}}>
        <path d="M9 7 L9 31 L15 25 L20 36 L25 34 L20 23 L29 23 Z" fill={C.ink} stroke="#fff" strokeWidth="2" />
      </svg>
    </div>
  );
};

/** Phím bấm (keycap). */
export const Keycap: React.FC<{k: string; size?: number}> = ({k, size = 28}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: size, fontWeight: 700, color: C.ink, background: '#fff', border: `2px solid ${C.line}`, borderBottomWidth: 5, borderRadius: 10, padding: '4px 14px', margin: '0 4px'}}>{k}</span>
);

/** Cửa sổ Figma: thanh trên, canvas (children, tọa độ tuyệt đối), panel phải có tab Design/Prototype. */
export const FigmaShell: React.FC<{tab?: 'Design' | 'Prototype'; panel?: React.ReactNode; children?: React.ReactNode; overlay?: React.ReactNode; title?: string; presentHot?: boolean; panelTitle?: string}> = ({tab = 'Prototype', panel, children, overlay, title = 'FitLife · App', presentHot, panelTitle}) => (
  <div style={{position: 'relative', width: FIG.W, height: FIG.H, borderRadius: 18, overflow: 'hidden', border: `2px solid ${C.line}`, boxShadow: SHADOW, background: '#fff'}}>
    <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: FIG.BAR, background: C.ink, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 18}}>
      {[0, 1, 2].map((k) => <span key={k} style={{width: 14, height: 14, borderRadius: 99, background: C.text}} />)}
      <span style={{fontFamily: MONO, fontSize: 22, color: C.line, marginLeft: 10}}>{title}</span>
      <span style={{marginLeft: 'auto', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: '#fff', background: presentHot ? C.red : C.text, padding: '6px 16px', borderRadius: 10}}>▶ Present</span>
    </div>
    <div style={{position: 'absolute', left: 0, top: FIG.BAR, width: CANVAS_W, height: CANVAS_H, background: C.panel, overflow: 'hidden'}}>{children}</div>
    <div style={{position: 'absolute', right: 0, top: FIG.BAR, width: FIG.PANEL, height: CANVAS_H, borderLeft: `2px solid ${C.line}`, background: '#fff', boxSizing: 'border-box'}}>
      <div style={{display: 'flex', gap: 30, padding: '14px 24px 0', borderBottom: `2px solid ${C.line}`}}>
        {(['Design', 'Prototype'] as const).map((t) => (
          <span key={t} style={{fontSize: 26, fontWeight: 700, paddingBottom: 12, color: t === tab ? C.ink : C.muted, borderBottom: `4px solid ${t === tab ? C.red : 'transparent'}`}}>{t}</span>
        ))}
      </div>
      {panelTitle ? <div style={{fontFamily: MONO, fontSize: 22, color: C.muted, padding: '14px 24px 0', letterSpacing: '0.06em'}}>{panelTitle}</div> : null}
      <div style={{padding: '10px 24px'}}>{panel}</div>
    </div>
    {overlay}
  </div>
);

/** Khung (Frame) trên canvas: nhãn tên phía trên, viền xanh khi đang chọn; flow: cờ Flow Starting Point. */
export const CanvasFrame: React.FC<{x: number; y: number; w: number; h: number; label: string; selected?: boolean; children?: React.ReactNode; bg?: string; flow?: string}> = ({x, y, w, h, label, selected, children, bg = '#fff', flow}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', left: 0, top: -34, display: 'flex', gap: 10, alignItems: 'center', whiteSpace: 'nowrap'}}>
      {flow ? <span style={{fontFamily: MONO, fontSize: 20, fontWeight: 700, color: '#fff', background: C.sky, padding: '2px 10px', borderRadius: 8}}>▶ {flow}</span> : null}
      <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 600, color: selected ? C.sky : C.muted}}>{label}</span>
    </div>
    <div style={{position: 'absolute', inset: 0, background: bg, borderRadius: 10, outline: selected ? `3px solid ${C.sky}` : `1px solid ${C.line}`, overflow: 'hidden'}}>{children}</div>
  </div>
);

/** Mũi tên nối (noodle) của tab Prototype, kéo dần theo progress 0..1. */
export const Noodle: React.FC<{x1: number; y1: number; x2: number; y2: number; progress?: number; color?: string; label?: string}> = ({x1, y1, x2, y2, progress = 1, color = C.sky, label}) => {
  const p = Math.max(0, Math.min(1, progress));
  const ex = x1 + (x2 - x1) * p;
  const ey = y1 + (y2 - y1) * p;
  const mx = (x1 + ex) / 2;
  const d = `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${ey}, ${ex} ${ey}`;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 20}} width={1} height={1}>
      <circle cx={x1} cy={y1} r={11} fill="#fff" stroke={color} strokeWidth={4} />
      {p > 0 ? <path d={d} fill="none" stroke={color} strokeWidth={5} /> : null}
      {p >= 1 ? <polygon points={`${ex},${ey} ${ex - 18 * (x2 >= x1 ? 1 : -1)},${ey - 10} ${ex - 18 * (x2 >= x1 ? 1 : -1)},${ey + 10}`} fill={color} /> : null}
      {label && p >= 1 ? <text x={(x1 + ex) / 2} y={Math.min(y1, ey) - 16} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={22} fontWeight={700} fill={color}>{label}</text> : null}
    </svg>
  );
};

export type PanelField = {label: string; value: string; open?: boolean; options?: string[]; hi?: number; hot?: boolean; show?: boolean};

/** Các ô thiết lập trong panel: nhãn + ô giá trị; ô open bung danh sách lựa chọn (hi: dòng đang chọn). */
export const FieldList: React.FC<{fields: PanelField[]; size?: number}> = ({fields, size = 26}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
    {fields.map((f) => (
      <div key={f.label} style={{position: 'relative', opacity: f.show === false ? 0 : 1, zIndex: f.open ? 30 : 1}}>
        <div style={{fontFamily: MONO, fontSize: 22, color: C.muted, marginBottom: 4}}>{f.label}</div>
        <div style={{border: `2px solid ${f.hot || f.open ? C.sky : C.line}`, borderRadius: 10, padding: '8px 14px', fontSize: size, fontWeight: 600, color: C.ink, display: 'flex', justifyContent: 'space-between', background: f.hot ? C.skySoft : '#fff'}}>
          <span>{f.value}</span><span style={{color: C.muted}}>▾</span>
        </div>
        {f.open && f.options ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: '100%', marginTop: 4, background: C.ink, borderRadius: 12, padding: 8, boxShadow: SHADOW}}>
            {f.options.map((o, i) => (
              <div key={o} style={{fontSize: size, color: '#fff', padding: '6px 12px', borderRadius: 8, background: i === f.hi ? C.sky : 'transparent'}}>{o}</div>
            ))}
          </div>
        ) : null}
      </div>
    ))}
  </div>
);

/** Ô bật tắt (checkbox) trong panel. */
export const CheckRow: React.FC<{label: string; on: boolean; hot?: boolean}> = ({label, on, hot}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '6px 8px', borderRadius: 8, background: hot ? C.skySoft : 'transparent'}}>
    <span style={{width: 30, height: 30, borderRadius: 6, border: `3px solid ${on ? C.sky : C.muted}`, background: on ? C.sky : '#fff', color: '#fff', fontSize: 22, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on ? '✓' : ''}</span>
    <span style={{fontSize: 26, color: C.ink}}>{label}</span>
  </div>
);

/** Cửa sổ plugin nổi trên Figma. */
export const PluginWindow: React.FC<{x: number; y: number; w?: number; title?: string; children: React.ReactNode}> = ({x, y, w = 520, title = 'Attention Insight', children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, zIndex: 40, background: '#fff', borderRadius: 16, border: `2px solid ${C.ink}`, boxShadow: SHADOW, overflow: 'hidden'}}>
    <div style={{background: C.ink, color: '#fff', fontFamily: MONO, fontSize: 22, fontWeight: 700, padding: '10px 18px'}}>{title}</div>
    <div style={{padding: 18}}>{children}</div>
  </div>
);
