"""S09 kiểm tra đầu giờ 2: nhận trả sách và tính phạt. Đổi thẻ SV-0733 sang Locked, sửa Padding/Gap khung tóm tắt, số tiền 24 Bold, điền số."""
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
const sec = H.section(page, "KT02", 0, 1000, 1900, 900);
H.label(sec, "KT02. Nhận trả sách và tính tiền phạt (Smart Library)", 40, 30);
const bg = [pill("Tone=Ok", "#DCFCE7", "#065F46", "Đủ điều kiện mượn"), pill("Tone=Lock", "#FEE2E2", "#991B1B", "Bị khóa mượn")]; setOf(sec, bg, "Badge/StudentStatus", 1480, 100);
const bb = [btnc("State=Primary", "#047857", "#FFFFFF", "Mượn thêm"), btnc("State=Disabled", "#E2E8F0", "#94A3B8", "Mượn thêm")]; setOf(sec, bb, "Button/BorrowMore", 1480, 240);
function stu(st) { const c = figma.createComponent(); c.name = "Status=" + st; c.fills = H.fill("#FFFFFF"); c.strokes = H.fill(st === "Locked" ? "#DC2626" : "#E2E8F0"); c.strokeWeight = 1; c.cornerRadius = 12;
  c.layoutMode = "VERTICAL"; c.itemSpacing = 8; c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 16; c.resize(340, 100); c.primaryAxisSizingMode = "AUTO"; c.counterAxisSizingMode = "FIXED";
  H.add(c, H.txt("SV-2026-0891 · Lê Hoàng Long", 16, "Semi Bold", "#0F172A", "Text/Student"), ["FILL", null]);
  const b = bg[st === "Locked" ? 1 : 0].createInstance(); b.name = "Badge/Status"; c.appendChild(b);
  H.add(c, H.txt("Đang mượn: 1/3 quyển", 14, "Regular", "#334155", "Text/Borrowing"), ["FILL", null]); H.add(c, H.txt("Nợ phạt: 0 VNĐ", 14, "Regular", "#334155", "Text/Fine"), ["FILL", null]);
  if (st === "Locked") H.add(c, H.txt("Lý do khóa: còn nợ phạt chưa thanh toán. Thu đủ tiền phạt để mở khóa.", 12, "Regular", "#991B1B", "Text/LockReason"), ["FILL", null]);
  const n = bb[st === "Locked" ? 1 : 0].createInstance(); n.name = "Button/BorrowMore"; c.appendChild(n); return c; }
const cs = [stu("Eligible"), stu("Locked")]; setOf(sec, cs, "Card/Student", 1060, 100);
const S = H.frame("Screen/ReturnDesk", {fill: "#F8FAFC", stroke: "#E2E8F0", layout: "VERTICAL", gap: 24, pad: 32}); S.resize(960, 100); S.counterAxisSizingMode = "FIXED"; S.primaryAxisSizingMode = "AUTO"; sec.appendChild(S); S.x = 40; S.y = 100;
H.add(S, H.txt("Quầy nhận trả sách", 28, "Semi Bold", "#0F172A", "Text/H1 KT02"), ["FILL", null]);
const row = H.frame("Row/Students", {layout: "HORIZONTAL", gap: 24}); H.add(S, row, ["FILL", "HUG"]);
const i1 = cs[0].createInstance(); i1.name = "Student 0891"; row.appendChild(i1);
const i2 = cs[0].createInstance(); i2.name = "Student 0733"; row.appendChild(i2);
i2.findOne(n => n.name === "Text/Student").characters = "SV-2026-0733 · Trần Quốc Bảo"; i2.findOne(n => n.name === "Text/Fine").characters = "Nợ phạt: 15.000 VNĐ";
const M = H.frame("Modal/ReturnConfirm", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 16, pad: 24}); H.add(S, M, ["FIXED", "HUG"]); M.resize(480, M.height);
H.add(M, H.txt("Xác nhận nhận trả sách", 20, "Semi Bold", "#0F172A", "Text/ModalTitle KT02"), ["FILL", null]);
H.add(M, H.txt("Cấu trúc Dữ liệu và Giải thuật (1 quyển)", 14, "Regular", "#334155", "Text/Book"), ["FILL", null]);
const sm = H.frame("Summary/OverdueFine", {fill: "#FEF3C7", radius: 8, layout: "VERTICAL", gap: 6, pad: 12}); H.add(M, sm, ["FILL", "HUG"]);
[["Text/BorrowDate", "Ngày mượn: 01/03/2026"], ["Text/DueDate", "Hạn trả: 15/03/2026"], ["Text/ReturnDate", "Ngày trả thực tế: 20/03/2026"], ["Text/LateDays", "Số ngày trễ: ... ngày"]].forEach(([n, t]) => H.add(sm, H.txt(t, 14, "Regular", "#92400E", n), ["FILL", null]));
H.add(sm, H.txt("Tiền phạt: ... VNĐ", 14, "Regular", "#92400E", "Text/FineAmount"), ["FILL", null]);
H.add(M, H.txt("(câu thông báo) ...", 14, "Regular", "#0F172A", "Text/Notice"), ["FILL", null]);
const br = H.frame("Row/ModalButtons", {layout: "HORIZONTAL", gap: 16}); H.add(M, br, ["FILL", "HUG"]);
const p = H.frame("Button/CollectFine", {fill: "#047857", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [0, 16, 0, 16]}); H.add(br, p, ["FILL", "FIXED"]); p.resize(p.width, 44); H.add(p, H.txt("Xác nhận thu ... VNĐ và trả sách", 14, "Semi Bold", "#FFFFFF", "Text/CollectLabel"));
const c2 = H.frame("Button/Cancel KT02", {fill: "#FFFFFF", stroke: "#CBD5E1", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [0, 16, 0, 16]}); H.add(br, c2, ["FIXED", "FIXED"]); c2.resize(96, 44); H.add(c2, H.txt("Hủy", 14, "Semi Bold", "#0F172A", "Text cancel KT02"));
const N = H.frame("Note/KT02", {fill: "#FFFBEB", stroke: "#F59E0B", radius: 8, layout: "VERTICAL", gap: 8, pad: 16}); N.resize(400, 100); N.counterAxisSizingMode = "FIXED"; N.primaryAxisSizingMode = "AUTO"; sec.appendChild(N); N.x = 1480; N.y = 420;
H.add(N, H.txt("Ghi chú của bạn", 14, "Bold", "#92400E", "Text/NoteTitle KT02"), ["FILL", null]);
[["C", "C: ..."], ["R", "R: ..."], ["A", "A: ..."], ["F", "F: ..."], ["T", "T: ..."], ["Calc", "Phép tính tiền phạt: ..."], ["Contrast", "Tỷ lệ tương phản của số tiền trên nền khung: ..."], ["H1", "Heuristic #1 ở: ..."], ["H3", "Heuristic #3 ở: ..."]].forEach(([k, t]) => H.add(N, H.txt(t, 13, "Regular", "#0F172A", "Text/N2 " + k), ["FILL", null]));
return "ok";
"""

def font_size(bt, v):
    box = bt._box("""()=>{const e=[...document.querySelectorAll('input')].find(d=>(d.getAttribute('aria-label')||'').startsWith('Font size')&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x)-4,Math.round(b.y)-4,Math.round(b.x+b.width)+4,Math.round(b.y+b.height)+4];}""", None)
    bt.pg.mouse.dblclick(box[0] + 20, (box[1] + box[3]) / 2); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(str(v)); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(800)
    return box

def font_weight(bt, cur, new):
    b = bt._box("""(t)=>{const es=[...document.querySelectorAll('button,div,span')].filter(d=>d.textContent.trim()===t&&d.getBoundingClientRect().x>1600&&d.getBoundingClientRect().x<1790&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().y>500);if(!es.length)return null;const b=es[0].getBoundingClientRect();return [Math.round(b.x)-6,Math.round(b.y)-6,Math.round(b.x+80),Math.round(b.y+b.height)+6];}""", cur)
    return b

def pick_weight(bt, b, new):
    bt.click_box(b); bt.pg.wait_for_timeout(900)
    o = bt._box("""(t)=>{const e=[...document.querySelectorAll('[role=option],[role=menuitem],[role=menuitemcheckbox]')].find(d=>d.textContent.trim()===t&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x)+2,Math.round(b.y)+1,Math.round(b.x+b.width)-2,Math.round(b.y+b.height)-1];}""", new)
    return o

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    bt.key("Escape"); design_tab(bt)
    print("build", bt.build(BUILD))
    bt.focus("KT02", 0.6)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_file_mau.png", [bt.canvas_box("Student 0733"), bt.canvas_box("Summary/OverdueFine"), bt.canvas_box("Text/Notice"), bt.canvas_box("Note/KT02")], crop=CROP)
    # Bước 1
    set_variant(bt, "Student 0733", "Eligible", "Locked", "hinh2_buoc1_khoa.png")
    print("override", bt.js("['Text/Student','Text/Fine'].map(n=>H.find('Student 0733').findOne(x=>x.name===n).characters)"))
    # Bước 2: padding 16, gap 8
    bt.select("Summary/OverdueFine"); click_layer(bt, "Summary/OverdueFine")
    g = bt.type_into("Vertical gap between objects", 8); ph = bt.type_into("Horizontal padding", 16); pv = bt.type_into("Vertical padding", 16)
    bt.shot("hinh3_buoc2_padding_gap.png", [bt.layer_box("Summary/OverdueFine"), g, ph, pv])
    # Bước 3: số tiền 24 Bold
    bt.select("Text/FineAmount"); click_layer(bt, "Text/FineAmount")
    fs = font_size(bt, 24)
    wb = font_weight(bt, "Regular", "Bold")
    bt.shot("hinh4_buoc3_so_tien.png", [bt.layer_box("Text/FineAmount"), fs, wb])
    wo = pick_weight(bt, wb, "Bold"); bt.click_box(wo); bt.pg.wait_for_timeout(900)
    # Bước 4-5: số và ghi chú
    edit_canvas(bt, "H.find('Text/LateDays')", "Số ngày trễ: 5 ngày")
    edit_canvas(bt, "H.find('Text/FineAmount')", "Tiền phạt: 25.000 VNĐ")
    edit_canvas(bt, "H.find('Text/CollectLabel')", "Xác nhận thu 25.000 VNĐ và trả sách")
    edit_canvas(bt, "H.find('Text/Notice')", "Sách trả quá hạn 5 ngày. Tổng tiền phạt: 25.000 VNĐ.")
    edit_canvas(bt, "H.find('Text/N2 Calc')", "Phép tính tiền phạt: 20/03 - 15/03 = 5 ngày; 5 x 5.000 = 25.000 VNĐ")
    print("kiểm", bt.js("H.find('Student 0733').variantProperties.Status"), bt.js("(()=>{const s=H.find('Summary/OverdueFine');return [s.itemSpacing,s.paddingLeft,s.paddingTop,s.paddingRight,s.paddingBottom]})()"),
          bt.js("(()=>{const t=H.find('Text/FineAmount');return [t.fontSize,t.fontName.style,t.characters]})()"), bt.js("H.find('Text/CollectLabel').characters"))
    bt.build(BUILD)
    bt.close()
