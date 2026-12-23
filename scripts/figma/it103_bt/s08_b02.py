"""S08 bài 2: Dashboard có biểu đồ cột Auto Layout. Sửa cột T7, mục Sidebar Active, nối Sidebar -> màn hình Đơn, nút Hủy -> overlay xác nhận."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_proto import add_interaction, overlay_opts, set_variant
from s06_b04 import design_tab
from s06_b01 import edit_canvas

PAGE = "IT103 BT S08"
BUILD = r"""
const sec = H.section(page, "BT02", 0, 1100, 1700, 2000);
H.label(sec, "BT02. Tổng quan (Dashboard) và Danh sách đơn", 40, 30);
function nv(st) { const c = figma.createComponent(); c.name = "State=" + st; c.fills = st === "Active" ? H.fill("#1E293B") : []; c.cornerRadius = 8; c.layoutMode = "HORIZONTAL"; c.counterAxisAlignItems = "CENTER"; c.paddingLeft = c.paddingRight = 12;
  c.resize(192, 40); c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "FIXED"; c.appendChild(H.txt("Mục", 14, st === "Active" ? "Bold" : "Regular", st === "Active" ? "#FFFFFF" : "#94A3B8", "Label")); return c; }
const ns = [nv("Default"), nv("Active")]; ns.forEach(n => sec.appendChild(n)); const NS = figma.combineAsVariants(ns, sec); NS.name = "Nav/Item"; NS.x = 1520; NS.y = 100;
NS.layoutMode = "VERTICAL"; NS.itemSpacing = 8; NS.paddingLeft = NS.paddingRight = NS.paddingTop = NS.paddingBottom = 12; NS.primaryAxisSizingMode = "AUTO"; NS.counterAxisSizingMode = "AUTO"; NS.fills = H.fill("#0F172A"); NS.strokes = H.fill("#9747FF"); NS.dashPattern = [6, 4];
function shell(name, y, active) {
  const F = H.frame(name, {fill: "#F3F4F6", stroke: "#D1D5DB", layout: "HORIZONTAL"}); F.resize(1440, 820); F.primaryAxisSizingMode = "FIXED"; F.counterAxisSizingMode = "FIXED"; F.strokesIncludedInLayout = false; sec.appendChild(F); F.x = 40; F.y = y;
  const sb = H.frame("Sidebar " + name.split("/")[1], {fill: "#0F172A", layout: "VERTICAL", gap: 8, pad: 24}); F.appendChild(sb); sb.resize(240, 820); sb.layoutSizingHorizontal = "FIXED"; sb.layoutSizingVertical = "FILL";
  H.add(sb, H.txt("Khách sạn Sen Vàng", 18, "Bold", "#FFFFFF", "Text/Brand " + name));
  for (const t of ["Tổng quan", "Phòng", "Đơn đặt phòng", "Hóa đơn", "Cài đặt"]) { const i = ns[t === active ? 1 : 0].createInstance(); i.name = "Menu " + t + (name === "Screen/Orders" ? " 2" : ""); sb.appendChild(i); i.findOne(n => n.name === "Label").characters = t; }
  const mc = H.frame("Main " + name.split("/")[1], {layout: "VERTICAL", gap: 24, pad: 24}); F.appendChild(mc); mc.layoutSizingHorizontal = "FILL"; mc.layoutSizingVertical = "FILL"; return mc; }
const m1 = shell("Screen/Dashboard", 100, "Đơn đặt phòng");
H.add(m1, H.txt("Tổng quan tuần này", 22, "Bold", "#111827", "Text/T1"), ["FILL", null]);
const cards = H.frame("Row/Metrics", {layout: "HORIZONTAL", gap: 24}); H.add(m1, cards, ["FILL", "HUG"]);
for (const [l, v] of [["Tổng đơn 7 ngày", "... đơn"], ["Ngày đông nhất", "..."]]) { const c = H.frame("Card/Metric " + l, {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 4, pad: 16}); H.add(cards, c, ["FILL", "HUG"]); H.add(c, H.txt(l, 13, "Regular", "#6B7280", "Text/ML " + l)); H.add(c, H.txt(v, 24, "Bold", "#111827", "Text/MV " + l)); }
const ch = H.frame("Card/Chart", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 12, pad: 24}); H.add(m1, ch, ["FILL", "HUG"]); H.add(ch, H.txt("Số đơn theo ngày (mỗi đơn = 6px chiều cao)", 14, "Semi Bold", "#111827", "Text/ChartTitle"));
const rc = H.frame("Row/Chart", {layout: "HORIZONTAL", gap: 24, align: "MAX"}); H.add(ch, rc, ["FILL", "FIXED"]); rc.resize(rc.width, 240);
[["T2", 12], ["T3", 18], ["T4", 15], ["T5", 24], ["T6", 30], ["T7", 36], ["CN", 28]].forEach(([d, n]) => { const col = H.frame("Col " + d, {layout: "VERTICAL", gap: 6, align: "CENTER", justify: "MAX"}); H.add(rc, col, ["FILL", "FILL"]);
  H.add(col, H.txt(String(n), 12, "Semi Bold", "#374151", "Text/N " + d)); const b = figma.createRectangle(); b.name = "Bar " + d; b.cornerRadius = 4; b.fills = H.fill("#0F766E"); b.resize(32, d === "T7" ? 1 : n * 6); col.appendChild(b); H.add(col, H.txt(d, 12, "Regular", "#6B7280", "Text/D " + d)); });
const m2 = shell("Screen/Orders", 1000, "Đơn đặt phòng");
H.add(m2, H.txt("Đơn đặt phòng", 22, "Bold", "#111827", "Text/T2"), ["FILL", null]);
const r = H.frame("Row/BK-8930", {fill: "#FFFFFF", radius: 12, layout: "HORIZONTAL", align: "CENTER", gap: 16, pad: 16}); H.add(m2, r, ["FILL", "HUG"]);
const t = H.txt("BK-8930  Deluxe King 302, nhận phòng sau 4 ngày (96 giờ), cọc 500.000đ", 14, "Regular", "#111827", "Text/Row"); r.appendChild(t); t.layoutGrow = 1;
const cb = H.frame("Button/Cancel", {fill: "#FFFFFF", stroke: "#B91C1C", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [0, 16, 0, 16]}); r.appendChild(cb); cb.resize(120, 40); cb.primaryAxisSizingMode = "FIXED"; cb.counterAxisSizingMode = "FIXED"; cb.appendChild(H.txt("Hủy phòng", 14, "Bold", "#B91C1C", "Text cancel"));
const M = H.frame("Modal/CancelBooking", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 12, pad: 24}); M.resize(400, 100); M.counterAxisSizingMode = "FIXED"; M.primaryAxisSizingMode = "AUTO"; sec.appendChild(M); M.x = 1520; M.y = 400;
H.add(M, H.txt("Hủy đơn BK-8930?", 18, "Bold", "#111827", "Text/CT"), ["FILL", null]);
H.add(M, H.txt("Hoàn cọc: ...đ. Lý do: ...", 14, "Regular", "#374151", "Text/Refund"), ["FILL", null]);
const ok = H.frame("Button/ConfirmCancel", {fill: "#B91C1C", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(M, ok, ["FILL", "FIXED"]); ok.resize(ok.width, 48); ok.appendChild(H.txt("Xác nhận hủy", 16, "Bold", "#FFFFFF", "Text ok2"));
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    bt.key("Escape"); design_tab(bt)
    print("build", bt.build(BUILD))
    bt.focus("Screen/Dashboard", 0.55)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_dashboard_loi.png", [bt.canvas_box("Col T7"), bt.canvas_box("Menu Tổng quan"), bt.canvas_box("Menu Đơn đặt phòng")], crop=CROP)
    # Bước 1: cột T7
    bt.select("Bar T7"); click_layer(bt, "Bar T7"); h = bt.type_into("Height", 216)
    bt.shot("hinh2_buoc1_cot_t7.png", [bt.layer_box("Bar T7"), bt.panel_box("Height")])
    # Bước 2: Sidebar Active
    set_variant(bt, "Menu Tổng quan", "Default", "Active", "hinh3_buoc2_nav_active.png")
    set_variant(bt, "Menu Đơn đặt phòng", "Active", "Default")
    # Bước 3: mục Đơn đặt phòng -> Screen/Orders
    add_interaction(bt, "BT02", "Menu Đơn đặt phòng", "Navigate to", "Screen/Orders", "hinh4_buoc3_nav_orders.png", zoom=0.4)
    # Bước 4: Hủy -> overlay
    add_interaction(bt, "BT02", "Button/Cancel", "Open overlay", "Modal/CancelBooking", "hinh5_buoc4_huy_overlay.png", lambda b: overlay_opts(b, False), zoom=0.4)
    edit_canvas(bt, "H.find('Text/Refund')", "Hoàn cọc: 500.000đ. Lý do: hủy trước 96 giờ, từ 72 giờ trở lên.")
    edit_canvas(bt, "H.find('Text/MV Tổng đơn 7 ngày')", "163 đơn"); edit_canvas(bt, "H.find('Text/MV Ngày đông nhất')", "Thứ Bảy, 36 đơn")
    print("kiểm", bt.node("Bar T7", ["height"]), bt.js("['Menu Tổng quan','Menu Đơn đặt phòng'].map(n=>n+':'+H.find(n).variantProperties.State)"),
          bt.js("['Menu Đơn đặt phòng','Button/Cancel'].map(n=>{const a=H.find(n).reactions[0].actions[0];return n+':'+a.navigation+'/'+figma.getNodeById(a.destinationId).name})"), bt.js("H.find('Modal/CancelBooking').overlayBackgroundInteraction"))
    bt.build(BUILD)
    bt.close()
