import React from 'react';
import {C, FONT, MONO, SHADOW} from './theme';

// Bộ hình cho nhóm môn giao diện web (hồ sơ giao_dien_web, mục 5).
// Mọi khối là hàm thuần của props: trạng thái theo thời gian do cảnh tính từ frame rồi truyền vào.

type Tone = 'plain' | 'hot' | 'ok' | 'bad' | 'sky' | 'amber' | 'dim';
const TONE: Record<Tone, [string, string, string]> = {
  plain: [C.line, '#fff', C.ink],
  hot: [C.red, C.redSoft, C.red],
  ok: [C.green, C.greenSoft, C.green],
  bad: [C.red, C.redSoft, C.red],
  sky: [C.sky, C.skySoft, C.sky],
  amber: [C.amber, C.amberSoft, C.amber],
  dim: [C.line, C.panel, C.muted],
};

/* ---------------- Khung trình duyệt ---------------- */

/** Chữ mặc định của trình duyệt khi trang chưa có CSS (phông có chân, nền trắng). Dùng bọc nội dung trong BrowserFrame. */
export const PAGE_FONT = '"Times New Roman", Times, serif';

/**
 * Cửa sổ trình duyệt: một tab (tên tab = thẻ title), thanh địa chỉ, vùng trang.
 * `zoom` phóng nội dung trang để đọc được ở 1080p (trang thật cỡ 16 px quá nhỏ trên video).
 * `hotTab` / `hotUrl` viền đỏ tab hoặc thanh địa chỉ khi lời đọc nói tới.
 */
export const BrowserFrame: React.FC<{
  title: string; url?: string; width?: number; height?: number; zoom?: number; hotTab?: boolean; hotUrl?: boolean;
  blank?: boolean; children?: React.ReactNode;
}> = ({title, url = 'tiemsach.example/index.html', width = 780, height = 470, zoom = 1.7, hotTab, hotUrl, blank, children}) => (
  <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
    <div style={{background: C.panel, padding: '10px 14px 0', display: 'flex', alignItems: 'flex-end', gap: 12}}>
      <span style={{display: 'flex', gap: 7, paddingBottom: 12}}>
        {[0, 1, 2].map((k) => <i key={k} style={{width: 12, height: 12, borderRadius: 99, background: '#d9d0ce', display: 'block'}} />)}
      </span>
      <div style={{maxWidth: width * 0.6, padding: '9px 18px', borderRadius: '12px 12px 0 0', background: '#fff', border: `2px solid ${hotTab ? C.red : C.line}`, borderBottom: 'none', fontFamily: FONT, fontSize: 20, fontWeight: 600, color: hotTab ? C.red : C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{title}</div>
    </div>
    <div style={{padding: '10px 14px', borderBottom: `2px solid ${C.line}`, background: '#fff'}}>
      <div style={{padding: '7px 16px', borderRadius: 999, background: C.panel, border: `2px solid ${hotUrl ? C.red : 'transparent'}`, fontFamily: MONO, fontSize: 18, color: C.muted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{url}</div>
    </div>
    <div style={{height, overflow: 'hidden', background: '#fff'}}>
      {!blank && (
        <div style={{transform: `scale(${zoom})`, transformOrigin: 'top left', width: `${100 / zoom}%`, padding: 8, boxSizing: 'border-box', fontFamily: PAGE_FONT, fontSize: 16, lineHeight: 1.25, color: '#000'}}>{children}</div>
      )}
    </div>
  </div>
);

/**
 * Màn hình điện thoại (bề rộng trang `pageWidth` px được thu vào khung rộng `width`). Dùng để cho thấy trang bị thu nhỏ hay vừa khít.
 * `cut`: chỉ vẽ phần trên của điện thoại, mép dưới mờ dần vào nền; dùng khi khung rộng (để chữ trong trang đủ lớn)
 * mà chiều cao hình không đủ cho cả chiếc điện thoại.
 */
export const PhoneFrame: React.FC<{width?: number; height?: number; pageWidth: number; label?: string; tone?: Tone; cut?: boolean; children?: React.ReactNode}> = ({width = 300, height = 520, pageWidth, label, tone = 'plain', cut, children}) => {
  const [bd, , fg] = TONE[tone];
  const k = (width - 20) / pageWidth;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, flexShrink: 0}}>
      <div style={{position: 'relative', width, height}}>
        <div style={{width, height, borderRadius: cut ? '34px 34px 0 0' : 34, border: `10px solid ${C.ink}`, borderBottom: cut ? 'none' : undefined, outline: tone === 'plain' ? undefined : `4px solid ${bd}`, outlineOffset: 4, background: '#fff', overflow: 'hidden', boxSizing: 'border-box'}}>
          <div style={{height: 22, display: 'flex', justifyContent: 'center', alignItems: 'center'}}><i style={{width: 70, height: 8, borderRadius: 99, background: C.line, display: 'block'}} /></div>
          <div style={{transform: `scale(${k})`, transformOrigin: 'top left', width: pageWidth, padding: 8, boxSizing: 'border-box', fontFamily: PAGE_FONT, fontSize: 16, lineHeight: 1.25, color: '#000'}}>{children}</div>
        </div>
        {cut && <div style={{position: 'absolute', left: -12, right: -12, bottom: -10, height: 70, background: `linear-gradient(to bottom, rgba(255,253,252,0), ${C.bg} 78%)`}} />}
      </div>
      {label && <div style={{fontFamily: MONO, fontSize: 20, fontWeight: 700, color: tone === 'plain' ? C.muted : fg, whiteSpace: 'nowrap'}}>{label}</div>}
    </div>
  );
};

/* ---------------- Cây phần tử ---------------- */

export type DomNode = {id: string; tag: string; note?: string; children?: DomNode[]};

const flatten = (n: DomNode, depth = 0, last: boolean[] = []): {n: DomNode; depth: number; last: boolean[]}[] => [
  {n, depth, last},
  ...(n.children ?? []).flatMap((c, i, arr) => flatten(c, depth + 1, [...last, i === arr.length - 1])),
];

/**
 * Cây phần tử vẽ theo dạng thụt lề có nét nối. `shown`: số nút đã hiện (theo thứ tự từ trên xuống);
 * `hot`: id các nút đang nói (viền đỏ); `tones`: màu riêng cho từng id. `note` là ghi chú xám bên phải nút.
 */
export const DomTree: React.FC<{root: DomNode; shown?: number; hot?: string[]; tones?: Record<string, Tone>; size?: number; rowH?: number; indent?: number}> =
  ({root, shown = 999, hot = [], tones = {}, size = 26, rowH = 62, indent = 64}) => {
  const rows = flatten(root);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', flexShrink: 0}}>
      {rows.map(({n, depth, last}, i) => {
        const on = i < shown;
        const tone: Tone = hot.includes(n.id) ? 'hot' : tones[n.id] ?? 'plain';
        const [bd, bg, fg] = TONE[tone];
        return (
          <div key={n.id} style={{height: rowH, display: 'flex', alignItems: 'center', opacity: on ? 1 : 0}}>
            {last.map((isLast, d) => {
              const mine = d === depth - 1;
              // nét dọc của các cấp tổ tiên còn anh em phía dưới; ở cấp của chính nút thì vẽ khuỷu
              if (!mine && isLast) return <span key={d} style={{width: indent, flexShrink: 0}} />;
              return (
                <span key={d} style={{width: indent, height: rowH, flexShrink: 0, position: 'relative'}}>
                  <i style={{position: 'absolute', left: 22, top: 0, height: mine && isLast ? rowH / 2 : rowH, borderLeft: `3px solid ${C.line}`}} />
                  {mine && <i style={{position: 'absolute', left: 22, top: rowH / 2 - 1, width: indent - 26, borderTop: `3px solid ${C.line}`}} />}
                </span>
              );
            })}
            <span style={{padding: '6px 18px', borderRadius: 12, border: `3px solid ${tone === 'plain' ? C.ink : bd}`, background: bg, fontFamily: MONO, fontSize: size, fontWeight: 800, color: tone === 'plain' ? C.ink : fg, whiteSpace: 'nowrap'}}>{n.tag}</span>
            {n.note && <span style={{marginLeft: 14, fontFamily: FONT, fontSize: Math.max(20, size - 6), color: C.muted, whiteSpace: 'nowrap'}}>{n.note}</span>}
          </div>
        );
      })}
    </div>
  );
};

/* ---------------- Giải phẫu một thẻ ---------------- */

export type TagPart = {text: string; label?: string; tone?: Tone; show?: boolean};

/**
 * Một dòng mã phóng to, chia thành các phần có nhãn bên dưới (thẻ mở, thuộc tính, giá trị, nội dung, thẻ đóng).
 * Phần có `show === false` chưa lộ nhãn (chữ vẫn hiện, màu mực).
 */
export const TagAnatomy: React.FC<{parts: TagPart[]; size?: number}> = ({parts, size = 40}) => (
  <div style={{display: 'inline-flex', alignItems: 'flex-start', padding: '22px 28px 16px', borderRadius: 20, background: '#fff', border: `2px solid ${C.line}`, boxShadow: SHADOW}}>
    {parts.map((p, i) => {
      const lit = p.label !== undefined && p.show !== false;
      const [bd, bg, fg] = TONE[lit ? p.tone ?? 'hot' : 'plain'];
      return (
        <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <span style={{fontFamily: MONO, fontSize: size, fontWeight: 700, color: lit ? fg : C.ink, background: lit ? bg : 'transparent', borderRadius: 8, padding: '2px 3px', whiteSpace: 'pre'}}>{p.text}</span>
          <span style={{height: 14, width: '80%', borderLeft: `3px solid ${lit ? bd : 'transparent'}`, borderRight: `3px solid ${lit ? bd : 'transparent'}`, borderBottom: `3px solid ${lit ? bd : 'transparent'}`, marginTop: 6, boxSizing: 'border-box'}} />
          {/* Nhãn đặt trong ô rộng 0 để nhãn dài hơn đoạn mã không đẩy giãn khoảng cách giữa các ký tự của dòng mã. */}
          <span style={{width: 0, display: 'flex', justifyContent: 'center', marginTop: 6, minHeight: 30}}>
            <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: fg, whiteSpace: 'nowrap', opacity: lit ? 1 : 0}}>{p.label ?? ''}</span>
          </span>
        </div>
      );
    })}
  </div>
);

/* ---------------- Hộp lồng nhau (cấu trúc html / head / body) ---------------- */

/** Hộp có nhãn thẻ ở góc trên trái, chứa hộp con: cho thấy thẻ nào nằm trong thẻ nào. */
export const NestBox: React.FC<{tag: string; note?: string; tone?: Tone; on?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({tag, note, tone = 'plain', on = true, style, children}) => {
  const [bd, bg, fg] = TONE[tone];
  return (
    <div style={{border: `3px solid ${tone === 'plain' ? C.ink : bd}`, background: bg, borderRadius: 16, padding: '12px 18px 16px', boxSizing: 'border-box', opacity: on ? 1 : 0, ...style}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: children ? 10 : 0}}>
        <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: tone === 'plain' ? C.ink : fg}}>{tag}</span>
        {note && <span style={{fontFamily: FONT, fontSize: 22, color: C.muted}}>{note}</span>}
      </div>
      {children}
    </div>
  );
};

/* ---------------- Bảng kết quả trình kiểm ---------------- */

/** `warn`: hàng là cảnh báo của trình kiểm (dấu chấm than màu hổ phách), không phải lỗi; bỏ trống thì vẽ như trước. */
export type CheckRow = {file: string; ok: boolean; result: string; detail?: string; show?: boolean; warn?: boolean};

const CheckMark: React.FC<{ok: boolean; warn?: boolean}> = ({ok, warn}) => (
  <svg width={32} height={32} viewBox="0 0 30 30" style={{flexShrink: 0}}>
    <circle cx="15" cy="15" r="14" fill={warn ? C.amber : ok ? C.green : C.red} />
    {warn ? <path d="M15 7 V16.5 M15 22.5 V23" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      : ok ? <path d="M8 15 L13 20 L22 10" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
        : <path d="M10 10 L20 20 M20 10 L10 20" stroke="#fff" strokeWidth="4" strokeLinecap="round" />}
  </svg>
);

/**
 * Bảng kết quả của trình kiểm (W3C cho HTML, CSS): mỗi hàng là một tệp gửi kiểm và kết quả.
 * `detail` là thông báo nguyên văn của trình kiểm (chữ đơn cách, xám). Hàng có `show === false` chưa hiện (vẫn giữ chỗ).
 */
export const ValidatorPanel: React.FC<{title: string; rows: CheckRow[]; width?: number; fileW?: number}> = ({title, rows, width = 1000, fileW = 300}) => (
  <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
    <div style={{padding: '12px 24px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.muted}}>{title}</div>
    {rows.map((r, i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '14px 24px', borderTop: i ? `2px solid ${C.line}` : undefined, opacity: r.show === false ? 0 : 1}}>
        <div style={{width: fileW, flexShrink: 0, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.ink}}>{r.file}</div>
        <CheckMark ok={r.ok} warn={r.warn} />
        <div style={{minWidth: 0}}>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: r.warn ? C.amber : r.ok ? C.green : C.red}}>{r.result}</div>
          {r.detail && <div style={{fontFamily: MONO, fontSize: 20, color: C.muted, marginTop: 4}}>{r.detail}</div>}
        </div>
      </div>
    ))}
  </div>
);

/* ---------------- Địa chỉ trang tách phần (Session 01, 03) ---------------- */

export type UrlPart = {text: string; label?: string; tone?: Tone; show?: boolean};

/**
 * Thanh địa chỉ phóng to, tách thành các phần có nhãn bên dưới (giao thức, tên miền, đường dẫn; Session 03 thêm chuỗi truy vấn).
 * Phần không có `label` (ví dụ "://") là chữ nối, màu xám. Phần có `show === false` chưa lộ nhãn (chữ vẫn hiện, màu mực).
 * `hot` viền đỏ cả thanh (địa chỉ đang gây lỗi).
 */
export const UrlParts: React.FC<{parts: UrlPart[]; size?: number; hot?: boolean; labelSize?: number}> = ({parts, size = 40, hot, labelSize = 22}) => (
  <div style={{display: 'inline-flex', alignItems: 'flex-start', padding: `${Math.round(size * 0.4)}px ${Math.round(size * 0.9)}px ${Math.round(size * 0.3)}px`, borderRadius: 999, background: '#fff', border: `3px solid ${hot ? C.red : C.line}`, boxShadow: SHADOW, flexShrink: 0}}>
    {parts.map((p, i) => {
      const lit = p.label !== undefined && p.show !== false;
      const [bd, bg, fg] = TONE[lit ? p.tone ?? 'sky' : 'plain'];
      return (
        <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <span style={{fontFamily: MONO, fontSize: size, fontWeight: 700, color: lit ? fg : p.label === undefined ? C.muted : C.ink, background: lit ? bg : 'transparent', borderRadius: 8, padding: '2px 3px', whiteSpace: 'pre'}}>{p.text}</span>
          <span style={{height: 12, width: '86%', borderLeft: `3px solid ${lit ? bd : 'transparent'}`, borderRight: `3px solid ${lit ? bd : 'transparent'}`, borderBottom: `3px solid ${lit ? bd : 'transparent'}`, marginTop: 5, boxSizing: 'border-box'}} />
          <span style={{width: 0, display: 'flex', justifyContent: 'center', marginTop: 4, minHeight: labelSize * 1.4}}>
            <span style={{fontFamily: FONT, fontSize: labelSize, fontWeight: 700, color: fg, whiteSpace: 'nowrap', opacity: lit ? 1 : 0}}>{p.label ?? ''}</span>
          </span>
        </div>
      );
    })}
  </div>
);

/* ---------------- Mã trạng thái ---------------- */

/** Hộp mã trạng thái của phản hồi: số lớn và nghĩa tiếng Việt (200 thành công, 404 không có tệp). */
export const StatusBadge: React.FC<{code: string; text: string; ok: boolean; size?: number}> = ({code, text, ok, size = 44}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, padding: '8px 20px', borderRadius: 16, border: `3px solid ${ok ? C.green : C.red}`, background: ok ? C.greenSoft : C.redSoft, flexShrink: 0}}>
    <span style={{fontFamily: MONO, fontSize: size, fontWeight: 800, color: ok ? C.green : C.red, lineHeight: 1.1}}>{code}</span>
    <span style={{fontFamily: FONT, fontSize: Math.max(22, Math.round(size * 0.55)), fontWeight: 700, color: ok ? C.green : C.red, lineHeight: 1.25, whiteSpace: 'nowrap'}}>{text}</span>
  </div>
);

/* ---------------- Luồng yêu cầu – phản hồi (Session 01, 03) ---------------- */

export type FlowNode = {title: string; sub?: string; tone?: Tone; on?: boolean; dim?: boolean};
export type FlowStep = {n?: number; label: string; tone?: Tone; show?: boolean};

const FlowIcon: React.FC<{kind: 'client' | 'server' | 'dns'; color: string}> = ({kind, color}) => (
  <svg width={54} height={54} viewBox="0 0 54 54" style={{flexShrink: 0}}>
    {kind === 'client' && <><rect x="5" y="8" width="44" height="30" rx="4" fill="none" stroke={color} strokeWidth="4" /><path d="M19 47 H35 M27 38 V47" stroke={color} strokeWidth="4" strokeLinecap="round" /></>}
    {kind === 'server' && <>{[6, 21, 36].map((y) => <g key={y}><rect x="7" y={y} width="40" height="12" rx="3" fill="none" stroke={color} strokeWidth="4" /><circle cx="15" cy={y + 6} r="2.4" fill={color} /></g>)}</>}
    {kind === 'dns' && <><rect x="9" y="6" width="36" height="42" rx="4" fill="none" stroke={color} strokeWidth="4" /><path d="M17 17 H37 M17 27 H37 M17 37 H30" stroke={color} strokeWidth="4" strokeLinecap="round" /></>}
  </svg>
);

const FlowBox: React.FC<{kind: 'client' | 'server' | 'dns'; node: FlowNode; x: number; y: number; w: number; h: number}> = ({kind, node, x, y, w, h}) => {
  const tone: Tone = node.dim ? 'dim' : node.tone ?? 'plain';
  const [bd, bg, fg] = TONE[tone];
  const ink = tone === 'plain' ? C.ink : fg;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 18, border: `3px ${node.dim ? 'dashed' : 'solid'} ${tone === 'plain' ? C.ink : bd}`, background: bg, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', opacity: node.on === false ? 0 : 1}}>
      <FlowIcon kind={kind} color={ink} />
      <div style={{minWidth: 0}}>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: ink, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{node.title}</div>
        {node.sub && <div style={{fontFamily: FONT, fontSize: 20, color: C.muted, lineHeight: 1.25, marginTop: 2}}>{node.sub}</div>}
      </div>
    </div>
  );
};

const StepNum: React.FC<{n?: number; color: string}> = ({n, color}) => n === undefined ? null : (
  <span style={{width: 32, height: 32, borderRadius: 99, background: color, color: '#fff', fontFamily: MONO, fontSize: 20, fontWeight: 800, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{n}</span>
);

/**
 * Một lần tải trang: máy khách (trái), máy chủ (phải), tùy chọn hệ thống tên miền (phía trên máy khách).
 * `ask` / `answer`: máy khách hỏi hệ thống tên miền và nhận địa chỉ IP (hai mũi tên dọc);
 * `request` / `response`: yêu cầu và phản hồi giữa máy khách và máy chủ (hai mũi tên ngang);
 * `status`: hộp mã trạng thái đặt phía trên máy chủ. Bước có `show === false` chưa hiện (vẫn giữ chỗ).
 * Dùng lại ở Session 03 cho biểu mẫu: `request.label` là "GET /tim?q=…" hoặc "POST /dat-sach", bỏ `dns`.
 */
export const RequestFlow: React.FC<{
  client: FlowNode; server: FlowNode; dns?: FlowNode;
  ask?: FlowStep; answer?: FlowStep; request?: FlowStep; response?: FlowStep;
  status?: {code: string; text: string; ok: boolean; show?: boolean};
  width?: number; nodeW?: number;
}> = ({client, server, dns, ask, answer, request, response, status, width = 1260, nodeW = 370}) => {
  const nodeH = 124, dnsH = 108, gapV = 118;
  const top = dns ? dnsH + gapV : status ? 96 : 0;
  const H = top + nodeH;
  const x1 = nodeW + 10, x2 = width - nodeW - 10; // hai đầu mũi tên ngang
  const yReq = top + 44, yRes = top + nodeH - 16;
  const col = (s?: FlowStep) => TONE[s?.tone ?? 'plain'][2];
  const hLabel = (s: FlowStep, y: number): React.ReactNode => (
    <div style={{position: 'absolute', left: x1, width: x2 - x1, top: y - 44, display: 'flex', justifyContent: 'center', opacity: s.show === false ? 0 : 1}}>
      <span style={{display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: col(s), whiteSpace: 'nowrap'}}><StepNum n={s.n} color={col(s)} />{s.label}</span>
    </div>
  );
  const xa = nodeW * 0.3, xb = nodeW * 0.72; // mũi tên lên, mũi tên xuống
  const vLabel = (s: FlowStep, y: number): React.ReactNode => (
    <div style={{position: 'absolute', left: xb + 26, top: y, display: 'flex', alignItems: 'center', gap: 10, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: col(s), whiteSpace: 'nowrap', opacity: s.show === false ? 0 : 1}}><StepNum n={s.n} color={col(s)} />{s.label}</div>
  );
  return (
    <div style={{position: 'relative', width, height: H, flexShrink: 0}}>
      <svg width={width} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        {dns && ask && ask.show !== false && <g stroke={col(ask)} fill={col(ask)}><path d={`M${xa} ${top - 8} V${dnsH + 20}`} strokeWidth={4} /><path d={`M${xa - 9} ${dnsH + 22} L${xa} ${dnsH + 6} L${xa + 9} ${dnsH + 22} Z`} stroke="none" /></g>}
        {dns && answer && answer.show !== false && <g stroke={col(answer)} fill={col(answer)}><path d={`M${xb} ${dnsH + 8} V${top - 20}`} strokeWidth={4} /><path d={`M${xb - 9} ${top - 22} L${xb} ${top - 6} L${xb + 9} ${top - 22} Z`} stroke="none" /></g>}
        {request && request.show !== false && <g stroke={col(request)} fill={col(request)}><path d={`M${x1} ${yReq} H${x2 - 16}`} strokeWidth={4} /><path d={`M${x2 - 18} ${yReq - 9} L${x2 - 2} ${yReq} L${x2 - 18} ${yReq + 9} Z`} stroke="none" /></g>}
        {response && response.show !== false && <g stroke={col(response)} fill={col(response)}><path d={`M${x2} ${yRes} H${x1 + 16}`} strokeWidth={4} /><path d={`M${x1 + 18} ${yRes - 9} L${x1 + 2} ${yRes} L${x1 + 18} ${yRes + 9} Z`} stroke="none" /></g>}
      </svg>
      {dns && <FlowBox kind="dns" node={dns} x={0} y={0} w={nodeW} h={dnsH} />}
      <FlowBox kind="client" node={client} x={0} y={top} w={nodeW} h={nodeH} />
      <FlowBox kind="server" node={server} x={width - nodeW} y={top} w={nodeW} h={nodeH} />
      {dns && ask && vLabel(ask, dnsH + 14)}
      {dns && answer && vLabel(answer, dnsH + 66)}
      {request && hLabel(request, yReq)}
      {response && hLabel(response, yRes)}
      {status && <div style={{position: 'absolute', right: 0, top: top - 84, opacity: status.show === false ? 0 : 1}}><StatusBadge code={status.code} text={status.text} ok={status.ok} size={38} /></div>}
    </div>
  );
};

/* ---------------- Sơ đồ lưới ô của bảng (Session 01 Lesson 04 trở đi) ---------------- */

/** Một ô viết trong mã: `kind` th (ô tiêu đề) hoặc td (ô dữ liệu); `colspan`, `rowspan` như trong HTML. `show === false`: chưa hiện (vẫn giữ chỗ). */
export type GridCell = {text: string; kind?: 'th' | 'td'; colspan?: number; rowspan?: number; tone?: Tone; show?: boolean};
/**
 * Một hàng (một `tr`): các ô theo thứ tự viết. `part`: phần của bảng (thead, tbody, tfoot) để vẽ nhãn ở lề trái.
 * `mask`: che các ô của hàng bằng một khung nét đứt có chữ (ví dụ "viết mấy ô?") khi chưa muốn lộ số ô.
 */
export type GridRow = {cells: GridCell[]; part?: string; mask?: string; show?: boolean};
export type GridPlaced = {r: number; c: number; cs: number; rs: number; cell: GridCell};
export type GridLayout = {
  cols: number;
  placed: GridPlaced[];
  /** Mỗi hàng: số ô viết, số cột các ô đó chiếm, số cột đã có ô từ hàng trên trải xuống, tổng số cột của hàng. */
  perRow: {written: number; own: number; held: number; total: number}[];
  /** occ[r][c]: vị trí (hàng r, cột c) đã có ô hay chưa. */
  occ: boolean[][];
};

/**
 * Đặt các ô vào lưới theo quy tắc của HTML: ô lần lượt vào cột trống đầu tiên của hàng, bỏ qua cột đã bị ô có `rowspan`
 * của hàng trên giữ chỗ; hàng viết thừa ô thì bảng nở thêm cột. Hàm thuần, dùng được để lấy con số cho bộ đếm.
 */
export const layoutTable = (rows: GridRow[]): GridLayout => {
  const occ: boolean[][] = rows.map(() => []);
  const placed: GridPlaced[] = [];
  const perRow: GridLayout['perRow'] = [];
  rows.forEach((row, r) => {
    const held = occ[r].filter(Boolean).length;
    let c = 0, own = 0;
    row.cells.forEach((cell) => {
      while (occ[r][c]) c++;
      const cs = Math.max(1, cell.colspan ?? 1);
      const rs = Math.min(Math.max(1, cell.rowspan ?? 1), rows.length - r);
      for (let y = r; y < r + rs; y++) for (let x = c; x < c + cs; x++) occ[y][x] = true;
      placed.push({r, c, cs, rs, cell});
      c += cs;
      own += cs;
    });
    perRow.push({written: row.cells.length, own, held, total: own + held});
  });
  const cols = Math.max(0, ...occ.map((o) => o.length));
  return {cols, placed, perRow, occ};
};

const GridArrow: React.FC<{dir: 'down' | 'right'; color: string}> = ({dir, color}) => (
  <svg width={22} height={22} viewBox="0 0 22 22" style={{flexShrink: 0, transform: dir === 'down' ? 'rotate(90deg)' : undefined}}>
    <path d="M2 11 H15" stroke={color} strokeWidth={3.5} strokeLinecap="round" />
    <path d="M12 4 L20 11 L12 18 Z" fill={color} />
  </svg>
);

/**
 * Sơ đồ lưới ô của một bảng HTML: hình vẽ có đường kẻ và tô màu để thấy ô nào là ô nào (trang thật chưa có CSS thì không có đường kẻ).
 * - `rows`: các hàng với ô theo thứ tự viết; vị trí do `layoutTable` tính, kể cả ô gộp và hàng thừa ô làm bảng nở thêm cột.
 * - `colW`: bề rộng cột (một số, hoặc mảng theo cột; cột nở thêm dùng số cuối). `expectCols`: số cột đúng của bảng; cột vượt quá tô đỏ,
 *   và bộ đếm so tổng của từng hàng với số này.
 * - `colLabels`: hiện nhãn "cột 1, cột 2…" phía trên. `partNames`: tên tiếng Việt của từng phần ({thead: 'đầu bảng'}), vẽ ở lề trái khi hàng có `part`.
 * - `count`: số hàng (tính từ trên) đã hiện bộ đếm bên phải: số ô viết, số cột chúng chiếm, số cột từ hàng trên trải xuống, tổng. Bỏ trống: không vẽ bộ đếm.
 * - `partCol`: luôn chừa cột nhãn phần ở lề trái (kể cả khi chưa hàng nào có `part`) để bố cục không nhảy.
 * - `rowHot`: hàng đang đếm (viền xanh dương). `showEmpty`: vị trí không có ô nào vẽ khung nét đứt. `spanTag`: ghi `colspan="…"`, `rowspan="…"` kèm mũi tên trong ô gộp.
 */
export const TableGrid: React.FC<{
  rows: GridRow[]; colW?: number | number[]; rowH?: number; gap?: number; size?: number; expectCols?: number;
  colLabels?: boolean; partNames?: Record<string, string>; partCol?: boolean; count?: number; rowHot?: number; showEmpty?: boolean; spanTag?: boolean;
}> = ({rows, colW = 200, rowH = 60, gap = 6, size = 24, expectCols, colLabels, partNames, partCol, count, rowHot, showEmpty, spanTag = true}) => {
  const {cols, placed, perRow, occ} = layoutTable(rows);
  const wOf = (c: number) => (typeof colW === 'number' ? colW : colW[Math.min(c, colW.length - 1)]);
  const xOf = (c: number) => { let x = 0; for (let k = 0; k < c; k++) x += wOf(k) + gap; return x; };
  const spanW = (c: number, cs: number) => xOf(c + cs) - xOf(c) - gap;
  const yOf = (r: number) => r * (rowH + gap);
  const gridW = xOf(cols) - gap, gridH = yOf(rows.length) - gap;
  const hasParts = partCol ?? rows.some((r) => r.part);
  const partW = hasParts ? 176 : 0;
  const topH = colLabels || count !== undefined ? 38 : 0;
  const CW = 126; // bề rộng một cột của bộ đếm
  const countX = partW + gridW + 28;
  const totalW = count !== undefined ? countX + 4 * CW + 3 * gap : partW + gridW;
  const rowOn = (r: number) => rows[r].show !== false;
  // các nhóm hàng liền nhau cùng một phần của bảng
  const groups: {part: string; from: number; to: number}[] = [];
  rows.forEach((row, r) => {
    if (!row.part) return;
    const last = groups[groups.length - 1];
    if (last && last.part === row.part && last.to === r - 1) last.to = r; else groups.push({part: row.part, from: r, to: r});
  });
  const good = expectCols ?? cols;
  const heads = ['ô viết', 'cột chiếm', 'từ hàng trên', 'tổng số cột'];
  return (
    <div style={{position: 'relative', width: totalW, height: topH + gridH, flexShrink: 0}}>
      {colLabels && Array.from({length: cols}, (_, c) => (
        <div key={c} style={{position: 'absolute', left: partW + xOf(c), top: 0, width: wOf(c), textAlign: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 700, color: c >= good ? C.red : C.muted, whiteSpace: 'nowrap'}}>cột {c + 1}</div>
      ))}
      {count !== undefined && heads.map((h, k) => (
        <div key={h} style={{position: 'absolute', left: countX + k * (CW + gap), top: 0, width: CW, textAlign: 'center', fontFamily: FONT, fontSize: 19, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{h}</div>
      ))}
      {groups.map((g) => {
        const on = rows.slice(g.from, g.to + 1).some((_, k) => rowOn(g.from + k));
        return (
          <div key={g.part + g.from} style={{position: 'absolute', left: 0, top: topH + yOf(g.from), width: partW - 14, height: yOf(g.to) + rowH - yOf(g.from), boxSizing: 'border-box', borderLeft: `6px solid ${C.ink}`, borderRadius: 6, paddingLeft: 12, display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: on ? 1 : 0}}>
            <span style={{fontFamily: MONO, fontSize: 23, fontWeight: 800, color: C.ink, lineHeight: 1.15}}>{g.part}</span>
            {partNames?.[g.part] && <span style={{fontFamily: FONT, fontSize: 20, color: C.muted, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{partNames[g.part]}</span>}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: partW, top: topH, width: gridW, height: gridH}}>
        {rowHot !== undefined && rowHot >= 0 && rowHot < rows.length && (
          <div style={{position: 'absolute', left: -7, top: yOf(rowHot) - 7, width: gridW + 14, height: rowH + 14, boxSizing: 'border-box', border: `3px solid ${C.sky}`, borderRadius: 14, background: C.skySoft}} />
        )}
        {showEmpty && rows.map((_, r) => Array.from({length: cols}, (_x, c) => occ[r][c] ? null : (
          <div key={`${r}-${c}`} style={{position: 'absolute', left: xOf(c), top: yOf(r), width: wOf(c), height: rowH, boxSizing: 'border-box', border: `2px dashed ${C.line}`, borderRadius: 10, background: C.panel, opacity: rowOn(r) ? 1 : 0}} />
        )))}
        {placed.map(({r, c, cs, rs, cell}, i) => {
          const th = cell.kind === 'th';
          const extra = c + cs > good;
          const tone: Tone = cell.tone ?? (extra ? 'bad' : th ? 'sky' : 'plain');
          const [bd, bg, fg] = TONE[tone];
          const on = rowOn(r) && cell.show !== false && !rows[r].mask;
          const merged = cs > 1 || rs > 1;
          return (
            <div key={i} style={{position: 'absolute', left: xOf(c), top: yOf(r), width: spanW(c, cs), height: yOf(r + rs) - gap - yOf(r), boxSizing: 'border-box', border: `3px solid ${tone === 'plain' ? C.muted : bd}`, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: th ? 'center' : 'flex-start', padding: '0 14px', opacity: on ? 1 : 0}}>
              <span style={{fontFamily: FONT, fontSize: size, fontWeight: th ? 800 : 500, color: tone === 'plain' || (th && tone === 'sky') ? C.ink : fg, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontFeatureSettings: '"calt" 0'}}>{cell.text}</span>
              {spanTag && merged && (
                <span style={{position: 'absolute', right: 10, bottom: rs > 1 ? 6 : (rowH - 6 - 28) / 2, display: 'flex', alignItems: 'center', gap: 6, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: fg, whiteSpace: 'nowrap'}}>
                  {cs > 1 && <>colspan="{cs}"<GridArrow dir="right" color={fg} /></>}
                  {rs > 1 && <>rowspan="{rs}"<GridArrow dir="down" color={fg} /></>}
                </span>
              )}
            </div>
          );
        })}
        {rows.map((row, r) => {
          if (!row.mask || !rowOn(r)) return null;
          // các cột của hàng chưa bị ô từ hàng trên giữ chỗ
          const mine = (c: number) => placed.some((p) => p.r === r && c >= p.c && c < p.c + p.cs);
          const free = Array.from({length: Math.max(cols, 1)}, (_, c) => c).filter((c) => !occ[r][c] || mine(c));
          const c0 = Math.min(...free), c1 = Math.max(...free);
          return (
            <div key={`m${r}`} style={{position: 'absolute', left: xOf(c0), top: yOf(r), width: spanW(c0, c1 - c0 + 1), height: rowH, boxSizing: 'border-box', border: `3px dashed ${C.sky}`, borderRadius: 10, background: C.skySoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: size, fontWeight: 700, color: C.sky, whiteSpace: 'nowrap'}}>{row.mask}</div>
          );
        })}
      </div>
      {count !== undefined && rows.map((row, r) => {
        const on = r < count && rowOn(r) && !row.mask;
        const {written, own, held, total} = perRow[r];
        const ok = total === good;
        const vals: [string, string, string, string][] = [
          [String(written), C.ink, '#fff', C.line], [String(own), C.ink, '#fff', C.line],
          [`+ ${held}`, held ? C.amber : C.muted, held ? C.amberSoft : '#fff', held ? C.amber : C.line],
          [`= ${total}`, ok ? C.green : C.red, ok ? C.greenSoft : C.redSoft, ok ? C.green : C.red],
        ];
        return vals.map(([v, fg, bg, bd], k) => (
          <div key={`${r}-${k}`} style={{position: 'absolute', left: countX + k * (CW + gap), top: topH + yOf(r) + 5, width: CW, height: rowH - 10, boxSizing: 'border-box', borderRadius: 10, border: `2px solid ${bd}`, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 27, fontWeight: 800, color: fg, opacity: on ? 1 : 0}}>{v}</div>
        ));
      })}
    </div>
  );
};

/* ---------------- Biểu mẫu kiểu mặc định của trình duyệt (Session 03 trở đi) ---------------- */

/**
 * Màu của ô nhập và nút theo kiểu mặc định của trình duyệt nhân Chromium khi trang chưa có CSS
 * (vẽ theo ảnh chụp Edge/Chrome 157): viền xám mảnh, nút nền xám nhạt. Đây là "nội dung trang", như màu liên kết mặc định.
 */
const UA_FORM = {border: '#767676', button: '#efefef', text: '#000'};
/** Phông của ô nhập và nút mặc định (13,33 px, không chân), khác phông có chân của chữ trang. */
export const FORM_FONT = 'Arial, Helvetica, sans-serif';

/**
 * Ô nhập một dòng (`input type="text"`) kiểu mặc định, vẽ theo px thật của trang (đặt trong BrowserFrame / PhoneFrame, chữ trang 16 px).
 * `value`: chữ đã gõ; `focus`: ô đang có con trỏ (khung xanh dương là quy ước của hình, kèm vạch con trỏ sau chữ);
 * `tone`: tô nền và viền khi lời đọc nói tới ô; `width`: bề rộng ngoài theo px trang (mặc định 177, đo trên ảnh chụp 390 px).
 */
export const FormInput: React.FC<{value?: string; width?: number; focus?: boolean; caret?: boolean; tone?: Tone}> = ({value = '', width = 177, focus, caret = true, tone}) => {
  const bd = tone ? TONE[tone][0] : UA_FORM.border;
  const bg = tone ? TONE[tone][1] : '#fff';
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', width, height: 21, boxSizing: 'border-box', verticalAlign: 'middle', padding: '1px 3px', border: `1px solid ${bd}`, borderRadius: 2, background: bg, fontFamily: FORM_FONT, fontSize: 13.33, color: UA_FORM.text, whiteSpace: 'nowrap', overflow: 'hidden', outline: focus ? `2px solid ${C.sky}` : undefined, outlineOffset: 1}}>
      {value}
      {focus && caret && <span style={{display: 'inline-block', width: 1, height: 15, background: UA_FORM.text, marginLeft: 1}} />}
    </span>
  );
};

/** Nút (`button`) kiểu mặc định: nền xám nhạt, viền xám mảnh, chữ 13,33 px. `pressed`: đang bấm (nền đậm hơn); `tone`: tô khi lời đọc nói tới. */
export const FormButton: React.FC<{text: string; pressed?: boolean; tone?: Tone}> = ({text, pressed, tone}) => {
  const bd = tone ? TONE[tone][0] : UA_FORM.border;
  const bg = tone ? TONE[tone][1] : UA_FORM.button;
  return (
    <span style={{display: 'inline-block', verticalAlign: 'middle', padding: '1px 6px', border: `1px solid ${bd}`, borderRadius: 2, background: pressed ? C.line : bg, fontFamily: FORM_FONT, fontSize: 13.33, lineHeight: '16px', color: UA_FORM.text, whiteSpace: 'nowrap'}}>{text}</span>
  );
};

/** Con trỏ chuột (mũi tên đen viền trắng) kèm vòng bấm xanh dương; đặt tuyệt đối trong một khối `position: relative`. */
export const ClickCursor: React.FC<{x: number; y: number; size?: number; ring?: boolean}> = ({x, y, size = 30, ring = true}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
    {ring && <circle cx="9" cy="9" r="8" fill="none" stroke={C.sky} strokeWidth="3" />}
    <path d="M9 7 L9 31 L15 25 L20 36 L25 34 L20 23 L29 23 Z" fill={C.ink} stroke="#fff" strokeWidth="2" />
  </svg>
);

/* ---------------- Cặp tên = giá trị và yêu cầu gửi đi (Session 03 trở đi) ---------------- */

/**
 * Một cặp tên = giá trị mà trình duyệt tạo từ một ô có `name`: tên (chữ đơn cách) bên trái, giá trị bên phải.
 * `name` là '?' khi chưa lộ tên (pha dự đoán). `tone` tô viền theo nghĩa. `show === false`: ẩn, vẫn giữ chỗ.
 */
export const FieldPair: React.FC<{name: string; value: string; tone?: Tone; size?: number; show?: boolean}> = ({name, value, tone = 'plain', size = 28, show = true}) => {
  const [bd, bg, fg] = TONE[tone];
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '6px 18px', borderRadius: 14, border: `3px solid ${tone === 'plain' ? C.ink : bd}`, background: bg, opacity: show ? 1 : 0, flexShrink: 0}}>
      <span style={{fontFamily: MONO, fontSize: size, fontWeight: 800, color: tone === 'plain' ? C.ink : fg, whiteSpace: 'nowrap'}}>{name}</span>
      <span style={{fontFamily: MONO, fontSize: size, fontWeight: 700, color: C.muted}}>=</span>
      <span style={{fontFamily: FONT, fontSize: size, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap'}}>{value}</span>
    </span>
  );
};

/** Màu nhận diện phương thức gửi trên mọi hình của môn: GET xanh dương, POST hổ phách (chỉ để phân biệt, không mang nghĩa đúng / sai). */
export const METHOD_TONE: Record<string, Tone> = {GET: 'sky', POST: 'amber'};

/** Nhãn phương thức gửi (GET, POST) dạng viên, màu theo METHOD_TONE. */
export const MethodTag: React.FC<{method: string; size?: number}> = ({method, size = 26}) => {
  const [bd, bg, fg] = TONE[METHOD_TONE[method] ?? 'plain'];
  return <span style={{display: 'inline-block', padding: '3px 14px', borderRadius: 10, border: `3px solid ${bd}`, background: bg, fontFamily: MONO, fontSize: size, fontWeight: 800, color: fg, whiteSpace: 'nowrap', lineHeight: 1.2}}>{method}</span>;
};

/**
 * Yêu cầu mà máy chủ nhận được, hai phần xếp dọc: dòng yêu cầu (phương thức, đường dẫn, chuỗi truy vấn, phiên bản giao thức)
 * và thân yêu cầu. Chuỗi trên hình chép nguyên văn từ lần gửi thật (có mã %), không tự đổi ký tự.
 * - `path`: đường dẫn (địa chỉ nhận); `query`: phần sau dấu `?` (bỏ trống: không có chuỗi truy vấn); `body`: thân (bỏ trống: "(trống)").
 * - `hot`: phần đang nói, tô theo màu của phương thức ('query' hoặc 'body'); `bodyTone`: tô riêng phần thân (ví dụ 'bad' khi thiếu cặp).
 * - `title`: dòng tiêu đề xám; `size`: cỡ chữ mã; `width`: bề rộng khung. Chuỗi quá dài tự xuống dòng ở bất kỳ ký tự nào.
 * - `show`: số phần đã hiện (1 = chỉ dòng yêu cầu, 2 = cả thân); phần chưa hiện vẫn giữ chỗ.
 */
export const RequestBox: React.FC<{
  method: string; path: string; query?: string; body?: string; version?: string;
  hot?: 'query' | 'body' | 'none'; bodyTone?: Tone; title?: string; size?: number; width?: number; show?: number;
}> = ({method, path, query, body, version = 'HTTP/1.1', hot = 'none', bodyTone, title = 'Yêu cầu máy chủ thử nhận', size = 26, width = 900, show = 2}) => {
  const mt = METHOD_TONE[method] ?? 'plain';
  const [mbd, mbg, mfg] = TONE[mt];
  const lab = (t: string) => <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.muted, marginBottom: 6}}>{t}</div>;
  const bt: Tone | undefined = bodyTone ?? (hot === 'body' ? mt : undefined);
  const [bbd, bbg, bfg] = bt ? TONE[bt] : [C.line, C.panel, C.muted];
  const qHot = hot === 'query';
  return (
    <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
      <div style={{padding: '10px 22px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{title}</div>
      <div style={{padding: '14px 22px 8px'}}>
        {lab('Dòng yêu cầu')}
        <div style={{fontFamily: MONO, fontSize: size, fontWeight: 700, color: C.ink, lineHeight: 1.45, wordBreak: 'break-all'}}>
          <span style={{color: mfg}}>{method}</span>{' '}
          <span>{path}</span>
          {query !== undefined && <span style={{color: qHot ? mfg : C.ink, background: qHot ? mbg : 'transparent', boxShadow: qHot ? `0 0 0 2px ${mbd}` : undefined, borderRadius: 4}}>?{query}</span>}
          <span style={{color: C.muted, fontWeight: 500}}>{' '}{version}</span>
        </div>
      </div>
      <div style={{padding: '8px 22px 16px', opacity: show >= 2 ? 1 : 0}}>
        {lab('Thân yêu cầu')}
        <div style={{display: 'inline-block', maxWidth: '100%', boxSizing: 'border-box', padding: '4px 12px', borderRadius: 10, border: `2px ${body ? 'solid' : 'dashed'} ${bbd}`, background: bbg, fontFamily: MONO, fontSize: size, fontWeight: 700, color: body ? (bt ? bfg : C.ink) : C.muted, lineHeight: 1.45, wordBreak: 'break-all'}}>{body || '(trống)'}</div>
      </div>
    </div>
  );
};

/* ---------------- Ô lựa chọn, ô kiểu khác và bong bóng thông báo, kiểu mặc định (Session 03 Lesson 02 trở đi) ---------------- */

/**
 * Màu "nội dung trang" của các ô kiểu mặc định nhân Chromium (vẽ theo ảnh chụp Chrome/Edge 157, như UA_FORM):
 * màu nhấn xanh của nút chọn và ô đánh dấu khi được chọn, chữ mờ của chữ gợi ý, màu cam của dấu chấm than trong bong bóng.
 */
const UA_EXTRA = {accent: '#0075ff', placeholder: '#757575', warn: '#f36d00', bubbleBorder: '#a8a8a8'};

/** Ô nhập có chữ gợi ý (`placeholder`): khi `value` trống thì hiện `hint` màu xám; còn lại như FormInput. */
export const FormHintInput: React.FC<{value?: string; hint?: string; width?: number; focus?: boolean; tone?: Tone}> = ({value = '', hint = '', width = 177, focus, tone}) => {
  if (value || !hint) return <FormInput value={value} width={width} focus={focus} tone={tone} />;
  const bd = tone ? TONE[tone][0] : UA_FORM.border;
  const bg = tone ? TONE[tone][1] : '#fff';
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', width, height: 21, boxSizing: 'border-box', verticalAlign: 'middle', padding: '1px 3px', border: `1px solid ${bd}`, borderRadius: 2, background: bg, fontFamily: FORM_FONT, fontSize: 13.33, color: UA_EXTRA.placeholder, whiteSpace: 'nowrap', overflow: 'hidden', outline: focus ? `2px solid ${C.sky}` : undefined, outlineOffset: 1}}>
      {focus && <span style={{display: 'inline-block', width: 1, height: 15, background: UA_FORM.text, marginRight: 1}} />}
      {hint}
    </span>
  );
};

/** Nút chọn một (`input type="radio"`) 13 px: vòng xám khi chưa chọn, vòng xanh có chấm khi được chọn. `focus`: khung con trỏ (quy ước của hình); `tone`: tô khi lời đọc nói tới. */
export const FormRadio: React.FC<{checked?: boolean; focus?: boolean; tone?: Tone}> = ({checked, focus, tone}) => {
  const ring = tone ? TONE[tone][0] : checked ? UA_EXTRA.accent : UA_FORM.border;
  return (
    <span style={{display: 'inline-block', width: 13, height: 13, margin: '3px 3px 0 5px', verticalAlign: '-2px', borderRadius: 99, boxSizing: 'border-box', border: `${checked ? 1.5 : 1}px solid ${ring}`, background: tone ? TONE[tone][1] : '#fff', position: 'relative', outline: focus ? `2px solid ${C.sky}` : undefined, outlineOffset: 2}}>
      {checked && <span style={{position: 'absolute', left: 1.5, top: 1.5, width: 7, height: 7, borderRadius: 99, background: UA_EXTRA.accent}} />}
    </span>
  );
};

/** Ô đánh dấu (`input type="checkbox"`) 13 px: ô vuông viền xám; khi được đánh dấu là ô xanh có dấu tích trắng. */
export const FormCheckbox: React.FC<{checked?: boolean; focus?: boolean; tone?: Tone}> = ({checked, focus, tone}) => (
  <span style={{display: 'inline-block', width: 13, height: 13, margin: '3px 3px 3px 4px', verticalAlign: '-2px', borderRadius: 2, boxSizing: 'border-box', border: `1px solid ${tone ? TONE[tone][0] : checked ? UA_EXTRA.accent : UA_FORM.border}`, background: checked ? UA_EXTRA.accent : tone ? TONE[tone][1] : '#fff', position: 'relative', outline: focus ? `2px solid ${C.sky}` : undefined, outlineOffset: 2}}>
    {checked && <svg width={11} height={11} viewBox="0 0 11 11" style={{position: 'absolute', left: 0, top: 0}}><path d="M2 5.6 L4.4 8 L9 3" stroke="#fff" strokeWidth={1.8} fill="none" /></svg>}
  </span>
);

/**
 * Danh sách thả xuống (`select`) kiểu mặc định: khung xám, chữ của lựa chọn đang chọn, mũi tên xuống.
 * `open`: vẽ thêm danh sách các lựa chọn bên dưới (`options`), lựa chọn `hi` được tô xanh như khi rê chuột.
 */
export const FormSelect: React.FC<{value: string; width?: number; open?: boolean; options?: string[]; hi?: number; focus?: boolean; tone?: Tone}> = ({value, width = 111, open, options = [], hi = -1, focus, tone}) => (
  <span style={{position: 'relative', display: 'inline-block', verticalAlign: 'middle', lineHeight: 0}}>
    <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', width, height: 19, boxSizing: 'border-box', padding: '0 2px 0 4px', border: `1px solid ${tone ? TONE[tone][0] : UA_FORM.border}`, borderRadius: 2, background: tone ? TONE[tone][1] : '#fff', fontFamily: FORM_FONT, fontSize: 13.33, lineHeight: '17px', color: UA_FORM.text, whiteSpace: 'nowrap', outline: focus || open ? `2px solid ${C.sky}` : undefined, outlineOffset: 1}}>
      <span>{value}</span>
      <svg width={10} height={10} viewBox="0 0 10 10"><path d="M1.5 3.2 L5 6.8 L8.5 3.2" stroke="#000" strokeWidth={1.5} fill="none" /></svg>
    </span>
    {open && (
      <span style={{position: 'absolute', left: 0, top: 20, zIndex: 5, minWidth: width, boxSizing: 'border-box', border: `1px solid ${UA_FORM.border}`, background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.25)'}}>
        {options.map((o, i) => (
          <span key={o} style={{display: 'block', padding: '1px 4px', fontFamily: FORM_FONT, fontSize: 13.33, lineHeight: '17px', whiteSpace: 'nowrap', background: i === hi ? UA_EXTRA.accent : '#fff', color: i === hi ? '#fff' : UA_FORM.text}}>{o}</span>
        ))}
      </span>
    )}
  </span>
);

/** Vùng văn bản nhiều dòng (`textarea`) kiểu mặc định: 2 dòng, chữ đơn cách, góc kéo giãn ở góc dưới phải; đứng theo đường chân chữ như trên ảnh chụp. */
export const FormTextarea: React.FC<{value?: string; width?: number; height?: number; focus?: boolean; tone?: Tone}> = ({value = '', width = 170, height = 36, focus, tone}) => (
  <span style={{position: 'relative', display: 'inline-block', verticalAlign: 'bottom', width, height, boxSizing: 'border-box', padding: '1px 2px', border: `1px solid ${tone ? TONE[tone][0] : UA_FORM.border}`, borderRadius: 2, background: tone ? TONE[tone][1] : '#fff', fontFamily: '"Courier New", Courier, monospace', fontSize: 13.33, lineHeight: '15px', color: UA_FORM.text, whiteSpace: 'pre-wrap', overflow: 'hidden', outline: focus ? `2px solid ${C.sky}` : undefined, outlineOffset: 1}}>
    {value}
    <svg width={8} height={8} viewBox="0 0 8 8" style={{position: 'absolute', right: 1, bottom: 1}}><path d="M7 1 L1 7 M7 4 L4 7" stroke="#808080" strokeWidth={1} /></svg>
  </span>
);

/** Ô số (`input type="number"`): như ô nhập, `spin` vẽ hai mũi tên tăng giảm ở mép phải (hiện khi rê chuột hoặc có con trỏ). */
export const FormNumber: React.FC<{value?: string; width?: number; focus?: boolean; spin?: boolean; tone?: Tone}> = ({value = '', width = 44, focus, spin, tone}) => (
  <span style={{position: 'relative', display: 'inline-block', verticalAlign: 'middle', lineHeight: 0}}>
    <FormInput value={value} width={width} focus={focus} tone={tone} caret={!spin} />
    {spin && (
      <span style={{position: 'absolute', right: 2, top: 2, width: 11, height: 17, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
        {[0, 1].map((k) => <svg key={k} width={11} height={8} viewBox="0 0 11 8"><path d={k ? 'M2 2 L5.5 6 L9 2 Z' : 'M2 6 L5.5 2 L9 6 Z'} fill="#505050" /></svg>)}
      </span>
    )}
  </span>
);

/** Ô ngày (`input type="date"`): chữ dd/mm/yyyy khi trống, ngày đã chọn khi có `value` (dạng hiển thị, ví dụ 20/11/2026), biểu tượng lịch ở mép phải. */
export const FormDate: React.FC<{value?: string; width?: number; focus?: boolean; tone?: Tone}> = ({value = '', width = 125, focus, tone}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', width, height: 21, boxSizing: 'border-box', verticalAlign: 'middle', padding: '0 3px 0 4px', border: `1px solid ${tone ? TONE[tone][0] : UA_FORM.border}`, borderRadius: 2, background: tone ? TONE[tone][1] : '#fff', fontFamily: FORM_FONT, fontSize: 13.33, color: UA_FORM.text, whiteSpace: 'nowrap', outline: focus ? `2px solid ${C.sky}` : undefined, outlineOffset: 1}}>
    <span style={{letterSpacing: '0.04em'}}>{value || 'dd/mm/yyyy'}</span>
    <svg width={13} height={13} viewBox="0 0 13 13"><rect x="1" y="2.5" width="11" height="9.5" rx="1" fill="none" stroke="#000" strokeWidth={1.3} /><rect x="1" y="2.5" width="11" height="3" fill="#000" /><path d="M3.5 1 V3.5 M9.5 1 V3.5" stroke="#000" strokeWidth={1.3} /></svg>
  </span>
);

/**
 * Bong bóng thông báo của xác thực trình duyệt (vẽ theo hình dạng trong ảnh chụp Chrome 157: khung trắng, mũi nhọn ở mép trên trái,
 * ô vuông cam có dấu chấm than). Đặt tuyệt đối dưới ô đang dừng: bọc ô trong một khối `position: relative` rồi đặt khối này vào trong.
 * `message`: câu thông báo (trên hình dùng câu tiếng Việt đo được, ghi rõ nguồn bên cạnh); `width`: bề rộng theo px trang; `x`, `y`: vị trí so với ô.
 */
export const ValidationBubble: React.FC<{message: string; width?: number; x?: number; y?: number}> = ({message, width = 200, x = -10, y = 27}) => (
  <span style={{position: 'absolute', left: x, top: y, zIndex: 6, width, boxSizing: 'border-box', display: 'flex', alignItems: 'flex-start', gap: 9, padding: '9px 12px 10px 9px', border: `1px solid ${UA_EXTRA.bubbleBorder}`, borderRadius: 4, background: '#fff', boxShadow: '0 2px 7px rgba(0,0,0,0.28)', fontFamily: FORM_FONT, fontSize: 13.5, lineHeight: '18px', color: '#000', whiteSpace: 'normal', textAlign: 'left'}}>
    <span style={{position: 'absolute', left: 16, top: -7, width: 12, height: 12, background: '#fff', borderLeft: `1px solid ${UA_EXTRA.bubbleBorder}`, borderTop: `1px solid ${UA_EXTRA.bubbleBorder}`, transform: 'rotate(45deg)'}} />
    <span style={{flexShrink: 0, width: 22, height: 22, borderRadius: 3, background: UA_EXTRA.warn, color: '#fff', fontWeight: 700, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1}}>!</span>
    <span style={{position: 'relative'}}>{message}</span>
  </span>
);

/* ---------------- Sơ đồ vùng của trang và cây trợ năng (Session 03 Lesson 03 trở đi) ---------------- */

/**
 * Một vùng vẽ chồng lên trang thu nhỏ. Tọa độ theo px trang, đo trên trình duyệt thật (getBoundingClientRect).
 * - `tag`: nhãn chữ gốc (chữ đơn cách, ví dụ `header`), `sub`: dòng phụ (vai trò, nghĩa tiếng Việt).
 * - `color` / `soft`: màu viền và màu nền của vùng (bảng màu nhận diện do cảnh truyền vào).
 * - `depth`: cấp lồng (vùng con thụt vào vài px để không trùng viền vùng cha); `dashed`: viền nét đứt (khối không tên);
 * - `on === false`: chưa hiện; `label === false`: không vẽ nhãn bên phải; `hot`: viền dày khi lời đọc nói tới; `faded`: làm mờ.
 */
export type PageRegion = {
  id: string; tag: string; sub?: string; y0: number; y1: number; x0?: number; x1?: number;
  color: string; soft?: string; depth?: number; dashed?: boolean; on?: boolean; label?: boolean; hot?: boolean; faded?: boolean;
};

/**
 * Sơ đồ vùng: trang thật thu nhỏ (nội dung trang do cảnh vẽ bằng `children`, theo px thật, chữ mặc định của trình duyệt),
 * các vùng vẽ chồng lên theo tọa độ đo được, nhãn từng vùng xếp ở cột bên phải, nối bằng nét mảnh.
 * - `pageW`: bề rộng trang vẽ (px trang); `viewY0` – `viewY1`: đoạn trang được vẽ; `scale`: tỉ lệ thu nhỏ.
 * - `labelW`: bề rộng cột nhãn; `labelSize`: cỡ chữ nhãn (≥ 20); `caption`: ghi chú xám dưới hình (nguồn số đo).
 * Nội dung trang đặt trong một khối có lề 8 px gộp với lề của phần tử đầu, như `body` mặc định.
 */
export const RegionMap: React.FC<{
  pageW: number; viewY0?: number; viewY1: number; scale: number; regions: PageRegion[];
  labelW?: number; gap?: number; labelSize?: number; caption?: string; children?: React.ReactNode;
}> = ({pageW, viewY0 = 0, viewY1, scale, regions, labelW = 260, gap = 44, labelSize = 22, caption, children}) => {
  const vw = Math.round(pageW * scale), vh = Math.round((viewY1 - viewY0) * scale);
  const sy = (y: number) => (y - viewY0) * scale;
  const shown = regions.filter((r) => r.on !== false && r.y1 > viewY0 && r.y0 < viewY1);
  const subSize = Math.max(20, labelSize - 2);
  type Lab = {r: PageRegion; want: number; h: number; y: number; ax: number};
  const labs: Lab[] = shown.filter((r) => r.label !== false).map((r) => {
    const top = Math.max(sy(r.y0), 0), bot = Math.min(sy(r.y1), vh);
    const ins = (r.depth ?? 0) * 6;
    const x1 = Math.min(r.x1 ?? pageW - 8, pageW - 2) * scale - ins;
    const h = Math.round(labelSize * 1.3 + (r.sub ? subSize * 1.3 : 0) + 14);
    return {r, want: (top + bot) / 2, h, y: 0, ax: x1};
  }).sort((a, b) => a.want - b.want);
  // xếp nhãn: đặt gần tâm vùng, đẩy xuống nếu chạm nhãn trên, rồi đẩy ngược lên nếu tràn đáy
  let prev = -1e9;
  labs.forEach((l) => { l.y = Math.max(l.want - l.h / 2, prev + 8); prev = l.y + l.h; });
  let limit = Math.max(vh, labs.reduce((s, l) => s + l.h + 8, 0));
  for (let i = labs.length - 1; i >= 0; i--) { if (labs[i].y + labs[i].h > limit) labs[i].y = limit - labs[i].h; limit = labs[i].y - 8; }
  const minY = Math.min(0, ...labs.map((l) => l.y));
  const H = Math.max(vh, ...labs.map((l) => l.y + l.h)) - minY;
  const oy = -minY; // dịch cả hình xuống khi nhãn phải đặt cao hơn mép trên
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0}}>
      <div style={{position: 'relative', width: vw + gap + labelW, height: H, flexShrink: 0}}>
        <div style={{position: 'absolute', left: 0, top: oy, width: vw, height: vh, overflow: 'hidden', background: '#fff', outline: `2px solid ${C.line}`, borderRadius: 2, boxShadow: SHADOW}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: pageW, display: 'flow-root', transform: `translateY(${-viewY0 * scale}px) scale(${scale})`, transformOrigin: 'top left'}}>
            <div style={{margin: 8, fontFamily: PAGE_FONT, fontSize: 16, lineHeight: 'normal', color: '#000'}}>{children}</div>
          </div>
          {shown.map((r) => {
            const ins = (r.depth ?? 0) * 6;
            const x0 = (r.x0 ?? 8) * scale + ins, x1 = Math.min(r.x1 ?? pageW - 8, pageW - 2) * scale - ins;
            const t = sy(r.y0) + ins, b = sy(r.y1) - ins;
            return (
              <div key={r.id} style={{position: 'absolute', left: x0, top: t, width: Math.max(4, x1 - x0), height: Math.max(4, b - t), boxSizing: 'border-box', border: `${r.hot ? 5 : 3}px ${r.dashed ? 'dashed' : 'solid'} ${r.color}`, borderRadius: 4, opacity: r.faded ? 0.35 : 1}}>
                <div style={{position: 'absolute', inset: 0, background: r.soft ?? 'transparent', opacity: 0.55}} />
              </div>
            );
          })}
        </div>
        <svg width={vw + gap} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {labs.map((l) => (
            <g key={l.r.id} opacity={l.r.faded ? 0.35 : 1}>
              <circle cx={l.ax} cy={oy + l.want} r={4.5} fill={l.r.color} />
              <path d={`M${l.ax} ${oy + l.want} L${vw + 12} ${oy + l.want} L${vw + gap} ${oy + l.y + l.h / 2}`} stroke={l.r.color} strokeWidth={2.5} fill="none" />
            </g>
          ))}
        </svg>
        {labs.map((l) => (
          <div key={l.r.id} style={{position: 'absolute', left: vw + gap, top: oy + l.y, width: labelW, height: l.h, boxSizing: 'border-box', padding: '5px 12px', borderRadius: 10, border: `${l.r.hot ? 4 : 2.5}px ${l.r.dashed ? 'dashed' : 'solid'} ${l.r.color}`, background: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: l.r.faded ? 0.35 : 1}}>
            <div style={{fontFamily: MONO, fontSize: labelSize, fontWeight: 800, color: l.r.color, lineHeight: 1.3, whiteSpace: 'nowrap'}}>{l.r.tag}</div>
            {l.r.sub && <div style={{fontFamily: FONT, fontSize: subSize, fontWeight: 600, color: C.text, lineHeight: 1.3, whiteSpace: 'nowrap'}}>{l.r.sub}</div>}
          </div>
        ))}
      </div>
      {caption && <div style={{fontFamily: FONT, fontSize: 20, color: C.muted, lineHeight: 1.3, maxWidth: vw + gap + labelW}}>{caption}</div>}
    </div>
  );
};

/**
 * Một nút của cây trợ năng rút gọn: `role` là tên vai trò Chrome ghi (chữ đơn cách), `sub` là nghĩa tiếng Việt hoặc ghi chú.
 * `depth`: cấp trong cây (gốc = 0). `landmark`: nút là vùng (viền màu `color`, nền `soft`); còn lại viền xám.
 * `ghost`: chỗ lẽ ra có vùng mà không có (viền đỏ nét đứt); `hot`: viền dày khi lời đọc nói tới; `show === false`: ẩn, vẫn giữ chỗ.
 */
export type AxNode = {role: string; sub?: string; depth: number; landmark?: boolean; color?: string; soft?: string; ghost?: boolean; hot?: boolean; show?: boolean};

/**
 * Cây trợ năng rút gọn lấy từ trình duyệt (không vẽ như giao diện DevTools): mỗi hàng một nút, thụt theo cấp, nét nối như DomTree.
 * - `title`: dòng tiêu đề xám (ghi nguồn: trình duyệt, phiên bản, "rút gọn"); `count`: số vùng hiện ở góc phải (`countTone` tô màu).
 * - `minRows`: giữ chỗ đủ số hàng để khung không co giãn khi cây đổi; `width`, `size` (cỡ chữ, ≥ 22), `rowH`, `indent`.
 */
export const AxTree: React.FC<{
  nodes: AxNode[]; title?: string; width?: number; size?: number; rowH?: number; indent?: number;
  count?: number | string; countLabel?: string; countTone?: Tone; minRows?: number;
}> = ({nodes, title = 'Cây trợ năng rút gọn', width = 640, size = 24, rowH = 50, indent = 46, count, countLabel = 'vùng', countTone = 'sky', minRows = 0}) => {
  // nút i còn anh em phía dưới (cùng cấp, trước khi gặp nút cấp nông hơn) hay không
  const hasNext = (i: number) => {
    for (let j = i + 1; j < nodes.length; j++) {
      if (nodes[j].depth < nodes[i].depth) return false;
      if (nodes[j].depth === nodes[i].depth) return true;
    }
    return false;
  };
  const ancestor = (i: number, d: number) => { for (let j = i; j >= 0; j--) if (nodes[j].depth === d) return j; return -1; };
  const [cbd, cbg, cfg] = TONE[countTone];
  return (
    <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
      <div style={{padding: '10px 20px', background: C.panel, borderBottom: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16}}>
        <span style={{fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{title}</span>
        {count !== undefined && <span style={{flexShrink: 0, padding: '2px 16px', borderRadius: 999, border: `3px solid ${cbd}`, background: cbg, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: cfg, whiteSpace: 'nowrap'}}>{count} {countLabel}</span>}
      </div>
      <div style={{padding: '10px 20px', minHeight: minRows * rowH}}>
        {nodes.map((n, i) => {
          const cols = Array.from({length: n.depth}, (_, k) => k + 1); // cột 1..depth
          const bd = n.ghost ? C.red : n.landmark ? n.color ?? C.sky : n.depth === 0 ? C.ink : C.line;
          const fg = n.ghost ? C.red : n.landmark ? n.color ?? C.sky : n.depth === 0 ? C.ink : C.muted;
          const bg = n.ghost ? C.redSoft : n.landmark ? n.soft ?? '#fff' : '#fff';
          return (
            <div key={i} style={{height: rowH, display: 'flex', alignItems: 'center', opacity: n.show === false ? 0 : 1}}>
              {cols.map((c) => {
                const mine = c === n.depth;
                const a = ancestor(i, c);
                const more = a >= 0 && hasNext(a);
                if (!mine && !more) return <span key={c} style={{width: indent, flexShrink: 0}} />;
                return (
                  <span key={c} style={{width: indent, height: rowH, flexShrink: 0, position: 'relative'}}>
                    <i style={{position: 'absolute', left: 16, top: 0, height: mine && !more ? rowH / 2 : rowH, borderLeft: `3px solid ${C.line}`}} />
                    {mine && <i style={{position: 'absolute', left: 16, top: rowH / 2 - 1, width: indent - 20, borderTop: `3px solid ${C.line}`}} />}
                  </span>
                );
              })}
              <span style={{padding: '3px 14px', borderRadius: 10, border: `${n.hot ? 4 : n.landmark || n.ghost ? 3 : 2}px ${n.ghost ? 'dashed' : 'solid'} ${bd}`, background: bg, fontFamily: MONO, fontSize: size, fontWeight: n.landmark || n.depth === 0 ? 800 : 600, color: fg, whiteSpace: 'nowrap', lineHeight: 1.25}}>{n.role}</span>
              {n.sub && <span style={{marginLeft: 12, fontFamily: FONT, fontSize: Math.max(20, size - 3), fontWeight: 600, color: n.ghost ? C.red : C.text, whiteSpace: 'nowrap'}}>{n.sub}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- CSS: quy tắc có chú thích, chồng quy tắc, ngăn DevTools vẽ minh họa, cây thư mục (Session 05 trở đi) ---------------- */

/** Một đoạn của dòng CSS: `label` là chú thích dưới đoạn (bộ chọn, thuộc tính, giá trị…); `show === false`: chưa lộ chú thích. */
export type CssSeg = {text: string; label?: string; tone?: Tone; show?: boolean};
/** Ngoặc dọc bên phải bao các dòng `from`..`to` (0-based) kèm nhãn, ví dụ "khai báo", "khối khai báo".
 * `col`: cột ngoặc (0 sát mã, 1 ngoài cùng) để hai ngoặc lồng nhau không đè nhãn; `fromMid` / `toMid`: mép ngoặc ở giữa dòng (ví dụ từ dấu { tới dấu }). */
export type CssBracket = {from: number; to: number; label: string; tone?: Tone; show?: boolean; col?: number; fromMid?: boolean; toMid?: boolean};

/**
 * Một quy tắc CSS phóng to, mỗi dòng chia thành các đoạn có chú thích bên dưới (như TagAnatomy) và ngoặc dọc bên phải.
 * Dòng có ít nhất một chú thích được dành sẵn chỗ cho hàng chú thích, nên bố cục không nhảy khi chú thích hiện dần.
 * `size`: cỡ chữ mã; `bracketW`: bề rộng cột nhãn của ngoặc; `title`: dòng tiêu đề xám (tên tệp).
 */
export const CssRule: React.FC<{lines: CssSeg[][]; brackets?: CssBracket[]; size?: number; bracketW?: number; title?: string}> = ({lines, brackets = [], size = 48, bracketW = 260, title}) => {
  const lineH = Math.round(size * 1.4);
  const labH = 50;
  const rowH = lines.map((l) => lineH + (l.some((s) => s.label) ? labH : 0));
  const tops = rowH.map((_, i) => rowH.slice(0, i).reduce((a, b) => a + b, 0));
  const H = rowH.reduce((a, b) => a + b, 0);
  const maxChars = Math.max(...lines.map((l) => l.reduce((n, s) => n + s.text.length, 0)));
  const codeW = Math.ceil(maxChars * size * 0.6) + 16;
  const cols = brackets.length ? Math.max(...brackets.map((b) => b.col ?? 0)) + 1 : 0;
  const W = codeW + cols * (46 + bracketW);
  return (
    <div style={{display: 'inline-flex', flexDirection: 'column', borderRadius: 20, background: '#fff', border: `2px solid ${C.line}`, boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
      {title && <div style={{padding: '10px 24px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.muted}}>{title}</div>}
      <div style={{position: 'relative', width: W, height: H, margin: '20px 30px 14px'}}>
        {lines.map((l, i) => {
          const hasLab = l.some((s) => s.label);
          return (
            <div key={i} style={{position: 'absolute', left: 0, top: tops[i], display: 'flex', alignItems: 'flex-start'}}>
              {l.map((s, k) => {
                const lit = s.label !== undefined && s.show !== false;
                const [bd, bg, fg] = TONE[lit ? s.tone ?? 'hot' : 'plain'];
                return (
                  <div key={k} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <span style={{height: lineH, lineHeight: `${lineH}px`, fontFamily: MONO, fontSize: size, fontWeight: 700, color: lit ? fg : C.ink, background: lit ? bg : 'transparent', borderRadius: 8, whiteSpace: 'pre', fontVariantLigatures: 'none'}}>{s.text}</span>
                    {hasLab && (
                      <>
                        <span style={{height: 12, width: '80%', borderLeft: `3px solid ${lit ? bd : 'transparent'}`, borderRight: `3px solid ${lit ? bd : 'transparent'}`, borderBottom: `3px solid ${lit ? bd : 'transparent'}`, boxSizing: 'border-box'}} />
                        <span style={{width: 0, display: 'flex', justifyContent: 'center', marginTop: 4}}>
                          <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: fg, whiteSpace: 'nowrap', opacity: lit ? 1 : 0}}>{s.label ?? ''}</span>
                        </span>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
        {brackets.map((b, i) => {
          const [bd, , fg] = TONE[b.tone ?? 'sky'];
          const y0 = tops[b.from] + (b.fromMid ? lineH / 2 : 6), y1 = tops[b.to] + (b.toMid ? lineH / 2 : lineH - 6);
          const right = codeW + 28 + (b.col ?? 0) * (46 + bracketW);
          return (
            <div key={i} style={{opacity: b.show === false ? 0 : 1}}>
              <div style={{position: 'absolute', left: codeW + 8, top: y0, width: right - codeW - 8, height: y1 - y0, border: `3px solid ${bd}`, borderLeft: 'none', borderRadius: '0 10px 10px 0', boxSizing: 'border-box'}} />
              <div style={{position: 'absolute', left: right + 12, top: (y0 + y1) / 2 - 17, width: bracketW, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: fg, lineHeight: 1.3}}>{b.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Ô màu nhỏ cạnh một giá trị màu (màu của nội dung trang, truyền từ cảnh). */
export const ColorSwatch: React.FC<{color: string; size?: number}> = ({color, size = 26}) => (
  <span style={{display: 'inline-block', width: size, height: size, borderRadius: 6, background: color, border: `2px solid ${C.line}`, verticalAlign: 'middle', flexShrink: 0}} />
);

/** Một khai báo trong chồng quy tắc: `state` win (thắng, viền xanh lá), lose (thua, gạch ngang), none (chưa xét). */
export type CascadeRow = {source: string; code: string; swatch?: string; state?: 'win' | 'lose' | 'none'; show?: boolean; hot?: boolean};

/**
 * Chồng quy tắc (cascade) cho một thuộc tính của một phần tử: các khai báo xếp theo thứ tự viết, trên xuống dưới
 * (mũi tên bên trái chỉ chiều viết); hàng thắng viền xanh lá kèm chữ "thắng", hàng thua gạch ngang kèm "thua".
 * Hàng `show === false` ẩn nhưng giữ chỗ. `result`: kiểu tính toán ở chân khung (chữ và ô màu).
 */
export const CascadeStack: React.FC<{rows: CascadeRow[]; title?: string; width?: number; srcW?: number; size?: number; result?: {text: string; swatch?: string; show?: boolean}; order?: boolean}> = ({rows, title, width = 820, srcW = 300, size = 24, result, order = true}) => (
  <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
    {title && <div style={{padding: '10px 22px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{title}</div>}
    <div style={{display: 'flex', padding: '12px 18px 12px 10px', gap: 10}}>
      {order && (
        <div style={{width: 30, flexShrink: 0, position: 'relative'}}>
          <i style={{position: 'absolute', left: 13, top: 6, bottom: 16, borderLeft: `3px solid ${C.muted}`}} />
          <svg width={22} height={14} viewBox="0 0 22 14" style={{position: 'absolute', left: 4, bottom: 4}}><path d="M1 1 L11 13 L21 1 Z" fill={C.muted} /></svg>
        </div>
      )}
      <div style={{flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8}}>
        {rows.map((r, i) => {
          const st = r.state ?? 'none';
          const bd = st === 'win' ? C.green : r.hot ? C.sky : C.line;
          const bg = st === 'win' ? C.greenSoft : st === 'lose' ? C.panel : '#fff';
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '8px 14px', borderRadius: 12, border: `${st === 'win' || r.hot ? 3 : 2}px solid ${bd}`, background: bg, opacity: r.show === false ? 0 : 1}}>
              <span style={{width: srcW, flexShrink: 0, fontFamily: FONT, fontSize: Math.max(20, size - 3), fontWeight: 600, color: C.muted, lineHeight: 1.25}}>{r.source}</span>
              <span style={{flex: 1, minWidth: 0, fontFamily: MONO, fontSize: size, fontWeight: 700, color: st === 'lose' ? C.muted : C.ink, whiteSpace: 'pre', textDecoration: st === 'lose' ? 'line-through' : 'none', textDecorationColor: C.red, textDecorationThickness: 3, fontVariantLigatures: 'none'}}>{r.code}</span>
              {r.swatch && <ColorSwatch color={r.swatch} />}
              <span style={{width: 76, flexShrink: 0, textAlign: 'right', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: st === 'win' ? C.green : C.muted}}>{st === 'win' ? 'thắng' : st === 'lose' ? 'thua' : ''}</span>
            </div>
          );
        })}
      </div>
    </div>
    {result && (
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '10px 22px', borderTop: `2px solid ${C.line}`, background: C.panel, opacity: result.show === false ? 0 : 1}}>
        <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.muted}}>Kiểu tính toán</span>
        <span style={{fontFamily: MONO, fontSize: size, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap'}}>{result.text}</span>
        {result.swatch && <ColorSwatch color={result.swatch} />}
      </div>
    )}
  </div>
);

/** Dấu "Vẽ minh họa" đặt trên các hình vẽ lại giao diện DevTools (chưa chụp được bằng trình duyệt không giao diện). */
const DrawnStamp: React.FC<{text?: string}> = ({text = 'Vẽ minh họa'}) => (
  <span style={{flexShrink: 0, padding: '2px 12px', borderRadius: 8, border: `2px dashed ${C.amber}`, background: C.amberSoft, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap'}}>{text}</span>
);

const DevHead: React.FC<{tabs: string[]; active: number; stamp?: string}> = ({tabs, active, stamp}) => (
  <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, padding: '8px 16px 0', background: C.panel, borderBottom: `2px solid ${C.line}`}}>
    <div style={{display: 'flex', gap: 4}}>
      {tabs.map((t, i) => (
        <span key={t} style={{padding: '6px 16px 8px', fontFamily: FONT, fontSize: 21, fontWeight: i === active ? 800 : 600, color: i === active ? C.sky : C.muted, borderBottom: `3px solid ${i === active ? C.sky : 'transparent'}`, whiteSpace: 'nowrap'}}>{t}</span>
      ))}
    </div>
    <span style={{paddingBottom: 6}}><DrawnStamp text={stamp} /></span>
  </div>
);

/** Một quy tắc trong ngăn Styles: `selector` ("element.style" cho khai báo nội tuyến), `source` ghi ở góc phải, khai báo có thể bị gạch. */
export type StyleRule = {selector: string; source: string; decls: {prop: string; value: string; struck?: boolean; swatch?: string}[]; ua?: boolean; hot?: boolean; show?: boolean};

/**
 * Ngăn Styles của DevTools vẽ lại theo số đo (không phải ảnh chụp): quy tắc khớp xếp từ trên xuống như trình duyệt liệt kê,
 * khai báo thua gạch ngang. Luôn có dấu "Vẽ minh họa". `size`: cỡ chữ mã (≥ 22).
 */
export const StylesPane: React.FC<{rules: StyleRule[]; width?: number; size?: number; stamp?: string}> = ({rules, width = 760, size = 23, stamp}) => (
  <div style={{width, borderRadius: 14, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
    <DevHead tabs={['Styles', 'Computed']} active={0} stamp={stamp} />
    {rules.map((r, i) => (
      <div key={i} style={{padding: '8px 18px', borderTop: i ? `2px solid ${C.line}` : undefined, background: r.ua ? C.panel : r.hot ? C.skySoft : '#fff', opacity: r.show === false ? 0 : 1, fontFamily: MONO, fontSize: size, lineHeight: 1.4, fontVariantLigatures: 'none'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', gap: 12}}>
          <span style={{fontWeight: 700, color: C.ink, whiteSpace: 'pre'}}>{r.selector} {'{'}</span>
          <span style={{fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.muted, whiteSpace: 'nowrap'}}>{r.source}</span>
        </div>
        {r.decls.map((d, k) => (
          <div key={k} style={{paddingLeft: 28, whiteSpace: 'pre', color: d.struck ? C.muted : C.ink, textDecoration: d.struck ? 'line-through' : 'none', textDecorationColor: C.red, textDecorationThickness: 3}}>
            <span style={{color: d.struck ? C.muted : C.red}}>{d.prop}</span>: {d.swatch && <ColorSwatch color={d.swatch} size={20} />}{d.swatch ? ' ' : ''}{d.value};
          </div>
        ))}
        <div style={{fontWeight: 700, color: C.ink}}>{'}'}</div>
      </div>
    ))}
  </div>
);

/** Ngăn Computed vẽ lại: mỗi hàng một thuộc tính và kiểu tính toán (giá trị cuối). */
export const ComputedPane: React.FC<{rows: {prop: string; value: string; swatch?: string; hot?: boolean}[]; width?: number; size?: number; stamp?: string}> = ({rows, width = 760, size = 24, stamp}) => (
  <div style={{width, borderRadius: 14, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
    <DevHead tabs={['Styles', 'Computed']} active={1} stamp={stamp} />
    {rows.map((r, i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '10px 18px', borderTop: i ? `2px solid ${C.line}` : undefined, background: r.hot ? C.skySoft : '#fff', fontFamily: MONO, fontSize: size, fontWeight: 700}}>
        <span style={{color: C.red, whiteSpace: 'nowrap'}}>{r.prop}</span>
        {r.swatch && <ColorSwatch color={r.swatch} size={22} />}
        <span style={{color: C.ink, whiteSpace: 'nowrap'}}>{r.value}</span>
      </div>
    ))}
  </div>
);

/** Một yêu cầu trong thẻ Network: `bad` tô đỏ hàng hỏng (mã 404, net::ERR_…). */
export type NetRow = {name: string; status: string; type: string; bad?: boolean; show?: boolean};

/**
 * Thẻ Network của DevTools vẽ lại theo số đo: cột tên, trạng thái, loại. Không có hàng nào thì hiện `empty`
 * (ví dụ "Không có yêu cầu nào tới tệp .css"). `title`: dòng xám phía trên (trang đang mở, cách mở). Luôn có dấu "Vẽ minh họa".
 */
export const NetworkPane: React.FC<{rows: NetRow[]; title?: string; empty?: string; width?: number; nameW?: number; statusW?: number; size?: number; stamp?: string}> = ({rows, title, empty = 'Không có yêu cầu nào', width = 760, nameW = 230, statusW = 300, size = 23, stamp}) => (
  <div style={{width, borderRadius: 14, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
    <DevHead tabs={['Network']} active={0} stamp={stamp} />
    {title && <div style={{padding: '6px 18px', fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.muted, borderBottom: `2px solid ${C.line}`}}>{title}</div>}
    <div style={{display: 'flex', padding: '6px 18px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.muted}}>
      <span style={{width: nameW, flexShrink: 0}}>Name</span><span style={{width: statusW, flexShrink: 0}}>Status</span><span>Type</span>
    </div>
    {rows.length === 0 ? (
      <div style={{padding: '14px 18px', fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.muted, fontStyle: 'italic'}}>{empty}</div>
    ) : rows.map((r, i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', padding: '8px 18px', borderTop: i ? `2px solid ${C.line}` : undefined, background: r.bad ? C.redSoft : '#fff', opacity: r.show === false ? 0 : 1, fontFamily: MONO, fontSize: size, fontWeight: 700, color: r.bad ? C.red : C.ink}}>
        <span style={{width: nameW, flexShrink: 0, whiteSpace: 'nowrap'}}>{r.name}</span>
        <span style={{width: statusW, flexShrink: 0, whiteSpace: 'nowrap'}}>{r.status}</span>
        <span style={{whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 600, color: r.bad ? C.red : C.muted}}>{r.type}</span>
      </div>
    ))}
  </div>
);

/** Một mục của cây thư mục dự án: `dir` thư mục; `ghost` chỗ không có tệp (viền đỏ nét đứt); `note` ghi chú bên phải. */
export type TreeItem = {name: string; depth: number; dir?: boolean; tone?: Tone; ghost?: boolean; note?: string; show?: boolean};

/** Cây thư mục dự án (thụt lề theo cấp, biểu tượng thư mục / tệp). Mục có `tone` được tô viền; `ghost` là tệp không tồn tại. */
export const FileTree: React.FC<{items: TreeItem[]; size?: number; rowH?: number; indent?: number; title?: string}> = ({items, size = 26, rowH = 50, indent = 40, title}) => (
  <div style={{display: 'inline-flex', flexDirection: 'column', borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
    {title && <div style={{padding: '10px 22px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{title}</div>}
    <div style={{padding: '10px 22px 12px'}}>
      {items.map((it, i) => {
        const tone: Tone = it.ghost ? 'bad' : it.tone ?? 'plain';
        const [bd, bg, fg] = TONE[tone];
        const lit = tone !== 'plain';
        const col = lit ? fg : C.ink;
        return (
          <div key={i} style={{height: rowH, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: it.depth * indent, opacity: it.show === false ? 0 : 1}}>
            <svg width={28} height={24} viewBox="0 0 28 24" style={{flexShrink: 0}}>
              {it.dir
                ? <path d="M2 5 Q2 3 4 3 H11 L14 6 H24 Q26 6 26 8 V20 Q26 22 24 22 H4 Q2 22 2 20 Z" fill={C.amberSoft} stroke={C.amber} strokeWidth={2.4} />
                : <path d="M6 2 H17 L23 8 V22 H6 Z M17 2 V8 H23" fill="none" stroke={it.ghost ? C.red : C.muted} strokeWidth={2.4} strokeDasharray={it.ghost ? '4 3' : undefined} strokeLinejoin="round" />}
            </svg>
            <span style={{padding: '2px 10px', borderRadius: 8, border: `3px ${it.ghost ? 'dashed' : 'solid'} ${lit ? bd : 'transparent'}`, background: lit && !it.ghost ? bg : 'transparent', fontFamily: MONO, fontSize: size, fontWeight: 700, color: col, whiteSpace: 'nowrap'}}>{it.name}{it.dir ? '/' : ''}</span>
            {it.note && <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: lit ? fg : C.muted, whiteSpace: 'nowrap'}}>{it.note}</span>}
          </div>
        );
      })}
    </div>
  </div>
);

/* ---------------- Màu và chữ: phông đã vẽ, thang tương phản (Session 05 Lesson 02 trở đi) ---------------- */

/** Một phông Chrome đã thật sự dùng để vẽ chữ của phần tử (đo bằng CSS.getPlatformFontsForNode): tên phông, số ký tự. */
export type FontRun = {font: string; count: string; hot?: boolean; show?: boolean};

/**
 * Ngăn Computed vẽ lại, phần cuối ghi các phông đã thật sự vẽ chữ (mục Rendered Fonts của DevTools).
 * `decl`: khai báo font-family đang áp (ghi ở đầu ngăn); `runs`: mỗi phông một hàng; `hot` tô đỏ hàng phông thay thế.
 * Luôn có dấu "Vẽ minh họa".
 */
export const FontsPane: React.FC<{decl: string; runs: FontRun[]; element?: string; width?: number; size?: number; stamp?: string}> = ({decl, runs, element, width = 760, size = 24, stamp}) => (
  <div style={{width, borderRadius: 14, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
    <DevHead tabs={['Styles', 'Computed']} active={1} stamp={stamp} />
    {element && <div style={{padding: '6px 18px', fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.muted, borderBottom: `2px solid ${C.line}`}}>{element}</div>}
    <div style={{display: 'flex', gap: 14, padding: '10px 18px', fontFamily: MONO, fontSize: size, fontWeight: 700, borderBottom: `2px solid ${C.line}`}}>
      <span style={{color: C.red, whiteSpace: 'nowrap'}}>font-family</span>
      <span style={{color: C.ink, whiteSpace: 'nowrap'}}>{decl}</span>
    </div>
    <div style={{padding: '6px 18px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.muted}}>Rendered Fonts · phông đã vẽ chữ</div>
    {runs.map((r, i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, padding: '9px 18px', borderTop: i ? `2px solid ${C.line}` : undefined, background: r.hot ? C.redSoft : '#fff', opacity: r.show === false ? 0 : 1}}>
        <span style={{fontFamily: MONO, fontSize: size, fontWeight: 700, color: r.hot ? C.red : C.ink, whiteSpace: 'nowrap'}}>{r.font}</span>
        <span style={{fontFamily: FONT, fontSize: size - 2, fontWeight: 700, color: r.hot ? C.red : C.muted, whiteSpace: 'nowrap'}}>{r.count}</span>
      </div>
    ))}
  </div>
);

/** Một hàng của thang tương phản: `color` là màu chữ (màu của nội dung trang, truyền từ cảnh), `ratio` là tỷ lệ đo được. */
export type ContrastRow = {label: string; color: string; ratio: number; ratioText?: string; show?: boolean; hot?: boolean};

/**
 * Thang tỷ lệ tương phản 1 → 21 (WCAG): mỗi hàng một mẫu chữ "Aa" trên nền `bg`, nhãn, thanh dài theo tỷ lệ, con số.
 * Thanh đạt ngưỡng `min` (mặc định 4,5) màu xanh lá, dưới ngưỡng màu đỏ; vạch ngưỡng dọc có nhãn.
 */
export const ContrastScale: React.FC<{rows: ContrastRow[]; bg: string; min?: number; minText?: string; width?: number; labelW?: number; size?: number; showMin?: boolean}> = ({rows, bg, min = 4.5, minText = '4,5 : 1', width = 1200, labelW = 300, size = 24, showMin = true}) => {
  const barW = width - 40 - 86 - labelW - 150 - 30; // trừ đệm hai bên, ô mẫu, nhãn, cột số, ba khoảng cách
  const x0 = 86 + 10 + labelW + 10; // mép trái của thanh, tính từ mép trong khung
  const x = (r: number) => ((r - 1) / 20) * barW;
  return (
    <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, padding: '14px 20px 16px', boxSizing: 'border-box', flexShrink: 0}}>
      <div style={{display: 'flex', alignItems: 'flex-end', paddingLeft: x0, height: 34, position: 'relative', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.muted}}>
        <span style={{position: 'absolute', left: x0, bottom: 4}}>1</span>
        <span style={{position: 'absolute', left: x0 + barW - 20, bottom: 4}}>21</span>
        {showMin && <span style={{position: 'absolute', left: x0 + x(min) - 30, bottom: 4, color: C.sky, whiteSpace: 'nowrap'}}>{minText}</span>}
      </div>
      <div style={{position: 'relative'}}>
        {showMin && <i style={{position: 'absolute', left: x0 + x(min), top: 0, bottom: 0, borderLeft: `3px dashed ${C.sky}`}} />}
        {rows.map((r, i) => {
          const ok = r.ratio >= min;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, height: 62, opacity: r.show === false ? 0 : 1}}>
              <span style={{width: 86, height: 50, borderRadius: 10, background: bg, border: `2px solid ${r.hot ? C.sky : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial, sans-serif', fontSize: 28, fontWeight: 400, color: r.color, flexShrink: 0}}>Aa</span>
              <span style={{width: labelW, flexShrink: 0, fontFamily: FONT, fontSize: size, fontWeight: 700, color: C.ink, lineHeight: 1.2}}>{r.label}</span>
              <span style={{width: barW, flexShrink: 0, height: 26, borderRadius: 8, background: C.panel, position: 'relative'}}>
                <i style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: Math.max(6, x(r.ratio)), borderRadius: 8, background: ok ? C.green : C.red}} />
              </span>
              <span style={{width: 150, flexShrink: 0, textAlign: 'right', fontFamily: MONO, fontSize: size, fontWeight: 800, color: ok ? C.green : C.red, whiteSpace: 'nowrap'}}>{r.ratioText ?? String(r.ratio)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- Bộ chọn và độ ưu tiên: bảng điểm bốn cột, danh sách phần tử khớp (Session 05 Lesson 03 trở đi) ---------------- */

/** Một hàng của bảng điểm: bộ chọn (hoặc "style=…" cho khai báo nội tuyến), điểm bốn cột [nội tuyến, id, lớp, thẻ].
 * `state` win (viền xanh lá, "thắng") / lose (chữ xám, "thua"); `swatch`: màu mà quy tắc đặt; `show === false` ẩn nhưng giữ chỗ. */
export type SpecRow = {selector: string; score: [number, number, number, number]; state?: 'win' | 'lose' | 'none'; swatch?: string; show?: boolean; hot?: boolean};

/**
 * Bảng điểm độ ưu tiên bốn cột (mặc định: nội tuyến, id, lớp, thẻ), đọc từ trái sang phải.
 * `compare`: chỉ số cột đang so (dải xanh dương chạy dọc cả cột); `decided`: cột đã phân thắng thua,
 * các cột bên phải nó ghi mờ. `heads` / `subs`: nhãn cột và dòng phụ dưới nhãn.
 * Không cộng các cột thành một số: bảng chỉ vẽ cách so từng cột.
 */
export const SpecificityCard: React.FC<{
  rows: SpecRow[]; compare?: number; decided?: number; heads?: string[]; subs?: string[]; title?: string;
  width?: number; selW?: number; size?: number; stateW?: number;
}> = ({rows, compare = -1, decided = -1, heads = ['Nội tuyến', 'id', 'lớp', 'thẻ'], subs, title, width = 860, selW = 330, size = 30, stateW = 96}) => {
  const colW = Math.floor((width - selW - stateW - 4) / 4);
  const faded = (c: number) => decided >= 0 && c > decided;
  return (
    <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
      {title && <div style={{padding: '9px 20px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{title}</div>}
      <div style={{display: 'flex', alignItems: 'stretch', borderBottom: `2px solid ${C.line}`, background: C.panel}}>
        <div style={{width: selW, padding: '8px 18px', boxSizing: 'border-box', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.muted, display: 'flex', alignItems: 'center'}}>Bộ chọn</div>
        {heads.map((h, c) => (
          <div key={c} style={{width: colW, padding: '6px 4px', boxSizing: 'border-box', textAlign: 'center', background: c === compare ? C.skySoft : 'transparent', borderLeft: `2px solid ${C.line}`, opacity: faded(c) ? 0.4 : 1}}>
            <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: c === compare ? C.sky : C.ink, whiteSpace: 'nowrap'}}>{h}</div>
            {subs && <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 600, color: C.muted, whiteSpace: 'nowrap'}}>{subs[c]}</div>}
          </div>
        ))}
        <div style={{width: stateW, borderLeft: `2px solid ${C.line}`}} />
      </div>
      {rows.map((r, i) => {
        const st = r.state ?? 'none';
        return (
          <div key={i} style={{display: 'flex', alignItems: 'stretch', minHeight: size * 1.9, borderTop: i ? `2px solid ${C.line}` : undefined, background: st === 'win' ? C.greenSoft : '#fff', outline: st === 'win' ? `3px solid ${C.green}` : r.hot ? `3px solid ${C.sky}` : undefined, outlineOffset: -3, opacity: r.show === false ? 0 : 1}}>
            <div style={{width: selW, padding: '8px 18px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={{fontFamily: MONO, fontSize: Math.min(size - 4, 26), fontWeight: 800, color: st === 'lose' ? C.muted : C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontVariantLigatures: 'none'}}>{r.selector}</span>
              {r.swatch && <ColorSwatch color={r.swatch} size={24} />}
            </div>
            {r.score.map((v, c) => (
              <div key={c} style={{width: colW, display: 'flex', alignItems: 'center', justifyContent: 'center', background: c === compare ? C.skySoft : 'transparent', borderLeft: `2px solid ${C.line}`, fontFamily: MONO, fontSize: size, fontWeight: 800, color: faded(c) || st === 'lose' ? C.muted : v > 0 ? C.ink : '#b9b2b3', opacity: faded(c) ? 0.4 : 1}}>{v}</div>
            ))}
            <div style={{width: stateW, display: 'flex', alignItems: 'center', justifyContent: 'center', borderLeft: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: st === 'win' ? C.green : C.muted}}>{st === 'win' ? 'thắng' : st === 'lose' ? 'thua' : ''}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Một phần tử trong danh sách khớp: `tag` tên thẻ, `text` chữ của phần tử (rút gọn), `out` phần tử không khớp (đặt để so, viền đỏ nét đứt). */
export type MatchItem = {tag: string; text: string; out?: boolean; show?: boolean; hot?: boolean};

/**
 * Danh sách phần tử một bộ chọn khớp (như đếm bằng querySelectorAll): đầu khung là bộ chọn và số phần tử khớp,
 * mỗi hàng một phần tử (tên thẻ, chữ). `count` ghi đè con số (ví dụ "98"); `more`: dòng ghi thêm ở cuối.
 * Hàng `out` là phần tử không khớp, đặt để so. `show === false` ẩn nhưng giữ chỗ.
 */
export const MatchList: React.FC<{selector: string; items: MatchItem[]; count?: string; more?: string; title?: string; width?: number; size?: number; tone?: Tone}> = ({selector, items, count, more, title, width = 560, size = 24, tone = 'sky'}) => {
  const [bd, bg, fg] = TONE[tone];
  const n = count ?? String(items.filter((it) => !it.out && it.show !== false).length);
  return (
    <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
      {title && <div style={{padding: '8px 20px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{title}</div>}
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, padding: '10px 20px', borderBottom: `2px solid ${C.line}`}}>
        <span style={{fontFamily: MONO, fontSize: size + 2, fontWeight: 800, color: C.ink, whiteSpace: 'pre', fontVariantLigatures: 'none'}}>{selector}</span>
        <span style={{display: 'inline-flex', alignItems: 'baseline', gap: 8, padding: '4px 16px', borderRadius: 999, border: `2px solid ${bd}`, background: bg, whiteSpace: 'nowrap'}}>
          <span style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: fg}}>khớp</span>
          <span style={{fontFamily: MONO, fontSize: size + 6, fontWeight: 800, color: fg}}>{n}</span>
        </span>
      </div>
      <div style={{padding: '8px 14px 10px', display: 'flex', flexDirection: 'column', gap: 6}}>
        {items.map((it, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '3px 8px', borderRadius: 10, border: `2px ${it.out ? 'dashed' : 'solid'} ${it.out ? C.red : it.hot ? bd : 'transparent'}`, background: it.out ? C.redSoft : it.hot ? bg : 'transparent', opacity: it.show === false ? 0 : 1}}>
            <span style={{minWidth: 64, padding: '0 8px', borderRadius: 6, background: it.out ? '#fff' : C.panel, fontFamily: MONO, fontSize: size - 2, fontWeight: 700, color: it.out ? C.red : C.muted, textAlign: 'center', whiteSpace: 'nowrap'}}>{it.tag}</span>
            <span style={{flex: 1, minWidth: 0, fontFamily: FONT, fontSize: size, fontWeight: 600, color: it.out ? C.red : C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{it.text}</span>
            {it.out && <span style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, color: C.red, whiteSpace: 'nowrap'}}>không khớp</span>}
          </div>
        ))}
        {more && <div style={{padding: '2px 8px', fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.muted}}>{more}</div>}
      </div>
    </div>
  );
};

/* ---------------- Phông web: thứ tự tải các tệp (Session 05 Lesson 04 trở đi) ---------------- */

/** Một hàng của dòng thứ tự tải: tên tệp, sự kiện "bắt đầu tải" `start` và "tải xong" `end` tính theo thứ tự sự kiện (0, 1, 2…),
 * không phải thời gian. Không có `end`: thanh kéo tới mép phải, đuôi nét đứt (còn đang tải khi hết trục). `note`: ghi chú sau tên. */
export type LoadRow = {name: string; start: number; end?: number; tone?: Tone; note?: string; show?: boolean; hot?: boolean};

/**
 * Dòng thứ tự tải của một trang, vẽ theo nhật ký thẻ Network: mỗi hàng một tệp, thanh chạy từ sự kiện bắt đầu tới sự kiện tải xong.
 * Trục ngang là thứ tự sự kiện (`steps` ô), KHÔNG phải mili giây. `mark`: vạch dọc nét đứt tại một sự kiện (ví dụ "style.css tải xong").
 * Hàng `show === false` ẩn nhưng giữ chỗ; `hot` viền hàng. `axis`: dòng chú thích trục.
 */
export const LoadOrder: React.FC<{
  rows: LoadRow[]; steps: number; title?: string; mark?: {at: number; label: string; show?: boolean};
  width?: number; nameW?: number; size?: number; rowH?: number; axis?: string;
}> = ({rows, steps, title, mark, width = 900, nameW = 270, size = 23, rowH = 58, axis = 'thứ tự sự kiện trong nhật ký, không phải mili giây'}) => {
  const trackW = width - nameW - 48;
  const sw = trackW / steps;
  const x = (e: number) => (e + 0.5) * sw;
  const H = rows.length * rowH;
  return (
    <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
      {title && <div style={{padding: '9px 20px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap'}}>{title}</div>}
      <div style={{display: 'flex', padding: '30px 24px 6px'}}>
        <div style={{width: nameW, flexShrink: 0}}>
          {rows.map((r, i) => (
            <div key={i} style={{height: rowH, display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: r.show === false ? 0 : 1}}>
              <span style={{fontFamily: MONO, fontSize: size, fontWeight: 700, color: r.hot ? TONE[r.tone ?? 'sky'][2] : C.ink, whiteSpace: 'nowrap'}}>{r.name}</span>
              {r.note && <span style={{fontFamily: FONT, fontSize: 18, fontWeight: 600, color: C.muted, whiteSpace: 'nowrap'}}>{r.note}</span>}
            </div>
          ))}
        </div>
        <div style={{position: 'relative', width: trackW, height: H, flexShrink: 0}}>
          {Array.from({length: steps + 1}, (_, k) => <i key={k} style={{position: 'absolute', left: k * sw, top: 0, bottom: 0, borderLeft: `1px solid ${C.line}`}} />)}
          {rows.map((r, i) => {
            const [bd, bg] = TONE[r.tone ?? 'sky'];
            const x0 = x(r.start), x1 = r.end === undefined ? trackW : x(r.end);
            return (
              <div key={i} style={{position: 'absolute', left: 0, top: i * rowH, width: trackW, height: rowH, opacity: r.show === false ? 0 : 1, background: r.hot ? `${C.panel}` : 'transparent'}}>
                <i style={{position: 'absolute', left: x0 - 7, top: rowH / 2 - 7, width: 14, height: 14, borderRadius: 99, background: bd}} />
                <i style={{position: 'absolute', left: x0, top: rowH / 2 - 11, width: Math.max(4, x1 - x0), height: 22, borderRadius: r.end === undefined ? '6px 0 0 6px' : 6, background: bg, border: `3px solid ${bd}`, borderRight: r.end === undefined ? `3px dashed ${bd}` : `3px solid ${bd}`, boxSizing: 'border-box'}} />
                {r.end !== undefined && <i style={{position: 'absolute', left: x1 - 7, top: rowH / 2 - 7, width: 14, height: 14, borderRadius: 3, background: bd}} />}
              </div>
            );
          })}
          {mark && (
            <div style={{position: 'absolute', left: x(mark.at), top: -26, bottom: 0, opacity: mark.show === false ? 0 : 1}}>
              <i style={{position: 'absolute', left: 0, top: 24, bottom: 0, borderLeft: `3px dashed ${C.amber}`}} />
              <span style={{position: 'absolute', left: 8, top: -2, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap'}}>{mark.label}</span>
            </div>
          )}
        </div>
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, padding: '4px 24px 12px', fontFamily: FONT, fontSize: 18, fontWeight: 600, color: C.muted}}>
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}><i style={{display: 'inline-block', width: 12, height: 12, borderRadius: 99, background: C.sky}} />bắt đầu tải<i style={{display: 'inline-block', width: 12, height: 12, borderRadius: 3, background: C.sky, marginLeft: 10}} />tải xong</span>
        <span style={{whiteSpace: 'nowrap'}}>{axis} →</span>
      </div>
    </div>
  );
};

/* ---------------- Đơn vị đo: thước đo bề rộng theo tỷ lệ (Session 07 Lesson 01 trở đi) ---------------- */

/** Một hàng của thước đo: `px` là số đo thật (getBoundingClientRect, scrollWidth…), `value` ghi đè chữ số đo (mặc định "<px> px"),
 * `note` ghi chú sau con số; `show === false` ẩn nhưng giữ chỗ; `hot` viền hàng. */
export type LengthRow = {label: string; px: number; value?: string; note?: string; tone?: Tone; show?: boolean; hot?: boolean};
/** Vạch dọc nét đứt trên thước (ví dụ "khung nhìn 390 px"): phần thanh vượt vạch có `clip` thì vẽ sọc, như phần bị cắt khỏi màn hình.
 * `left`: nhãn nằm bên trái vạch (khi vạch sát mép phải khung). */
export type LengthRef = {px: number; label: string; tone?: Tone; show?: boolean; clip?: boolean; left?: boolean};

/**
 * Thước đo bề rộng (hoặc chiều dài bất kỳ) vẽ theo tỷ lệ chung `scale` (số px trên hình cho 1 px trang): mỗi hàng một thanh dài đúng số đo,
 * nhãn bên trái, con số bên phải thanh. `refs`: vạch dọc nét đứt có nhãn ở đầu khung (bề rộng khung nhìn, bề rộng phần tử cha).
 * Vạch có `clip`: phần thanh vượt quá vạch vẽ sọc chéo (tràn ra ngoài khung nhìn). Hình là sơ đồ theo số đo, không phải ảnh chụp.
 */
export const LengthBars: React.FC<{
  rows: LengthRow[]; scale: number; refs?: LengthRef[]; title?: string; width?: number; labelW?: number; size?: number; rowH?: number;
}> = ({rows, scale, refs = [], title, width = 1200, labelW = 260, size = 24, rowH = 58}) => {
  const clipAt = refs.find((r) => r.clip && r.show !== false)?.px;
  const top = refs.length ? 40 : 6;
  return (
    <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
      {title && <div style={{padding: '9px 20px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{title}</div>}
      <div style={{position: 'relative', padding: `${top}px 20px 12px`}}>
        {rows.map((r, i) => {
          const [bd, bg, fg] = TONE[r.tone ?? 'sky'];
          const w = r.px * scale;
          const inW = clipAt !== undefined ? Math.min(w, clipAt * scale) : w;
          const outW = w - inW;
          // con số đặt sau thanh; nếu một vạch dọc rơi ngay sau mép thanh thì đẩy con số sang phải vạch để không bị vạch cắt
          const hit = refs.filter((f) => f.show !== false && f.px * scale > w - 4 && f.px * scale < w + 150).map((f) => f.px * scale);
          const valGap = hit.length ? Math.max(...hit) - w + 14 : 14;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', height: rowH, opacity: r.show === false ? 0 : 1, outline: r.hot ? `3px solid ${C.sky}` : undefined, outlineOffset: -2, borderRadius: 10}}>
              <span style={{width: labelW, flexShrink: 0, fontFamily: MONO, fontSize: size - 2, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontVariantLigatures: 'none'}}>{r.label}</span>
              <span style={{display: 'flex', alignItems: 'center', flexShrink: 0}}>
                <i style={{display: 'block', width: Math.max(4, inW), height: 30, background: bg, border: `3px solid ${bd}`, borderRight: outW > 0 ? 'none' : `3px solid ${bd}`, borderRadius: outW > 0 ? '6px 0 0 6px' : 6, boxSizing: 'border-box'}} />
                {outW > 0 && <i style={{display: 'block', width: outW, height: 30, border: `3px dashed ${bd}`, borderLeft: 'none', borderRadius: '0 6px 6px 0', boxSizing: 'border-box', background: `repeating-linear-gradient(135deg, ${bg} 0 8px, #fff 8px 16px)`}} />}
              </span>
              <span style={{marginLeft: valGap, fontFamily: MONO, fontSize: size, fontWeight: 800, color: fg, whiteSpace: 'nowrap'}}>{r.value ?? `${r.px} px`}</span>
              {r.note && <span style={{marginLeft: 12, fontFamily: FONT, fontSize: Math.max(20, size - 4), fontWeight: 600, color: C.muted, whiteSpace: 'nowrap'}}>{r.note}</span>}
            </div>
          );
        })}
        {refs.map((r, i) => {
          const [bd, , fg] = TONE[r.tone ?? 'amber'];
          const x = 20 + labelW + r.px * scale;
          return (
            <div key={i} style={{position: 'absolute', left: x, top: 6, bottom: 8, opacity: r.show === false ? 0 : 1, pointerEvents: 'none'}}>
              <i style={{position: 'absolute', left: -1.5, top: 26, bottom: 0, borderLeft: `3px dashed ${bd}`}} />
              <span style={{position: 'absolute', ...(r.left ? {right: 8} : {left: 8}), top: 0, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: fg, whiteSpace: 'nowrap'}}>{r.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- Mô hình hộp: sơ đồ bốn lớp có số đo (Session 07 Lesson 02 trở đi) ---------------- */

/** Bốn phía theo thứ tự trên, phải, dưới, trái (chữ đã định dạng, ví dụ '24', '19,5'). */
export type BoxSides = [string, string, string, string];
export type BoxLayer = 'content' | 'padding' | 'border' | 'margin';

const BOX_TONE: Record<BoxLayer, {bg: string; edge: string; fg: string; dash?: boolean}> = {
  margin: {bg: C.amberSoft, edge: C.amber, fg: C.amber, dash: true},
  border: {bg: C.line, edge: C.ink, fg: C.ink},
  padding: {bg: C.greenSoft, edge: C.green, fg: C.green},
  content: {bg: C.skySoft, edge: C.sky, fg: C.sky},
};

/**
 * Sơ đồ bốn lớp của một hộp (lề, viền, vùng đệm, vùng nội dung) như hình hộp trong ngăn Computed, KHÔNG theo tỷ lệ:
 * mỗi lớp là một dải dày `band` px, ghi số đo bốn phía (`margin`, `border`, `padding`, thứ tự trên, phải, dưới, trái);
 * vùng nội dung ghi `content` (ví dụ "301 × 113,88"). `names`: tên lớp ghi ở góc trên bên trái mỗi dải.
 * `layers`: số lớp được vẽ tính từ trong ra (mặc định 4; 2 = chỉ đệm và nội dung, lớp ngoài không vẽ, không chiếm chỗ).
 * `show`: số lớp đang hiện tính từ trong ra (1 = chỉ nội dung … 4 = đủ bốn lớp); lớp chưa hiện vẫn giữ chỗ.
 * `hot`: lớp viền đậm khi lời đọc nói tới. `total`: thước dưới đáy đo bề rộng của `span`
 * ('border': hộp tính đến viền, mặc định; 'content': chỉ vùng nội dung). Màu chỉ để nhận diện lớp.
 */
export const BoxModelDiagram: React.FC<{
  content?: string; contentNote?: string; padding?: BoxSides; border?: BoxSides; margin?: BoxSides;
  names?: Partial<Record<BoxLayer, string>>; layers?: number; show?: number; hot?: BoxLayer; total?: string; span?: 'border' | 'content';
  width?: number; height?: number; band?: number; size?: number;
}> = ({content, contentNote, padding, border, margin, names = {}, layers = 4, show = 4, hot, total, span = 'border', width = 900, height = 520, band = 64, size = 24}) => {
  const order: BoxLayer[] = (['margin', 'border', 'padding', 'content'] as BoxLayer[]).slice(4 - Math.max(1, Math.min(4, layers)));
  const sides: Partial<Record<BoxLayer, BoxSides>> = {margin, border, padding};
  const foot = total ? 58 : 0;
  const h = height - foot;
  return (
    <div style={{position: 'relative', width, height, flexShrink: 0}}>
      {order.map((ly, i) => {
        const t = BOX_TONE[ly];
        const inset = i * band;
        const visible = order.length - i <= show;
        const v = sides[ly];
        const w = width - 2 * inset, hh = h - 2 * inset;
        const val = (s: string, st: React.CSSProperties) => (
          <span style={{position: 'absolute', fontFamily: MONO, fontSize: size, fontWeight: 800, color: t.fg, whiteSpace: 'nowrap', lineHeight: 1, ...st}}>{s}</span>
        );
        return (
          <div key={ly} style={{position: 'absolute', left: inset, top: inset, width: w, height: hh, boxSizing: 'border-box', background: t.bg,
            border: `${hot === ly ? 5 : 3}px ${t.dash ? 'dashed' : 'solid'} ${t.edge}`, borderRadius: ly === 'content' ? 4 : 8, opacity: visible ? 1 : 0}}>
            {ly !== 'content' && names[ly] && (
              <span style={{position: 'absolute', left: 12, top: Math.max(4, (band - size) / 2 - 4), fontFamily: FONT, fontSize: size - 3, fontWeight: 700, color: t.fg, whiteSpace: 'nowrap', lineHeight: 1.1}}>{names[ly]}</span>
            )}
            {ly !== 'content' && v && <>
              {val(v[0], {left: 0, right: 0, top: (band - size) / 2 - 2, textAlign: 'center'})}
              {val(v[2], {left: 0, right: 0, bottom: (band - size) / 2 - 2, textAlign: 'center'})}
              {val(v[3], {left: 0, width: band - 3, top: '50%', marginTop: -size / 2, textAlign: 'center'})}
              {val(v[1], {right: 0, width: band - 3, top: '50%', marginTop: -size / 2, textAlign: 'center'})}
            </>}
            {ly === 'content' && (
              <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, textAlign: 'center', padding: '0 10px'}}>
                {names.content && <span style={{fontFamily: FONT, fontSize: size - 2, fontWeight: 700, color: t.fg, lineHeight: 1.15}}>{names.content}</span>}
                {content && <span style={{fontFamily: MONO, fontSize: size, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap'}}>{content}</span>}
                {contentNote && <span style={{fontFamily: FONT, fontSize: Math.max(20, size - 4), color: C.muted, lineHeight: 1.2}}>{contentNote}</span>}
              </div>
            )}
          </div>
        );
      })}
      {total && (() => {
        const x0 = (order.indexOf(span) < 0 ? 0 : order.indexOf(span)) * band;
        const x1 = width - x0;
        return (
          <div style={{position: 'absolute', left: x0, width: x1 - x0, top: h + 10, height: foot - 10}}>
            <i style={{position: 'absolute', left: 0, right: 0, top: 16, borderTop: `3px solid ${C.ink}`}} />
            <i style={{position: 'absolute', left: 0, top: 6, height: 22, borderLeft: `3px solid ${C.ink}`}} />
            <i style={{position: 'absolute', right: 0, top: 6, height: 22, borderLeft: `3px solid ${C.ink}`}} />
            <span style={{position: 'absolute', left: '50%', top: 0, transform: 'translateX(-50%)', padding: '0 12px', background: C.bg, fontFamily: MONO, fontSize: size, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap', lineHeight: 1.3}}>{total}</span>
          </div>
        );
      })()}
    </div>
  );
};

/* ---------------- Định vị: khung nhìn đã cuộn, thước cuộn, chuỗi tìm điểm tựa, sơ đồ lớp (Session 07 Lesson 03 trở đi) ---------------- */

/**
 * Khung nhìn của một trang đã cuộn `scrollY` px: cả trang (children, rộng `pageWidth` px trang) dời lên đúng số px đó, cắt theo
 * chiều cao khung nhìn `viewH`. Lớp dời có `transform` nên là điểm tựa của phần tử định vị tuyệt đối không có tổ tiên định vị
 * (như khung đầu trang: rộng bằng khung nhìn, đặt ở đầu trang). `overlay`: lớp KHÔNG cuộn, vẽ theo tọa độ khung nhìn (phần tử
 * định vị cố định). Trang không thật sự cuộn, nên phần tử dính do trang tự dời bù (ví dụ `translateY(scrollY − vị trí gốc)`).
 * Đặt trong BrowserFrame / PhoneFrame: `inset` (mặc định 8) bù đệm 8 px của vùng trang trong hai khung đó.
 */
export const ScrollViewport: React.FC<{pageWidth: number; viewH: number; scrollY?: number; inset?: number; bg?: string; overlay?: React.ReactNode; children?: React.ReactNode}> = ({pageWidth, viewH, scrollY = 0, inset = 8, bg = '#fff', overlay, children}) => (
  <div style={{width: pageWidth, height: viewH, margin: -inset, overflow: 'hidden', position: 'relative', background: bg}}>
    <div style={{transform: `translateY(${-scrollY}px)`, width: pageWidth}}>{children}</div>
    {overlay && <div style={{position: 'absolute', left: 0, top: 0, width: pageWidth, height: viewH, pointerEvents: 'none'}}>{overlay}</div>}
  </div>
);

/**
 * Thước cuộn: cột dọc là cả trang (cao `pageH` px trang), khung là phần đang thấy (cao `viewH`, bắt đầu ở `scrollY`), vẽ theo tỷ lệ
 * `height` / `pageH`. `pin`: chiều cao (px trang) của dải dính ở mép trên khung (phần đầu trang dính), tô hổ phách.
 * `label`: chữ cạnh khung (ví dụ "cuộn 200 px"). Hình là sơ đồ theo số đo, không phải thanh cuộn của trình duyệt.
 */
export const ScrollMeter: React.FC<{pageH: number; viewH: number; scrollY: number; height?: number; width?: number; pin?: number; label?: string; tone?: Tone; size?: number}> = ({pageH, viewH, scrollY, height = 420, width = 54, pin, label, tone = 'sky', size = 22}) => {
  const [bd, bg, fg] = TONE[tone];
  const k = height / pageH;
  const top = Math.max(0, Math.min(pageH - viewH, scrollY)) * k;
  return (
    <div style={{position: 'relative', width: width + 230, height, flexShrink: 0}}>
      <div style={{position: 'absolute', left: 0, top: 0, width, height, borderRadius: 10, border: `2px solid ${C.line}`, background: C.panel, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: -6, top, width: width + 12, height: viewH * k, borderRadius: 8, border: `3px solid ${bd}`, background: bg, boxSizing: 'border-box', overflow: 'hidden'}}>
        {pin ? <i style={{display: 'block', height: pin * k, background: C.amberSoft, borderBottom: `3px solid ${C.amber}`}} /> : null}
      </div>
      {label && <span style={{position: 'absolute', left: width + 18, top: top + (viewH * k) / 2 - size * 0.7, fontFamily: MONO, fontSize: size, fontWeight: 800, color: fg, whiteSpace: 'nowrap'}}>{label}</span>}
      <span style={{position: 'absolute', left: width + 18, top: height - 26, fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.muted, whiteSpace: 'nowrap'}}>cả trang {pageH} px</span>
    </div>
  );
};

/** Một ô của chuỗi tìm điểm tựa: phần tử được xét, giá trị `position` của nó, kết quả ("bỏ qua", "điểm tựa"). `show === false`: chưa hiện. */
export type AnchorStep = {tag: string; pos?: string; result: string; tone?: Tone; show?: boolean; hot?: boolean};

/**
 * Chuỗi tìm điểm tựa của phần tử định vị tuyệt đối: bắt đầu ở phần tử (`from`), xét lần lượt từng tổ tiên từ cha đi lên,
 * ô nào có `position` khác static là điểm tựa; hết tổ tiên thì là khung đầu trang. Ô bỏ qua tô xám, ô điểm tựa tô theo `tone`.
 * Sơ đồ theo số đo (`getComputedStyle`), không phải trang thật.
 */
export const AnchorSearch: React.FC<{from: string; steps: AnchorStep[]; width?: number; tagW?: number; posW?: number; size?: number; title?: string}> = ({from, steps, width = 820, tagW = 320, posW = 200, size = 24, title = 'Tìm điểm tựa: từ cha đi lên'}) => (
  <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
    <div style={{padding: '9px 20px', background: C.panel, borderBottom: `2px solid ${C.line}`, display: 'flex', justifyContent: 'space-between', gap: 16}}>
      <span style={{fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{title}</span>
      <span style={{fontFamily: MONO, fontSize: 21, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap'}}>{from}</span>
    </div>
    <div style={{padding: '10px 20px 14px', display: 'flex', flexDirection: 'column', gap: 0}}>
      {steps.map((s, i) => {
        const t = s.tone ?? 'dim';
        const [bd, bg, fg] = TONE[t];
        return (
          <div key={i} style={{opacity: s.show === false ? 0 : 1}}>
            {i > 0 && (
              <svg width={30} height={22} viewBox="0 0 30 22" style={{display: 'block', marginLeft: 24}}>
                <path d="M15 20 V6" stroke={C.muted} strokeWidth={3} />
                <path d="M8 9 L15 1 L22 9 Z" fill={C.muted} />
              </svg>
            )}
            <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '7px 14px', borderRadius: 12, border: `${s.hot ? 3 : 2}px solid ${bd}`, background: bg}}>
              <span style={{width: tagW, flexShrink: 0, fontFamily: MONO, fontSize: size, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap', fontVariantLigatures: 'none'}}>{s.tag}</span>
              <span style={{width: posW, flexShrink: 0, fontFamily: MONO, fontSize: size - 1, fontWeight: 700, color: s.pos === 'static' ? C.muted : C.sky, whiteSpace: 'nowrap'}}>{s.pos ?? ''}</span>
              <span style={{fontFamily: FONT, fontSize: size, fontWeight: 700, color: fg, whiteSpace: 'nowrap'}}>{s.result}</span>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

/** Một lớp của sơ đồ thứ tự lớp: `items` là các phần tử con bị gom trong lớp (ngữ cảnh xếp chồng). `show === false`: chưa hiện (giữ chỗ). */
export type StackLayer = {label: string; sub?: string; tone?: Tone; items?: {text: string; tone?: Tone}[]; show?: boolean; hot?: boolean};

/**
 * Sơ đồ thứ tự lớp: các lớp xếp chồng như những tấm thẻ lệch nhau, `layers[0]` ở dưới cùng, lớp cuối nằm trên cùng (vẽ sau, che
 * phần trên của lớp dưới; chữ của mỗi lớp đặt sát đáy thẻ nên phần lộ ra của lớp dưới vẫn đọc được: `dy` ≥ chiều cao chữ). Lớp có `items` vẽ các phần tử con bên trong như những ô nhỏ: con chỉ so thứ tự trong lớp của nó.
 * Nhãn "trên" / "dưới" ở cột trái. Sơ đồ quan hệ, không phải trang thật.
 */
export const LayerStack: React.FC<{layers: StackLayer[]; width?: number; layerW?: number; layerH?: number; dx?: number; dy?: number; size?: number}> = ({layers, width = 760, layerW = 560, layerH = 150, dx = 70, dy = 92, size = 24}) => {
  const n = layers.length;
  const height = layerH + (n - 1) * dy + 8;
  return (
    <div style={{position: 'relative', width, height, flexShrink: 0}}>
      <span style={{position: 'absolute', left: 0, top: 0, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.muted}}>trên</span>
      <span style={{position: 'absolute', left: 0, bottom: 0, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.muted}}>dưới</span>
      <i style={{position: 'absolute', left: 18, top: 30, bottom: 30, borderLeft: `3px dashed ${C.line}`}} />
      {layers.map((l, i) => {
        const [bd, bg, fg] = TONE[l.tone ?? 'plain'];
        const lvl = i; // 0 = dưới cùng
        return (
          <div key={i} style={{position: 'absolute', left: 60 + lvl * dx, top: (n - 1 - lvl) * dy, width: layerW, height: layerH, borderRadius: 16,
            border: `${l.hot ? 4 : 3}px solid ${bd}`, background: bg, boxShadow: SHADOW, boxSizing: 'border-box', padding: '10px 16px', opacity: l.show === false ? 0 : 1,
            display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
              <span style={{fontFamily: FONT, fontSize: size, fontWeight: 800, color: fg, whiteSpace: 'nowrap'}}>{l.label}</span>
              {l.sub && <span style={{fontFamily: MONO, fontSize: Math.max(20, size - 3), fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{l.sub}</span>}
            </div>
            {l.items && (
              <div style={{display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap'}}>
                {l.items.map((it, k) => {
                  const [ib, ig, ifg] = TONE[it.tone ?? 'plain'];
                  return <span key={k} style={{padding: '3px 12px', borderRadius: 10, border: `2px solid ${ib}`, background: ig, fontFamily: MONO, fontSize: Math.max(20, size - 3), fontWeight: 700, color: ifg, whiteSpace: 'nowrap'}}>{it.text}</span>;
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/* ---------------- Flexbox: sơ đồ hai trục phủ lên hộp linh hoạt, bảng đối chiếu tên gọi (Session 09 trở đi) ---------------- */

/** Hình chữ nhật theo tọa độ trang (px, đọc từ getBoundingClientRect). */
export type FlexRect = {x: number; y: number; w: number; h: number};
/** Một phần tử linh hoạt: `xLabel`, `wLabel` là hai dòng nhãn dưới khung (ví dụ "x = 19,5", "rộng 97,4"); `hot` viền đậm. */
export type FlexItemBox = FlexRect & {xLabel?: string; wLabel?: string; tone?: Tone; hot?: boolean};

/**
 * Sơ đồ hai trục phủ lên một hộp linh hoạt THẬT: đặt trong cùng lớp với trang đã dựng bằng phần tử thật và phóng `k` lần
 * (ví dụ làm `children` của mẩu trang phóng to), mọi vị trí theo tọa độ trang, nét và chữ chia cho `k` để có cỡ đều trên hình.
 * `box`: hộp linh hoạt (khung nét đứt xám, nhãn `boxLabel` phía trên, canh phải); `items`: các phần tử linh hoạt (khung màu, nền
 * trong để chữ của trang vẫn đọc được; nhãn dưới khung khi `labels`); `free`: nhãn phần còn trống ở cuối trục chính (vẽ sọc từ mép
 * phải phần tử cuối đến mép phải hộp, nhãn dưới phần sọc); `main`: nhãn mũi tên trục chính (đỏ, nằm ngang dưới các nhãn); `cross`:
 * nhãn mũi tên trục phụ (xanh dương, dọc bên trái hộp, nhãn phía trên đầu mũi tên). Lớp gốc có `zIndex` 50 để nằm trên phần đầu
 * trang dính. Sơ đồ theo số đo, không phải giao diện của trình duyệt.
 */
export const FlexAxes: React.FC<{
  k: number; box: FlexRect; items: FlexItemBox[]; boxLabel?: string; free?: string; main?: string; cross?: string;
  showItems?: boolean; labels?: boolean; size?: number;
}> = ({k, box, items, boxLabel, free, main, cross, showItems = true, labels = true, size = 20}) => {
  const fs = size / k, lw = 3 / k, lh = size * 1.3;
  const last = items[items.length - 1];
  const freeX = last ? last.x + last.w : box.x;
  const freeW = box.x + box.w - freeX;
  const below = box.y + box.h + 8 / k;
  const rows = labels ? 2 : free ? 1 : 0;
  const axisY = below + (rows * lh + 16) / k;
  const tag = (t: string, color: string, st: React.CSSProperties) => (
    <span style={{position: 'absolute', padding: `${1 / k}px ${6 / k}px`, borderRadius: 6 / k, background: 'rgba(255,253,252,0.94)', fontFamily: MONO, fontSize: fs, fontWeight: 800, color, whiteSpace: 'nowrap', lineHeight: 1.25, fontStyle: 'normal', textTransform: 'none', letterSpacing: 0, ...st}}>{t}</span>
  );
  return (
    <div style={{position: 'absolute', left: 0, top: 0, zIndex: 50, pointerEvents: 'none'}}>
      <i style={{position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, border: `${lw}px dashed ${C.muted}`, boxSizing: 'border-box', display: 'block'}} />
      {boxLabel && tag(boxLabel, C.muted, {left: box.x + box.w, top: box.y - (lh + 4) / k, transform: 'translateX(-100%)'})}
      {showItems && items.map((it, i) => {
        const [bd, bg] = TONE[it.tone ?? 'ok'];
        return (
          <React.Fragment key={i}>
            <i style={{position: 'absolute', left: it.x, top: it.y, width: it.w, height: it.h, border: `${(it.hot ? 5 : 3) / k}px solid ${bd}`, background: `${bg}26`, boxSizing: 'border-box', display: 'block'}} />
            {labels && it.xLabel && tag(it.xLabel, C.ink, {left: it.x + 2 / k, top: below})}
            {labels && it.wLabel && tag(it.wLabel, C.muted, {left: it.x + 2 / k, top: below + lh / k})}
          </React.Fragment>
        );
      })}
      {free && freeW > 0 && <>
        <i style={{position: 'absolute', left: freeX, top: box.y, width: freeW, height: box.h, background: `repeating-linear-gradient(135deg, ${C.amberSoft} 0 ${6 / k}px, rgba(255,255,255,0) ${6 / k}px ${12 / k}px)`, borderTop: `${lw}px dashed ${C.amber}`, borderBottom: `${lw}px dashed ${C.amber}`, boxSizing: 'border-box', display: 'block'}} />
        {tag(free, C.amber, {left: freeX + freeW, top: below, transform: 'translateX(-100%)'})}
      </>}
      {main && <>
        <i style={{position: 'absolute', left: box.x, top: axisY - lw / 2, width: box.w - 12 / k, borderTop: `${lw}px solid ${C.red}`, display: 'block'}} />
        <svg width={16 / k} height={16 / k} viewBox="0 0 16 16" style={{position: 'absolute', left: box.x + box.w - 16 / k, top: axisY - 8 / k}}><path d="M0 0 L16 8 L0 16 Z" fill={C.red} /></svg>
        {tag(main, C.red, {left: box.x, top: axisY + 6 / k})}
      </>}
      {cross && <>
        <i style={{position: 'absolute', left: box.x - 12 / k - lw / 2, top: box.y - 6 / k, height: box.h + 6 / k, borderLeft: `${lw}px solid ${C.sky}`, display: 'block'}} />
        <svg width={16 / k} height={16 / k} viewBox="0 0 16 16" style={{position: 'absolute', left: box.x - 20 / k, top: box.y + box.h - 2 / k}}><path d="M0 0 L16 0 L8 16 Z" fill={C.sky} /></svg>
        {tag(cross, C.sky, {left: box.x - 18 / k, top: box.y - (lh + 4) / k})}
      </>}
    </div>
  );
};

/** Một hàng của bảng đối chiếu tên gọi; `show === false`: giữ chỗ, chưa hiện; `hot`: viền hàng. */
export type TermPair = {left: string; right: string; note?: string; show?: boolean; hot?: boolean};

/**
 * Bảng đối chiếu tên gọi giữa hai công cụ (ví dụ Auto Layout của Figma và thuộc tính CSS): cột trái chữ thường, cột phải chữ mã
 * xanh dương, giữa là mũi tên hai chiều; `note` ghi chú xám cuối hàng. `foot`: dòng ghi chú dưới bảng (phạm vi của phép đối chiếu),
 * `showFoot === false` giữ chỗ. Chỉ đối chiếu tên gọi, không vẽ giao diện của công cụ nào.
 */
export const TermMap: React.FC<{pairs: TermPair[]; leftTitle: string; rightTitle: string; width?: number; leftW?: number; rightW?: number; size?: number; foot?: string; showFoot?: boolean}> = ({pairs, leftTitle, rightTitle, width = 1300, leftW = 460, rightW = 470, size = 26, foot, showFoot = true}) => (
  <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
    <div style={{display: 'flex', alignItems: 'center', padding: '10px 20px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.muted}}>
      <span style={{width: leftW, flexShrink: 0}}>{leftTitle}</span>
      <span style={{width: 84, flexShrink: 0}} />
      <span style={{width: rightW, flexShrink: 0}}>{rightTitle}</span>
    </div>
    {pairs.map((p, i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', padding: '9px 20px', borderTop: i ? `2px solid ${C.line}` : undefined, opacity: p.show === false ? 0 : 1, outline: p.hot ? `3px solid ${C.sky}` : undefined, outlineOffset: -3}}>
        <span style={{width: leftW, flexShrink: 0, fontFamily: FONT, fontSize: size, fontWeight: 600, color: C.ink, lineHeight: 1.3}}>{p.left}</span>
        <svg width={70} height={24} viewBox="0 0 70 24" style={{flexShrink: 0, marginRight: 14}}>
          <path d="M12 12 H58" stroke={C.muted} strokeWidth={3} />
          <path d="M14 4 L2 12 L14 20 Z" fill={C.muted} />
          <path d="M56 4 L68 12 L56 20 Z" fill={C.muted} />
        </svg>
        <span style={{width: rightW, flexShrink: 0, fontFamily: MONO, fontSize: size - 1, fontWeight: 700, color: C.sky, lineHeight: 1.3, fontVariantLigatures: 'none'}}>{p.right}</span>
        {p.note && <span style={{marginLeft: 12, fontFamily: FONT, fontSize: Math.max(20, size - 4), color: C.muted, whiteSpace: 'nowrap'}}>{p.note}</span>}
      </div>
    ))}
    {foot && <div style={{padding: '10px 20px', borderTop: `2px solid ${C.line}`, background: C.panel, fontFamily: FONT, fontSize: 21, fontWeight: 600, color: C.muted, opacity: showFoot ? 1 : 0}}>{foot}</div>}
  </div>
);

/* ---------------- Flexbox: sơ đồ hướng và xuống dòng (Session 09 Lesson 02 trở đi) ---------------- */

/**
 * Sơ đồ hướng và xuống dòng: một hộp linh hoạt THẬT (CSS của trình duyệt dựng hình) chứa `count` ô đánh số theo thứ tự trong mã
 * (1, 2, 3…), đặt `dir` (flex-direction) và `wrap` (flex-wrap) đúng như tên. Ô số 1 tô đỏ (phần tử đầu trong mã, điểm bắt đầu).
 * `main`: mũi tên đỏ nằm ngoài mép hộp, chỉ chiều trục chính (phía trên hộp với hàng ngang, bên trái với cột dọc); `cross`: mũi
 * tên xanh dương bên trái hộp chỉ chiều các dòng mới khi có xuống dòng (xuống với `wrap`, lên với `wrap-reverse`).
 * `width` luôn là bề rộng hộp; `height` (tùy chọn) là chiều cao hộp, cột dọc cần để thấy điểm bắt đầu; `hot` viền đậm các ô theo
 * số thứ tự trong mã (từ 1). `title`: nhãn phía trên (ví dụ "flex-direction: row-reverse"). Là sơ đồ, không phải trang của tiệm.
 */
export const FlexDirDemo: React.FC<{
  dir?: 'row' | 'row-reverse' | 'column' | 'column-reverse'; wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  count?: number; width?: number; height?: number; box?: number; boxH?: number; gap?: number;
  title?: string; main?: boolean; cross?: boolean; hot?: number[];
}> = ({dir = 'row', wrap = 'nowrap', count = 5, width = 420, height, box = 64, boxH = 46, gap = 10, title, main = false, cross = false, hot = []}) => {
  const horizontal = dir === 'row' || dir === 'row-reverse';
  const rev = dir === 'row-reverse' || dir === 'column-reverse';
  const AX = 30;
  // chiều cao hộp: theo `height`, hoặc vừa nội dung (cột dọc: một cột `count` ô; hàng ngang: số dòng theo bề rộng và `wrap`)
  const perLine = Math.max(1, Math.floor((width - 30 + gap) / (box + gap)));
  const rows = horizontal ? (wrap === 'nowrap' ? 1 : Math.ceil(count / perLine)) : count;
  const boxHeight = height ?? rows * boxH + (rows - 1) * gap + 30;
  const arrow = (len: number, vertical: boolean, flip: boolean, color: string) => (
    <svg width={vertical ? AX : len} height={vertical ? len : AX} viewBox={vertical ? `0 0 ${AX} ${len}` : `0 0 ${len} ${AX}`} style={{display: 'block', flexShrink: 0}}>
      {vertical ? (
        <>
          <path d={`M${AX / 2} ${flip ? 14 : 4} V${flip ? len - 4 : len - 14}`} stroke={color} strokeWidth={4} fill="none" />
          <path d={flip ? `M${AX / 2 - 9} 16 L${AX / 2} 2 L${AX / 2 + 9} 16 Z` : `M${AX / 2 - 9} ${len - 16} L${AX / 2} ${len - 2} L${AX / 2 + 9} ${len - 16} Z`} fill={color} />
        </>
      ) : (
        <>
          <path d={`M${flip ? 14 : 4} ${AX / 2} H${flip ? len - 4 : len - 14}`} stroke={color} strokeWidth={4} fill="none" />
          <path d={flip ? `M16 ${AX / 2 - 9} L2 ${AX / 2} L16 ${AX / 2 + 9} Z` : `M${len - 16} ${AX / 2 - 9} L${len - 2} ${AX / 2} L${len - 16} ${AX / 2 + 9} Z`} fill={color} />
        </>
      )}
    </svg>
  );
  const bx = (i: number) => {
    const first = i === 0, isHot = hot.includes(i + 1);
    return (
      <div key={i} style={{width: box, height: boxH, flexShrink: 0, boxSizing: 'border-box', borderRadius: 10, border: `${isHot || first ? 4 : 3}px solid ${first ? C.red : isHot ? C.ink : C.sky}`, background: first ? C.redSoft : C.skySoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: first ? C.red : C.ink}}>{i + 1}</div>
    );
  };
  const frame = (
    <div style={{width, height: boxHeight, boxSizing: 'border-box', display: 'flex', flexDirection: dir, flexWrap: wrap, gap, padding: 12, alignItems: 'flex-start', alignContent: 'flex-start', border: `3px dashed ${C.muted}`, borderRadius: 14, background: '#fff', flexShrink: 0}}>
      {Array.from({length: count}, (_, i) => bx(i))}
    </div>
  );
  const crossFlip = wrap === 'wrap-reverse';
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6, flexShrink: 0}}>
      {title && <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap', fontVariantLigatures: 'none'}}>{title}</div>}
      {main && horizontal && arrow(width, false, rev, C.red)}
      <div style={{display: 'flex', alignItems: 'stretch', gap: 6}}>
        {main && !horizontal && <div style={{display: 'flex', alignItems: 'stretch'}}>{arrow(boxHeight, true, rev, C.red)}</div>}
        {cross && wrap !== 'nowrap' && horizontal && <div style={{display: 'flex', alignItems: 'stretch'}}>{arrow(boxHeight, true, crossFlip, C.sky)}</div>}
        {frame}
      </div>
    </div>
  );
};

/* ---------------- Flexbox: sáu giá trị căn theo trục chính (Session 09 Lesson 03) ---------------- */

/** Một hàng của sơ đồ căn theo trục chính: `value` là giá trị `justify-content` (chữ gốc, cũng là giá trị đặt vào hộp thật);
 * `left`, `mid`, `right`: số đo khoảng trống ở mép trái, giữa hai phần tử liền nhau (cả khoảng cách `gap`), mép phải (chữ đã định dạng);
 * `show === false`: giữ chỗ, chưa hiện; `hot`: viền hàng. */
export type JustifyRow = {value: string; left?: string; mid?: string; right?: string; show?: boolean; hot?: boolean};

/**
 * Sơ đồ căn theo trục chính: mỗi hàng là một hộp linh hoạt THẬT (CSS của trình duyệt dựng hình) rộng `total` px thật (mặc định 1152, vẽ
 * thu về `boxW` px trên hình) chứa ba ô đánh số theo bề rộng `items` (mặc định 97,36 · 116,5 · 100,84 px, đo ở `nav ul` của tiệm) cách nhau
 * `gap` (24 px), đặt `justify-content` đúng giá trị của hàng. Phần chỗ trống do giá trị đó chia ra vẽ sọc hổ phách, tính theo công thức
 * (mép trái, giữa, mép phải) để khớp với vị trí trình duyệt đặt ô. `nums`: cột số đo ở bên phải (mép trái, giữa, mép phải).
 * Là sơ đồ theo số đo, không phải trang của tiệm; mũi tên đỏ phía trên là trục chính (nhãn `axisLabel` ở cột bên trái).
 */
export const JustifyDemo: React.FC<{
  rows: JustifyRow[]; total?: number; items?: number[]; gap?: number; boxW?: number; labelW?: number; rowH?: number; size?: number;
  nums?: boolean; numW?: number; heads?: [string, string, string]; axisLabel?: string;
}> = ({rows, total = 1152, items = [97.36, 116.5, 100.84], gap = 24, boxW = 720, labelW = 290, rowH = 66, size = 24, nums = false, numW = 150, heads = ['mép trái', 'giữa', 'mép phải'], axisLabel = 'trục chính'}) => {
  const inner = boxW - 6;
  const s = inner / total;
  const sum = items.reduce((a, b) => a + b, 0);
  const F = total - sum - gap * (items.length - 1);
  const split = (v: string): [number, number, number] => {
    switch (v) {
      case 'flex-end': return [F, 0, 0];
      case 'center': return [F / 2, 0, F / 2];
      case 'space-between': return [0, F / 2, 0];
      case 'space-around': return [F / 6, F / 3, F / 6];
      case 'space-evenly': return [F / 4, F / 4, F / 4];
      default: return [0, 0, F];
    }
  };
  const hatch = `repeating-linear-gradient(135deg, ${C.amberSoft} 0 6px, rgba(255,255,255,0) 6px 12px)`;
  return (
    <div style={{display: 'flex', flexDirection: 'column', flexShrink: 0}}>
      <div style={{display: 'flex', alignItems: 'center', height: 34}}>
        <span style={{width: labelW, flexShrink: 0, paddingLeft: 10, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.red, whiteSpace: 'nowrap'}}>{axisLabel}</span>
        <svg width={boxW} height={26} viewBox={`0 0 ${boxW} 26`} style={{display: 'block', flexShrink: 0}}>
          <path d={`M3 13 H${boxW - 16}`} stroke={C.red} strokeWidth={4} />
          <path d={`M${boxW - 18} 4 L${boxW - 2} 13 L${boxW - 18} 22 Z`} fill={C.red} />
        </svg>
      </div>
      {nums && (
        <div style={{display: 'flex', marginLeft: labelW + boxW + 18, height: 0, position: 'relative'}}>
          {heads.map((h, i) => <span key={i} style={{position: 'absolute', left: i * numW, top: -34, width: numW, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{h}</span>)}
        </div>
      )}
      {rows.map((r, ri) => {
        const [L, M, R] = split(r.value);
        const segs: {x: number; w: number}[] = [];
        let x = 0;
        if (L > 0) segs.push({x, w: L});
        x += L;
        items.forEach((w, i) => {
          x += w;
          if (i < items.length - 1) {
            if (M > 0) segs.push({x, w: gap + M});
            x += gap + M;
          }
        });
        if (R > 0) segs.push({x, w: R});
        return (
          <div key={ri} style={{display: 'flex', alignItems: 'center', height: rowH, opacity: r.show === false ? 0 : 1, outline: r.hot ? `3px solid ${C.sky}` : undefined, outlineOffset: -1, borderRadius: 12}}>
            <span style={{width: labelW, flexShrink: 0, paddingLeft: 10, fontFamily: MONO, fontSize: size, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap', fontVariantLigatures: 'none'}}>{r.value}</span>
            <div style={{position: 'relative', width: boxW, height: rowH - 14, boxSizing: 'border-box', border: `3px dashed ${C.muted}`, borderRadius: 10, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: r.value as React.CSSProperties['justifyContent'], gap: gap * s, flexShrink: 0}}>
              {segs.map((g, i) => <i key={i} style={{position: 'absolute', left: g.x * s, width: g.w * s, top: 5, bottom: 5, background: hatch, borderTop: `2px dashed ${C.amber}`, borderBottom: `2px dashed ${C.amber}`, boxSizing: 'border-box', display: 'block'}} />)}
              {items.map((w, i) => (
                <div key={i} style={{position: 'relative', zIndex: 1, width: w * s, height: rowH - 34, flexShrink: 0, boxSizing: 'border-box', border: `3px solid ${C.sky}`, borderRadius: 8, background: C.skySoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: size, fontWeight: 800, color: C.ink}}>{i + 1}</div>
              ))}
            </div>
            {nums && (
              <div style={{display: 'flex', marginLeft: 18}}>
                {[r.left, r.mid, r.right].map((v, i) => <span key={i} style={{width: numW, fontFamily: MONO, fontSize: size, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap'}}>{v ?? ''}</span>)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/* ---------------- Session 11 Lesson 01: khung bố cục và hệ số thu, màn hình trượt trên trang rộng ---------------- */

/**
 * Sơ đồ khung bố cục và hệ số thu của điện thoại: thanh trên là bề rộng bố cục điện thoại dựng (`layoutW` px), thanh dưới là bề rộng màn hình
 * (`screenW`, mặc định 390 px), mũi tên giữa ghi hệ số thu (`factor`, chữ đã định dạng, ví dụ "0,398"). Hai thanh vẽ theo cùng tỷ lệ `scale`
 * (số px trên hình cho 1 px trang) nên bố cục rộng hơn màn hình thì thanh trên dài hơn thanh dưới. `fontFrom` và `fontTo`: cỡ chữ trong trang
 * và trên màn hình (ví dụ "16 px" và "6,4 px"). `showScreen`, `showFactor`, `showFont` hiện từng phần theo lời đọc.
 * Là sơ đồ theo số đo (`visualViewport.scale`, `innerWidth`), không phải ảnh chụp.
 */
export const ScaleDiagram: React.FC<{
  layoutW: number; screenW?: number; factor: string; scale?: number; tone?: Tone; title?: string;
  layoutLabel?: string; screenLabel?: string; fontFrom?: string; fontTo?: string;
  showScreen?: boolean; showFactor?: boolean; showFont?: boolean; width?: number;
}> = ({layoutW, screenW = 390, factor, scale = 0.5, tone = 'sky', title, layoutLabel = 'bố cục điện thoại dựng', screenLabel = 'màn hình điện thoại', fontFrom, fontTo, showScreen = true, showFactor = true, showFont = true, width = 700}) => {
  const [bd, bg, fg] = TONE[tone];
  const lw = layoutW * scale, sw = screenW * scale;
  const arrowH = 74;
  return (
    <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
      {title && <div style={{padding: '9px 20px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{title}</div>}
      <div style={{padding: '16px 22px 18px', display: 'flex', flexDirection: 'column', gap: 4}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.muted}}>{layoutLabel}</div>
        <div style={{width: lw, height: 54, boxSizing: 'border-box', border: `3px solid ${bd}`, borderRadius: 8, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: fg, whiteSpace: 'nowrap'}}>{layoutW} px</div>
        <div style={{height: arrowH, position: 'relative', opacity: showFactor ? 1 : 0}}>
          <svg width={lw} height={arrowH} viewBox={`0 0 ${lw} ${arrowH}`} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M${sw / 2} 6 V${arrowH - 16}`} stroke={C.amber} strokeWidth={5} fill="none" />
            <path d={`M${sw / 2 - 12} ${arrowH - 22} L${sw / 2} ${arrowH - 4} L${sw / 2 + 12} ${arrowH - 22} Z`} fill={C.amber} />
          </svg>
          <span style={{position: 'absolute', left: sw / 2 + 22, top: 18, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.amber, whiteSpace: 'nowrap'}}>thu × {factor}</span>
        </div>
        <div style={{opacity: showScreen ? 1 : 0}}>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.muted, marginBottom: 4}}>{screenLabel}</div>
          <div style={{width: sw, height: 54, boxSizing: 'border-box', border: `3px solid ${C.ink}`, borderRadius: 8, background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap'}}>{screenW} px</div>
        </div>
        {fontFrom && fontTo && (
          <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap', opacity: showFont ? 1 : 0}}>
            <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.muted}}>chữ trong trang</span>
            <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.ink}}>{fontFrom}</span>
            <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.amber}}>→</span>
            <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.muted}}>trên màn hình</span>
            <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: fg}}>{fontTo}</span>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Màn hình trượt trên một trang rộng hơn nó: `children` là cả trang vẽ ở kích thước thật (px trang, rộng `pageW`, cao `height`), thu về `scale`.
 * Khung xanh dương là màn hình (`screenW` px), phần trang nằm ngoài màn hình phủ sọc xám và ghi `veilLabel`; dưới trang có thước ghi bề rộng
 * trang (`pageLabel`) và trên khung màn hình có nhãn `screenLabel`. `showVeil`, `showRule` hiện phần phủ và thước theo lời đọc.
 * Là sơ đồ minh họa vùng nhìn thấy, không phải thanh cuộn ngang của trình duyệt.
 */
export const ScreenWindow: React.FC<{
  pageW: number; screenW: number; height: number; scale?: number; screenLabel?: string; pageLabel?: string; veilLabel?: string;
  showVeil?: boolean; showRule?: boolean; children?: React.ReactNode;
}> = ({pageW, screenW, height, scale = 1, screenLabel, pageLabel, veilLabel = 'ngoài màn hình', showVeil = true, showRule = true, children}) => {
  const W = pageW * scale, S = screenW * scale, H = height * scale;
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0}}>
      <div style={{height: 34, position: 'relative', width: W}}>
        {screenLabel && <span style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.sky, whiteSpace: 'nowrap'}}>{screenLabel}</span>}
      </div>
      <div style={{position: 'relative', width: W, height: H, background: '#fff', outline: `2px solid ${C.line}`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: pageW, height, transform: `scale(${scale})`, transformOrigin: 'top left'}}>{children}</div>
        <div style={{position: 'absolute', left: S, top: 0, width: W - S, height: H, opacity: showVeil ? 1 : 0, background: 'repeating-linear-gradient(135deg, rgba(112,107,112,0.22) 0 10px, rgba(255,255,255,0.35) 10px 20px)', borderLeft: `4px dashed ${C.sky}`, boxSizing: 'border-box'}}>
          <span style={{position: 'absolute', left: 18, bottom: 14, padding: '4px 14px', borderRadius: 10, background: C.panel, border: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{veilLabel}</span>
        </div>
        <div style={{position: 'absolute', left: 0, top: 0, width: S, height: H, border: `4px solid ${C.sky}`, boxSizing: 'border-box', pointerEvents: 'none'}} />
      </div>
      <div style={{width: W, height: 34, position: 'relative', opacity: showRule ? 1 : 0}}>
        <i style={{position: 'absolute', left: 0, right: 0, top: 6, borderTop: `3px solid ${C.red}`}} />
        <i style={{position: 'absolute', left: 0, top: 0, height: 14, borderLeft: `3px solid ${C.red}`}} />
        <i style={{position: 'absolute', right: 0, top: 0, height: 14, borderLeft: `3px solid ${C.red}`}} />
        {pageLabel && <span style={{position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 12, padding: '0 10px', background: C.bg, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.red, whiteSpace: 'nowrap'}}>{pageLabel}</span>}
      </div>
    </div>
  );
};

/* ---------------- Session 11 Lesson 02: đồ thị bậc thang theo bề rộng, thước điều kiện truy vấn phương tiện ---------------- */

const fmtVi = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',');

/** Một đường bậc thang: `steps` là các cặp [bề rộng bắt đầu, giá trị]; giá trị giữ nguyên tới bề rộng bắt đầu của bậc kế (bậc cuối tới `xMax`).
 * `upTo`: chỉ vẽ tới bề rộng này (để hiện dần theo lời đọc); `labelSteps`: ghi giá trị trên từng bậc (bậc hẹp hơn 66 px trên hình thì không ghi); `dash`: nét đứt. */
export type StepSeries = {label: string; steps: [number, number][]; tone?: Tone; dash?: boolean; upTo?: number; labelSteps?: boolean; show?: boolean};
/** Vạch đứng ở một bề rộng `x`, nhãn ở đầu khung (hoặc dưới trục khi `below`); `dash`: nét đứt. */
export type StepMark = {x: number; label: string; tone?: Tone; dash?: boolean; below?: boolean; show?: boolean};

/**
 * Đồ thị bậc thang: trục ngang là bề rộng khung nhìn (`xMin` đến `xMax` px), trục dọc là giá trị đo (ví dụ chiều cao phần đầu trang, 0 đến `yMax` px).
 * Mỗi đường là một lần đo ở nhiều bề rộng; `marks` là vạch đứng (điểm ngắt, bề rộng đổi); `band` tô một dải bề rộng (ví dụ nơi hai đường lệch nhau).
 * Hình là sơ đồ theo số đo, không phải ảnh chụp: số lấy từ lần quét bề rộng.
 */
export const StepChart: React.FC<{
  series: StepSeries[]; xMin: number; xMax: number; yMax: number; marks?: StepMark[]; title?: string; yUnit?: string;
  band?: {from: number; to: number; label: string; tone?: Tone; show?: boolean}; width?: number; height?: number; yTicks?: number[];
}> = ({series, xMin, xMax, yMax, marks = [], title, yUnit = 'px', band, width = 1180, height = 430, yTicks = [0, 100, 200]}) => {
  const L = 100, R = 36, T = 56, B = 64;
  const pw = width - L - R, ph = height - T - B;
  const X = (x: number) => L + ((x - xMin) / (xMax - xMin)) * pw;
  const Y = (y: number) => T + ph - (y / yMax) * ph;
  const path = (s: StepSeries) => {
    const end = Math.min(s.upTo ?? xMax, xMax);
    let d = '';
    s.steps.forEach(([w, h], i) => {
      if (w > end) return;
      const next = i + 1 < s.steps.length ? Math.min(s.steps[i + 1][0], end) : end;
      d += d === '' ? `M${X(w)} ${Y(h)} H${X(next)}` : ` V${Y(h)} H${X(next)}`;
    });
    return d;
  };
  return (
    <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
      {title && <div style={{padding: '9px 20px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{title}</div>}
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{display: 'block'}}>
        {band && band.show !== false && (
          <g>
            <rect x={X(band.from)} y={T} width={X(band.to) - X(band.from)} height={ph} fill={TONE[band.tone ?? 'amber'][1]} opacity={0.9} />
            <text x={(X(band.from) + X(band.to)) / 2} y={T + 28} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={700} fill={TONE[band.tone ?? 'amber'][2]}>{band.label}</text>
          </g>
        )}
        {yTicks.map((t) => (
          <g key={t}>
            <line x1={L} x2={L + pw} y1={Y(t)} y2={Y(t)} stroke={C.line} strokeWidth={2} />
            <text x={L - 12} y={Y(t) + 7} textAnchor="end" fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.muted}>{t}</text>
          </g>
        ))}
        {yTicks.length > 0 && <text x={L - 12} y={T - 22} textAnchor="end" fontFamily={FONT} fontSize={20} fontWeight={700} fill={C.muted}>cao ({yUnit})</text>}
        <line x1={L} x2={L + pw} y1={T + ph} y2={T + ph} stroke={C.ink} strokeWidth={3} />
        {[xMin, xMax].map((t) => (
          <text key={t} x={X(t)} y={T + ph + 30} textAnchor={t === xMin ? 'start' : 'end'} fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.muted}>{t}</text>
        ))}
        <text x={L + pw / 2} y={height - 10} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={700} fill={C.muted}>bề rộng khung nhìn (px)</text>
        {marks.map((m, i) => {
          const [bd, , fg] = TONE[m.tone ?? 'sky'];
          return (
            <g key={i} opacity={m.show === false ? 0 : 1}>
              <line x1={X(m.x)} x2={X(m.x)} y1={T} y2={T + ph} stroke={bd} strokeWidth={3} strokeDasharray={m.dash ? '10 8' : undefined} />
              <text x={X(m.x)} y={m.below ? T + ph + 30 : T - 12} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={fg}>{m.label}</text>
            </g>
          );
        })}
        {series.map((s, i) => {
          const [bd, , fg] = TONE[s.tone ?? 'sky'];
          const end = Math.min(s.upTo ?? xMax, xMax);
          return (
            <g key={i} opacity={s.show === false ? 0 : 1}>
              <path d={path(s)} fill="none" stroke={bd} strokeWidth={6} strokeDasharray={s.dash ? '14 10' : undefined} strokeLinejoin="round" />
              {s.labelSteps && s.steps.map(([w, h], k) => {
                if (w > end) return null;
                const next = k + 1 < s.steps.length ? Math.min(s.steps[k + 1][0], end) : end;
                const mid = (Math.max(w, xMin) + next) / 2;
                if (X(next) - X(Math.max(w, xMin)) < 66) return null;
                return <text key={k} x={X(mid)} y={Y(h) - 12} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={fg}>{fmtVi(h)}</text>;
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** Một dải điều kiện trên thước: từ `from` đến `to` px (bỏ trống `to`: tới hết thước), `label` là chữ gốc của điều kiện. */
export type MqBand = {label: string; from: number; to?: number; show?: boolean};

/**
 * Thước điều kiện truy vấn phương tiện: mỗi hàng một điều kiện, thanh vẽ đúng dải bề rộng khung nhìn mà điều kiện đúng (từ `min` đến `max` px);
 * con trỏ `cursor` là bề rộng đang xét (vạch đứng nét đứt xuyên các hàng). Hàng có điều kiện đúng ở bề rộng đó thì sáng xanh lá kèm chữ "đúng",
 * ngược lại xám kèm "sai". `ticks`: bề rộng ghi trên trục. Hình là sơ đồ minh họa điều kiện, không phải kết quả đo.
 */
export const MqRuler: React.FC<{
  bands: MqBand[]; cursor: number; min?: number; max?: number; ticks?: number[]; width?: number; labelW?: number; size?: number;
  showCursor?: boolean; title?: string; rowH?: number;
}> = ({bands, cursor, min = 0, max = 1400, ticks = [0, 1400], width = 1240, labelW = 470, size = 24, showCursor = true, title, rowH = 66}) => {
  const verdictW = 120;
  const tw = width - labelW - verdictW - 60;
  const X = (x: number) => ((Math.max(min, Math.min(max, x)) - min) / (max - min)) * tw;
  return (
    <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
      {title && <div style={{padding: '9px 20px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{title}</div>}
      <div style={{position: 'relative', padding: '14px 30px 16px'}}>
        <div style={{height: 38}} />
        {bands.map((b, i) => {
          const to = b.to ?? max;
          const on = cursor >= b.from && cursor <= to;
          const [bd, bg, fg] = TONE[on ? 'ok' : 'dim'];
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', height: rowH, opacity: b.show === false ? 0 : 1}}>
              <span style={{width: labelW, flexShrink: 0, fontFamily: MONO, fontSize: size, fontWeight: 700, color: on ? C.ink : C.muted, whiteSpace: 'nowrap', fontVariantLigatures: 'none'}}>{b.label}</span>
              <div style={{position: 'relative', width: tw, height: 34, flexShrink: 0}}>
                <i style={{position: 'absolute', left: 0, right: 0, top: 15, borderTop: `3px solid ${C.line}`}} />
                <i style={{position: 'absolute', left: X(b.from), width: Math.max(6, X(to) - X(b.from)), top: 2, height: 30, background: bg, border: `3px solid ${bd}`, borderRadius: 6, boxSizing: 'border-box'}} />
              </div>
              <span style={{width: verdictW, flexShrink: 0, paddingLeft: 24, fontFamily: FONT, fontSize: size, fontWeight: 800, color: fg, whiteSpace: 'nowrap'}}>{on ? 'đúng' : 'sai'}</span>
            </div>
          );
        })}
        <div style={{display: 'flex', marginLeft: labelW}}>
          <div style={{position: 'relative', width: tw, height: 38}}>
            {ticks.map((t) => (
              <span key={t} style={{position: 'absolute', left: X(t), transform: t === min ? 'none' : t === max ? 'translateX(-100%)' : 'translateX(-50%)', top: 0, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{t}</span>
            ))}
          </div>
        </div>
        {showCursor && (
          <div style={{position: 'absolute', left: 30 + labelW + X(cursor), top: 14, bottom: 14, pointerEvents: 'none'}}>
            <i style={{position: 'absolute', left: -1.5, top: 40, bottom: 0, borderLeft: `3px dashed ${C.amber}`}} />
            <span style={{position: 'absolute', left: 8, top: 4, padding: '1px 10px', borderRadius: 8, background: C.amberSoft, border: `2px solid ${C.amber}`, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.amber, whiteSpace: 'nowrap'}}>{cursor} px</span>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- Số quy tắc khớp và số cột theo bề rộng (Session 11 Lesson 03) ---------------- */

export type MatchRule = {cond: string; decl: string; on: boolean; win?: boolean; show?: boolean; hot?: boolean};

/**
 * Bảng quy tắc khớp ở một bề rộng khung nhìn: mỗi hàng là một quy tắc, xếp theo thứ tự viết trong tệp (trên xuống dưới).
 * `cond` là điều kiện (chữ gốc; "quy tắc gốc" khi không có truy vấn), `decl` là khai báo. Hàng khớp (`on`) viền nét liền:
 * hàng thắng viền xanh lá kèm "thắng", hàng khớp mà thua bị gạch kèm "thua"; hàng không khớp viền nét đứt, mờ, kèm "không khớp".
 * Đầu bảng ghi bề rộng đang xét và số quy tắc khớp (`count`). Hàng `show === false` ẩn nhưng giữ chỗ. Sơ đồ minh họa, số khớp đo bằng công cụ của trình duyệt.
 */
export const MatchStack: React.FC<{rows: MatchRule[]; title: string; count?: string; countTone?: Tone; showCount?: boolean; width?: number; condW?: number; size?: number}> = ({rows, title, count, countTone = 'sky', showCount = true, width = 820, condW = 330, size = 24}) => (
  <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '10px 22px', background: C.panel, borderBottom: `2px solid ${C.line}`}}>
      <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap'}}>{title}</span>
      {count && (
        <span style={{padding: '2px 14px', borderRadius: 10, border: `2px solid ${TONE[countTone][0]}`, background: TONE[countTone][1], fontFamily: FONT, fontSize: 24, fontWeight: 800, color: TONE[countTone][2], whiteSpace: 'nowrap', opacity: showCount ? 1 : 0}}>{count}</span>
      )}
    </div>
    <div style={{display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 16px'}}>
      {rows.map((r, i) => {
        const win = r.on && r.win;
        const lose = r.on && !r.win;
        const bd = win ? C.green : r.hot ? C.sky : C.line;
        const bg = win ? C.greenSoft : lose ? C.panel : '#fff';
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '8px 14px', borderRadius: 12, border: `${win || r.hot ? 3 : 2}px ${r.on ? 'solid' : 'dashed'} ${bd}`, background: bg, opacity: r.show === false ? 0 : r.on ? 1 : 0.55}}>
            <span style={{width: condW, flexShrink: 0, fontFamily: MONO, fontSize: Math.max(22, size - 2), fontWeight: 700, color: r.on ? C.ink : C.muted, whiteSpace: 'nowrap', fontVariantLigatures: 'none'}}>{r.cond}</span>
            <span style={{flex: 1, minWidth: 0, fontFamily: MONO, fontSize: size, fontWeight: 700, color: lose || !r.on ? C.muted : C.ink, whiteSpace: 'pre', textDecoration: lose ? 'line-through' : 'none', textDecorationColor: C.red, textDecorationThickness: 3, fontVariantLigatures: 'none'}}>{r.decl}</span>
            <span style={{width: 130, flexShrink: 0, textAlign: 'right', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: win ? C.green : C.muted, whiteSpace: 'nowrap'}}>{win ? 'thắng' : lose ? 'thua' : 'không khớp'}</span>
          </div>
        );
      })}
    </div>
  </div>
);

/** Một dải bề rộng của sơ đồ số cột: từ `from` đến `to` px, `cols` cột, `label` ghi trong dải (ví dụ "1 cột · 100%"). */
export type ColsSeg = {from: number; to: number; cols: number; label: string; show?: boolean};

/**
 * Sơ đồ số cột theo bề rộng khung nhìn: thước `xMin` đến `xMax` px chia thành các dải, mỗi dải một hình bốn thẻ xếp `cols` cột;
 * `marks` là vạch đứng ở điểm ngắt. Có `cursor` thì dải chứa con trỏ sáng xanh lá, các dải khác xám. Sơ đồ theo số đo, không phải ảnh chụp.
 */
export const ColsByWidth: React.FC<{segs: ColsSeg[]; xMin?: number; xMax?: number; marks?: number[]; cursor?: number; showCursor?: boolean; title?: string; width?: number; cards?: number; diagH?: number}> = ({segs, xMin = 320, xMax = 1400, marks = [768, 1024], cursor, showCursor = true, title, width = 1500, cards = 4, diagH = 170}) => {
  const pad = 30;
  const tw = width - pad * 2;
  const X = (x: number) => ((x - xMin) / (xMax - xMin)) * tw;
  const gap = 8;
  const hasCur = cursor !== undefined && showCursor;
  return (
    <div style={{width, borderRadius: 18, border: `2px solid ${C.line}`, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', flexShrink: 0}}>
      {title && <div style={{padding: '9px 20px', background: C.panel, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.muted, whiteSpace: 'nowrap'}}>{title}</div>}
      <div style={{position: 'relative', padding: `16px ${pad}px 12px`}}>
        <div style={{position: 'relative', height: 66}}>
          {segs.map((s, i) => {
            const on = hasCur && cursor! >= s.from && cursor! <= s.to;
            const [bd, bg, fg] = TONE[hasCur ? (on ? 'ok' : 'dim') : 'sky'];
            const l = X(s.from), r = X(Math.min(xMax, s.to + 1));
            return (
              <div key={i} style={{position: 'absolute', left: l + 2, width: r - l - 4, top: 0, height: 60, borderRadius: 12, border: `3px solid ${bd}`, background: bg, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: s.show === false ? 0 : 1}}>
                <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: fg, whiteSpace: 'nowrap'}}>{s.label}</span>
              </div>
            );
          })}
        </div>
        <div style={{position: 'relative', height: diagH, marginTop: 14}}>
          {segs.map((s, i) => {
            const l = X(s.from) + 2, w = X(Math.min(xMax, s.to + 1)) - X(s.from) - 4;
            const pw = Math.max(40, w - 24);
            const rows = Math.ceil(cards / s.cols);
            const cw = (pw - gap * (s.cols - 1)) / s.cols;
            const ch = (diagH - gap * (rows - 1)) / rows;
            const on = hasCur && cursor! >= s.from && cursor! <= s.to;
            const [bd, bg] = TONE[hasCur ? (on ? 'ok' : 'dim') : 'sky'];
            return (
              <div key={i} style={{position: 'absolute', left: l + 12, width: pw, top: 0, height: diagH, display: 'flex', flexWrap: 'wrap', gap, alignContent: 'flex-start', opacity: s.show === false ? 0 : 1}}>
                {Array.from({length: cards}).map((_, k) => <i key={k} style={{display: 'block', width: cw, height: ch, borderRadius: 8, border: `3px solid ${bd}`, background: bg, boxSizing: 'border-box'}} />)}
              </div>
            );
          })}
          {marks.map((m) => (
            <i key={m} style={{position: 'absolute', left: X(m) - 1.5, top: -22, bottom: -8, borderLeft: `3px dashed ${C.ink}`, display: 'block', opacity: 0.55}} />
          ))}
        </div>
        <div style={{position: 'relative', height: 36, marginTop: 8}}>
          {[xMin, ...marks, xMax].map((t) => (
            <span key={t} style={{position: 'absolute', left: X(t), transform: t === xMin ? 'none' : t === xMax ? 'translateX(-100%)' : 'translateX(-50%)', top: 0, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: marks.includes(t) ? C.ink : C.muted, whiteSpace: 'nowrap'}}>{t}</span>
          ))}
        </div>
        {hasCur && (
          <div style={{position: 'absolute', left: pad + X(cursor!), top: 60, bottom: 40}}>
            <i style={{position: 'absolute', left: -1.5, top: 0, bottom: 0, borderLeft: `3px dashed ${C.amber}`}} />
            <span style={{position: 'absolute', left: 8, bottom: -4, padding: '1px 10px', borderRadius: 8, background: C.amberSoft, border: `2px solid ${C.amber}`, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.amber, whiteSpace: 'nowrap'}}>{cursor} px</span>
          </div>
        )}
      </div>
    </div>
  );
};
