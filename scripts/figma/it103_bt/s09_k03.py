"""S09 kiểm tra đầu giờ 3: trang tìm kiếm và thống kê. 3 thẻ số liệu Fill container, thử 1280, huy hiệu quá hạn trong Variant HasData, chữ trạng thái rỗng, tổng nợ phạt."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_b04 import design_tab
from s06_proto import set_variant
from s06_b01 import edit_canvas
from s09_k01 import LIB

PAGE = "IT103 BT S09"
BUILD = LIB + r"""
const sec = H.section(page, "KT03", 0, 2000, 2400, 1100);
H.label(sec, "KT03. Trang tìm kiếm và thống kê sách mượn (Smart Library)", 40, 30);
const lb = [pill("Status=Active", "#DCFCE7", "#065F46", "Đang mượn"), pill("Status=Overdue", "#FEE2E2", "#991B1B", "Quá hạn - khóa mượn mới")]; setOf(sec, lb, "Badge/LoanStatus", 1560, 100);
function res(st) { const c = figma.createComponent(); c.name = "State=" + st; c.fills = H.fill("#FFFFFF"); c.strokes = H.fill("#E2E8F0"); c.strokeWeight = 1; c.cornerRadius = 12;
  c.layoutMode = st === "HasData" ? "HORIZONTAL" : "VERTICAL"; c.itemSpacing = 16; c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 16; c.counterAxisAlignItems = "CENTER"; c.resize(760, 80); c.primaryAxisSizingMode = st === "HasData" ? "FIXED" : "AUTO"; c.counterAxisSizingMode = st === "HasData" ? "AUTO" : "FIXED";
  if (st === "HasData") { const t = H.txt("Cấu trúc Dữ liệu và Giải thuật · SV-2026-0733 · Hạn trả 15/03/2026", 14, "Regular", "#0F172A", "Text/ResultRow"); c.appendChild(t); t.layoutGrow = 1; const b = lb[0].createInstance(); b.name = "Badge/Loan"; c.appendChild(b); }
  else { const ic = H.frame("Icon/EmptySearch", {fill: "#F1F5F9", radius: 24, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); ic.resize(48, 48); c.appendChild(ic); ic.appendChild(H.txt("?", 20, "Bold", "#64748B", "Text icon"));
    H.add(c, H.txt("(tiêu đề) ...", 16, "Semi Bold", "#0F172A", "Text/EmptyTitle")); H.add(c, H.txt("(gợi ý) ...", 14, "Regular", "#64748B", "Text/EmptyHint")); }
  return c; }
const rs = [res("HasData"), res("Empty")]; setOf(sec, rs, "List/SearchResults", 1560, 260);
const S = H.frame("Screen/SearchStats", {fill: "#F8FAFC", stroke: "#E2E8F0", layout: "VERTICAL", gap: 24, pad: [32, 80, 32, 80]}); S.resize(1440, 100); S.counterAxisSizingMode = "FIXED"; S.primaryAxisSizingMode = "AUTO"; sec.appendChild(S); S.x = 40; S.y = 100;
H.add(S, H.txt("Tìm kiếm lượt mượn", 28, "Semi Bold", "#0F172A", "Text/H1 KT03"), ["FILL", null]);
const bar = H.frame("Bar/SearchFilter", {fill: "#FFFFFF", stroke: "#E2E8F0", radius: 12, layout: "HORIZONTAL", align: "CENTER", gap: 16, pad: 16}); H.add(S, bar, ["FILL", "HUG"]);
const si = H.frame("Input/Search", {fill: "#FFFFFF", stroke: "#CBD5E1", radius: 8, layout: "HORIZONTAL", align: "CENTER", gap: 8, pad: [0, 16, 0, 16]}); H.add(bar, si, ["FILL", "FIXED"]); si.resize(si.width, 44); si.appendChild(H.txt("⌕", 18, "Bold", "#64748B", "Icon/Search")); si.appendChild(H.txt("Tìm theo mã sinh viên hoặc tên sách", 14, "Regular", "#64748B", "Text/Placeholder"));
const sl = H.frame("Select/Status", {fill: "#FFFFFF", stroke: "#CBD5E1", radius: 8, layout: "HORIZONTAL", align: "CENTER", pad: [0, 16, 0, 16]}); H.add(bar, sl, ["FIXED", "FIXED"]); sl.resize(200, 44); sl.appendChild(H.txt("Trạng thái: Tất cả ▾", 14, "Regular", "#0F172A", "Text/StatusValue"));
const cf = H.frame("Button/ClearFilter", {fill: "#FFFFFF", stroke: "#047857", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [0, 16, 0, 16]}); H.add(bar, cf, ["HUG", "FIXED"]); cf.resize(cf.width, 44); cf.appendChild(H.txt("Xóa bộ lọc", 14, "Semi Bold", "#047857", "Text clear"));
const kp = H.frame("Group/KpiCards", {layout: "HORIZONTAL", gap: 16}); H.add(S, kp, ["FILL", "HUG"]);
[["Borrowing", "#DBEAFE", "#1E40AF", "24 quyển", "Đang mượn"], ["Overdue", "#FFEDD5", "#9A3412", "3 lượt", "Lượt quá hạn"], ["Fine", "#FEE2E2", "#991B1B", "... VNĐ", "Nợ phạt"]].forEach(([k, bgc, fg, v, l]) => {
  const c = H.frame("Card/Kpi " + k, {fill: bgc, radius: 12, layout: "VERTICAL", gap: 8, pad: 16}); H.add(kp, c, ["FIXED", "HUG"]); c.resize(300, c.height);
  H.add(c, H.txt(v, 28, "Bold", fg, "Text/KpiValue " + k)); H.add(c, H.txt(l, 14, "Regular", fg, "Text/KpiLabel " + k)); });
H.add(S, H.txt("Có 3 lượt quá hạn, mỗi lượt 1 quyển: trễ 2 ngày, trễ 3 ngày, trễ 5 ngày. Phạt 5.000 VNĐ/quyển/ngày.", 14, "Regular", "#334155", "Text/KpiData"), ["FILL", null]);
const ri = rs[0].createInstance(); ri.name = "Results"; S.appendChild(ri);
const N = H.frame("Note/KT03", {fill: "#FFFBEB", stroke: "#F59E0B", radius: 8, layout: "VERTICAL", gap: 8, pad: 16}); N.resize(420, 100); N.counterAxisSizingMode = "FIXED"; N.primaryAxisSizingMode = "AUTO"; sec.appendChild(N); N.x = 1560; N.y = 620;
H.add(N, H.txt("Ghi chú của bạn", 14, "Bold", "#92400E", "Text/NoteTitle KT03"), ["FILL", null]);
[["C", "C: ..."], ["R", "R: ..."], ["A", "A: ..."], ["F", "F: ..."], ["T", "T: ..."], ["Calc", "Phép tính tổng nợ phạt: ..."], ["Contrast", "Tương phản 3 thẻ (Đang mượn / Quá hạn / Nợ phạt): ..."], ["H3", "Heuristic #3 ở: ..."], ["H9", "Heuristic #9 ở: ..."]].forEach(([k, t]) => H.add(N, H.txt(t, 13, "Regular", "#0F172A", "Text/N3 " + k), ["FILL", null]));
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    bt.key("Escape"); design_tab(bt)
    print("build", bt.build(BUILD))
    bt.focus("KT03", 0.45)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_file_mau.png", [bt.canvas_box("Group/KpiCards"), bt.canvas_box("Results"), bt.canvas_box("List/SearchResults"), bt.canvas_box("Note/KT03")], crop=CROP)
    # Bước 1: 3 thẻ Fill container
    for i, k in enumerate(["Borrowing", "Overdue", "Fine"]):
        bt.select("Card/Kpi " + k); click_layer(bt, "Card/Kpi " + k)
        w = bt.open_dropdown("Width"); opt = bt.menu_box("Fill container")
        if i == 0: bt.shot("hinh2_buoc1_fill.png", [bt.layer_box("Card/Kpi " + k), w, opt])
        bt.click_box(opt); bt.pg.wait_for_timeout(800)
    w1440 = bt.js("['Borrowing','Overdue','Fine'].map(k=>Math.round(H.find('Card/Kpi '+k).width))")
    # Bước 2: thử 1280
    bt.select("Screen/SearchStats"); click_layer(bt, "Screen/SearchStats"); bt.type_into("Width", 1280)
    bt.focus("Screen/SearchStats", 0.5); bt.select("Screen/SearchStats")
    bt.shot("hinh3_buoc2_1280.png", [bt.layer_box("Screen/SearchStats"), bt.panel_box("Width"), bt.canvas_box("Group/KpiCards")])
    w1280 = bt.js("['Borrowing','Overdue','Fine'].map(k=>Math.round(H.find('Card/Kpi '+k).width))")
    bt.select("Screen/SearchStats"); click_layer(bt, "Screen/SearchStats"); bt.type_into("Width", 1440)
    # Bước 3: huy hiệu quá hạn trong Variant HasData
    set_variant(bt, "Badge/Loan", "Active", "Overdue", "hinh4_buoc3_huy_hieu.png")
    # Bước 4-5: chữ
    edit_canvas(bt, "H.find('Text/EmptyTitle')", "Không tìm thấy lượt mượn")
    edit_canvas(bt, "H.find('Text/EmptyHint')", "Hãy kiểm tra lại mã sinh viên hoặc bấm Xóa bộ lọc để xem tất cả.")
    edit_canvas(bt, "H.find('Text/KpiValue Fine')", "50.000 VNĐ")
    edit_canvas(bt, "H.find('Text/N3 Calc')", "Phép tính tổng nợ phạt: (2 + 3 + 5) x 5.000 = 50.000 VNĐ")
    print("kiểm", "w1440", w1440, "w1280", w1280, bt.js("Math.round(H.find('Screen/SearchStats').width)"),
          bt.js("[H.find('Badge/Loan').variantProperties.Status, H.find('Results').findOne(n=>n.name==='Badge/Loan').variantProperties.Status]"),
          bt.js("['Text/EmptyTitle','Text/EmptyHint','Text/KpiValue Fine'].map(n=>H.find(n).characters)"))
    bt.build(BUILD)
    bt.close()
