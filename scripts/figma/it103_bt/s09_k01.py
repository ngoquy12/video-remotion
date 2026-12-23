"""S09 kiểm tra đầu giờ 1: thẻ sách Smart Library. Sửa chiều cao Hug cho 2 Variant, sửa Variant OutOfStock, viết 2 câu, nối Modal."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_b04 import design_tab
from s06_proto import add_interaction, overlay_opts, set_variant
from s06_b01 import edit_canvas

PAGE = "IT103 BT S09"
LIB = r"""
function setOf(sec, list, name, x, y) { list.forEach(v => sec.appendChild(v)); const S = figma.combineAsVariants(list, sec); S.name = name; S.x = x; S.y = y; S.layoutMode = "VERTICAL"; S.itemSpacing = 16; S.paddingLeft = S.paddingRight = S.paddingTop = S.paddingBottom = 16; S.primaryAxisSizingMode = "AUTO"; S.counterAxisSizingMode = "AUTO"; S.strokes = H.fill("#9747FF"); S.dashPattern = [6, 4]; return S; }
function pill(name, bg, fg, text) { const c = figma.createComponent(); c.name = name; c.fills = H.fill(bg); c.cornerRadius = 16; c.layoutMode = "HORIZONTAL"; c.paddingLeft = c.paddingRight = 8; c.paddingTop = c.paddingBottom = 4; c.primaryAxisSizingMode = "AUTO"; c.counterAxisSizingMode = "AUTO"; c.appendChild(H.txt(text, 12, "Semi Bold", fg, "Label")); return c; }
function btnc(name, bg, fg, text, w, stroke) { const c = figma.createComponent(); c.name = name; c.fills = H.fill(bg); if (stroke) { c.strokes = H.fill(stroke); c.strokeWeight = 1; } c.cornerRadius = 8; c.layoutMode = "HORIZONTAL"; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER"; c.paddingLeft = c.paddingRight = 16; c.resize(w || 200, 40); c.primaryAxisSizingMode = w ? "FIXED" : "AUTO"; c.counterAxisSizingMode = "FIXED"; c.appendChild(H.txt(text, 14, "Semi Bold", fg, "Label")); return c; }
"""
BUILD = LIB + r"""
const sec = H.section(page, "KT01", 0, 0, 1900, 900);
H.label(sec, "KT01. Thẻ sách và thông báo khóa mượn (Smart Library)", 40, 30);
const bs = [pill("Stock=In", "#DCFCE7", "#065F46", "Còn 5 quyển"), pill("Stock=Out", "#FEE2E2", "#991B1B", "Hết sách")]; setOf(sec, bs, "Badge/StockStatus", 1480, 100);
const bb = [btnc("State=Primary", "#047857", "#FFFFFF", "Thêm vào phiếu mượn", 288), btnc("State=Disabled", "#E2E8F0", "#94A3B8", "Thêm vào phiếu mượn", 288)]; setOf(sec, bb, "Button/BorrowAction", 1480, 260);
function card(av) { const c = figma.createComponent(); c.name = "Availability=" + av; c.fills = H.fill("#FFFFFF"); c.strokes = H.fill("#E2E8F0"); c.strokeWeight = 1; c.cornerRadius = 12; c.clipsContent = true;
  c.layoutMode = "VERTICAL"; c.itemSpacing = 8; c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 16; c.resize(320, 116); c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "FIXED";
  H.add(c, H.txt("Cấu trúc Dữ liệu và Giải thuật", 16, "Semi Bold", "#0F172A", "Text/Title"), ["FILL", null]); H.add(c, H.txt("Nguyễn Văn A", 14, "Regular", "#64748B", "Text/Author"), ["FILL", null]);
  const b = bs[0].createInstance(); b.name = "Badge/Stock"; c.appendChild(b); const n = bb[0].createInstance(); n.name = "Button/Borrow"; c.appendChild(n); return c; }
const cs = [card("OutOfStock"), card("Available")]; const CS = setOf(sec, cs, "Card/Book", 1060, 100);
const S = H.frame("Screen/Catalog", {fill: "#F8FAFC", stroke: "#E2E8F0", layout: "VERTICAL", gap: 24, pad: 32}); S.resize(960, 100); S.counterAxisSizingMode = "FIXED"; S.primaryAxisSizingMode = "AUTO"; sec.appendChild(S); S.x = 40; S.y = 100;
H.add(S, H.txt("Danh mục sách", 28, "Semi Bold", "#0F172A", "Text/H1"), ["FILL", null]);
const row = H.frame("Row/Books", {layout: "HORIZONTAL", gap: 24}); H.add(S, row, ["FILL", "HUG"]);
const i1 = cs[1].createInstance(); i1.name = "Book Available"; row.appendChild(i1); const i2 = cs[0].createInstance(); i2.name = "Book OutOfStock"; row.appendChild(i2);
const msg = H.frame("Box/Messages", {layout: "VERTICAL", gap: 16}); H.add(S, msg, ["FILL", "HUG"]);
const inp = H.frame("Input/BookCode", {fill: "#FFFFFF", stroke: "#DC2626", radius: 8, layout: "HORIZONTAL", align: "CENTER", pad: [0, 16, 0, 16]}); H.add(msg, inp, ["FIXED", "FIXED"]); inp.resize(420, 48); inp.appendChild(H.txt("BK-12", 16, "Regular", "#0F172A", "Text/Value"));
H.add(msg, H.txt("(câu a) ...", 12, "Regular", "#DC2626", "Text/ErrorCode"), ["FILL", null]);
const ban = H.frame("Banner/Lock", {fill: "#FEE2E2", radius: 8, layout: "HORIZONTAL", align: "CENTER", pad: [16, 16, 16, 16]}); H.add(msg, ban, ["FILL", "HUG"]); H.add(ban, H.txt("(câu b) ...", 14, "Semi Bold", "#991B1B", "Text/LockBanner"), ["FILL", null]);
const M = H.frame("Modal/Rules", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 16, pad: 24}); M.resize(400, 100); M.counterAxisSizingMode = "FIXED"; M.primaryAxisSizingMode = "AUTO"; sec.appendChild(M); M.x = 1060; M.y = 520;
const hd = H.frame("Row/ModalHead", {layout: "HORIZONTAL", align: "CENTER", gap: 16}); H.add(M, hd, ["FILL", "HUG"]); const tt = H.txt("Quy định mượn trả", 20, "Semi Bold", "#0F172A", "Text/ModalTitle"); hd.appendChild(tt); tt.layoutGrow = 1;
const cl = H.frame("Button/Close", {fill: "#F1F5F9", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [8, 16, 8, 16]}); hd.appendChild(cl); cl.primaryAxisSizingMode = "AUTO"; cl.counterAxisSizingMode = "AUTO"; cl.appendChild(H.txt("Đóng", 14, "Semi Bold", "#0F172A", "Text close"));
["Mỗi sinh viên mượn tối đa 3 quyển cùng lúc, trong 14 ngày.", "Trả muộn bị phạt 5.000 VNĐ/quyển/ngày.", "Sinh viên còn nợ phạt thì bị khóa, không mượn thêm được."].forEach((t, i) => H.add(M, H.txt((i + 1) + ". " + t, 14, "Regular", "#334155", "Text/Rule " + (i + 1)), ["FILL", null]));
const N = H.frame("Note/Prompt", {fill: "#FFFBEB", stroke: "#F59E0B", radius: 8, layout: "VERTICAL", gap: 8, pad: 16}); N.resize(400, 100); N.counterAxisSizingMode = "FIXED"; N.primaryAxisSizingMode = "AUTO"; sec.appendChild(N); N.x = 1480; N.y = 520;
H.add(N, H.txt("Ghi chú của bạn", 14, "Bold", "#92400E", "Text/NoteTitle"), ["FILL", null]);
["C: ...", "R: ...", "A: ...", "F: ...", "T: ...", "Tỷ lệ tương phản chữ trắng trên nút Primary: ..."].forEach((t, i) => H.add(N, H.txt(t, 13, "Regular", "#0F172A", "Text/Note " + "CRAFTX"[i]), ["FILL", null]));
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    bt.key("Escape"); design_tab(bt)
    print("build", bt.build(BUILD))
    bt.focus("KT01", 0.6)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_file_mau.png", [bt.canvas_box("Row/Books"), bt.canvas_box("Box/Messages"), bt.canvas_box("Modal/Rules"), bt.canvas_box("Note/Prompt")], crop=CROP)
    # Bước 1: Hug cho 2 Variant
    for i, v in enumerate(["Available", "OutOfStock"]):
        bt.select("Card/Book"); bt.js(f"figma.currentPage.selection=[H.find('Availability={v}')]"); bt.pg.wait_for_timeout(600)
        click_layer(bt, v)
        h = bt.open_dropdown("Height"); opt = bt.menu_box("Hug contents")
        if i == 0: bt.shot("hinh2_buoc1_hug.png", [bt.layer_box(v), h, opt])
        bt.click_box(opt); bt.pg.wait_for_timeout(800)
    # Bước 2: Variant OutOfStock
    set_variant(bt, "Badge/Stock", "In", "Out", "hinh3_buoc2_huy_hieu.png")
    set_variant(bt, "Button/Borrow", "Primary", "Disabled")
    print("ktra b2", bt.js("H.find('Availability=OutOfStock').children.filter(n=>n.type==='INSTANCE').map(n=>n.name+':'+JSON.stringify(n.variantProperties))"))
    # Bước 4: Prototype (trước khi điền chữ)
    add_interaction(bt, "KT01", "Book Available", "Open overlay", "Modal/Rules", "hinh4_buoc4_mo_modal.png", lambda b: overlay_opts(b, True), zoom=0.5)
    add_interaction(bt, "KT01", "Button/Close", "Close overlay", None, "hinh5_buoc4_dong_modal.png", zoom=0.5)
    # Bước 3 và 5: chữ
    edit_canvas(bt, "H.find('Text/ErrorCode')", "Mã sách phải dài từ 8 đến 15 ký tự. Hãy nhập lại mã.")
    edit_canvas(bt, "H.find('Text/LockBanner')", "Sinh viên còn nợ phạt 15.000 VNĐ. Hãy thu tiền phạt để mở khóa mượn sách.")
    edit_canvas(bt, "H.find('Text/Note X')", "Tỷ lệ tương phản chữ trắng trên nút Primary: 5,48:1")
    print("kiểm", bt.js("['Available','OutOfStock'].map(v=>{const c=H.find('Availability='+v);return v+':'+c.primaryAxisSizingMode+'/'+Math.round(c.height)})"),
          bt.js("(()=>{const a=H.find('Book Available').reactions[0].actions[0];const b=H.find('Button/Close').reactions[0].actions[0];return [a.navigation+'/'+figma.getNodeById(a.destinationId).name+'/'+a.overlayRelativePosition, b.type+'/'+b.navigation]})()"),
          bt.js("figma.currentPage.flowStartingPoints.map(f=>f.name+':'+figma.getNodeById(f.nodeId).name)"),
          bt.js("[H.find('Book OutOfStock').findOne(n=>n.name==='Badge/Stock').variantProperties.Stock, H.find('Book OutOfStock').findOne(n=>n.name==='Button/Borrow').variantProperties.State, Math.round(H.find('Book Available').height)]"))
    bt.build(BUILD)
    bt.close()
