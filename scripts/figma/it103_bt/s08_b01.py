"""S08 bài 1: bảng quản trị đơn đặt phòng. Main Content Fill, đổi Variant huy hiệu đơn hủy, điền số tiền."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_proto import set_variant
from s06_b01 import edit_canvas

PAGE = "IT103 BT S08"
SHELL = r"""
function shell(sec, name, x, y, active, mainFixed) {
  const F = H.frame(name, {fill: "#F3F4F6", stroke: "#D1D5DB", layout: "HORIZONTAL"}); F.resize(1440, 820); F.primaryAxisSizingMode = "FIXED"; F.counterAxisSizingMode = "FIXED"; F.strokesIncludedInLayout = false; sec.appendChild(F); F.x = x; F.y = y;
  const sb = H.frame("Sidebar", {fill: "#0F172A", layout: "VERTICAL", gap: 8, pad: 24}); F.appendChild(sb); sb.resize(240, 820); sb.layoutSizingHorizontal = "FIXED"; sb.layoutSizingVertical = "FILL";
  H.add(sb, H.txt("Khách sạn Sen Vàng", 18, "Bold", "#FFFFFF", "Text/Brand"));
  const items = []; for (const t of ["Tổng quan", "Phòng", "Đơn đặt phòng", "Hóa đơn", "Cài đặt"]) { const it = H.frame("Nav " + t, {fill: t === active ? "#1E293B" : null, radius: 8, layout: "HORIZONTAL", align: "CENTER", pad: [0, 12, 0, 12]}); H.add(sb, it, ["FILL", "FIXED"]); it.resize(it.width, 40);
    it.appendChild(H.txt(t, 14, t === active ? "Bold" : "Regular", t === active ? "#FFFFFF" : "#94A3B8", "Text nav " + t)); items.push(it); }
  const col = H.frame("Column/Right", {layout: "VERTICAL"}); F.appendChild(col); col.layoutSizingHorizontal = "FILL"; col.layoutSizingVertical = "FILL";
  const hd = H.frame("Header", {fill: "#FFFFFF", layout: "HORIZONTAL", align: "CENTER", pad: [0, 24, 0, 24]}); H.add(col, hd, ["FILL", "FIXED"]); hd.resize(hd.width, 72); hd.appendChild(H.txt("Lễ tân: Nguyễn Thu Hà", 14, "Medium", "#374151", "Text/User"));
  const mc = H.frame("Main/Content", {layout: "VERTICAL", gap: 24, pad: 24}); col.appendChild(mc); mc.layoutSizingVertical = "FILL";
  if (mainFixed) { mc.layoutSizingHorizontal = "FIXED"; mc.resize(mainFixed, mc.height); } else mc.layoutSizingHorizontal = "FILL";
  return [F, mc, items]; }
"""
BUILD = SHELL + r"""
const sec = H.section(page, "BT01", 0, 0, 1700, 1000);
H.label(sec, "BT01. Màn hình quản trị đơn đặt phòng (Desktop 1440px)", 40, 30);
function bd(st, fill, color, text) { const c = figma.createComponent(); c.name = "Status=" + st; c.fills = H.fill(fill); c.cornerRadius = 999; c.layoutMode = "HORIZONTAL"; c.paddingLeft = c.paddingRight = 10; c.paddingTop = c.paddingBottom = 4;
  c.primaryAxisSizingMode = "AUTO"; c.counterAxisSizingMode = "AUTO"; c.appendChild(H.txt(text, 12, "Semi Bold", color, "Label")); return c; }
const bs = [bd("Pending", "#FEF3C7", "#92400E", "Chờ xác nhận"), bd("Confirmed", "#DCFCE7", "#166534", "Đã xác nhận"), bd("Cancelled", "#FEE2E2", "#B91C1C", "Đã hủy, hoàn cọc")];
bs.forEach(b => sec.appendChild(b)); const BS = figma.combineAsVariants(bs, sec); BS.name = "Badge/BookingStatus"; BS.x = 1520; BS.y = 100; BS.layoutMode = "VERTICAL"; BS.itemSpacing = 8; BS.paddingLeft = BS.paddingRight = BS.paddingTop = BS.paddingBottom = 12; BS.primaryAxisSizingMode = "AUTO"; BS.counterAxisSizingMode = "AUTO"; BS.strokes = H.fill("#9747FF"); BS.dashPattern = [6, 4];
const [F, mc] = shell(sec, "Screen/Bookings", 40, 100, "Đơn đặt phòng", 960);
H.add(mc, H.txt("Đơn đặt phòng hôm nay", 22, "Bold", "#111827", "Text/Title"), ["FILL", null]);
const T = H.frame("Table/Bookings", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", pad: [8, 16, 8, 16]}); H.add(mc, T, ["FILL", "HUG"]);
const cols = [["Mã đơn", 110], ["Phòng", 260], ["Nhận phòng", 120], ["Trạng thái", 160], ["Số tiền", 0]];
function row(name, vals, header, status) { const r = H.frame(name, {layout: "HORIZONTAL", align: "CENTER", gap: 16}); H.add(T, r, ["FILL", "FIXED"]); r.resize(r.width, header ? 40 : 56);
  vals.forEach((v, i) => { const w = cols[i][1]; let n;
    if (!header && i === 3) { n = bs[status].createInstance(); n.name = "Badge " + vals[0]; const wr = H.frame("Cell st " + vals[0], {layout: "HORIZONTAL"}); r.appendChild(wr); wr.resize(w, 24); wr.primaryAxisSizingMode = "FIXED"; wr.counterAxisSizingMode = "AUTO"; wr.appendChild(n); return; }
    n = H.txt(v, 14, header ? "Semi Bold" : "Regular", header ? "#6B7280" : "#111827", (header ? "Head " : "Text/") + (i === 4 && !header ? "Amount " + vals[0] : cols[i][0] + " " + vals[0])); r.appendChild(n);
    if (w) { n.textAutoResize = "HEIGHT"; n.layoutSizingHorizontal = "FIXED"; n.resize(w, n.height); } else n.layoutSizingHorizontal = "FILL"; }); return r; }
row("Row/Head", cols.map(c => c[0]), true);
row("Row BK-8821", ["BK-8821", "Deluxe King 302, có 1 trẻ 4 tuổi", "10:00", "", "Phụ thu ...đ; tổng ...đ"], false, 0);
row("Row BK-8822", ["BK-8822", "Standard Twin 105", "14:00", "", "Tổng 800.000đ"], false, 1);
row("Row BK-8823", ["BK-8823", "Suite Ocean 501 (khách báo hủy trước 120 giờ)", "Sau 5 ngày", "", "Hoàn cọc ...đ"], false, 0);
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT01", 0.55)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_man_hinh_loi.png", [bt.canvas_box("Main/Content"), bt.canvas_box("Badge BK-8823")], crop=CROP)
    # Bước 1: Main/Content Fill
    bt.select("Main/Content"); click_layer(bt, "Main/Content")
    bt.open_dropdown("Width"); opt = bt.menu_box("Fill container")
    bt.shot("hinh2_buoc1_main_fill.png", [bt.layer_box("Main/Content"), opt])
    bt.click_box(opt)
    print("b1", bt.node("Main/Content", ["width", "layoutSizingHorizontal"]))
    # Bước 2: Variant đơn hủy
    set_variant(bt, "Badge BK-8823", "Pending", "Cancelled", "hinh3_buoc2_don_huy.png")
    # Bước 3: điền số (không chụp)
    bt.focus("BT01", 0.55)
    bt.shot("hinh4_khung_sau_buoc2.png", [bt.canvas_box("Sidebar"), bt.canvas_box("Main/Content")], crop=CROP)
    edit_canvas(bt, "H.find('Text/Amount BK-8821')", "Phụ thu 360.000đ; tổng 1.560.000đ")
    edit_canvas(bt, "H.find('Text/Amount BK-8823')", "Hoàn cọc 500.000đ")
    print("kiểm", bt.node("Main/Content", ["width"]), bt.js("['Badge BK-8821','Badge BK-8822','Badge BK-8823'].map(n=>n+':'+H.find(n).variantProperties.Status)"), bt.js("['Text/Amount BK-8821','Text/Amount BK-8823'].map(n=>H.find(n).characters)"))
    bt.build(BUILD)
    bt.close()
