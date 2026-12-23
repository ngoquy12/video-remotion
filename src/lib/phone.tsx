import React from 'react';
import {AbsoluteFill, Easing, Freeze, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {C, FONT, HEAD, SHADOW} from './theme';
import {Brandmark, Caption, Eyebrow, Progress} from './ui';
import {useScene} from './timeline';

// Cảnh quay màn hình điện thoại (đoạn quay dọc, ví dụ 880x1920) đặt trong khung điện thoại bên trái,
// cột phải là tiêu đề cảnh và các ý giới thiệu tính năng.
// - segs: các đoạn cắt từ tệp quay gốc, mỗi đoạn bắt đầu tại mốc lời đọc `at`; đoạn dài hơn chỗ trống thì tua nhanh
//   (tối đa maxRate), ngắn hơn thì dừng ở khung cuối đến đoạn kế tiếp.
// - zooms: camera trong màn hình điện thoại: phóng s lần quanh tâm (x, y) toạ độ đoạn quay; s = 1 là thu về toàn màn hình.
//   box (tuỳ chọn): khoanh vùng đỏ quanh chỗ đang nói.
// - blurs: che thông tin cá nhân theo thời điểm của đoạn quay gốc (giây), toạ độ đoạn quay.

export type Cue = string | number; // cụm lời đọc, hoặc số frame tính từ đầu cảnh
export type Seg = {at: Cue; from: number; to: number; maxRate?: number};
export type Zoom = {at: Cue; s: number; y?: number; x?: number; box?: [number, number, number, number]};
export type Blur = {from: number; to: number; r: [number, number, number, number]};

const FPS = 30;

// khung điện thoại trên sân khấu 1920x1080: cột trái (STAGE) chứa điện thoại, zoom phóng cả máy trong cột này
const SCR_H = 812;
const BEZEL = 12;
const STAGE_X = 70;
const STAGE_Y = 92;
const STAGE_W = 720;
const STAGE_H = 860;

const useCue = () => {
  const {at} = useScene();
  return (c: Cue) => (typeof c === 'number' ? c : at(c));
};

type Plan = {start: number; len: number; from: number; to: number; rate: number; play: number};

const planSegs = (segs: Seg[], cue: (c: Cue) => number, dur: number): Plan[] => {
  const starts = segs.map((s, i) => (i === 0 ? 0 : cue(s.at)));
  return segs.map((s, i) => {
    const start = starts[i];
    const end = i + 1 < segs.length ? starts[i + 1] : dur;
    const len = Math.max(1, end - start);
    const srcFrames = (s.to - s.from) * FPS;
    const rate = Math.max(1, Math.min(s.maxRate ?? 8, srcFrames / len));
    const play = Math.max(1, Math.min(len, Math.floor(srcFrames / rate)));
    return {start, len, from: s.from, to: s.to, rate, play};
  });
};

/** Thời điểm (giây) của đoạn quay gốc đang hiện tại frame của cảnh. */
const srcTime = (plans: Plan[], frame: number) => {
  let p = plans[0];
  for (const q of plans) if (q.start <= frame) p = q;
  const local = Math.min(frame - p.start, p.play - 1);
  return p.from + (local * p.rate) / FPS;
};

// size: kích thước khung hình đoạn quay (mặc định 880x1920 của máy Android; iPhone 480x1040).
export const PhoneShot: React.FC<{src?: string; size?: [number, number]; segs: Seg[]; zooms?: Zoom[]; blurs?: Blur[]}> = ({src = 'phone.mp4', size = [880, 1920], segs, zooms = [], blurs = []}) => {
  const [SRC_W, SRC_H] = size;
  const SCR_W = (SCR_H * SRC_W) / SRC_H;
  const MAX_S = (STAGE_W - 8) / (SCR_W + 2 * BEZEL); // phóng tối đa vẫn thấy trọn chiều ngang
  const K = SCR_H / SRC_H; // tỉ lệ đoạn quay -> màn hình điện thoại
  const camOf = (z: Zoom | null) => {
    if (!z || z.s <= 1) return {s: 1, cy: SRC_H / 2};
    return {s: Math.min(MAX_S, z.s), cy: z.y ?? SRC_H / 2};
  };
  const {frame, dur} = useScene();
  const cue = useCue();
  const plans = planSegs(segs, cue, dur);

  // camera: chuyển mượt 20 frame từ trạng thái trước sang trạng thái mới
  const zs = zooms.map((z) => ({z, f: cue(z.at)})).sort((a, b) => a.f - b.f);
  let cur: {z: Zoom; f: number} | null = null;
  let prev: {z: Zoom; f: number} | null = null;
  for (const e of zs) {
    if (e.f > frame) break;
    prev = cur;
    cur = e;
  }
  const a = camOf(prev?.z ?? null);
  const b = camOf(cur?.z ?? null);
  const k = cur ? interpolate(frame, [cur.f, cur.f + 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}) : 1;
  const s = a.s + (b.s - a.s) * k;
  const cy = a.cy + (b.cy - a.cy) * k;
  const box = cur?.z.box && k > 0.6 ? cur.z.box : null;

  const t = srcTime(plans, frame);
  const activeBlurs = blurs.filter((bl) => t >= bl.from && t <= bl.to);

  // Zoom: phóng cả chiếc điện thoại trong cột trái (thấy trọn chiều ngang màn hình), cắt theo chiều dọc quanh chỗ đang nói.
  const DW = SCR_W + 2 * BEZEL;
  const DH = SCR_H + 2 * BEZEL;
  const fy = BEZEL + cy * K;
  const left = STAGE_W / 2 - (s * DW) / 2;
  let top = STAGE_H / 2 - s * fy;
  if (s * DH >= STAGE_H) top = Math.min(0, Math.max(STAGE_H - s * DH, top));
  else top = (STAGE_H - s * DH) / 2;

  return (
    <div style={{position: 'absolute', left: STAGE_X, top: STAGE_Y, width: STAGE_W, height: STAGE_H, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: DW, height: DH, transformOrigin: '0 0', transform: `translate(${left}px, ${top}px) scale(${s})`}}>
      {/* thân máy */}
      <div style={{position: 'absolute', left: 0, top: 0, width: DW, height: DH, borderRadius: 46, background: C.ink, boxShadow: SHADOW}} />
      <div style={{position: 'absolute', left: BEZEL, top: BEZEL, width: SCR_W, height: SCR_H, borderRadius: 34, overflow: 'hidden', background: '#fff'}}>
        <div
          style={{
            position: 'absolute',
            width: SRC_W,
            height: SRC_H,
            transformOrigin: '0 0',
            transform: `scale(${K})`,
          }}
        >
          {plans.map((p, i) => {
            const video = <OffthreadVideo src={staticFile(src)} startFrom={Math.round(p.from * FPS)} endAt={Math.round(p.to * FPS) + 1} playbackRate={p.rate} muted style={{width: SRC_W, height: SRC_H}} />;
            return (
              <Sequence key={i} from={p.start} durationInFrames={p.len} layout="none">
                <AbsoluteFill>{frame - p.start < p.play ? video : <Freeze frame={p.play - 1}>{video}</Freeze>}</AbsoluteFill>
              </Sequence>
            );
          })}
          {activeBlurs.map((bl, i) => (
            <div key={i} style={{position: 'absolute', left: bl.r[0], top: bl.r[1], width: bl.r[2], height: bl.r[3], borderRadius: SRC_W / 60, backdropFilter: 'blur(16px)', background: 'rgba(240,240,244,0.55)'}} />
          ))}
          {box ? (
            <div style={{position: 'absolute', left: box[0] - 10, top: box[1] - 10, width: box[2] + 20, height: box[3] + 20, borderRadius: SRC_W / 50, border: `${4 / (K * s)}px solid ${C.red}`, opacity: interpolate(k, [0.6, 1], [0, 1])}} />
          ) : null}
        </div>
      </div>
      </div>
    </div>
  );
};

/** Khung cảnh điện thoại: brandmark, tiến độ, phụ đề như SceneFrame; tiêu đề cảnh ở cột phải (con của cảnh tự vẽ điện thoại và cột ý). */
export const PhoneFrame: React.FC<{index: number; total: number; header: string; section: string; title: string; children: React.ReactNode}> = ({index, total, header, section, title, children}) => {
  const {frame, dur} = useScene();
  const progress = (index + frame / dur) / total;
  const head = interpolate(frame, [0, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.ink}}>
      <Brandmark header={header} />
      <Progress index={index} total={total} progress={progress} count={!!header} />
      <div style={{position: 'absolute', left: PANEL_X, right: 110, top: 130, opacity: head}}>
        {section ? <Eyebrow>{section}</Eyebrow> : null}
        <div style={{fontFamily: HEAD, fontSize: 58, fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.08, marginTop: section ? 14 : 0}}>{title}</div>
      </div>
      {children}
      <Caption />
    </AbsoluteFill>
  );
};

export const PANEL_X = STAGE_X + STAGE_W + 50;
export const PANEL_TOP = 300;

/** Cột ý bên phải (dưới tiêu đề). */
export const PhonePanel: React.FC<{children: React.ReactNode; top?: number}> = ({children, top = PANEL_TOP}) => (
  <div style={{position: 'absolute', left: PANEL_X, right: 110, top, bottom: 170, display: 'flex', flexDirection: 'column', gap: 22}}>{children}</div>
);
