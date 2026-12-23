import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, HEAD, MONO} from '../lib/theme';
import {useScene} from '../lib/timeline';
import {Appear, Chip, Row, Swap} from '../lib/ui';

type Tone = 'plain' | 'good' | 'bad' | 'warn' | 'info';
const Window: React.FC<{title: string; w: number; ring?: string; children: React.ReactNode; dark?: boolean}> = ({title, w, ring, children, dark}) => (
  <div style={{width: w, borderRadius: 18, overflow: 'hidden', background: dark ? '#181818' : '#fff', border: `2px solid ${C.line}`, boxShadow: '0 22px 50px rgba(23,23,25,0.16)', outline: ring ? `5px solid ${ring}` : 'none', outlineOffset: 3}}>
    <div style={{padding: '8px 20px', background: C.codeHead, color: '#d9d3d6', fontFamily: MONO, fontSize: 20, fontWeight: 600}}>{title}</div>
    {children}
  </div>
);
const Screen: React.FC<{file: string; w: number; title: string; ring?: string}> = ({file, w, title, ring}) => (
  <Window title={title} w={w} ring={ring}><Img src={staticFile(file)} style={{width: w - 4, display: 'block'}} /></Window>
);
const Stage: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 22}) => (
  <div style={{height: 620, width: '100%', display: 'flex', flexDirection: 'column', gap, alignItems: 'center', justifyContent: 'center'}}>{children}</div>
);
const Card: React.FC<{children: React.ReactNode; w?: number; tone?: Tone; size?: number}> = ({children, w, tone = 'plain', size = 30}) => {
  const [bg, line] = {plain: ['#fff', C.line], good: [C.greenSoft, C.green], bad: [C.redSoft, C.red], warn: [C.amberSoft, C.amber], info: [C.skySoft, C.sky]}[tone];
  return <div style={{width: w, padding: '16px 24px', borderRadius: 16, background: bg, border: `3px solid ${line}`, fontSize: size, fontWeight: 600, lineHeight: 1.4, boxSizing: 'border-box'}}>{children}</div>;
};
const Predict: React.FC<{question: string}> = ({question}) => (
  <Stage gap={34}>
    <Chip size={30} color={C.sky} bg={C.skySoft}>Tạm dừng video để chọn</Chip>
    <div style={{fontFamily: HEAD, fontSize: 52, fontWeight: 700, textAlign: 'center', width: 1300}}>{question}</div>
  </Stage>
);
const Code: React.FC<{title: string; w: number; size?: number; lines: {t: string; at?: number; hot?: boolean}[]}> = ({title, w, size = 28, lines}) => (
  <Window title={title} w={w} dark>
    <div style={{padding: '18px 28px', color: '#f1edee', fontFamily: MONO, fontSize: size, lineHeight: 1.7, whiteSpace: 'pre-wrap'}}>
      {lines.map((l) => (
        <Appear key={l.t} at={l.at ?? 0}><div style={{background: l.hot ? 'rgba(168,101,0,0.38)' : undefined}}>{l.t}</div></Appear>
      ))}
    </div>
  </Window>
);
const Center: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 40}) => (
  <Row gap={gap} style={{alignItems: 'center', justifyContent: 'center', height: 620, width: '100%'}}>{children}</Row>
);
const Column: React.FC<{children: React.ReactNode; w: number; gap?: number}> = ({children, w, gap = 20}) => (
  <div style={{width: w, display: 'flex', flexDirection: 'column', gap}}>{children}</div>
);
const Prompt: React.FC<{title: string; w?: number; size?: number; children: React.ReactNode}> = ({title, w = 1400, size = 32, children}) => (
  <Window title={title} w={w} dark>
    <div style={{padding: '22px 32px', color: '#f1edee', fontSize: size, fontWeight: 600, lineHeight: 1.6}}>{children}</div>
  </Window>
);
/** Danh sách thẻ, mỗi mục [chữ, cụm lời đọc để hiện]. */
const List: React.FC<{tone?: Tone; w?: number; gap?: number; size?: number; title?: string; items: [string, string?][]}> = ({tone = 'plain', w = 1300, gap = 22, size = 32, title, items}) => {
  const {at} = useScene();
  return (
    <Stage gap={gap}>
      {title ? <Chip size={30} color={C.sky} bg={C.skySoft}>{title}</Chip> : null}
      {items.map(([t, cue]) => <Appear key={t} at={cue ? at(cue) : 0}><Card tone={tone} w={w} size={size}>{t}</Card></Appear>)}
    </Stage>
  );
};
const Flow: React.FC<{items: [string, string?][]; note?: React.ReactNode; w?: number}> = ({items, note, w = 400}) => {
  const {at} = useScene();
  return (
    <Stage gap={44}>
      <Row gap={22} style={{alignItems: 'stretch'}}>
        {items.map(([t, cue]) => <Appear key={t} at={cue ? at(cue) : 0} style={{display: 'flex'}}><Card tone="info" w={w} size={30}>{t}</Card></Appear>)}
      </Row>
      {note}
    </Stage>
  );
};
/** Bảng: hàng đầu là tiêu đề cột; mỗi hàng có thể hiện theo cụm lời đọc. */
const Table: React.FC<{head: string[]; widths: number[]; size?: number; pad?: number; rows: {c: string[]; cue?: string; hot?: boolean}[]}> = ({head, widths, size = 28, pad = 13, rows}) => {
  const {at} = useScene();
  const line = (cells: string[], style: React.CSSProperties) => (
    <div style={{display: 'flex', borderBottom: `2px solid ${C.line}`, ...style}}>
      {cells.map((c, i) => <div key={i} style={{width: widths[i], padding: `${pad}px 20px`, boxSizing: 'border-box', lineHeight: 1.35}}>{c}</div>)}
    </div>
  );
  return (
    <Stage>
      <div style={{borderRadius: 18, overflow: 'hidden', border: `2px solid ${C.line}`, background: '#fff', fontSize: size, fontWeight: 600}}>
        {line(head, {background: C.codeHead, color: '#fff', fontFamily: HEAD})}
        {rows.map((r) => <Appear key={r.c.join('|')} at={r.cue ? at(r.cue) : 0} dy={12}>{line(r.c, {background: r.hot ? C.amberSoft : '#fff'})}</Appear>)}
      </div>
    </Stage>
  );
};
const Intro: React.FC<{lesson: string; title: string; road: [string, string][]; side: [string, Tone, string][]}> = ({lesson, title, road, side}) => {
  const {at} = useScene();
  return (
    <Row gap={60} style={{alignItems: 'center'}}>
      <div style={{width: 940, display: 'flex', flexDirection: 'column', gap: 22}}>
        <div><Chip size={24}>AI Driven SDLC · Session 17 · {lesson}</Chip></div>
        <div style={{fontFamily: HEAD, fontSize: 60, fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.1}}>{title}</div>
        {road.map(([t, cue], i) => <Appear key={t} at={at(cue)}><Card size={30} w={860}>{i + 1}. {t}</Card></Appear>)}
      </div>
      <Column w={560}>
        {side.map(([t, tone, cue]) => <Appear key={t} at={at(cue)}><Card tone={tone} size={30}>{t}</Card></Appear>)}
      </Column>
    </Row>
  );
};
/** Chuỗi pha nối tiếp: pha đầu, rồi [cụm lời đọc, pha]. */
const Phases: React.FC<{first: React.ReactNode; rest: [string, React.ReactNode][]}> = ({first, rest}) => {
  const {at} = useScene();
  if (!rest.length) return <>{first}</>;
  return <Swap at={at(rest[0][0])} a={first} b={<Phases first={rest[0][1]} rest={rest.slice(1)} />} />;
};

/** Nhân vật vẽ phẳng, có tên bên dưới. */
const Person: React.FC<{name: string; color?: string; size?: number}> = ({name, color = '#1e3a8a', size = 200}) => (
  <div style={{width: size + 60, textAlign: 'center', fontSize: 28, fontWeight: 700}}>
    <svg viewBox="0 0 160 200" width={size}>
      <circle cx="80" cy="56" r="40" fill="#f3c9a5" /><path d="M38 52 a42 42 0 0 1 84 0 q-20 -20 -42 -20 t-42 20z" fill="#334155" />
      <circle cx="66" cy="60" r="4" fill="#0f172a" /><circle cx="94" cy="60" r="4" fill="#0f172a" />
      <path d="M68 74 q12 10 24 0" stroke="#0f172a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M10 196 v-40 a50 50 0 0 1 50 -50 h40 a50 50 0 0 1 50 50 v40z" fill={color} />
    </svg>
    <div>{name}</div>
  </div>
);
/** Thanh ngang so sánh: [nhãn, giá trị, màu, cụm hiện]. */
const Bars: React.FC<{title: string; unit: string; max: number; w?: number; items: [string, number, string, string?][]; note?: React.ReactNode}> = ({title, unit, max, w = 900, items, note}) => {
  const {at} = useScene();
  return (
    <Stage gap={22}>
      <Chip size={30} color={C.sky} bg={C.skySoft}>{title}</Chip>
      {items.map(([t, v, color, cue]) => (
        <Appear key={t} at={cue ? at(cue) : 0}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, width: 1560, fontSize: 32, fontWeight: 600}}>
            <div style={{width: 400, textAlign: 'right'}}>{t}</div>
            <div style={{width: Math.max(8, (w * v) / max), height: 54, borderRadius: 10, background: color}} />
            <div style={{fontFamily: MONO, whiteSpace: 'nowrap'}}>{String(v).replace('.', ',')} {unit}</div>
          </div>
        </Appear>
      ))}
      {note}
    </Stage>
  );
};
/** Hàng chặng: chặng đang nói được tô nổi. */
const Steps: React.FC<{items: [string, string][]; note?: React.ReactNode}> = ({items, note}) => {
  const {at, frame} = useScene();
  const on = items.reduce((k, [, cue], i) => (frame >= at(cue) ? i : k), -1);
  return (
    <Stage gap={50}>
      <Row gap={14} style={{alignItems: 'center'}}>
        {items.map(([t], i) => (
          <React.Fragment key={t}>
            {i ? <div style={{fontSize: 34, color: C.line, fontWeight: 700}}>→</div> : null}
            <div style={{width: Math.floor(1560 / items.length) - 44, minHeight: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', borderRadius: 16, padding: '10px 8px', boxSizing: 'border-box', fontSize: 28, fontWeight: 700, background: i === on ? C.red : i < on ? C.greenSoft : '#fff', color: i === on ? '#fff' : C.ink, border: `3px solid ${i === on ? C.red : i < on ? C.green : C.line}`}}>{t}</div>
          </React.Fragment>
        ))}
      </Row>
      {note}
    </Stage>
  );
};
const Err: React.FC<{n: number; t: string}> = ({n, t}) => <Chip size={28} color={C.red} bg={C.redSoft}>Lỗi {n} · {t}</Chip>;

/** Như Table nhưng không chiếm cả khung, để xếp cùng thẻ khác. */
const Table2: React.FC<{head: string[]; widths: number[]; size?: number; pad?: number; rows: {c: string[]; cue?: string; hot?: boolean}[]}> = ({head, widths, size = 28, pad = 13, rows}) => {
  const {at} = useScene();
  const line = (cells: string[], style: React.CSSProperties) => (
    <div style={{display: 'flex', borderBottom: `2px solid ${C.line}`, ...style}}>
      {cells.map((c, i) => <div key={i} style={{width: widths[i], padding: `${pad}px 20px`, boxSizing: 'border-box', lineHeight: 1.35}}>{c}</div>)}
    </div>
  );
  return (
    <div style={{borderRadius: 18, overflow: 'hidden', border: `2px solid ${C.line}`, background: '#fff', fontSize: size, fontWeight: 600}}>
      {line(head, {background: C.codeHead, color: '#fff', fontFamily: HEAD})}
      {rows.map((r) => <Appear key={r.c.join('|')} at={r.cue ? at(r.cue) : 0} dy={12}>{line(r.c, {background: r.hot ? C.amberSoft : '#fff'})}</Appear>)}
    </div>
  );
};

/* 1. Mở đầu */
export const S01: React.FC = () => {
  return (<Intro lesson="Lesson 04" title="Đóng gói quy trình thành skill"
  road={[['Chọn quy trình đáng đóng gói', 'Một, chọn đúng quy'], ['Mô tả, script kiểm, ví dụ', 'Hai, viết một skill'], ['Đo xem skill có giúp không', 'Ba, thử xem skill']]}
  side={[['Việc lặp, hay quên bước', 'info', 'Đội nào cũng có'], ['Người mới, agent không nhớ', 'warn', 'Người cũ nhớ, người'], ['Lời dặn không theo kho mã', 'bad', 'Lời dặn miệng không']]} />);
};

/* 2. Ba lần giao, ba kiểu */
export const S02: React.FC = () => {
  return (<Table head={['Lần giao', 'Bước bị quên']} widths={[600, 940]} size={36} pad={34} rows={[{c: ['Người thứ nhất', 'kiểm chi nhánh'], cue: 'Người thứ nhất giao', hot: true}, {c: ['Người thứ hai', 'không viết SQL trong controller'], cue: 'Người thứ hai nhận'}, {c: ['Người thứ ba', 'thân lỗi theo mẫu mới'], cue: 'Người thứ ba nhận'}]} />);
};

/* 3. Quên chi nhánh tốn gì */
export const S03: React.FC = () => {
  const {at} = useScene();
  return (<Phases first={<Stage gap={26}><Code title="Đo trên endpoint viết theo trí nhớ" w={1600} size={32} lines={[{t: 'u01 tạo yêu cầu RR-0001 của HN01', at: at('Quầy Cầu Giấy tạo')}, {t: 'u03 (HCM01): GET /returns/RR-0001', at: at('Quản lý Quận Ba')}, {t: '200 {"id":"RR-0001","branch_code":"HN01", …}', at: at('Phản hồi là hai'), hot: true}]} /><Appear at={at('Theo thiết kế, người')}><Card tone="warn" w={1600} size={36}>Đúng ra: 404</Card></Appear></Stage>}
  rest={[['Đường dẫn chạy được', <Stage><Card tone="bad" w={1300} size={40}>Chạy được, demo đẹp, vẫn rò dữ liệu</Card></Stage>]]} />);
};

/* 4. Skill là gì */
export const S04: React.FC = () => {
  const {at} = useScene();
  return (<Phases first={<Stage gap={30}><Card tone="info" w={1400} size={38}>Một thư mục, bắt buộc có SKILL.md</Card><Appear at={at('Có thể kèm script')}><Card w={1400} size={36}>Kèm: script, ví dụ, tài liệu</Card></Appear></Stage>}
  rest={[['Điểm khác với lời', <Stage gap={30}><Row gap={40}><Appear at={at('Mỗi lượt, agent chỉ')}><Card tone="good" w={720} size={36}>Luôn thấy: tên và mô tả</Card></Appear><Appear at={at('Thấy việc đang làm')}><Card tone="warn" w={720} size={36}>Khớp việc: đọc cả tệp</Card></Appear></Row><Appear at={at('Nhờ vậy đội có')}><Card tone="info" w={1480} size={36}>Nhiều quy trình, không nhồi vào mọi cuộc chat</Card></Appear></Stage>]]} />);
};

/* 5. Quy trình nào đáng làm */
export const S05: React.FC = () => {
  return (<Phases first={<List title="Đủ ba dấu hiệu" size={38} tone="good" items={[['Lặp nhiều', 'Dấu hiệu thứ nhất'], ['Có bước dễ quên', 'Dấu hiệu thứ hai'], ['Kết quả kiểm được', 'Dấu hiệu thứ ba']]} />}
  rest={[['Việc chỉ làm một', <Table head={['Nhu cầu', 'Đặt ở đâu']} widths={[900, 640]} size={35} pad={34} rows={[{c: ['Một lần giao cụ thể', 'task contract'], cue: 'Việc chỉ làm một'}, {c: ['Đúng ở mọi việc', 'AGENTS.md, rules'], cue: 'Điều phải đúng ở', hot: true}, {c: ['Quy trình lặp, nhiều bước', 'skill'], cue: 'Việc chỉ làm một'}]} />]]} />);
};

/* 6. Mô tả quyết định tất cả */
export const S06: React.FC = () => {
  const {at} = useScene();
  return (<Stage gap={24}><Code title="Đầu tệp SKILL.md" w={1600} size={29} lines={[{t: '---', at: at('Tài liệu Antigravity quy')}, {t: 'name: add-oms-endpoint', at: at('Tài liệu Antigravity quy')}, {t: 'description: Thêm một endpoint mới vào OMS theo quy ước của đội.', at: at('Một mô tả tốt'), hot: true}, {t: '  Dùng khi cài đường dẫn đã khai trong api/openapi.yaml.', at: at('Nói khi nào dùng')}, {t: '  Không dùng khi sửa lỗi, đổi hợp đồng, viết migration.', at: at('Và nói khi nào')}, {t: '---', at: at('Và nói khi nào')}]} /><Appear at={at('Người dùng cũng có')}><Card tone="info" w={1600} size={34}>Gọi đích danh: /add-oms-endpoint</Card></Appear></Stage>);
};

/* 7. Câu phủ định */
export const S07: React.FC = () => {
  const {at} = useScene();
  return (<Phases first={<Stage gap={28}><Card tone="warn" w={1400} size={36}>Task: tiền hoàn lệch 1 đồng</Card><Appear at={at('Nếu mô tả chỉ')}><Card tone="bad" w={1400} size={36}>Mô tả rộng: nạp quy trình thêm endpoint</Card></Appear><Appear at={at('Rồi nó có thể')}><Card tone="bad" w={1400} size={36}>Thêm đường dẫn thừa, lỗi vẫn còn</Card></Appear></Stage>}
  rest={[['Câu không dùng khi', <Stage gap={28}><Card tone="good" w={1400} size={36}>“Không dùng khi sửa lỗi endpoint đã có”</Card><Appear at={at('Hãy viết nó bằng')}><Card w={1400} size={36}>Viết bằng việc hay bị nhầm</Card></Appear></Stage>]]} />);
};

/* 8. Thân tệp */
export const S08: React.FC = () => {
  const {at} = useScene();
  return (<Steps items={[['Đọc hợp đồng', 'Trước khi viết: tìm'], ['Liệt kê quyền, lỗi', 'Liệt kê vai trò'], ['Viết ba lớp', 'Viết ba lớp đúng'], ['Viết test', 'Viết test, gồm ca'], ['Chạy kiểm, báo lại', 'Cuối cùng chạy hai']]} note={<Stage gap={20}><Appear at={at('Tài liệu dài như')}><Card tone="info" w={1300} size={34}>Dẫn tới tài liệu, không chép</Card></Appear><Appear at={at('Tài liệu của Antigravity')}><Card w={1300} size={34}>Thân tệp dưới 500 dòng</Card></Appear></Stage>} />);
};

/* 9. Một lượt agent dùng skill */
export const S09: React.FC = () => {
  const {at} = useScene();
  return (<Steps items={[['Nhận yêu cầu', 'Bạn yêu cầu cài'], ['Khớp mô tả', 'Agent nhìn danh sách'], ['Đọc SKILL.md', 'Nó đọc tệp hướng'], ['Viết ba lớp', 'Nó viết route, service'], ['Chạy kiểm', 'Cuối cùng nó chạy']]} note={<Stage gap={20}><Appear at={at('Việc của bạn không')}><Card tone="warn" w={1300} size={34}>Người duyệt vẫn đọc diff và kết quả lệnh</Card></Appear></Stage>} />);
};

/* 10. Script và ví dụ */
export const S10: React.FC = () => {
  const {at} = useScene();
  return (<Phases first={<List title="check-endpoint.js kiểm" size={35} items={[['Đường dẫn có trong openapi', 'Đường dẫn có trong'], ['Route không có SQL', 'Đường dẫn có trong'], ['Service gọi canSeeBranch', 'Service có gọi hàm'], ['Có test cho đường dẫn', 'Service có gọi hàm']]} />}
  rest={[['Thứ hai là cặp', <Stage gap={24}><Code title="examples/route-good.js" w={1600} size={31} lines={[{t: "router.get('/:id', async (req, res) => {", at: at('Ví dụ đúng chỉ')}, {t: '  res.json(await service.getReturn(db, req.user, req.params.id));', at: at('Ví dụ đúng chỉ'), hot: true}, {t: '});', at: at('Ví dụ đúng chỉ')}]} /><Appear at={at('Ví dụ sai viết')}><Card tone="bad" w={1600} size={34}>Sai: SELECT trong route, không kiểm chi nhánh, lỗi kiểu cũ</Card></Appear></Stage>]]} />);
};

/* 11. Thử script trên bản sai */
export const S11: React.FC = () => {
  const {at} = useScene();
  return (<Stage gap={24}><Code title='check-endpoint.js returns get "returns/{id}"' w={1600} size={31} lines={[{t: 'ĐẠT   route đã khai trong routes.js', at: at('Mình đưa vào đúng')}, {t: 'TRƯỢT routes.js không có SQL, không gọi database', at: at('Route có câu truy'), hot: true}, {t: 'TRƯỢT routes.js không tự trả lỗi kiểu cũ', at: at('Route có câu truy'), hot: true}, {t: 'ĐẠT   service.js kiểm chi nhánh bằng canSeeBranch', at: at('Route có câu truy')}, {t: '2 mục trượt.', at: at('Script báo trượt hai')}]} /><Appear at={at('Khi chạy trong Git')}><Card tone="warn" w={1600} size={34}>Git Bash đổi "/returns" thành đường dẫn tệp</Card></Appear></Stage>);
};

/* 12. Đạt mà vẫn sai */
export const S12: React.FC = () => {
  const {at} = useScene();
  return (<Phases first={<Stage gap={28}><Card tone="good" w={1400} size={36}>Script: ĐẠT kiểm chi nhánh</Card><Appear at={at('Trong khi người Quận')}><Card tone="bad" w={1400} size={36}>Thực tế: u03 vẫn nhận 200</Card></Appear><Appear at={at('Lý do là script')}><Card tone="warn" w={1400} size={36}>Script chỉ tìm lời gọi trong service</Card></Appear></Stage>}
  rest={[['Bộ test thì có', <Stage gap={30}><Row gap={40}><Card tone="good" w={600} size={42}>14 đạt</Card><Card tone="bad" w={600} size={42}>1 trượt</Card></Row><Appear at={at('Vì vậy skill phải')}><Card tone="info" w={1240} size={36}>Skill phải chạy cả script và test</Card></Appear></Stage>]]} />);
};

/* 13. Sửa script cho chặt hơn */
export const S13: React.FC = () => {
  return (<List title="Chặt hơn" size={36} tone="warn" items={[['Route phải gọi qua service', 'Cách rẻ là bắt'], ['Test đúng đường dẫn, người chi nhánh khác', 'Cách chắc hơn là'], ['Tìm chữ trong test vẫn qua mặt được', 'Trong lần đo vừa'], ['Script nhắc việc, test là bằng chứng', 'Nguyên tắc là script'], ['Ghi giới hạn vào skill', 'Ghi giới hạn đó']]} />);
};

/* 14. Thử trên việc mới */
export const S14: React.FC = () => {
  const {at} = useScene();
  return (<Steps items={[['Đường dẫn mới', 'Chọn một đường dẫn'], ['Hai chat mới', 'Mở hai cuộc chat'], ['Không skill, có skill', 'Một lần không có'], ['Cùng tiêu chí', 'Chạy cùng script và']]} note={<Stage gap={20}><Appear at={at('Không chạy hai lần')}><Card tone="bad" w={1300} size={34}>Cùng một chat: lần sau học từ lần trước</Card></Appear><Appear at={at('Cũng đừng thử trên')}><Card tone="warn" w={1300} size={34}>Đừng thử trên ví dụ có sẵn trong skill</Card></Appear></Stage>} />);
};

/* 15. Đọc bảng so sánh */
export const S15: React.FC = () => {
  const {at} = useScene();
  return (<Phases first={<Table head={['Lỗi (số liệu minh họa)', 'Không skill', 'Có skill']} widths={[900, 320, 320]} size={33} pad={26} rows={[{c: ['SQL trong route', '1', '0'], cue: 'Không có skill, ta'}, {c: ['Thiếu kiểm chi nhánh', '1', '0'], cue: 'Một chỗ thiếu kiểm'}, {c: ['Thiếu test ca bị từ chối', '2', '0'], cue: 'Một chỗ thiếu kiểm'}, {c: ['Mã lỗi ngoài hợp đồng', '1', '1'], cue: 'Nhưng dòng mã lỗi', hot: true}]} />}
  rest={[['Dòng còn lại đó', <Stage gap={28}><Card tone="info" w={1400} size={36}>Dòng còn lỗi chỉ ra chỗ skill chưa rõ</Card><Appear at={at('Sửa bằng cách thêm')}><Card tone="good" w={1400} size={36}>Thêm bước đối chiếu mã lỗi với openapi.yaml</Card></Appear><Appear at={at('Rồi thử lại trên')}><Card w={1400} size={36}>Thử lại trên đường dẫn khác</Card></Appear></Stage>]]} />);
};

/* 16. Skill cũng cần bảo trì */
export const S16: React.FC = () => {
  const {at} = useScene();
  return (<Phases first={<Stage gap={30}><Card tone="warn" w={1400} size={36}>Quy ước đổi, skill không đổi: agent làm theo cũ</Card><Appear at={at('Đặt skill trong kho')}><Card tone="good" w={1400} size={36}>Skill nằm trong kho, duyệt như mã</Card></Appear></Stage>}
  rest={[['Mỗi lần agent làm', <List title="Agent vẫn sai, xem lại" size={36} items={[['Mô tả', 'Mỗi lần agent làm'], ['Bước còn thiếu', 'Mỗi lần agent làm'], ['Script chưa kiểm', 'Mỗi lần agent làm'], ['Sửa rồi thử trên việc mới', 'Sửa đúng chỗ đó']]} />]]} />);
};

/* 17. Nhồi cả thế giới vào skill */
export const S17: React.FC = () => {
  const {at} = useScene();
  return (<Stage gap={30}><Err n={1} t="Chép cả tài liệu vào SKILL.md" /><Appear at={at('Mỗi lần gọi, agent')}><Card tone="warn" w={1400} size={36}>Tốn ngữ cảnh mỗi lần gọi</Card></Appear><Appear at={at('Quy tắc đổi thì')}><Card tone="bad" w={1400} size={36}>Bản chép cũ đi</Card></Appear><Appear at={at('Cách sửa là dẫn')}><Card tone="good" w={1400} size={36}>Dẫn đường dẫn, phần dài vào references/</Card></Appear></Stage>);
};

/* 18. Tin skill lấy từ ngoài */
export const S18: React.FC = () => {
  const {at} = useScene();
  return (<Phases first={<Stage gap={30}><Err n={2} t="Dùng skill ngoài mà không đọc" /><Appear at={at('Skill có thể kèm')}><Card tone="bad" w={1400} size={36}>Script chạy với quyền của bạn</Card></Appear><Appear at={at('Mô tả nói nó')}><Card tone="warn" w={1400} size={36}>Mô tả không bảo đảm nội dung</Card></Appear></Stage>}
  rest={[['Đọc hết tệp hướng', <Stage gap={28}><Card tone="good" w={1400} size={38}>Đọc hết trước khi cho chạy</Card><Appear at={at('Skill của đội thì')}><Card w={1400} size={36}>Skill của đội cũng phải qua review</Card></Appear></Stage>]]} />);
};

/* 19. Việc của bạn */
export const S19: React.FC = () => {
  return (<List title="Thực hành" size={36} items={[['Mô tả đủ ba ý', 'Viết mô tả đủ'], ['Script trượt được trên bản sai', 'Viết script kiểm và'], ['Cài hai đường dẫn', 'Cài hai đường dẫn'], ['Đếm lỗi khi tắt và bật skill', 'Một đường làm khi'], ['Tìm một chỗ đạt giả', 'Ghi lại ít nhất']]} />);
};

/* 20. Tổng kết */
export const S20: React.FC = () => {
  return (<List title="Ba điều cần nhớ" size={38} items={[['Việc lặp, dễ quên, kiểm được', 'Skill dành cho việc'], ['Mô tả quyết định việc được gọi', 'Mô tả quyết định'], ['Thử trên việc mới, kiểm bằng test', 'Chỉ tin skill sau']]} />);
};

export const SECTION_LABELS = ["Mở đầu", "Bài toán", "Bài toán", "Khái niệm", "Lý thuyết", "Lý thuyết", "Lý thuyết", "Lý thuyết", "Lý thuyết", "Lý thuyết", "Giải pháp", "Giải pháp", "Giải pháp", "Giải pháp", "Giải pháp", "Giải pháp", "Lỗi thường gặp", "Lỗi thường gặp", "Tổng kết", "Tổng kết"];

export const SCENE_COMPONENTS = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20];
export const PLAIN = new Set([0, 19]);
export const FULL = new Set<number>();
