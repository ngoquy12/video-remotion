"""S09 Mini project (bản cho SV yếu): dựng file mẫu Smart Library trên trang 'IT103 BT S09 MP'.
Khu MP1 User Flow, MP2 Design System + Component, MP3 sáu màn hình + Drawer + Modal, MP5 Báo cáo.
Chỗ lỗi/trống: 3 hình thoi + 6 nhãn nhánh; color/primary = #059669; bảng tương phản trống; Alert Critical trống số;
màn 1 huy hiệu Locked (đúng là Eligible); màn 2 thẻ sách cố định 260 + BK-ENG-305 Available; Drawer hạn trả trống;
màn 4 bốn huy hiệu đều Active; Modal trống số; màn 6 nút xác nhận chưa Disabled, banner trống; 3 layer tên mặc định."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

PAGE = "IT103 BT S09 MP"
BUILD = r"""
for (const col of await figma.variables.getLocalVariableCollectionsAsync()) if (col.name === "MP Library") col.remove();
const VC = figma.variables.createVariableCollection("MP Library"); VC.renameMode(VC.modes[0].modeId, "Value"); const MODE = VC.modes[0].modeId;
const V = {};
for (const [n, h] of [["color/primary", "#059669"], ["color/background", "#F8FAFC"], ["color/surface", "#FFFFFF"], ["color/danger", "#DC2626"], ["color/warning", "#D97706"], ["color/success", "#065F46"], ["color/text-main", "#0F172A"], ["color/text-muted", "#64748B"], ["color/border", "#E2E8F0"]]) {
  const v = figma.variables.createVariable(n, VC, "COLOR"); v.setValueForMode(MODE, H.C(h)); V[n] = v; }
const bind = (node, hex, vn, prop) => { const p = H.fill(hex)[0]; node[prop || "fills"] = [figma.variables.setBoundVariableForPaint(p, "color", V[vn])]; };
function setOf(sec, list, name, x, y, dir) { list.forEach(v => sec.appendChild(v)); const S = figma.combineAsVariants(list, sec); S.name = name; S.x = x; S.y = y; S.layoutMode = dir || "VERTICAL"; S.itemSpacing = 16; S.counterAxisSpacing = 16; if (dir === "HORIZONTAL") { S.layoutWrap = "WRAP"; S.resize(640, 100); S.primaryAxisSizingMode = "FIXED"; } else S.primaryAxisSizingMode = "AUTO"; S.counterAxisSizingMode = "AUTO"; S.paddingLeft = S.paddingRight = S.paddingTop = S.paddingBottom = 16; S.strokes = H.fill("#9747FF"); S.dashPattern = [6, 4]; return S; }
function pill(name, bg, fg, text) { const c = figma.createComponent(); c.name = name; c.fills = H.fill(bg); c.cornerRadius = 16; c.layoutMode = "HORIZONTAL"; c.paddingLeft = c.paddingRight = 8; c.paddingTop = c.paddingBottom = 4; c.primaryAxisSizingMode = "AUTO"; c.counterAxisSizingMode = "AUTO"; c.appendChild(H.txt(text, 12, "Semi Bold", fg, "Label")); return c; }
const T = (s, size, st, color, name) => H.txt(s, size, st, color, name);

/* ===== MP1 User Flow ===== */
{ const sec = H.section(page, "MP1", 0, 0, 2700, 900);
  H.label(sec, "MP1. User Flow mượn trả sách (bạn điền 3 hình thoi và 6 nhãn nhánh)", 40, 30);
  const box = (name, text, x, y, kind) => { const f = H.frame(name, {fill: kind === "oval" ? "#DCFCE7" : "#FFFFFF", stroke: "#0F172A", radius: kind === "oval" ? 40 : 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [8, 16, 8, 16]}); f.resize(220, 72); f.primaryAxisSizingMode = "FIXED"; f.counterAxisSizingMode = "FIXED"; sec.appendChild(f); f.x = x; f.y = y; const t = T(text, 14, "Medium", "#0F172A", "Text " + name); t.textAlignHorizontal = "CENTER"; H.add(f, t, ["FILL", null]); return f; };
  const dia = (name, x, y) => { const f = figma.createFrame(); f.name = name; f.fills = []; f.resize(200, 140); sec.appendChild(f); f.x = x; f.y = y; const p = figma.createPolygon(); p.pointCount = 4; p.resize(200, 140); p.fills = H.fill("#FEF3C7"); p.strokes = H.fill("#D97706"); p.strokeWeight = 2; p.name = "Shape"; f.appendChild(p); const t = T("?", 14, "Semi Bold", "#92400E", "Text/Question " + name.split("/")[1]); t.textAutoResize = "HEIGHT"; t.resize(120, 20); t.textAlignHorizontal = "CENTER"; f.appendChild(t); t.x = 40; t.y = 60; return f; };
  const arrow = async (x1, y1, x2, y2, label, lname) => { const v = figma.createVector(); v.name = "Arrow"; sec.appendChild(v); v.strokes = H.fill("#334155"); v.strokeWeight = 2;
    await v.setVectorNetworkAsync({vertices: [{x: 0, y: 0}, {x: x2 - x1, y: y2 - y1, strokeCap: "ARROW_LINES"}], segments: [{start: 0, end: 1}], regions: []}); v.x = Math.min(x1, x2); v.y = Math.min(y1, y2);
    if (label != null) { const t = T(label, 13, "Semi Bold", "#0F172A", lname); sec.appendChild(t); t.x = (x1 + x2) / 2 + 6; t.y = (y1 + y2) / 2 - 22; } };
  box("Flow/Start", "Bắt đầu", 40, 140, "oval"); box("Flow/Lookup", "Tra cứu mã sinh viên", 320, 140);
  dia("Decision/1", 600, 106); box("Flow/CollectFine", "Thu tiền phạt hoặc ghi nợ", 600, 420);
  box("Flow/PickBook", "Chọn sách, thêm vào giỏ", 880, 140); dia("Decision/2", 1160, 106); box("Flow/StopAdd", "Dừng thêm, gỡ bớt sách", 1160, 420);
  box("Flow/CreateSlip", "Tạo phiếu mượn (hạn trả = ngày mượn + 14)", 1440, 140); box("Flow/Receive", "Nhận trả sách", 1720, 140);
  dia("Decision/3", 2000, 106); box("Flow/CalcFine", "Tính phạt: số ngày trễ x 5.000 VNĐ", 2000, 420); box("Flow/End", "Kết thúc", 2400, 140, "oval");
  await arrow(260, 176, 320, 176); await arrow(540, 176, 600, 176);
  await arrow(700, 246, 700, 420, "...", "Label/D1 Down"); await arrow(800, 176, 880, 176, "...", "Label/D1 Right");
  await arrow(1100, 176, 1160, 176); await arrow(1260, 246, 1260, 420, "...", "Label/D2 Down"); await arrow(1360, 176, 1440, 176, "...", "Label/D2 Right");
  await arrow(1660, 176, 1720, 176); await arrow(1940, 176, 2000, 176);
  await arrow(2100, 246, 2100, 420, "...", "Label/D3 Down"); await arrow(2200, 176, 2400, 176, "...", "Label/D3 Right");
  await arrow(2220, 456, 2510, 212); const e2 = sec.findOne(n => n.name === "Flow/End"); }

/* ===== MP2 Design System + Component ===== */
const sec2 = H.section(page, "MP2", 0, 1000, 2700, 1500);
H.label(sec2, "MP2. Design System và Component (bạn sửa color/primary, điền bảng tương phản, khối cảnh báo)", 40, 30);
const sw = H.frame("Swatches/Colors", {fill: "#FFFFFF", stroke: "#E2E8F0", radius: 12, layout: "VERTICAL", gap: 8, pad: 24}); sw.resize(760, 100); sw.counterAxisSizingMode = "FIXED"; sw.primaryAxisSizingMode = "AUTO"; sec2.appendChild(sw); sw.x = 40; sw.y = 100;
H.add(sw, T("Bộ Variables MP Library (60-30-10: nền sáng, xanh than, màu nhấn)", 16, "Semi Bold", "#0F172A", "Text/SwTitle"), ["FILL", null]);
for (const n of Object.keys(V)) { const r = H.frame("Swatch " + n, {layout: "HORIZONTAL", align: "CENTER", gap: 16}); H.add(sw, r, ["FILL", "HUG"]); const c = figma.createRectangle(); c.resize(48, 32); c.cornerRadius = 6; bind(c, "#000000", n); c.strokes = H.fill("#E2E8F0"); c.name = "Chip"; r.appendChild(c); r.appendChild(T(n, 14, "Regular", "#0F172A", "Text/VarName")); }
const tc = H.frame("Table/Contrast", {fill: "#FFFFFF", stroke: "#E2E8F0", radius: 12, layout: "VERTICAL", gap: 8, pad: 24}); tc.resize(760, 100); tc.counterAxisSizingMode = "FIXED"; tc.primaryAxisSizingMode = "AUTO"; sec2.appendChild(tc); tc.x = 40; tc.y = 700;
H.add(tc, T("Bảng tương phản (tự tính, chữ thường cần từ 4,5:1)", 16, "Semi Bold", "#0F172A", "Text/TcTitle"), ["FILL", null]);
[["1", "Chữ trắng #FFFFFF trên color/primary (sau khi sửa)"], ["2", "Chữ #065F46 trên nền huy hiệu #DCFCE7"], ["3", "Chữ #991B1B trên nền huy hiệu #FEE2E2"], ["4", "Chữ trắng #FFFFFF trên #059669 (màu cũ, loại)"]].forEach(([k, t]) => H.add(tc, T(k + ". " + t + ": ...:1, kết luận: ...", 14, "Regular", "#334155", "Text/Contrast " + k), ["FILL", null]));
// Button
const BTN = [];
for (const h of ["Primary", "Secondary", "Danger"]) for (const s of ["Default", "Hover", "Disabled"]) {
  const c = figma.createComponent(); c.name = "Hierarchy=" + h + ", State=" + s; c.cornerRadius = 8; c.layoutMode = "HORIZONTAL"; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER"; c.itemSpacing = 8; c.paddingLeft = c.paddingRight = 16; c.resize(200, 44); c.primaryAxisSizingMode = "AUTO"; c.counterAxisSizingMode = "FIXED";
  let fg = "#FFFFFF";
  if (s === "Disabled") { c.fills = H.fill("#E2E8F0"); fg = "#94A3B8"; }
  else if (h === "Primary") { if (s === "Hover") c.fills = H.fill("#065F46"); else bind(c, "#059669", "color/primary"); }
  else if (h === "Danger") { if (s === "Hover") c.fills = H.fill("#B91C1C"); else bind(c, "#DC2626", "color/danger"); }
  else { c.fills = H.fill(s === "Hover" ? "#F0FDF4" : "#FFFFFF"); bind(c, "#059669", "color/primary", "strokes"); c.strokeWeight = 1; fg = "#047857"; }
  const ic = T("⊕", 14, "Bold", fg, "Icon/Left"); c.appendChild(ic); const lb = T("Nút", 14, "Semi Bold", fg, "Label"); c.appendChild(lb); BTN.push(c); }
const BS = setOf(sec2, BTN, "Button", 880, 100, "HORIZONTAL");
const kL = BS.addComponentProperty("LabelText", "TEXT", "Nút"); const kI = BS.addComponentProperty("HasIconLeft", "BOOLEAN", false);
BTN.forEach(c => { c.findOne(n => n.name === "Label").componentPropertyReferences = {characters: kL}; c.findOne(n => n.name === "Icon/Left").componentPropertyReferences = {visible: kI}; });
const btn = (h, s, label, name) => { const i = BTN.find(c => c.name === "Hierarchy=" + h + ", State=" + s).createInstance(); i.setProperties({[kL]: label}); i.name = name; return i; };
// Badges
const SB = [pill("Status=Eligible", "#DCFCE7", "#065F46", "Đủ điều kiện mượn"), pill("Status=Max Limit", "#FEF3C7", "#92400E", "Đã đạt giới hạn"), pill("Status=Locked", "#FEE2E2", "#991B1B", "Bị khóa mượn")]; setOf(sec2, SB, "Badge/StudentStatus", 1600, 100);
const LB = [pill("Status=Active", "#DCFCE7", "#065F46", "Đang mượn"), pill("Status=DueSoon", "#FEF3C7", "#92400E", "Sắp hết hạn"), pill("Status=Overdue", "#FEE2E2", "#991B1B", "Quá hạn"), pill("Status=Returned", "#E2E8F0", "#334155", "Đã trả")]; setOf(sec2, LB, "Badge/BorrowStatus", 1900, 100);
const STK = [pill("Stock=In", "#DCFCE7", "#065F46", "Còn hàng"), pill("Stock=Out", "#FEE2E2", "#991B1B", "Hết sách")]; setOf(sec2, STK, "Badge/Stock MP", 2200, 100);
// Alert
const AL = ["Warning", "Critical"].map(t => { const c = figma.createComponent(); c.name = "Type=" + t; c.fills = H.fill(t === "Critical" ? "#FEE2E2" : "#FEF3C7"); c.strokes = H.fill(t === "Critical" ? "#DC2626" : "#D97706"); c.strokeLeftWeight = 4; c.strokeTopWeight = c.strokeRightWeight = c.strokeBottomWeight = 0; c.cornerRadius = 8;
  c.layoutMode = "VERTICAL"; c.itemSpacing = 8; c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 16; c.resize(480, 80); c.primaryAxisSizingMode = "AUTO"; c.counterAxisSizingMode = "FIXED";
  const fg = t === "Critical" ? "#991B1B" : "#92400E";
  H.add(c, T(t === "Critical" ? "Đã khóa mượn do nợ phạt" : "Sắp hết hạn trả", 14, "Bold", fg, "Text/AlertTitle"), ["FILL", null]);
  H.add(c, T(t === "Critical" ? "Sinh viên còn nợ phạt ... VNĐ (trễ ... ngày x 5.000 VNĐ). Hãy chọn Thu tiền phạt ngay để mở khóa quyền mượn." : "Còn 2 ngày đến hạn trả. Nhắc sinh viên trả đúng hạn để không bị phạt 5.000 VNĐ/quyển/ngày.", 14, "Regular", fg, "Text/AlertBody " + t), ["FILL", null]); return c; });
const AS = setOf(sec2, AL, "Alert/OverdueFine", 1600, 520);
// Card/Book
const CB = ["Available", "OutOfStock"].map(a => { const c = figma.createComponent(); c.name = "Availability=" + a; bind(c, "#FFFFFF", "color/surface"); c.strokes = H.fill("#E2E8F0"); c.strokeWeight = 1; c.cornerRadius = 12;
  c.layoutMode = "VERTICAL"; c.itemSpacing = 8; c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 16; c.resize(302, 100); c.primaryAxisSizingMode = "AUTO"; c.counterAxisSizingMode = "FIXED";
  const cv = H.frame("Cover", {fill: "#E2E8F0", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(c, cv, ["FILL", "FIXED"]); cv.resize(cv.width, 120); cv.appendChild(T("Bìa sách", 12, "Regular", "#64748B", "Text cover"));
  H.add(c, T("Tên sách", 16, "Medium", "#0F172A", "Text/BookTitle"), ["FILL", null]); H.add(c, T("Tác giả · Kệ", 14, "Regular", "#64748B", "Text/BookMeta"), ["FILL", null]);
  const b = STK[a === "Available" ? 0 : 1].createInstance(); b.name = "Badge/Stock"; c.appendChild(b);
  const n = btn("Primary", a === "Available" ? "Default" : "Disabled", "Thêm vào phiếu mượn", "Button/AddToSlip"); H.add(c, n, ["FILL", null]); return c; });
const CBS = setOf(sec2, CB, "Card/Book", 880, 760, "HORIZONTAL");

/* ===== MP3 Screens ===== */
const sec3 = H.section(page, "MP3", 0, 2600, 5300, 2200);
H.label(sec3, "MP3. Sáu màn hình 1440 x 900 (màn 3 mở Drawer, màn 5 là Modal mở trên màn 4)", 40, 30);
function screen(name, x, y, title, active) { const S = H.frame(name, {fill: "#F8FAFC", layout: "VERTICAL"}); S.resize(1440, 900); S.primaryAxisSizingMode = "FIXED"; S.counterAxisSizingMode = "FIXED"; S.clipsContent = true; sec3.appendChild(S); S.x = x; S.y = y;
  bind(S, "#F8FAFC", "color/background"); S.layoutGrids = [{pattern: "COLUMNS", alignment: "STRETCH", gutterSize: 24, count: 12, offset: 80, visible: false, color: {r: 1, g: 0, b: 0, a: 0.08}}];
  const nb = H.frame("Navbar/Main", {fill: "#0F172A", layout: "HORIZONTAL", align: "CENTER", gap: 32, pad: [0, 80, 0, 80]}); H.add(S, nb, ["FILL", "FIXED"]); nb.resize(1440, 64);
  nb.appendChild(T("Smart Library", 18, "Bold", "#FFFFFF", "Text/Logo")); for (const t of ["Tra cứu", "Danh mục sách", "Giỏ mượn", "Theo dõi mượn"]) nb.appendChild(T(t, 14, t === active ? "Bold" : "Regular", t === active ? "#FFFFFF" : "#94A3B8", "Nav " + t));
  const c = H.frame("Content", {layout: "VERTICAL", gap: 24, pad: [32, 80, 32, 80]}); H.add(S, c, ["FILL", "FILL"]); H.add(c, T(title, 28, "Semi Bold", "#0F172A", "Text/H1"), ["FILL", null]); return c; }
const sbadge = (st) => SB[["Eligible", "Max Limit", "Locked"].indexOf(st)].createInstance();
function profile(c, name, code, faculty, st, borrow, fine, nm) { const p = H.frame(nm || "Card/StudentProfile", {fill: "#FFFFFF", stroke: st === "Locked" ? "#DC2626" : "#E2E8F0", radius: 12, layout: "VERTICAL", gap: 8, pad: 16}); H.add(c, p, ["FIXED", "HUG"]); p.resize(616, p.height);
  H.add(p, T(code + " · " + name, 20, "Semi Bold", "#0F172A", "Text/StudentName"), ["FILL", null]); H.add(p, T("Khoa " + faculty, 14, "Regular", "#64748B", "Text/Faculty"), ["FILL", null]);
  const b = sbadge(st); b.name = "Badge/Status " + code; p.appendChild(b); H.add(p, T("Đang mượn: " + borrow + "/3 quyển", 14, "Regular", "#334155", "Text/BorrowCount"), ["FILL", null]); H.add(p, T("Nợ phạt: " + fine, 14, "Regular", "#334155", "Text/FineDue"), ["FILL", null]); return p; }
// Màn 1
{ const c = screen("Screen/1 Lookup", 40, 100, "Tra cứu sinh viên", "Tra cứu");
  const r = H.frame("Row/Search", {layout: "HORIZONTAL", gap: 16, align: "CENTER"}); H.add(c, r, ["FILL", "HUG"]);
  const ip = H.frame("Input/StudentCode", {fill: "#FFFFFF", stroke: "#CBD5E1", radius: 8, layout: "HORIZONTAL", align: "CENTER", pad: [0, 16, 0, 16]}); H.add(r, ip, ["FIXED", "FIXED"]); ip.resize(400, 48); ip.appendChild(T("SV-2026-0891", 16, "Regular", "#0F172A", "Text/Value"));
  r.appendChild(btn("Primary", "Default", "Tra cứu", "Button/Lookup"));
  const p = profile(c, "Lê Hoàng Long", "SV-2026-0891", "Công nghệ thông tin", "Locked", 1, "0 VNĐ"); p.name = "Frame 12";
  c.appendChild(btn("Primary", "Default", "Tiếp tục chọn sách", "Button/GoCatalog")); }
// Màn 2
{ const c = screen("Screen/2 Catalog", 1680, 100, "Danh mục sách", "Danh mục sách");
  const r = H.frame("Bar/SearchFilter", {layout: "HORIZONTAL", gap: 16, align: "CENTER"}); H.add(c, r, ["FILL", "HUG"]);
  const ip = H.frame("Input/Search", {fill: "#FFFFFF", stroke: "#CBD5E1", radius: 8, layout: "HORIZONTAL", align: "CENTER", pad: [0, 16, 0, 16]}); H.add(r, ip, ["FILL", "FIXED"]); ip.resize(ip.width, 48); ip.appendChild(T("Tìm theo tên sách hoặc mã sách", 14, "Regular", "#64748B", "Text/Placeholder"));
  const fl = H.frame("Select/Category", {fill: "#FFFFFF", stroke: "#CBD5E1", radius: 8, layout: "HORIZONTAL", align: "CENTER", pad: [0, 16, 0, 16]}); H.add(r, fl, ["FIXED", "FIXED"]); fl.resize(220, 48); fl.appendChild(T("Thể loại: Tất cả ▾", 14, "Regular", "#0F172A", "Text/Category"));
  r.appendChild(T("Giỏ: 1/3", 16, "Semi Bold", "#047857", "Text/CartCounter"));
  const g = H.frame("Grid/BookCatalog", {layout: "HORIZONTAL", gap: 24}); H.add(c, g, ["FILL", "HUG"]);
  for (const [code, title, au, shelf, n] of [["BK-CS-101", "Cấu trúc Dữ liệu và Giải thuật", "Nguyễn Văn A", "A2-04", 5], ["BK-LIT-204", "Văn học Việt Nam hiện đại", "Phạm Văn D", "B1-03", 3], ["BK-ECO-110", "Nhập môn Kinh tế học", "Trần Thị B", "C1-02", 2], ["BK-ENG-305", "Giáo trình Tiếng Anh B1", "Lê Văn C", "D3-01", 0]]) {
    const i = CB[0].createInstance(); i.name = "Book " + code; g.appendChild(i); i.layoutSizingHorizontal = "FIXED"; i.resize(260, i.height);
    i.findOne(x => x.name === "Text/BookTitle").characters = title; i.findOne(x => x.name === "Text/BookMeta").characters = au + " · Kệ " + shelf + " · Kho: " + n;
    if (n > 0) i.findOne(x => x.name === "Badge/Stock").findOne(x => x.name === "Label").characters = "Còn " + n + " quyển"; } }
// Màn 3 + Drawer
{ const c = screen("Screen/3 Cart", 3320, 100, "Giỏ mượn của SV-2026-0891", "Giỏ mượn");
  c.appendChild(T("Đang mượn 1 quyển + giỏ 1 quyển = 2/3", 16, "Semi Bold", "#047857", "Text/CartTotal"));
  const row = H.frame("Row/CartItem", {fill: "#FFFFFF", stroke: "#E2E8F0", radius: 12, layout: "HORIZONTAL", align: "CENTER", gap: 16, pad: 16}); H.add(c, row, ["FIXED", "HUG"]); row.resize(616, row.height);
  const tt = T("Cấu trúc Dữ liệu và Giải thuật · BK-CS-101", 14, "Regular", "#0F172A", "Text/CartBook"); row.appendChild(tt); tt.layoutGrow = 1; row.appendChild(T("🗑 Gỡ", 14, "Semi Bold", "#DC2626", "Button/RemoveItem"));
  c.appendChild(btn("Primary", "Default", "Xác nhận mượn sách", "Button/OpenCheckout"));
  const D = H.frame("Drawer/BorrowCheckout", {layout: "VERTICAL", gap: 16, pad: 24}); bind(D, "#FFFFFF", "color/surface"); D.resize(400, 900); D.primaryAxisSizingMode = "FIXED"; D.counterAxisSizingMode = "FIXED"; sec3.appendChild(D); D.x = 4800; D.y = 100;
  H.add(D, T("Xác nhận mượn sách", 20, "Semi Bold", "#0F172A", "Text/DrawerTitle"), ["FILL", null]); H.add(D, T("SV-2026-0891 · Lê Hoàng Long", 14, "Regular", "#334155", "Text/DrawerStudent"), ["FILL", null]);
  H.add(D, T("1 quyển: Cấu trúc Dữ liệu và Giải thuật (BK-CS-101)", 14, "Regular", "#334155", "Text/DrawerBook"), ["FILL", null]);
  H.add(D, T("Ngày mượn: 30/03/2026", 14, "Regular", "#334155", "Text/BorrowDate MP"), ["FILL", null]); H.add(D, T("Ngày hẹn trả: ...", 16, "Bold", "#0F172A", "Text/DueDate MP"), ["FILL", null]);
  const bn = btn("Primary", "Default", "Xác nhận mượn sách", "Button/ConfirmBorrow"); H.add(D, bn, ["FILL", null]); const cx = btn("Secondary", "Default", "Hủy", "Button/CancelDrawer"); H.add(D, cx, ["FILL", null]); }
// Màn 4
{ const c = screen("Screen/4 Loans", 40, 1100, "Theo dõi sách đang mượn", "Theo dõi mượn");
  const tb = H.frame("Frame 13", {fill: "#FFFFFF", stroke: "#E2E8F0", radius: 12, layout: "VERTICAL", pad: [8, 16, 8, 16]}); H.add(c, tb, ["FILL", "HUG"]);
  const head = H.frame("Row/Head MP", {layout: "HORIZONTAL", align: "CENTER", gap: 16}); H.add(tb, head, ["FILL", "FIXED"]); head.resize(head.width, 40);
  const cols = [["Tên sách", 420], ["Ngày hết hạn (?)", 200], ["Còn lại", 160], ["Trạng thái", 200], ["", 0]];
  cols.forEach(([t, w]) => { const n = T(t, 14, "Semi Bold", "#64748B", "Head " + (t || "action")); head.appendChild(n); if (w) { n.textAutoResize = "HEIGHT"; n.layoutSizingHorizontal = "FIXED"; n.resize(w, n.height); } else n.layoutSizingHorizontal = "FILL"; });
  [["1", "Nhập môn Kinh tế học", "18/04/2026", "Còn 5 ngày"], ["2", "Giáo trình Tiếng Anh B1", "15/04/2026", "Còn 2 ngày"], ["3", "Cấu trúc Dữ liệu và Giải thuật", "13/04/2026", "Còn 0 ngày"], ["4", "Văn học Việt Nam hiện đại (BR-20260301-0012)", "15/03/2026", "Trễ 5 ngày"]].forEach(([k, b, d, left]) => {
    const r = H.frame("Row/Loan " + k, {layout: "HORIZONTAL", align: "CENTER", gap: 16}); H.add(tb, r, ["FILL", "FIXED"]); r.resize(r.width, 56);
    [[b, 420], [d, 200], [left, 160]].forEach(([t, w], j) => { const n = T(t, 14, "Regular", "#0F172A", "Text/Loan" + j + " " + k); r.appendChild(n); n.textAutoResize = "HEIGHT"; n.layoutSizingHorizontal = "FIXED"; n.resize(w, n.height); });
    const bw = H.frame("Cell badge " + k, {layout: "HORIZONTAL", align: "CENTER"}); r.appendChild(bw); bw.resize(200, 24); bw.primaryAxisSizingMode = "FIXED"; bw.counterAxisSizingMode = "AUTO";
    const bg = LB[0].createInstance(); bg.name = "Badge Loan " + k; bw.appendChild(bg);
    const nb = btn("Secondary", "Default", "Nhận trả", "Button/Return " + k); r.appendChild(nb); });
  const tip = H.frame("Tooltip/DueDate", {fill: "#0F172A", radius: 8, layout: "HORIZONTAL", pad: [8, 12, 8, 12]}); H.add(c, tip, ["HUG", "HUG"]); tip.appendChild(T("(?) Hạn trả = ngày mượn + 14 ngày. Trả muộn phạt 5.000 VNĐ/quyển/ngày.", 12, "Regular", "#FFFFFF", "Text/Tooltip")); }
// Modal (màn 5)
{ const M = H.frame("Modal/ReturnConfirm", {layout: "VERTICAL", gap: 16, pad: 24, radius: 12}); bind(M, "#FFFFFF", "color/surface"); M.resize(480, 100); M.counterAxisSizingMode = "FIXED"; M.primaryAxisSizingMode = "AUTO"; sec3.appendChild(M); M.x = 3320; M.y = 1100;
  H.add(M, T("Nhận trả sách", 20, "Semi Bold", "#0F172A", "Text/ModalTitle MP"), ["FILL", null]);
  H.add(M, T("Phiếu BR-20260301-0012 · hạn trả 15/03/2026 · trả 20/03/2026", 14, "Regular", "#334155", "Text/ModalSlip"), ["FILL", null]);
  const w = AL[0].createInstance(); w.name = "Alert/Fine"; H.add(M, w, ["FILL", null]); w.findOne(n => n.name === "Text/AlertTitle").characters = "Trả muộn";
  w.findOne(n => n.name === "Text/AlertBody Warning").characters = "Sách trả quá hạn ... ngày. Tổng tiền phạt: ... VNĐ.";
  H.add(M, btn("Primary", "Default", "Thu tiền phạt ngay", "Button/CollectFine MP"), ["FILL", null]); H.add(M, btn("Secondary", "Default", "Ghi nhận nợ vào hồ sơ", "Button/RecordDebt"), ["FILL", null]); }
// Màn 6
{ const c = screen("Screen/6 Locked", 1680, 1100, "Hồ sơ sinh viên bị khóa", "Tra cứu");
  const a = AL[1].createInstance(); a.name = "Alert/LockBanner"; H.add(c, a, ["FILL", null]);
  profile(c, "Trần Quốc Bảo", "SV-2026-0733", "Ngôn ngữ Anh", "Locked", 1, "15.000 VNĐ", "Card/StudentLocked");
  const r = H.frame("Row/LockedActions", {layout: "HORIZONTAL", gap: 16, align: "CENTER"}); H.add(c, r, ["FILL", "HUG"]);
  r.appendChild(btn("Primary", "Default", "Xác nhận mượn sách", "Button/ConfirmLocked")); r.appendChild(btn("Danger", "Default", "Thu tiền phạt ngay", "Button/PayNow"));
  const tip = H.frame("Tooltip/Locked", {fill: "#0F172A", radius: 8, layout: "HORIZONTAL", pad: [8, 12, 8, 12]}); r.appendChild(tip); tip.appendChild(T("Sinh viên còn nợ phạt nên không mượn thêm được.", 12, "Regular", "#FFFFFF", "Text/TooltipLocked"));
  const cov = figma.createRectangle(); cov.name = "Rectangle 45"; cov.resize(1440, 4); cov.fills = H.fill("#DC2626"); c.parent.insertChild(1, cov); cov.layoutSizingHorizontal = "FILL"; }

/* ===== MP5 Report ===== */
const sec5 = H.section(page, "MP5", 0, 4900, 2700, 1300);
H.label(sec5, "MP5. Báo cáo (05_Report): nhật ký AI, 10 Heuristics, 4 câu trả lời", 40, 30);
const rep = (name, x, title, lines) => { const f = H.frame(name, {fill: "#FFFFFF", stroke: "#E2E8F0", radius: 12, layout: "VERTICAL", gap: 10, pad: 24}); f.resize(820, 100); f.counterAxisSizingMode = "FIXED"; f.primaryAxisSizingMode = "AUTO"; sec5.appendChild(f); f.x = x; f.y = 100;
  H.add(f, T(title, 18, "Semi Bold", "#0F172A", "Text/RepTitle " + name), ["FILL", null]); lines.forEach(([k, t]) => H.add(f, T(t, 14, "Regular", "#334155", k), ["FILL", null])); return f; };
rep("Report/AILog", 40, "Nhật ký AI (3 prompt C.R.A.F.T)", [1, 2, 3].flatMap(i => [["Text/AI" + i + " Prompt", "Prompt " + i + " (5 dòng C, R, A, F, T): ..."], ["Text/AI" + i + " Out", "AI trả về: ..."], ["Text/AI" + i + " Fix", "Bạn đã sửa: ..."]]));
rep("Report/Heuristics", 900, "Đối chiếu 10 Heuristics (vị trí cụ thể trên giao diện)", [
  ["Text/H1", "#1 Trạng thái hệ thống: bộ đếm giỏ \"x/3\" ở màn 2 và 3; huy hiệu còn/hết sách"], ["Text/H2", "#2 Khớp với thực tế: ..."], ["Text/H3", "#3 Quyền kiểm soát: nút Gỡ trong giỏ; nút Hủy trong Drawer"], ["Text/H4", "#4 Nhất quán: ..."],
  ["Text/H5", "#5 Phòng ngừa lỗi: nút Xác nhận mượn sách Disabled ở màn 6"], ["Text/H6", "#6 Nhận ra hơn nhớ lại: ..."], ["Text/H7", "#7 Linh hoạt, hiệu quả: ..."], ["Text/H8", "#8 Tối giản: ..."],
  ["Text/H9", "#9 Khắc phục lỗi: banner màn 6 nêu nguyên nhân và cách mở khóa"], ["Text/H10", "#10 Trợ giúp: Tooltip (?) ở cột Ngày hết hạn, màn 4"]]);
rep("Report/Answers", 1760, "4 câu trả lời", [["Text/Q1", "1. Bảng màu và cặp tương phản: ..."], ["Text/Q2", "2. Hai font và lý do: ..."], ["Text/Q3", "3. Variant hay Property cho Thẻ sách và Nút: ..."], ["Text/Q4", "4. Một gợi ý của AI bạn không dùng: ..."], ["Text/PresentLink", "Link Prototype (Present): ..."]]);
return "ok";
"""
