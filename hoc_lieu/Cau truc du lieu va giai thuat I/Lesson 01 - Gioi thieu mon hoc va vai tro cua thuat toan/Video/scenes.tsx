import React from 'react';
import {C, HEAD, MONO} from '../lib/theme';
import {useScene} from '../lib/timeline';
import {Appear, Big, Card, Chip, Kicker, Row, Small, Swap} from '../lib/ui';
import {CodeView} from '../lib/code';
import {ArrayTrace, CompareBars} from '../lib/dsa';

const CELLS = ['RL1001', 'RL1002', 'RL1003'];

const FIND = `def find_student(students, code):
    for s in students:
        if s["code"] == code:
            return s["name"]
    return None`;

const FIND_BAD = `def find_student_bad(students, code):
    i = 0
    while students[i]["code"] != code:
        i = i + 1
    return students[i]["name"]`;

/** Vùng nội dung cao cố định, xếp dọc và căn giữa. */
const Stage: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 34}) => (
  <div style={{height: 620, width: '100%', display: 'flex', flexDirection: 'column', gap, alignItems: 'center', justifyContent: 'center'}}>{children}</div>
);

const Num: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.red, size = 84}) => (
  <div style={{fontFamily: HEAD, fontSize: size, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1, color, whiteSpace: 'nowrap'}}>{children}</div>
);

/** Mục đang nói tới: chỉ số của cụm gần nhất đã bắt đầu. */
const current = (frame: number, starts: number[]) => starts.reduce((k, s, i) => (frame >= s ? i : k), -1);

/* 1. Mở đầu */
export const S01: React.FC = () => {
  const {at} = useScene();
  return (
    <div style={{width: 1180}}>
      <div style={{fontFamily: HEAD, fontSize: 84, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.1}}>Giới thiệu môn học và vai trò của thuật toán</div>
      <Row gap={28} style={{marginTop: 54}}>
        <Appear at={at('môn Cấu trúc dữ liệu')}><Card style={{width: 520}}><Kicker>Phần 1</Kicker><Big size={38}>Định hướng môn học</Big></Card></Appear>
        <Appear at={at('thuật toán là gì')}><Card style={{width: 600}}><Kicker>Phần 2</Kicker><Big size={38}>Thuật toán và cách đánh giá</Big></Card></Appear>
      </Row>
    </div>
  );
};

/* 2. Bốn chặng */
export const S02: React.FC = () => {
  const {at, frame} = useScene();
  const items: {t: string; d: string; s: number}[] = [
    {t: 'Đo hiệu quả', d: 'Thuật toán chạy nhanh hay chậm, đệ quy', s: at('Đầu tiên, các em')},
    {t: 'Cấu trúc dữ liệu tuyến tính', d: 'Danh sách liên kết, ngăn xếp, hàng đợi', s: at('Tiếp theo, chúng ta')},
    {t: 'Tra cứu, sắp xếp, tìm kiếm', d: 'Việc phần mềm nào cũng làm hằng ngày', s: at('Chặng thứ ba')},
    {t: 'Tối ưu và kiểm chứng', d: 'Kiểm thử, đọc mã do AI viết', s: at('chặng cuối')},
  ];
  const on = current(frame, items.map((i) => i.s));
  return (
    <Row gap={28} style={{justifyContent: 'center'}}>
      {items.map((it, i) => (
        <Appear key={it.t} at={it.s} style={{display: 'flex'}}>
          <Card active={i === on} style={{width: 408, minHeight: 330}}>
            <Kicker>Chặng {i + 1}</Kicker>
            <Big size={42}>{it.t}</Big>
            <Small size={30}>{it.d}</Small>
          </Card>
        </Appear>
      ))}
    </Row>
  );
};

/* 3. Học xong làm được gì */
export const S03: React.FC = () => {
  const {at, frame} = useScene();
  const items: {t: string; d: string; s: number}[] = [
    {t: 'Ước lượng', d: 'Nhìn mã, biết chạy nhanh hay chậm khi dữ liệu lớn', s: at('ước lượng được')},
    {t: 'Tự cài đặt', d: 'Viết được các cấu trúc dữ liệu', s: at('tự cài đặt được')},
    {t: 'Đánh giá mã AI', d: 'Chỉ ra chỗ sai rồi sửa lại', s: at('chỉ ra chỗ sai')},
  ];
  const end = at('Cuối môn, mỗi bạn');
  const on = frame >= end ? -1 : current(frame, items.map((i) => i.s));
  return (
    <Stage gap={40}>
      <Row gap={30}>
        {items.map((it, i) => (
          <Appear key={it.t} at={it.s} style={{display: 'flex'}}>
            <Card active={i === on} style={{width: 540, minHeight: 230}}><Big size={46}>{it.t}</Big><Small size={32}>{it.d}</Small></Card>
          </Appear>
        ))}
      </Row>
      <Row gap={30} style={{alignItems: 'center', width: 1680}}>
        <Appear at={end}>
          <Card accent={C.green} style={{width: 1110, background: C.greenSoft, borderColor: C.green}}>
            <Kicker color={C.green}>Sản phẩm cuối môn</Kicker>
            <Big size={40}>Ứng dụng Python dùng thư viện tự viết</Big>
          </Card>
        </Appear>
        <Appear at={at('Và đây cũng là')}><Chip size={36} color={C.sky} bg={C.skySoft}>Gặp lại khi phỏng vấn</Chip></Appear>
      </Row>
    </Stage>
  );
};

/* 4. Bài toán thực tế */
export const S04: React.FC = () => {
  const {at} = useScene();
  return (
    <Stage gap={36}>
      <Appear at={at('Ở nền tảng học')}><Chip size={34} color={C.sky} bg={C.skySoft}>Tổng đài Rikkei Learn: nhập mã học viên, xem tên</Chip></Appear>
      <Row gap={40}>
        <Appear at={at('Năm đầu chỉ')}>
          <Card accent={C.green} style={{width: 760, borderColor: C.green}}>
            <Kicker color={C.green}>Năm đầu</Kicker><Num color={C.green}>200 học viên</Num><Small size={38}>Kết quả hiện ngay</Small>
          </Card>
        </Appear>
        <Appear at={at('Hai năm sau')}>
          <Card style={{width: 760, borderColor: C.red}}>
            <Kicker>Hai năm sau</Kicker><Num>500.000 học viên</Num><Small size={38}>Lần nào cũng phải chờ</Small>
          </Card>
        </Appear>
      </Row>
      <Row gap={30} style={{alignItems: 'center', minHeight: 110}}>
        <Appear at={at('mã nguồn không hề')}><Chip size={36} color={C.amber} bg={C.amberSoft}>Mã nguồn không đổi một dòng</Chip></Appear>
        <Appear at={at('Vậy tại sao')}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><Num size={110}>?</Num><Big size={44}>Vì sao chậm đi</Big></div></Appear>
      </Row>
    </Stage>
  );
};

/* 5. Thuật toán là gì */
export const S05: React.FC = () => {
  const {at, frame} = useScene();
  const code = at('Viết bằng Python');
  const loop = at('một vòng for');
  const name = at('Cách xét lần lượt');
  const hl = frame >= name ? [1, 2, 3] : frame >= loop ? [1] : [0];
  const arrow = <div style={{alignSelf: 'center', fontSize: 54, fontWeight: 700, color: C.red}}>→</div>;
  return (
    <div style={{height: 620}}>
      <Swap
        at={code}
        a={
          <Stage gap={36}>
            <Appear at={at('thuật toán là một dãy')}><Big size={48}>Dãy bước rõ ràng, biến đầu vào thành đầu ra</Big></Appear>
            <Row gap={24}>
              <Appear at={at('đầu vào là danh sách')} style={{display: 'flex'}}><Card style={{width: 460}}><Kicker>Đầu vào</Kicker><Big size={38}>Danh sách học viên và mã cần tìm</Big></Card></Appear>
              <Appear at={at('Các bước thì')} style={{display: 'flex', gap: 24}}>
                {arrow}
                <Card style={{width: 560}}><Kicker>Các bước</Kicker>
                  <Small size={32}>1. Xét lần lượt từng học viên</Small><Small size={32}>2. Mã trùng: trả về tên</Small><Small size={32}>3. Xét hết không thấy: trả về None</Small>
                </Card>
                {arrow}
              </Appear>
              <Appear at={at('còn đầu ra là')} style={{display: 'flex'}}><Card style={{width: 420}}><Kicker>Đầu ra</Kicker><Big size={38}>Tên học viên, hoặc None</Big></Card></Appear>
            </Row>
          </Stage>
        }
        b={
          <Stage gap={40}>
            <div style={{width: 1240}}><CodeView code={FIND} hl={hl} title="find_student.py" size={40} /></div>
            <Appear at={name}><Chip size={42}>Tìm kiếm tuần tự</Chip></Appear>
          </Stage>
        }
      />
    </div>
  );
};

/* 6. Tính đúng và tính dừng */
export const S06: React.FC = () => {
  const {at, frame} = useScene();
  const right = at('Một là tính đúng');
  const stop = at('Hai là tính dừng');
  const loop = at('vòng for tự dừng');
  const none = at('còn dòng return');
  const hl = frame >= none ? [4] : frame >= loop ? [1] : [];
  return (
    <Row gap={44} style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: 700, display: 'flex', flexDirection: 'column', gap: 30}}>
        <Appear at={right}><Card active={(frame >= right && frame < stop) || frame >= none}><Big size={46}>Tính đúng</Big><Small size={32}>Đầu vào hợp lệ nào cũng cho kết quả đúng, kể cả mã không có</Small></Card></Appear>
        <Appear at={stop}><Card active={frame >= stop && frame < none}><Big size={46}>Tính dừng</Big><Small size={32}>Phải kết thúc: không chạy mãi, không dừng vì lỗi</Small></Card></Appear>
      </div>
      <div style={{width: 960}}><CodeView code={FIND} hl={hl} title="find_student.py" size={34} /></div>
    </Row>
  );
};

/* 7. Đếm số bước */
export const S07: React.FC = () => {
  const {at, fps} = useScene();
  const step = Math.round(fps * 0.6);
  return (
    <div style={{height: 620}}>
      <Swap
        at={at('Với ba học viên')}
        a={
          <Stage gap={44}>
            <Appear at={at('Hai thuật toán cùng đúng')}><Big size={56}>Cùng đúng, cái nào nhanh hơn?</Big></Appear>
            <Row gap={40}>
              <Appear at={at('Chắc nhiều bạn')} style={{display: 'flex'}}><Card style={{width: 700}}><Kicker color={C.amber}>Bấm giờ</Kicker><Big size={42}>Số giây phụ thuộc vào máy</Big></Card></Appear>
              <Appear at={at('đếm số bước')} style={{display: 'flex'}}><Card style={{width: 700, borderColor: C.green, background: C.greenSoft}}><Kicker color={C.green}>Đếm số bước</Kicker><Big size={42}>Số lần so sánh mã</Big></Card></Appear>
            </Row>
          </Stage>
        }
        b={
          <Swap
            at={at('Gọi n là')}
            a={
              <Stage>
                {/* Cùng một mép trái: nhãn kết quả dài ngắn khác nhau không làm lệch các hàng ô. */}
                <div style={{width: 1390, display: 'flex', flexDirection: 'column', gap: 40, alignItems: 'flex-start'}}>
                <ArrayTrace compact label="Mã đứng đầu" cells={CELLS} target="RL1001" start={at('tìm mã đứng đầu')} stepFrames={step} />
                <Appear at={at('mã đứng cuối')}><ArrayTrace compact label="Mã đứng cuối" cells={CELLS} target="RL1003" start={at('mã đứng cuối')} stepFrames={step} /></Appear>
                <Appear at={at('Còn mã không có')}><ArrayTrace compact label="Mã không có" cells={CELLS} target="RL2000" start={at('Còn mã không có')} stepFrames={step} /></Appear>
                </div>
              </Stage>
            }
            b={
              <Stage gap={34}>
                <Appear at={at('tìm kiếm tuần tự cần')}><Big size={56}>Tìm kiếm tuần tự: nhiều nhất <span style={{color: C.red}}>n bước</span></Big></Appear>
                <div style={{width: 1600}}>
                  <CompareBars max={500000} items={[
                    {label: 'n = 200', value: 200, text: '200 bước', at: at('Hai trăm học viên'), color: C.green},
                    {label: 'n = 500.000', value: 500000, text: '500.000 bước', at: at('còn năm trăm nghìn')},
                  ]} />
                </div>
                <Appear at={at('Đó chính là lý do')}><Chip size={36} color={C.amber} bg={C.amberSoft}>Vì vậy chị Lan phải chờ</Chip></Appear>
              </Stage>
            }
          />
        }
      />
    </div>
  );
};

/* 8. Ba ví dụ trong bài đọc */
export const S08: React.FC = () => {
  const {at, frame} = useScene();
  const s = [at('mô tả thuật toán kiểm tra'), at('chạy thử hàm'), at('một ví dụ khá bất ngờ')];
  const on = current(frame, s);
  return (
    <Stage gap={34}>
      <Row gap={30}>
        <Appear at={s[0]} style={{display: 'flex'}}><Card active={on === 0} style={{width: 540}}><Kicker>Ví dụ 1</Kicker><Big size={40}>Mô tả thuật toán kiểm tra học phí</Big></Card></Appear>
        <Appear at={s[1]} style={{display: 'flex'}}><Card active={on === 1} style={{width: 540}}><Kicker>Ví dụ 2</Kicker><Big size={40}>Chạy thử: mã có, mã không có, danh sách rỗng</Big></Card></Appear>
        <Appear at={s[2]} style={{display: 'flex'}}><Card active={on === 2} style={{width: 540}}><Kicker>Ví dụ 3</Kicker><Big size={40}>Hai cách tìm, cùng đúng</Big></Card></Appear>
      </Row>
      <Row gap={30} style={{width: 1680, justifyContent: 'flex-end'}}>
        <Appear at={at('một cách mất')}><Card style={{width: 540, borderColor: C.red, textAlign: 'center'}}><Num size={76}>1.000 bước</Num></Card></Appear>
        <Appear at={at('cách kia chỉ')}><Card style={{width: 540, borderColor: C.green, textAlign: 'center'}}><Num size={76} color={C.green}>51 bước</Num></Card></Appear>
      </Row>
    </Stage>
  );
};

/* 9. Quên trường hợp không tìm thấy */
export const S09: React.FC = () => {
  const {at, frame} = useScene();
  const track = at('không, một, hai');
  const rows: {i: string; code: string; note: string; s: number; bad?: boolean}[] = [
    {i: '0', code: 'RL1001', note: 'không khớp', s: track},
    {i: '1', code: 'RL1002', note: 'không khớp', s: at('một, hai, không')},
    {i: '2', code: 'RL1003', note: 'không khớp', s: at('hai, không lần nào')},
    {i: '3', code: '?', note: 'không có vị trí 3', s: at('rồi i tăng lên ba'), bad: true},
  ];
  const cell = (w: number): React.CSSProperties => ({width: w, padding: '13px 20px', boxSizing: 'border-box'});
  const whileAt = at('vòng while');
  const hl = frame >= track ? [2, 3] : frame >= whileAt ? [2] : [];
  return (
    <div style={{height: 620}}>
      <Swap
        at={at('Cách sửa là')}
        a={
          <Row gap={40} style={{alignItems: 'center', justifyContent: 'center', width: '100%'}}>
            <div style={{width: 960, display: 'flex', flexDirection: 'column', gap: 26}}>
              <CodeView code={FIND_BAD} hl={hl} bad title="find_student_bad.py" size={33} />
              <Appear at={at('Thế là Python báo lỗi')}><div style={{padding: '16px 26px', borderRadius: 16, background: C.redSoft, border: `3px solid ${C.red}`, color: C.red, fontFamily: MONO, fontSize: 32, fontWeight: 700}}>IndexError: list index out of range</div></Appear>
              <Appear at={at('tức là vi phạm')}><Chip size={34}>Vi phạm tính dừng</Chip></Appear>
            </div>
            <div style={{width: 680}}>
              <Appear at={at('Nhưng nếu tìm mã')}><div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.red, marginBottom: 18}}>code = "RL2000"</div></Appear>
              <Appear at={at('Mình theo dõi biến')}>
                <div style={{borderRadius: 18, overflow: 'hidden', border: `2px solid ${C.line}`, background: '#fff', fontSize: 32, fontWeight: 600}}>
                  <div style={{display: 'flex', background: C.codeHead, color: '#fff', fontFamily: HEAD}}><div style={cell(110)}>i</div><div style={cell(220)}>Mã đang xét</div><div style={cell(346)}>So với RL2000</div></div>
                  {rows.map((r) => (
                    <Appear key={r.i} at={r.s} dy={12}>
                      <div style={{display: 'flex', borderTop: `2px solid ${C.line}`, background: r.bad ? C.redSoft : '#fff', color: r.bad ? C.red : C.ink}}>
                        <div style={{...cell(110), fontFamily: MONO, fontWeight: 700}}>{r.i}</div><div style={{...cell(220), fontFamily: MONO}}>{r.code}</div><div style={cell(346)}>{r.note}</div>
                      </div>
                    </Appear>
                  ))}
                </div>
              </Appear>
            </div>
          </Row>
        }
        b={
          <Stage gap={36}>
            <div style={{width: 1160}}><CodeView code={FIND} hl={[1, 4]} title="Cách sửa: vòng for và return None" size={36} /></div>
            <Appear at={at('luôn thử thêm')}>
              <Row gap={26} style={{alignItems: 'center'}}><Big size={40}>Luôn thử thêm:</Big><Chip size={36} color={C.green} bg={C.greenSoft}>một mã không có</Chip><Chip size={36} color={C.green} bg={C.greenSoft}>một danh sách rỗng</Chip></Row>
            </Appear>
          </Stage>
        }
      />
    </div>
  );
};

/* 10. Kết luận sau một lần chạy nhỏ */
export const S10: React.FC = () => {
  const {at} = useScene();
  return (
    <Stage gap={44}>
      <Row gap={40}>
        <Appear at={at('Có bạn thử hàm')}>
          <Card accent={C.green} style={{width: 760, minHeight: 280, borderColor: C.green}}>
            <Kicker color={C.green}>Dữ liệu thử: 5 học viên</Kicker>
            <Appear at={at('chỉ mất nhiều nhất')}><Num color={C.green}>5 bước</Num></Appear>
            <Small size={34}>Hiện ra ngay, tưởng là đủ nhanh</Small>
          </Card>
        </Appear>
        <Appear at={at('nhưng dữ liệu thật')}>
          <Card style={{width: 760, minHeight: 280, borderColor: C.red}}>
            <Kicker>Dữ liệu thật: 500.000 học viên</Kicker><Num>500.000 bước</Num><Small size={34}>Nhiều nhất, khi mã ở cuối hoặc không có</Small>
          </Card>
        </Appear>
      </Row>
      <Appear at={at('đếm số bước theo n')}><Card active><Big size={44}>Đếm số bước theo n, rồi thay n bằng kích thước thật</Big></Card></Appear>
    </Stage>
  );
};

/* 11. Kết luận */
export const S11: React.FC = () => {
  const {at} = useScene();
  const items: [string, number][] = [
    ['Thuật toán là dãy bước biến đầu vào thành đầu ra', at('Một, thuật toán')],
    ['Thuật toán dùng được phải đúng và phải dừng', at('Hai, một thuật toán')],
    ['So sánh hai thuật toán: đếm số bước theo n', at('Ba, để so sánh')],
  ];
  return (
    <div style={{width: 1240}}>
      <div style={{fontFamily: HEAD, fontSize: 72, fontWeight: 700, letterSpacing: '-0.04em', marginBottom: 34}}>Ba ý cần nhớ</div>
      {items.map(([t, s], i) => (
        <Appear key={t} at={s} style={{marginBottom: 22}}>
          <Card style={{padding: '24px 34px', display: 'flex', alignItems: 'center', gap: 28}}><Num size={52}>{i + 1}</Num><Big size={40}>{t}</Big></Card>
        </Appear>
      ))}
      <Appear at={at('Bây giờ các em mở')} style={{marginTop: 34}}><div style={{display: 'inline-block', padding: '20px 46px', borderRadius: 18, background: C.red, color: '#fff', fontSize: 38, fontWeight: 700}}>Mở bài đọc →</div></Appear>
    </div>
  );
};

export const SECTION_LABELS = ['Mở đầu', 'Định hướng môn học', 'Định hướng môn học', 'Bài toán', 'Khái niệm', 'Khái niệm', 'Đánh giá thuật toán', 'Luyện tập', 'Lưu ý', 'Lưu ý', 'Kết luận'];
export const SCENE_COMPONENTS = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11];
export const PLAIN = new Set([0, 10]);
export const FULL = new Set<number>();
