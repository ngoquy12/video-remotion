import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Easing, OffthreadVideo, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, HEAD, MONO, SHADOW} from './theme';
import {Brandmark, Caption, Progress} from './ui';
import {useScene} from './timeline';

// Cảnh quay màn hình thật (ví dụ Figma) do scripts/figma/figma_lib.py ghi: <seg>.mp4 + <seg>.json trong thư mục voice/.
// Nhật ký sự kiện (giây tính từ đầu cảnh): cursor/click/down/up/key/type/focus/unfocus/cam (cam = phóng camera vào rect, không khoanh).
// Remotion vẽ lại con trỏ, vòng bấm, phím bấm, zoom vào vùng đang nói và khoanh vùng (ảnh screencast không có con trỏ).

type Ev = {t: number; type: string; x?: number; y?: number; double?: boolean; combo?: string; text?: string; rect?: number[]; label?: string | null; zoom?: boolean};
// width/height: kích thước khung hình của đoạn quay (mặc định 1920x1080); toạ độ sự kiện tính theo khung đó.
// maxScale: phóng tối đa khi đặt vừa khung 1920x1080 (cửa sổ nhỏ như trình cài đặt); bg: màu nền quanh đoạn quay.
// noCursor: không vẽ con trỏ (đoạn quay phụ, ví dụ trình duyệt đặt cạnh trình soạn thảo).
type Clip = {duration: number; events: Ev[]; width?: number; height?: number; maxScale?: number; bg?: string; noCursor?: boolean};

const SW = 1920;
const SH = 1080;
const BOX_Y = 116; // dưới brandmark
const BOX_H = 1080 - BOX_Y - 150; // chừa chỗ phụ đề (giống SceneFrame)
const SCALE = BOX_H / SH; // khung quay trong khung video
const BOX_W = SW * SCALE;
const BOX_X = (1920 - BOX_W) / 2;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const useClip = (seg: string) => {
  const [clip, setClip] = useState<Clip | null>(null);
  const [handle] = useState(() => delayRender(`clip ${seg}`));
  useEffect(() => {
    fetch(staticFile(`${seg}.json`))
      .then((r) => r.json())
      .then((j) => {
        setClip(j);
        continueRender(handle);
      });
  }, [seg, handle]);
  return clip;
};

/** Vị trí con trỏ tại thời điểm t: nội suy giữa hai mốc cursor/click gần nhất. */
const cursorAt = (evs: Ev[], t: number) => {
  const pts = evs.filter((e) => e.x !== undefined && e.y !== undefined);
  if (!pts.length) return null;
  let prev = pts[0];
  for (const e of pts) {
    if (e.t > t) {
      const k = (t - prev.t) / Math.max(0.001, e.t - prev.t);
      return {x: prev.x! + (e.x! - prev.x!) * k, y: prev.y! + (e.y! - prev.y!) * k};
    }
    prev = e;
  }
  return {x: prev.x!, y: prev.y!};
};

/** Trạng thái camera: vùng focus đang hiệu lực (có zoom hay không) và vùng trước đó để chuyển mượt. */
const camAt = (evs: Ev[], t: number) => {
  const fs = evs.filter((e) => e.type === 'focus' || e.type === 'unfocus' || e.type === 'cam');  // cam: chỉ đổi camera, không khoanh
  let cur: Ev | null = null;
  let prev: Ev | null = null;
  for (const e of fs) {
    if (e.t > t) break;
    prev = cur;
    cur = e;
  }
  return {cur, prev};
};

const camOf = (e: Ev | null, SW: number, SH: number) => {
  if (!e || e.type === 'unfocus' || !e.rect || !e.zoom) return {s: 1, cx: SW / 2, cy: SH / 2};
  const [x, y, w, h] = e.rect;
  const s = Math.max(1, Math.min(2.2, (0.72 * SW) / Math.max(w, 1), (0.72 * SH) / Math.max(h, 1)));
  // giữ khung không lộ mép: tâm bị kẹp trong vùng hợp lệ
  const cx = Math.min(SW - SW / (2 * s), Math.max(SW / (2 * s), x + w / 2));
  const cy = Math.min(SH - SH / (2 * s), Math.max(SH / (2 * s), y + h / 2));
  return {s, cx, cy};
};

/** Vị trí nhãn khoanh vùng trên khung (đã tính camera zoom): ngay dưới vùng, hoặc phía trên nếu sát đáy. */
const LABEL_H = 72;
const labelPos = (r: number[], s: number, cx: number, cy: number, SW: number, SH: number) => {
  const x = (r[0] - 8 - cx) * s + SW / 2;
  const y = (r[1] - 8 - cy) * s + SH / 2;
  const h = (r[3] + 16) * s;
  const top = y + h + 14 + LABEL_H <= SH ? y + h + 14 : Math.max(8, y - LABEL_H - 14);
  return {left: Math.max(16, Math.min(x, SW - 640)), top};
};

const Cursor: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg width={34} height={34} viewBox="0 0 40 40" style={{position: 'absolute', left: x - 9, top: y - 7, overflow: 'visible', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.35))'}}>
    <path d="M9 7 L9 31 L15 25 L20 36 L25 34 L20 23 L29 23 Z" fill={C.ink} stroke="#fff" strokeWidth="2.2" />
  </svg>
);

// w, h: kích thước sân khấu (mặc định cả khung 1920x1080; nhỏ hơn khi đặt hai đoạn quay cạnh nhau).
export const ScreenClip: React.FC<{seg: string; w?: number; h?: number}> = ({seg, w: SW = 1920, h: SH = 1080}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const clip = useClip(seg);
  if (!clip) return null;
  const t = frame / fps;
  // Đặt đoạn quay vừa khung 1920x1080 rồi đổi toạ độ sự kiện sang toạ độ khung.
  const vw = clip.width ?? SW;
  const vh = clip.height ?? SH;
  const fs = Math.min(SW / vw, SH / vh, clip.maxScale ?? 99);
  const ox = (SW - vw * fs) / 2;
  const oy = (SH - vh * fs) / 2;
  const evs: Ev[] = clip.events.map((e) => ({
    ...e,
    x: e.x === undefined ? undefined : ox + e.x * fs,
    y: e.y === undefined ? undefined : oy + e.y * fs,
    rect: e.rect ? [ox + e.rect[0] * fs, oy + e.rect[1] * fs, e.rect[2] * fs, e.rect[3] * fs] : undefined,
  }));
  const {cur, prev} = camAt(evs, t);
  const a = camOf(prev, SW, SH);
  const b = camOf(cur, SW, SH);
  const k = cur ? interpolate(t, [cur.t, cur.t + 0.7], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)}) : 1;
  const s = a.s + (b.s - a.s) * k;
  const cx = a.cx + (b.cx - a.cx) * k;
  const cy = a.cy + (b.cy - a.cy) * k;
  const tf = `translate(${SW / 2}px, ${SH / 2}px) scale(${s}) translate(${-cx}px, ${-cy}px)`;
  const pos = cursorAt(evs, t);
  const clicks = evs.filter((e) => (e.type === 'click' || e.type === 'down') && t >= e.t && t < e.t + 0.6);
  const keys = evs.filter((e) => (e.type === 'key' || e.type === 'hint') && t >= e.t && t < e.t + 1.8);
  const hl = cur && cur.type === 'focus' && cur.rect ? cur : null;
  const hlOp = hl ? interpolate(t, [hl.t, hl.t + 0.4], [0, 1], clamp) : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: clip.bg ?? C.panel}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: SW, height: SH, transformOrigin: '0 0', transform: tf}}>
        <OffthreadVideo src={staticFile(`${seg}.mp4`)} muted style={{position: 'absolute', left: ox, top: oy, width: vw * fs, height: vh * fs, boxShadow: fs < SW / vw ? '0 24px 60px rgba(0,0,0,.35)' : 'none'}} />
        {hl ? (
          <div style={{position: 'absolute', left: hl.rect![0] - 8, top: hl.rect![1] - 8, width: hl.rect![2] + 16, height: hl.rect![3] + 16, borderRadius: 14, border: `4px solid ${C.red}`, boxShadow: `0 0 0 9999px rgba(15,23,42,${0.32 * hlOp})`, opacity: hlOp}} />
        ) : null}
        {clicks.map((c, i) => {
          const p = (t - c.t) / 0.6;
          return <div key={i} style={{position: 'absolute', left: c.x! - 30 * (0.4 + p), top: c.y! - 30 * (0.4 + p), width: 60 * (0.4 + p), height: 60 * (0.4 + p), borderRadius: 999, border: `4px solid ${C.red}`, opacity: 1 - p}} />;
        })}
        {pos && !clip.noCursor ? <Cursor x={pos.x} y={pos.y} /> : null}
      </div>
      {hl && hl.label ? (
        // Nhãn đặt sát dưới vùng khoanh (hết chỗ thì đặt phía trên), không đè lên nội dung đang khoanh.
        <div style={{position: 'absolute', ...labelPos(hl.rect!, s, cx, cy, SW, SH), opacity: hlOp, background: C.red, color: '#fff', fontFamily: FONT, fontSize: 40, fontWeight: 700, padding: '12px 26px', borderRadius: 14, boxShadow: '0 10px 30px rgba(0,0,0,.25)'}}>{hl.label}</div>
      ) : null}
      {keys.length ? (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 150, display: 'flex', justifyContent: 'center'}}>
          {keys.slice(-1).map((e, i) => (
            <div key={i} style={{display: 'flex', gap: 14, alignItems: 'center', opacity: interpolate(t, [e.t, e.t + 0.2, e.t + 1.5, e.t + 1.8], [0, 1, 1, 0], clamp)}}>
              {(e.combo ?? '').split(' + ').map((kc, j) => (
                <React.Fragment key={j}>
                  {j > 0 ? <span style={{fontFamily: HEAD, fontSize: 52, fontWeight: 700, color: C.ink}}>+</span> : null}
                  <span style={{fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.ink, background: '#fff', border: `4px solid ${C.ink}`, borderBottomWidth: 9, borderRadius: 16, padding: '6px 26px', minWidth: 60, textAlign: 'center'}}>{kc}</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Khung cảnh quay màn hình, cùng hệ thiết kế KS26 với SceneFrame (nền sáng C.bg, brandmark, tiến độ, phụ đề):
 *  tiêu đề cảnh ở hàng trên, đoạn quay trong thẻ viền mảnh ở giữa. */
export const ScreenFrame: React.FC<{index: number; total: number; header: string; title: string; children: React.ReactNode}> = ({index, total, header, title, children}) => {
  const {frame, dur} = useScene();
  const progress = (index + frame / dur) / total;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.ink}}>
      <Brandmark header={header} />
      <Progress index={index} total={total} progress={progress} count={!!header} />
      <div style={{position: 'absolute', top: 50, right: 220, maxWidth: 820, fontFamily: HEAD, fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{title}</div>
      <div style={{position: 'absolute', left: BOX_X, top: BOX_Y, width: BOX_W, height: BOX_H, borderRadius: 18, overflow: 'hidden', border: `2px solid ${C.line}`, boxShadow: SHADOW, background: C.panel}}>
        <div style={{width: SW, height: SH, transform: `scale(${SCALE})`, transformOrigin: '0 0', position: 'relative'}}>{children}</div>
      </div>
      <Caption />
    </AbsoluteFill>
  );
};
