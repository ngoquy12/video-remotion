import React from 'react';
import {loadFont as loadWork} from '@remotion/google-fonts/WorkSans';
import {loadFont as loadOpen} from '@remotion/google-fonts/OpenSans';
import {loadFont as loadRMono} from '@remotion/google-fonts/RobotoMono';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';
import {C, HEAD, MONO, SHADOW} from './theme';

// Font mẫu là NỘI DUNG bài Typography (Work Sans, Open Sans, Roboto Mono, Playfair Display).
export const SAMPLE_FONT = {
  work: `${loadWork('normal', {weights: ['400', '600', '800'], subsets: ['latin', 'vietnamese']}).fontFamily}, sans-serif`,
  open: `${loadOpen('normal', {weights: ['400', '500'], subsets: ['latin', 'vietnamese']}).fontFamily}, sans-serif`,
  rmono: `${loadRMono('normal', {weights: ['400', '700'], subsets: ['latin', 'vietnamese']}).fontFamily}, monospace`,
  serif: `${loadPlayfair('normal', {weights: ['700'], subsets: ['latin', 'vietnamese']}).fontFamily}, serif`,
};

// Bộ hình cho IT103 Session 02 (màu sắc, typography, lưới). Mã màu truyền vào là NỘI DUNG bài học
// (cặp chữ nền, bảng màu trong bài đọc); khung, chữ phụ, viền dùng C.*.

/** Ô mẫu chữ trên nền, kèm tỷ lệ tương phản và kết luận Đạt/Trượt. */
export const PairSwatch: React.FC<{bg: string; fg: string; label: string; ratio: string; ok: boolean; width?: number; sample?: string; active?: boolean}> = ({bg, fg, label, ratio, ok, width = 380, sample = 'Aa 14.400đ', active}) => (
  <div style={{width, borderRadius: 20, overflow: 'hidden', border: `3px solid ${active ? (ok ? C.green : C.red) : C.line}`, boxShadow: SHADOW, background: '#fff', boxSizing: 'border-box'}}>
    <div style={{background: bg, color: fg, height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 44, fontWeight: 700}}>{sample}</div>
    <div style={{padding: '14px 18px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, color: C.muted}}>{label}</div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6}}>
        <span style={{fontFamily: HEAD, fontSize: 38, fontWeight: 700, color: C.ink}}>{ratio}</span>
        <span style={{fontSize: 28, fontWeight: 800, color: ok ? C.green : C.red}}>{ok ? 'Đạt' : 'Trượt'}</span>
      </div>
    </div>
  </div>
);

/** Ô màu lớn có mã HEX và vài thông số (H, S, L). */
export const ColorChip: React.FC<{hex: string; name?: string; rows?: [string, string][]; hot?: string; width?: number}> = ({hex, name, rows = [], hot, width = 300}) => (
  <div style={{width, borderRadius: 20, overflow: 'hidden', border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW}}>
    <div style={{height: 120, background: hex}} />
    <div style={{padding: '14px 18px'}}>
      {name ? <div style={{fontSize: 28, fontWeight: 700, color: C.ink}}>{name}</div> : null}
      <div style={{fontFamily: MONO, fontSize: 22, color: C.muted}}>{hex}</div>
      {rows.map(([k, v]) => (
        <div key={k} style={{display: 'flex', justifyContent: 'space-between', fontSize: 28, marginTop: 4, padding: '2px 8px', borderRadius: 8, background: hot === k ? C.redSoft : 'transparent', color: hot === k ? C.red : C.text, fontWeight: hot === k ? 800 : 500}}>
          <span>{k}</span>
          <span>{v}</span>
        </div>
      ))}
    </div>
  </div>
);

/** Thang tương phản 1:1 đến 21:1 (thang log), các mốc hiện theo `shown`. */
export const ContrastScale: React.FC<{marks: {r: number; label: string; color?: string}[]; shown: number; width?: number}> = ({marks, shown, width = 1500}) => {
  const pos = (r: number) => (Math.log(r) / Math.log(21)) * width;
  return (
    <div style={{position: 'relative', width, height: 190}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, height: 28, borderRadius: 999, background: `linear-gradient(90deg, ${C.line}, ${C.ink})`}} />
      <div style={{position: 'absolute', left: 0, top: 112, fontFamily: MONO, fontSize: 26, color: C.muted}}>1:1</div>
      <div style={{position: 'absolute', right: 0, top: 112, fontFamily: MONO, fontSize: 26, color: C.ink, fontWeight: 700}}>21:1</div>
      {marks.slice(0, shown).map((m, i) => (
        <div key={m.label} style={{position: 'absolute', left: pos(m.r) - 2, top: 40, width: 4, height: 90, background: m.color ?? C.red}}>
          <div style={{position: 'absolute', left: -140, width: 284, top: i % 2 === 1 ? 96 : -40, textAlign: 'center', fontFamily: HEAD, fontSize: 30, fontWeight: 700, color: m.color ?? C.red, whiteSpace: 'nowrap'}}>{m.label}</div>
        </div>
      ))}
    </div>
  );
};

/** Thanh diện tích tỷ lệ (60-30-10). */
export const RatioBar: React.FC<{parts: {pct: number; label: string; color: string; text?: string}[]; shown: number; width?: number; height?: number}> = ({parts, shown, width = 760, height = 120}) => (
  <div style={{display: 'flex', width, height, borderRadius: 20, overflow: 'hidden', border: `2px solid ${C.line}`}}>
    {parts.map((p, i) => (
      <div key={p.label} style={{width: `${p.pct}%`, background: p.color, opacity: i < shown ? 1 : 0.12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 34, fontWeight: 700, color: p.text ?? C.ink}}>{p.pct}%</div>
    ))}
  </div>
);
