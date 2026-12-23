import React from 'react';
import {C, HEAD, MONO, SHADOW} from './theme';

// Bộ hình cho nhóm môn thiết kế UI/UX (IT103): khung điện thoại, thanh ứng dụng, dòng hóa đơn, nút, hộp thoại.
// Hàm thuần của props, chỉ dùng màu C.*; hoạt hình do scenes.tsx điều khiển bằng Appear/Swap/at().

/** Khung điện thoại: viền mực, tai thỏ, màn hình nền sáng. dim: phủ tối màn hình (khi có hộp thoại). */
export const PhoneMock: React.FC<{width?: number; height?: number; dim?: number; children?: React.ReactNode; overlay?: React.ReactNode}> = ({width = 380, height = 600, dim = 0, children, overlay}) => (
  <div style={{position: 'relative', width, height, borderRadius: 52, border: `12px solid ${C.ink}`, background: C.bg, boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0, boxSizing: 'border-box'}}>
    <div style={{position: 'absolute', top: 0, left: '50%', width: 130, height: 26, marginLeft: -65, background: C.ink, borderRadius: '0 0 18px 18px', zIndex: 5}} />
    <div style={{position: 'absolute', inset: '44px 20px 20px', display: 'flex', flexDirection: 'column', gap: 12}}>{children}</div>
    <div style={{position: 'absolute', inset: 0, background: C.ink, opacity: dim * 0.45, zIndex: 3}} />
    {overlay ? <div style={{position: 'absolute', inset: 0, zIndex: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14}}>{overlay}</div> : null}
  </div>
);

export const AppTitle: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: HEAD, fontSize: 30, fontWeight: 700, color: C.ink}}>{children}</div>
);

/** Dòng món trong giỏ: ô ảnh màu, tên, số lượng và giá. */
export const FoodRow: React.FC<{name: string; sub: string; size?: number}> = ({name, sub, size = 24}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: 12, borderRadius: 16, background: C.amberSoft, border: `2px solid ${C.line}`}}>
    <div style={{width: 60, height: 60, borderRadius: 14, background: C.amber, opacity: 0.75, flexShrink: 0}} />
    <div>
      <div style={{fontSize: size, fontWeight: 700, color: C.ink}}>{name}</div>
      <div style={{fontSize: size * 0.82, color: C.muted, marginTop: 2}}>{sub}</div>
    </div>
  </div>
);

export type LineTone = 'plain' | 'red' | 'green' | 'total';

/** Dòng hóa đơn: nhãn trái, số tiền phải; tone đổi màu, hot tô nền đỏ nhạt. */
export const BillLine: React.FC<{label: React.ReactNode; value: string; tone?: LineTone; hot?: boolean; size?: number}> = ({label, value, tone = 'plain', hot, size = 24}) => {
  const color = tone === 'red' ? C.red : tone === 'green' ? C.green : C.ink;
  const total = tone === 'total';
  return (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, padding: total ? '14px 8px 4px' : '9px 8px', borderBottom: total ? 'none' : `2px dashed ${C.line}`, background: hot ? C.redSoft : 'transparent', borderRadius: hot ? 10 : 0, fontSize: total ? size * 1.2 : size, fontWeight: total ? 800 : 500, color: total ? C.ink : C.text}}>
      <span>{label}</span>
      <span style={{fontWeight: 700, color, whiteSpace: 'nowrap'}}>{value}</span>
    </div>
  );
};

/** Nút kêu gọi hành động ở đáy màn hình. off: nút bị khóa (xám). */
export const CtaButton: React.FC<{text: string; off?: boolean; size?: number}> = ({text, off, size = 26}) => (
  <div style={{marginTop: 'auto', borderRadius: 18, padding: '18px 10px', textAlign: 'center', fontSize: size, fontWeight: 800, color: off ? C.muted : '#fff', background: off ? C.line : C.amber}}>{text}</div>
);

/** Hộp thoại báo lỗi nổi trên màn hình điện thoại. */
export const AlertBox: React.FC<{title: string; text: string; tone?: 'red' | 'green'; scale?: number}> = ({title, text, tone = 'red', scale = 1}) => {
  const c = tone === 'red' ? C.red : C.green;
  return (
    <div style={{width: '100%', background: '#fff', border: `3px solid ${c}`, borderRadius: 22, padding: `${22 * scale}px ${18 * scale}px`, textAlign: 'center', boxShadow: SHADOW, boxSizing: 'border-box'}}>
      <div style={{fontFamily: HEAD, fontSize: 28 * scale, fontWeight: 700, color: c}}>{title}</div>
      <div style={{fontSize: 22 * scale, color: C.muted, marginTop: 8, lineHeight: 1.35}}>{text}</div>
    </div>
  );
};

/** Nhãn số đo (80px, 48px…) bằng chữ mono. */
export const Measure: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = C.sky}) => (
  <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color, background: C.skySoft, padding: '4px 10px', borderRadius: 8}}>{children}</span>
);

/** Thanh tiến tới một ngưỡng (ví dụ 90.000đ trên ngưỡng 100.000đ). */
export const ThresholdBar: React.FC<{value: number; max: number; progress?: number; label: string; endLabel: string; width?: number}> = ({value, max, progress = 1, label, endLabel, width = 640}) => (
  <div style={{width}}>
    <div style={{position: 'relative', height: 26, borderRadius: 999, background: C.panel, border: `2px solid ${C.line}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(value / max) * 100 * progress}%`, background: C.amber}} />
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: MONO, fontSize: 22, color: C.muted}}>
      <span>{label}</span>
      <span style={{color: C.green, fontWeight: 700}}>{endLabel}</span>
    </div>
  </div>
);
