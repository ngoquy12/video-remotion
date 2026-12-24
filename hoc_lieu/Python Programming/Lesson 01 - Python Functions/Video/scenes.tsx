import React from 'react';
import {C, HEAD, MONO} from '../lib/theme';
import {useScene} from '../lib/timeline';
import {Appear, Big, Card, Chip, Kicker, Row, Small, Swap, ease} from '../lib/ui';
import {CodeView} from '../lib/code';
import {VarPanel} from '../lib/dsa';

/* Mọi đoạn mã dưới đây đã được chạy thật bằng Python; kết quả trên hình chép từ lần chạy đó. */

const GREET = `def greet_customer():
    print("Xin chào quý khách")`;

const CALL_GREET = `def greet_customer():
    print("Xin chào quý khách")

print("Mở cửa")
greet_customer()
greet_customer()
print("Đóng cửa")`;

const GREET_NAME = `def greet_customer(name):
    print("Xin chào", name)

greet_customer("Lan")
greet_customer("Minh")`;

const COST = `def calculate_cost(price, quantity):
    total = price * quantity
    return total

cost = calculate_cost(30000, 4)`;

const COST_PRINT = `def print_cost(price, quantity):
    print(price * quantity)

cost = print_cost(30000, 4)
print(cost + 5000)`;

const COST_RETURN = `def calculate_cost(price, quantity):
    return price * quantity

cost = calculate_cost(30000, 4)
print(cost + 5000)`;

const DISCOUNT = `def apply_discount(total):
    if total >= 100000:
        return total * 90 // 100
    return total`;

const SPLIT_BILL = `def split_bill(total, people_count):
    share = total // people_count
    remainder = total % people_count
    return share, remainder

share, remainder = split_bill(100000, 3)`;

const COST_DEFAULT = `def calculate_cost(price, quantity=1):
    return price * quantity

calculate_cost(30000)
calculate_cost(30000, 4)`;

const MAKE_DRINK = `def make_drink(drink, size="vừa", sugar=100):
    print(drink, size, sugar)`;

const ADD_PRICES = `def add_prices(*prices):
    total = 0
    for price in prices:
        total = total + price
    return total`;

const LOCAL_SCOPE = `def calculate_cost(price, quantity):
    total = price * quantity
    return total

calculate_cost(30000, 4)
print(total)`;

const REVENUE_BAD = `revenue = 0

def record_sale(amount):
    revenue = revenue + amount

record_sale(30000)`;

const REVENUE_GOOD = `revenue = 0

def record_sale(revenue, amount):
    return revenue + amount

revenue = record_sale(revenue, 30000)`;

const CART_BAD = `def add_item(item, cart=[]):
    cart.append(item)
    return cart`;

const CART_GOOD = `def add_item(item, cart=None):
    if cart is None:
        cart = []
    cart.append(item)
    return cart`;

const TOTAL = `def calculate_total(items):
    total = 0
    for price, quantity in items:
        total = total + price * quantity
    return total`;

const PRINT_BILL = `def print_bill(table, items):
    total = calculate_total(items)
    print(table, apply_discount(total))`;

const TESTS = `assert apply_discount(80000) == 80000
assert apply_discount(100000) == 90000
assert apply_discount(120000) == 108000`;

const DOCSTRING = `def apply_discount(total):
    """Nhận tổng tiền, trả về số tiền sau khi giảm."""
    if total >= 100000:
        return total * 90 // 100
    return total`;

const DELIVERY_FEE = `def calculate_delivery_fee(total):
    if total >= 200000:
        return 0
    return 20000

assert calculate_delivery_fee(150000) == 20000
assert calculate_delivery_fee(200000) == 0
assert calculate_delivery_fee(250000) == 0`;

/** Vùng nội dung cao cố định, xếp dọc và căn giữa. */
const Stage: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 34}) => (
  <div style={{height: 620, width: '100%', display: 'flex', flexDirection: 'column', gap, alignItems: 'center', justifyContent: 'center'}}>{children}</div>
);
const Cols: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 44}) => (
  <div style={{height: 620, width: '100%', display: 'flex', gap, alignItems: 'center', justifyContent: 'center'}}>{children}</div>
);
const Col: React.FC<{children: React.ReactNode; w: number; gap?: number}> = ({children, w, gap = 26}) => (
  <div style={{width: w, display: 'flex', flexDirection: 'column', gap}}>{children}</div>
);

type Step = {s: number; l: number[]};
/** Dòng mã tô sáng: lấy bước gần nhất đã bắt đầu. */
const lines = (frame: number, steps: Step[]) => steps.reduce<number[]>((k, x) => (frame >= x.s ? x.l : k), []);
const active = (frame: number, starts: number[]) => starts.reduce((k, s, i) => (frame >= s ? i : k), -1);

/** Màn hình kết quả: từng dòng hiện theo thời điểm. */
const Out: React.FC<{items: {t: string; s: number; bad?: boolean}[]; minH?: number; size?: number; title?: string}> = ({items, minH = 200, size = 32, title = 'Màn hình'}) => (
  <div style={{borderRadius: 18, overflow: 'hidden', border: `2px solid ${C.line}`, background: '#fff'}}>
    <div style={{padding: '10px 24px', background: C.panel, fontFamily: MONO, fontSize: 22, fontWeight: 600, color: C.muted}}>{title}</div>
    <div style={{padding: '16px 24px', minHeight: minH, boxSizing: 'border-box'}}>
      {items.map((it, i) => (
        <Appear key={i} at={it.s} dy={8}><div style={{fontFamily: MONO, fontSize: size, fontWeight: 600, lineHeight: 1.55, color: it.bad ? C.red : C.ink}}>{it.t}</div></Appear>
      ))}
    </div>
  </div>
);
const Err: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 28}) => (
  <div style={{padding: '16px 24px', borderRadius: 16, background: C.redSoft, border: `3px solid ${C.red}`, color: C.red, fontFamily: MONO, fontSize: size, fontWeight: 700, lineHeight: 1.4}}>{children}</div>
);
const Good: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 34}) => <Chip size={size} color={C.green} bg={C.greenSoft}>{children}</Chip>;
const Warn: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 34}) => <Chip size={size} color={C.amber} bg={C.amberSoft}>{children}</Chip>;
const Arrow: React.FC = () => <div style={{alignSelf: 'center', fontSize: 54, fontWeight: 700, color: C.red}}>→</div>;
const Mono: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 36, color = C.ink}) => (
  <div style={{fontFamily: MONO, fontSize: size, fontWeight: 700, color, whiteSpace: 'nowrap', lineHeight: 1.4}}>{children}</div>
);
/** Lời gọi và kết quả trả về trên một thẻ. */
const Call: React.FC<{call: string; result: string; s: number; r: number; on?: boolean; w?: number}> = ({call, result, s, r, on, w}) => (
  <Appear at={s}><Card active={on} style={{width: w, padding: '22px 30px'}}><Mono size={32}>{call}</Mono><Appear at={r} dy={10}><Mono size={46} color={C.green}>{result}</Mono></Appear></Card></Appear>
);

/* 1. Mở đầu */
export const S01: React.FC = () => {
  const {at} = useScene();
  const items: {t: string; s: number}[] = [
    {t: 'Viết và gọi hàm', s: at('Phần một là')}, {t: 'Đưa dữ liệu vào, nhận kết quả ra', s: at('Phần hai là')},
    {t: 'Những lỗi thường gặp', s: at('Phần ba là')}, {t: 'Ghép thành chương trình nhỏ', s: at('Phần bốn, chúng ta')},
  ];
  return (
    <div style={{width: 1320}}>
      <div style={{fontFamily: HEAD, fontSize: 112, fontWeight: 700, letterSpacing: '-0.045em', lineHeight: 1.05}}>Hàm trong Python</div>
      <div style={{fontSize: 40, color: C.text, marginTop: 18}}>Viết một lần, dùng lại nhiều lần</div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 24, marginTop: 44}}>
        {items.map((it, i) => <Appear key={it.t} at={it.s}><Card style={{width: 640, padding: '24px 32px'}}><Kicker>Phần {i + 1}</Kicker><Big size={36}>{it.t}</Big></Card></Appear>)}
      </div>
    </div>
  );
};

/* 2. Vì sao cần hàm */
export const S02: React.FC = () => {
  const {at, frame} = useScene();
  const change = at('Hôm sau, chị Mai');
  const fix = at('Người viết mã phải');
  const miss = at('Chỉ cần quên');
  const block = (n: number) => {
    const rate = frame >= fix + n * 12 && n < 3 ? 85 : 90;
    return `if total_${n} >= 100000:\n    total_${n} = total_${n} * ${rate} // 100`;
  };
  return (
    <Stage gap={36}>
      <Row gap={26}>
        <Appear at={at('hóa đơn từ một trăm nghìn')}><Chip size={34} color={C.sky} bg={C.skySoft}>Hóa đơn từ 100.000 đồng: giảm 10%</Chip></Appear>
        <Appear at={change}><Warn>Hôm sau: giảm 15%</Warn></Appear>
      </Row>
      <Row gap={20}>
        {[1, 2, 3].map((n) => (
          <Appear key={n} at={at('Buổi sáng có ba bàn') + (n - 1) * 10}>
            <div style={{width: 562}}><CodeView code={block(n)} title={`Bàn ${n}`} size={22} hl={frame >= fix && (n < 3 || frame >= miss) ? [1] : []} dim={false} bad={n === 3 && frame >= miss} /></div>
          </Appear>
        ))}
      </Row>
      <Row gap={26} style={{minHeight: 80}}>
        <Appear at={at('chương trình vẫn chạy')}><Chip size={36}>Bàn 3 tính sai, không có lỗi nào hiện ra</Chip></Appear>
        <Appear at={at('Nếu đoạn tính tiền')}><Good size={36}>Đặt ở một nơi: sửa một lần</Good></Appear>
      </Row>
    </Stage>
  );
};

/* 3. Hàm là gì */
export const S03: React.FC = () => {
  const {at} = useScene();
  return (
    <div style={{height: 620}}>
      <Swap
        at={at('Thật ra các em')}
        a={
          <Stage gap={46}>
            <Appear at={at('Hàm là một khối lệnh')}><Big size={50}>Khối lệnh có tên, chỉ chạy khi được gọi</Big></Appear>
            <Row gap={26}>
              <Appear at={at('Ta bỏ hạt')} style={{display: 'flex', gap: 26}}><Card style={{width: 400}}><Kicker>Đầu vào</Kicker><Big size={42}>Hạt cà phê, nước</Big></Card><Arrow /></Appear>
              <Appear at={at('hình dung hàm như')} style={{display: 'flex'}}><Card active style={{width: 460}}><Kicker>Hàm</Kicker><Big size={42}>Máy pha cà phê</Big><Small size={30}>Không cần nhớ bên trong làm thế nào</Small></Card></Appear>
              <Appear at={at('rồi đưa ra một ly')} style={{display: 'flex', gap: 26}}><Arrow /><Card style={{width: 400}}><Kicker>Đầu ra</Kicker><Big size={42}>Ly cà phê</Big></Card></Appear>
            </Row>
          </Stage>
        }
        b={
          <Stage gap={40}>
            <Big size={48}>Hàm có sẵn của Python</Big>
            <Row gap={40}>
              <Appear at={at('Lệnh in ra màn hình')}><Card style={{width: 680}}><Mono size={44}>print("Xin chào")</Mono><Small size={34}>In ra màn hình: Xin chào</Small></Card></Appear>
              <Appear at={at('lệnh đếm độ dài')}><Card style={{width: 680}}><Mono size={44}>len("Python")</Mono><Small size={34}>Đếm độ dài, trả về 6</Small></Card></Appear>
            </Row>
          </Stage>
        }
      />
    </div>
  );
};

/* 4. Định nghĩa một hàm */
export const S04: React.FC = () => {
  const {at, frame} = useScene();
  const items: {k: string; t: string; s: number}[] = [
    {k: 'def', t: 'Từ khóa định nghĩa hàm', s: at('từ khóa def')},
    {k: 'greet_customer', t: 'Tên hàm: chữ thường, gạch dưới', s: at('Sau đó là tên hàm')},
    {k: '( ) :', t: 'Ngoặc tròn, hai chấm cuối dòng', s: at('Kế đến là')},
    {k: '4 dấu cách', t: 'Thụt vào: thân hàm', s: at('Các lệnh thuộc về')},
  ];
  const on = active(frame, items.map((i) => i.s));
  const warn = at('Nếu thiếu dấu');
  return (
    <Stage gap={36}>
      <div style={{width: 1180}}><CodeView code={GREET} size={50} hl={on < 0 ? [] : on < 3 ? [0] : [1]} title="coffee_shop.py" /></div>
      <Row gap={20}>
        {items.map((it, i) => (
          <Appear key={it.k} at={it.s} style={{display: 'flex'}}><Card active={i === on && frame < warn} style={{width: 412, padding: '22px 26px'}}><Mono size={34} color={C.red}>{it.k}</Mono><Small size={29}>{it.t}</Small></Card></Appear>
        ))}
      </Row>
      <Appear at={warn}><Err>Thiếu dấu hai chấm hoặc quên thụt lề: Python báo lỗi cú pháp</Err></Appear>
    </Stage>
  );
};

/* 5. Gọi hàm */
export const S05: React.FC = () => {
  const {at, frame} = useScene();
  const first = at('in lời chào, rồi');
  const second = at('Lời gọi thứ hai');
  const hl = lines(frame, [
    {s: at('Python đọc phần'), l: [0, 1]}, {s: at('Nó in chữ Mở cửa'), l: [3]}, {s: at('Đến lời gọi thứ nhất'), l: [4]}, {s: at('Python nhảy vào'), l: [1]},
    {s: at('rồi quay về đúng'), l: [4]}, {s: second, l: [5]}, {s: second + 24, l: [1]}, {s: at('nó mới in chữ Đóng'), l: [6]}, {s: at('Có một điểm dễ nhầm'), l: [4, 5]},
  ]);
  return (
    <Cols>
      <Col w={960}><CodeView code={CALL_GREET} hl={hl} size={36} title="coffee_shop.py" /></Col>
      <Col w={680}>
        <Out minH={260} size={34} items={[
          {t: 'Mở cửa', s: at('Nó in chữ Mở cửa') + 8}, {t: 'Xin chào quý khách', s: first}, {t: 'Xin chào quý khách', s: second + 32}, {t: 'Đóng cửa', s: at('nó mới in chữ Đóng') + 10},
        ]} />
        <Appear at={at('nếu quên cặp ngoặc')}><Card style={{borderColor: C.amber, background: C.amberSoft, padding: '22px 28px'}}><Mono size={34} color={C.amber}>greet_customer</Mono><Small size={30}>Thiếu ( ): không chạy, không báo lỗi</Small></Card></Appear>
      </Col>
    </Cols>
  );
};

/* 6. Tham số và đối số */
export const S06: React.FC = () => {
  const {at, frame} = useScene();
  const lan = at('ô trống nhận giá trị Lan');
  const minh = at('nó nhận giá trị Minh');
  const val = frame >= minh ? '"Minh"' : frame >= lan ? '"Lan"' : '';
  const hl = lines(frame, [{s: at('Vì vậy, ta thêm'), l: [0]}, {s: at('Khi gọi hàm, ta đưa'), l: [3]}, {s: at('Lần gọi sau'), l: [4]}, {s: at('tham số nằm ở chỗ'), l: [0]}, {s: at('đối số nằm ở chỗ'), l: [3, 4]}]);
  return (
    <Cols>
      <Col w={900}>
        <CodeView code={GREET_NAME} hl={hl} size={38} title="coffee_shop.py" />
        <Row gap={20}>
          <Appear at={at('tham số nằm ở chỗ')}><Chip size={32}>Tham số: chỗ định nghĩa</Chip></Appear>
          <Appear at={at('đối số nằm ở chỗ')}><Good size={32}>Đối số: chỗ gọi</Good></Appear>
        </Row>
      </Col>
      <Col w={680}>
        <Appear at={at('Tham số giống như')}>
          <Card style={{display: 'flex', alignItems: 'center', gap: 28}}>
            <div><Kicker>Tham số</Kicker><Mono size={48}>name</Mono></div>
            <div style={{width: 360, height: 110, borderRadius: 18, border: `4px ${val ? 'solid' : 'dashed'} ${val ? C.green : C.muted}`, background: val ? C.greenSoft : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mono size={48} color={C.green}>{val}</Mono></div>
          </Card>
        </Appear>
        <Out minH={150} size={34} items={[{t: 'Xin chào Lan', s: lan + 18}, {t: 'Xin chào Minh', s: minh + 18}]} />
      </Col>
    </Cols>
  );
};

/* 7. return */
export const S07: React.FC = () => {
  const {at, frame} = useScene();
  const call = at('Ta gọi hàm với giá');
  const calc = at('Hàm tính ra một trăm');
  const save = at('ta lưu được nó');
  const v = (s: number, t: string) => (frame >= s ? t : '?');
  const hl = lines(frame, [{s: at('Ta viết hàm calculate'), l: [0]}, {s: at('hàm nhân hai số'), l: [1]}, {s: at('Sau đó, lệnh return'), l: [2]}, {s: call, l: [4]}, {s: calc, l: [1, 2]}, {s: save, l: [4]}, {s: at('đối số thứ nhất đi'), l: [0, 4]}]);
  return (
    <Stage gap={36}>
      <Row gap={44} style={{alignItems: 'center'}}>
        <div style={{width: 1000}}><CodeView code={COST} hl={hl} size={40} title="coffee_shop.py" /></div>
        <div style={{width: 520}}><VarPanel title="Giá trị" vars={[['price', v(call + 10, '30000')], ['quantity', v(at('số lượng là bốn'), '4')], ['total', v(calc, '120000')], ['cost', v(save, '120000')]]} /></div>
      </Row>
      <Appear at={at('Nếu gọi mà đưa thiếu')}><Err>TypeError: calculate_cost() missing 1 required positional argument: 'quantity'</Err></Appear>
    </Stage>
  );
};

/* 8. In khác trả về */
export const S08: React.FC = () => {
  const {at, frame} = useScene();
  const left = at('Hàm bên trái');
  const none = at('nên thứ nhận về');
  const err = at('Đem None cộng');
  const right = at('Hàm bên phải');
  return (
    <Stage gap={30}>
      <Row gap={36}>
        <Col w={830} gap={20}>
          <Appear at={at('Lệnh in chỉ đưa')}><CodeView code={COST_PRINT} size={29} title="Chỉ in" bad={frame >= err} hl={lines(frame, [{s: left, l: [1]}, {s: none, l: [3]}, {s: err, l: [4]}, {s: right, l: []}])} /></Appear>
          <Appear at={none}><Mono size={34} color={C.amber}>cost = None</Mono></Appear>
          <Appear at={at('Python báo lỗi kiểu')}><Err size={26}>TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'</Err></Appear>
        </Col>
        <Col w={830} gap={20}>
          <Appear at={at('Lệnh return thì')}><CodeView code={COST_RETURN} size={29} title="Trả về" hl={lines(frame, [{s: right, l: [1]}, {s: at('nên cộng tiếp được'), l: [4]}])} /></Appear>
          <Appear at={right}><Mono size={34} color={C.green}>cost = 120000</Mono></Appear>
          <Appear at={at('ra một trăm hai mươi lăm')}><div style={{padding: '16px 24px', borderRadius: 16, background: C.greenSoft, border: `3px solid ${C.green}`}}><Mono size={34} color={C.green}>125000</Mono></div></Appear>
        </Col>
      </Row>
      <Appear at={at('Quy tắc chung')}><Chip size={34} color={C.sky} bg={C.skySoft}>Hàm tính toán: trả về. Việc in: để bên ngoài.</Chip></Appear>
    </Stage>
  );
};

/* 9. Nhiều lệnh return */
export const S09: React.FC = () => {
  const {at, frame} = useScene();
  const a = at('Gọi với một trăm hai');
  const ra = at('hàm trả về một trăm linh');
  const b = at('Gọi với tám mươi');
  const rb = at('Python bỏ qua dòng');
  const end = at('Các em ghi nhớ');
  const hl = lines(frame, [{s: at('Nếu tổng từ một trăm'), l: [1, 2]}, {s: at('Nếu không, hàm'), l: [3]}, {s: a, l: [1]}, {s: ra, l: [2]}, {s: b, l: [1]}, {s: rb, l: [3]}, {s: end, l: [2, 3]}]);
  return (
    <Stage gap={40}>
      <Row gap={44} style={{alignItems: 'center'}}>
        <div style={{width: 960}}><CodeView code={DISCOUNT} hl={hl} size={42} title="coffee_shop.py" /></div>
        <Col w={560}>
          <Call call="apply_discount(120000)" result="108000" s={a} r={ra} on={frame >= a && frame < b} />
          <Call call="apply_discount(80000)" result="80000" s={b} r={rb + 20} on={frame >= b && frame < end} />
        </Col>
      </Row>
      <Appear at={end}><Chip size={38}>Gặp return là hàm kết thúc ngay</Chip></Appear>
    </Stage>
  );
};

/* 10. Trả về hai giá trị */
export const S10: React.FC = () => {
  const {at, frame} = useScene();
  const m = at('Biến share nhận');
  const d = at('Biến remainder nhận');
  const hl = lines(frame, [{s: at('Python cho phép viết'), l: [3]}, {s: at('Ví dụ ba bạn'), l: [0]}, {s: at('Hàm split bill'), l: [1]}, {s: at('và phần còn dư'), l: [2]}, {s: at('Khi nhận kết quả'), l: [5]}, {s: at('Thứ tự nhận phải'), l: [3, 5]}]);
  return (
    <Stage gap={36}>
      <Row gap={44} style={{alignItems: 'center'}}>
        <div style={{width: 1000}}><CodeView code={SPLIT_BILL} hl={hl} size={34} title="coffee_shop.py" /></div>
        <Col w={520}>
          <Appear at={m}><Card active={frame >= m && frame < d}><Mono size={28} color={C.red}>share: phần mỗi người</Mono><Mono size={60} color={C.green}>33333</Mono></Card></Appear>
          <Appear at={d}><Card active={frame >= d}><Mono size={28} color={C.red}>remainder: phần còn dư</Mono><Mono size={60} color={C.green}>1</Mono></Card></Appear>
        </Col>
      </Row>
      <Appear at={at('Nếu viết ngược, chương')}><Warn>Viết ngược thứ tự: vẫn chạy, nhưng hai số bị đổi chỗ</Warn></Appear>
    </Stage>
  );
};

/* 11. Giá trị mặc định */
export const S11: React.FC = () => {
  const {at, frame} = useScene();
  const one = at('Khi gọi mà chỉ đưa');
  const two = at('Khi đưa đủ cả hai');
  const rule = at('Có một quy định');
  return (
    <Stage gap={36}>
      <Row gap={44} style={{alignItems: 'center'}}>
        <div style={{width: 1000}}><CodeView code={COST_DEFAULT} hl={lines(frame, [{s: at('ta đặt sẵn số lượng'), l: [0]}, {s: one, l: [3]}, {s: two, l: [4]}, {s: rule, l: [0]}])} size={37} title="coffee_shop.py" /></div>
        <Col w={560}>
          <Call call="calculate_cost(30000)" result="30000" s={one} r={at('hàm tự hiểu số lượng')} on={frame >= one && frame < two} />
          <Call call="calculate_cost(30000, 4)" result="120000" s={two} r={at('giá trị ta đưa vào')} on={frame >= two && frame < rule} />
        </Col>
      </Row>
      <Appear at={at('Nếu viết ngược lại')}><Err size={30}>SyntaxError: def calculate_cost(quantity=1, price):</Err></Appear>
    </Stage>
  );
};

/* 12. Đối số theo tên */
export const S12: React.FC = () => {
  const {at, frame} = useScene();
  const pos = at('Nếu chỉ dựa vào');
  const name = at('Thay vào đó');
  return (
    <Stage gap={34}>
      <div style={{width: 1240}}><CodeView code={MAKE_DRINK} size={38} hl={lines(frame, [{s: at('Hàm make drink'), l: [0]}, {s: pos, l: []}])} title="coffee_shop.py" /></div>
      <Row gap={30}>
        <Appear at={pos} style={{display: 'flex'}}><Card style={{width: 760}}><Kicker color={C.amber}>Theo vị trí</Kicker><Mono size={33}>make_drink("Trà đào", "vừa", 50)</Mono><Small size={30}>Phải ghi lại cả cỡ ly</Small></Card></Appear>
        <Appear at={name} style={{display: 'flex'}}><Card active style={{width: 760}}><Kicker color={C.green}>Theo tên</Kicker><Mono size={33}>make_drink("Trà đào", sugar=50)</Mono><Small size={30}>Đọc là hiểu 50 nghĩa là gì</Small></Card></Appear>
      </Row>
      <Row gap={26} style={{alignItems: 'center'}}>
        <Appear at={at('Cách này gọi là')}><Card style={{padding: '14px 28px'}}><Mono size={36} color={C.green}>Trà đào vừa 50</Mono></Card></Appear>
        <Appear at={at('đối số theo vị trí viết')}><Chip size={32} color={C.sky} bg={C.skySoft}>Theo vị trí viết trước, theo tên viết sau</Chip></Appear>
      </Row>
    </Stage>
  );
};

/* 13. Số lượng đối số tùy ý */
export const S13: React.FC = () => {
  const {at, frame} = useScene();
  const two = at('Gọi với hai món');
  const three = at('Gọi với ba món');
  const Box: React.FC<{vals: string[]; s: number; r: number; total: string; on: boolean}> = ({vals, s, r, total, on}) => (
    <Appear at={s}>
      <Card active={on} style={{padding: '22px 28px'}}>
        <Mono size={27}>add_prices({vals.join(', ')})</Mono>
        <div style={{display: 'flex', gap: 12, margin: '14px 0'}}>{vals.map((v) => <div key={v} style={{padding: '8px 16px', borderRadius: 12, border: `3px solid ${C.redLine}`, background: C.redSoft, fontFamily: MONO, fontSize: 30, fontWeight: 700}}>{v}</div>)}</div>
        <Appear at={r} dy={8}><Mono size={44} color={C.green}>{total}</Mono></Appear>
      </Card>
    </Appear>
  );
  return (
    <Cols>
      <Col w={900}>
        <CodeView code={ADD_PRICES} size={40} hl={lines(frame, [{s: at('Ta đặt một dấu sao'), l: [0]}, {s: at('ta dùng vòng lặp'), l: [2, 3]}, {s: two, l: [4]}])} title="coffee_shop.py" />
        <Appear at={at('gom tất cả vào')}><Chip size={34}>*prices: gom mọi đối số vào một bộ</Chip></Appear>
      </Col>
      <Col w={680}>
        <Box vals={['30000', '45000']} s={two} r={at('tổng là bảy mươi lăm')} total="75000" on={frame >= two && frame < three} />
        <Box vals={['30000', '45000', '25000']} s={three} r={at('tổng là một trăm nghìn')} total="100000" on={frame >= three} />
      </Col>
    </Cols>
  );
};

/* 14. Biến cục bộ */
export const S14: React.FC = () => {
  const {at, frame} = useScene();
  const zone = at('hàm có một vùng riêng');
  const gone = at('Khi hàm chạy xong');
  const fade = 1 - 0.78 * ease(frame, gone, 30);
  return (
    <Cols>
      <Col w={960}>
        <CodeView code={LOCAL_SCOPE} size={36} bad={frame >= at('Python báo rằng tên')} hl={lines(frame, [{s: at('Biến total được tạo'), l: [1]}, {s: zone, l: [4]}, {s: at('Nếu in biến total'), l: [5]}, {s: at('Muốn đưa giá trị'), l: [2]}])} title="coffee_shop.py" />
        <Appear at={at('Python báo rằng tên')}><Err size={30}>NameError: name 'total' is not defined</Err></Appear>
      </Col>
      <Col w={660}>
        <Appear at={zone}>
          <div style={{border: `4px dashed ${C.red}`, borderRadius: 24, padding: 28, opacity: fade}}>
            <Kicker>Vùng riêng của hàm</Kicker>
            <VarPanel title="Biến cục bộ" vars={[['price', '30000'], ['quantity', '4'], ['total', '120000']]} />
          </div>
        </Appear>
        <Appear at={gone}><Warn>Hàm chạy xong: vùng này mất đi</Warn></Appear>
        <Appear at={at('Muốn đưa giá trị')}><Good>Đưa ra ngoài bằng return</Good></Appear>
      </Col>
    </Cols>
  );
};

/* 15. Sửa biến bên ngoài */
export const S15: React.FC = () => {
  const {at, frame} = useScene();
  const err = at('nhưng chạy là báo lỗi');
  return (
    <div style={{height: 620}}>
      <Swap
        at={at('Cách sửa rõ ràng')}
        a={
          <Stage gap={30}>
            <div style={{width: 1160}}><CodeView code={REVENUE_BAD} size={31} bad={frame >= err} hl={lines(frame, [{s: at('Chị Mai có biến'), l: [0]}, {s: at('Hàm record sale'), l: [2, 3]}, {s: err, l: [5]}, {s: at('trong hàm có phép gán'), l: [3]}])} title="Bản sai" /></div>
            <Appear at={err}><Err size={28}>UnboundLocalError: cannot access local variable 'revenue'<br />where it is not associated with a value</Err></Appear>
            <Appear at={at('nên Python coi đó')}><Warn>Có phép gán trong hàm: Python coi là biến cục bộ</Warn></Appear>
          </Stage>
        }
        b={
          <Stage gap={36}>
            <div style={{width: 1240}}><CodeView code={REVENUE_GOOD} size={40} hl={lines(frame, [{s: at('đưa revenue vào'), l: [2]}, {s: at('rồi trả về giá trị'), l: [3]}, {s: at('Khi đó, hàm nhận'), l: [5]}])} title="Bản đúng" /></div>
            <Appear at={at('Khi đó, hàm nhận')}><Good size={36}>revenue = 30000: nhận gì, trả gì đều thấy ở lời gọi</Good></Appear>
          </Stage>
        }
      />
    </div>
  );
};

const Basket: React.FC<{who: string; items: string; s: number; bad?: boolean}> = ({who, items, s, bad}) => (
  <Appear at={s}><Card style={{padding: '22px 28px', borderColor: bad ? C.red : C.green, background: bad ? C.redSoft : C.greenSoft}}><Mono size={26} color={bad ? C.red : C.green}>{who}</Mono><Mono size={33} color={bad ? C.red : C.ink}>{items}</Mono></Card></Appear>
);

/* 16. Danh sách mặc định */
export const S16: React.FC = () => {
  const {at, frame} = useScene();
  const fix = at('Cách sửa là đặt');
  const second = at('nhưng giỏ lại có');
  return (
    <div style={{height: 620}}>
      <Swap
        at={fix}
        a={
          <Stage gap={36}>
            <Row gap={44} style={{alignItems: 'center'}}>
              <div style={{width: 900}}><CodeView code={CART_BAD} size={42} bad={frame >= second} hl={lines(frame, [{s: at('Hàm add item'), l: [0]}, {s: at('Khách thứ nhất gọi'), l: [1]}, {s: at('Nguyên nhân là'), l: [0]}])} title="Bản sai" /></div>
              <Col w={660}>
                <Basket who='add_item("Trà đào")' items="['Trà đào']" s={at('giỏ có một món')} />
                <Basket who='add_item("Cà phê")' items="['Trà đào', 'Cà phê']" s={second} bad />
              </Col>
            </Row>
            <Appear at={at('danh sách mặc định chỉ được')}><Chip size={36}>Danh sách mặc định chỉ được tạo một lần, mọi lời gọi dùng chung</Chip></Appear>
          </Stage>
        }
        b={
          <Cols>
            <div style={{width: 900}}><CodeView code={CART_GOOD} size={42} hl={lines(frame, [{s: fix, l: [0]}, {s: at('rồi tạo danh sách mới'), l: [1, 2]}])} title="Bản đúng" /></div>
            <Col w={660}>
              <Basket who='add_item("Trà đào")' items="['Trà đào']" s={at('rồi tạo danh sách mới')} />
              <Basket who='add_item("Cà phê")' items="['Cà phê']" s={at('rồi tạo danh sách mới') + 14} />
            </Col>
          </Cols>
        }
      />
    </div>
  );
};

/* 17. Ghép các hàm nhỏ */
export const S17: React.FC = () => {
  const {at, frame} = useScene();
  const a = at('Hàm calculate total');
  const b = at('Hàm apply discount nhận');
  const c = at('Hàm print bill');
  const one = at('Mỗi hàm chỉ làm');
  const change = at('Và khi chị Mai');
  return (
    <Cols gap={36}>
      <Col w={780} gap={22}>
        <Appear at={a}><CodeView code={TOTAL} size={26} title="1. Tính tổng" hl={frame >= a && frame < b ? [2, 3] : []} /></Appear>
        <Appear at={b}><CodeView code={DISCOUNT} size={26} title="2. Giảm giá" hl={frame >= change ? [2] : frame >= b && frame < c ? [1, 2] : []} /></Appear>
      </Col>
      <Col w={860} gap={28}>
        <Appear at={c}><CodeView code={PRINT_BILL} size={31} title="3. In hóa đơn" hl={frame >= c && frame < one ? [1, 2] : []} /></Appear>
        <Appear at={one}><Chip size={34} color={C.sky} bg={C.skySoft}>Mỗi hàm một việc, đọc tên là hiểu</Chip></Appear>
        <Appear at={change}><Good>Đổi mức giảm: sửa đúng một dòng</Good></Appear>
        <Appear at={at('Chia nhỏ như vậy')}><Warn>Hai người cùng làm: thống nhất đầu vào, đầu ra</Warn></Appear>
      </Col>
    </Cols>
  );
};

/* 18. Chạy thử từng bước */
export const S18: React.FC = () => {
  const {at, frame} = useScene();
  const t = at('hàm trả về một trăm linh');
  const g = at('Giá trị này đi thẳng');
  const p = at('Sau cùng, màn hình');
  const s = [at('Hàm print bill gọi'), g, p];
  const on = active(frame, s);
  const Station: React.FC<{i: number; name: string; value: string; r: number; note: string}> = ({i, name, value, r, note}) => (
    <Appear at={s[i]} style={{display: 'flex'}}><Card active={on === i} style={{width: 490, minHeight: 236}}><Mono size={36}>{name}</Mono><Small size={28}>{note}</Small><Appear at={r} dy={10}><Mono size={56} color={C.green}>{value}</Mono></Appear></Card></Appear>
  );
  return (
    <Stage gap={34}>
      <Appear at={at('Bàn này gọi hai ly')}><Card style={{padding: '20px 32px'}}><Mono size={36}>print_bill("Bàn 1", [(30000, 2), (45000, 1)])</Mono></Card></Appear>
      <Row gap={20}>
        <Station i={0} name="calculate_total" note="60000 + 45000" value="105000" r={t} />
        <Appear at={g} style={{display: 'flex'}}><Arrow /></Appear>
        <Station i={1} name="apply_discount" note="105000 * 90 // 100" value="94500" r={at('kết quả còn chín mươi')} />
        <Appear at={p} style={{display: 'flex'}}><Arrow /></Appear>
        <Station i={2} name="print" note="Màn hình hiện" value="Bàn 1 94500" r={p + 10} />
      </Row>
      <Appear at={at('trạm nào cũng kiểm tra')}><Good size={36}>Hàm nào cũng kiểm tra riêng được</Good></Appear>
    </Stage>
  );
};

/* 19. Kiểm tra hàm */
export const S19: React.FC = () => {
  const {at, frame} = useScene();
  const rows: {v: string; e: string; k: string; s: number}[] = [
    {v: '80000', e: '80000', k: 'Dưới mốc', s: at('Tám mươi nghìn phải')},
    {v: '100000', e: '90000', k: 'Đúng bằng mốc', s: at('Đúng một trăm nghìn')},
    {v: '120000', e: '108000', k: 'Trên mốc', s: at('Một trăm hai mươi nghìn phải')},
  ];
  const on = active(frame, rows.map((r) => r.s));
  const edge = at('Giá trị đúng bằng mốc');
  const cell = (w: number): React.CSSProperties => ({width: w, padding: '18px 26px', boxSizing: 'border-box'});
  return (
    <Stage gap={32}>
      <Row gap={40} style={{alignItems: 'center'}}>
        <Appear at={at('ta chọn ba giá trị')}>
          <div style={{borderRadius: 18, overflow: 'hidden', border: `2px solid ${C.line}`, background: '#fff', fontSize: 32, fontWeight: 600}}>
            <div style={{display: 'flex', background: C.codeHead, color: '#fff', fontFamily: HEAD}}><div style={cell(310)}>Trường hợp</div><div style={cell(190)}>Đưa vào</div><div style={cell(190)}>Phải ra</div></div>
            {rows.map((r, i) => (
              <div key={r.v} style={{display: 'flex', borderTop: `2px solid ${C.line}`, background: (frame >= edge ? i === 1 : i === on) ? C.amberSoft : '#fff'}}>
                <div style={cell(310)}>{r.k}</div><div style={{...cell(190), fontFamily: MONO}}>{r.v}</div><div style={{...cell(190), fontFamily: MONO, color: C.green, opacity: ease(frame, r.s)}}>{r.e}</div>
              </div>
            ))}
          </div>
        </Appear>
        <Appear at={at('Lệnh assert sẽ')}><div style={{width: 940}}><CodeView code={TESTS} size={33} hl={frame >= edge ? [1] : []} title="test_discount.py" /></div></Appear>
      </Row>
      <Appear at={at('Nếu ta viết nhầm')}><Err size={32}>Viết nhầm total &gt; 100000 thì apply_discount(100000) ra 100000</Err></Appear>
      <Appear at={at('Mỗi khi sửa hàm')}><Good>Sửa hàm xong: chạy lại cả ba phép thử</Good></Appear>
    </Stage>
  );
};

/* 20. Thế nào là hàm tốt */
export const S20: React.FC = () => {
  const {at, frame} = useScene();
  const items: {t: string; d: string; s: number; l: number[]}[] = [
    {t: 'Tên nói rõ việc', d: 'Bắt đầu bằng động từ', s: at('Thứ nhất, tên hàm'), l: [0]},
    {t: 'Một hàm, một việc', d: 'Đọc trong một màn hình', s: at('Thứ hai, mỗi hàm'), l: [2, 3, 4]},
    {t: 'Vào tham số, ra return', d: 'Không âm thầm sửa biến ngoài', s: at('Thứ ba, hàm nhận'), l: [0, 3, 4]},
    {t: 'Có dòng mô tả', d: 'Nhận gì, trả về gì', s: at('Thứ tư, ngay dưới'), l: [1]},
  ];
  const on = active(frame, items.map((i) => i.s));
  return (
    <Cols gap={36}>
      <Col w={640} gap={18}>
        {items.map((it, i) => <Appear key={it.t} at={it.s}><Card active={i === on} style={{padding: '18px 28px', display: 'flex', alignItems: 'center', gap: 24}}><Mono size={46} color={C.red}>{i + 1}</Mono><div><Big size={34}>{it.t}</Big><div style={{fontSize: 27, color: C.text, marginTop: 4}}>{it.d}</div></div></Card></Appear>)}
      </Col>
      <Col w={1040}>
        <CodeView code={DOCSTRING} size={27} hl={on < 0 ? [] : items[on].l} title="coffee_shop.py" />
        <Appear at={at('Khi nhờ AI viết')}><Chip size={34} color={C.sky} bg={C.skySoft}>Dùng bốn điểm này để đánh giá mã AI viết</Chip></Appear>
      </Col>
    </Cols>
  );
};

/* 21. Tự luyện */
export const S21: React.FC = () => {
  const {at, frame} = useScene();
  const sol = at('Còn đây là lời giải');
  return (
    <div style={{height: 620}}>
      <Swap
        at={sol}
        a={
          <Stage gap={30}>
            <Appear at={at('Chị Mai muốn tính')}><Big size={50}>Viết hàm tính phí giao hàng</Big></Appear>
            <Row gap={30}>
              <Appear at={at('Đơn từ hai trăm nghìn')}><Card style={{width: 660}}><Kicker color={C.green}>Từ 200.000 đồng</Kicker><Big size={46}>Miễn phí</Big></Card></Appear>
              <Appear at={at('đơn nhỏ hơn thì')}><Card style={{width: 660}}><Kicker>Nhỏ hơn 200.000 đồng</Kicker><Big size={46}>20.000 đồng</Big></Card></Appear>
            </Row>
            <Appear at={at('Các em viết hàm calculate')}><Card style={{width: 1350, padding: '22px 32px'}}><Mono size={38}>calculate_delivery_fee(total)</Mono><Small size={30}>Nhận tổng tiền, trả về phí. Viết ba phép thử, có một phép đúng bằng mốc 200000.</Small></Card></Appear>
            <Appear at={at('các em tạm dừng video')}><Warn size={38}>Tạm dừng video và tự viết</Warn></Appear>
          </Stage>
        }
        b={
          <Stage gap={34}>
            <div style={{width: 1100}}><CodeView code={DELIVERY_FEE} size={34} hl={lines(frame, [{s: at('Hàm chỉ gồm một'), l: [1]}, {s: at('và hai lệnh return'), l: [2, 3]}, {s: at('Nếu lời giải của'), l: [5, 6, 7]}])} title="Lời giải" /></div>
            <Appear at={at('Nếu lời giải của')}><Good size={36}>Viết khác mà đúng cả ba phép thử: vẫn đạt</Good></Appear>
          </Stage>
        }
      />
    </div>
  );
};

/* 22. Tổng kết */
export const S22: React.FC = () => {
  const {at} = useScene();
  const items: {t: string; s: number}[] = [
    {t: 'Hàm là khối lệnh có tên: viết một lần, gọi nhiều lần', s: at('Một, hàm là khối')},
    {t: 'Vào qua tham số, ra bằng return', s: at('Hai, dữ liệu đi vào')},
    {t: 'Biến trong hàm chỉ dùng trong hàm; không lấy danh sách làm mặc định', s: at('Ba, biến tạo trong')},
    {t: 'Chia thành hàm nhỏ, thử cả giá trị đúng bằng mốc', s: at('Bốn, chia bài toán')},
  ];
  return (
    <div style={{width: 1400}}>
      <div style={{fontFamily: HEAD, fontSize: 72, fontWeight: 700, letterSpacing: '-0.04em', marginBottom: 32}}>Bốn ý cần nhớ</div>
      {items.map((it, i) => (
        <Appear key={it.t} at={it.s} style={{marginBottom: 20}}><Card style={{padding: '22px 32px', display: 'flex', alignItems: 'center', gap: 28}}><Mono size={48} color={C.red}>{i + 1}</Mono><Big size={36}>{it.t}</Big></Card></Appear>
      ))}
    </div>
  );
};

export const SECTION_LABELS = ['Mở đầu', 'Bài toán', 'Khái niệm', 'Viết và gọi hàm', 'Viết và gọi hàm', 'Dữ liệu vào', 'Kết quả ra', 'Kết quả ra', 'Kết quả ra', 'Kết quả ra', 'Dữ liệu vào', 'Dữ liệu vào', 'Dữ liệu vào', 'Phạm vi biến', 'Lỗi thường gặp', 'Lỗi thường gặp', 'Chương trình nhỏ', 'Chương trình nhỏ', 'Chương trình nhỏ', 'Đánh giá', 'Luyện tập', 'Tổng kết'];
export const SCENE_COMPONENTS = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22];
export const PLAIN = new Set([0, 21]);
export const FULL = new Set<number>();
