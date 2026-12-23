"""S07 bài 3: chọn khung giờ cho 2 xe (Variant State=Mine), mở bảng tóm tắt từ đáy (overlay Bottom center), điền tổng chi phí."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_proto import add_interaction, overlay_opts, pick, set_variant
from s06_b01 import edit_canvas

PAGE = "IT103 BT S07"
BUILD = r"""
const sec = H.section(page, "BT03", 0, 2160, 1500, 900);
H.label(sec, "BT03. Đặt khung giờ sạc cho 2 xe tải (bạn chọn và nối bảng tóm tắt)", 40, 30);
function v(state, fill, color, stroke, tag) { const c = figma.createComponent(); c.name = "State=" + state; c.fills = H.fill(fill); c.strokes = H.fill(stroke); c.strokeWeight = 1; c.cornerRadius = 8;
  c.layoutMode = "VERTICAL"; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER"; c.itemSpacing = 2; c.resize(96, 56); c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "FIXED";
  c.appendChild(H.txt("14:00", 15, "Bold", color, "Text/Time")); c.appendChild(H.txt(tag, 11, "Medium", color, "Text/Tag")); return c; }
const vs = [v("Free", "#FFFFFF", "#111827", "#D1D5DB", "Trống"), v("Taken", "#F3F4F6", "#9CA3AF", "#E5E7EB", "Đã giữ"), v("Mine", "#0F766E", "#FFFFFF", "#0F766E", "Của bạn")];
vs.forEach(x => sec.appendChild(x));
const SET = figma.combineAsVariants(vs, sec); SET.name = "Slot/TimeSlot"; SET.x = 40; SET.y = 100; SET.layoutMode = "VERTICAL"; SET.itemSpacing = 8; SET.paddingLeft = SET.paddingRight = SET.paddingTop = SET.paddingBottom = 12; SET.primaryAxisSizingMode = "AUTO"; SET.counterAxisSizingMode = "AUTO"; SET.strokes = H.fill("#9747FF"); SET.dashPattern = [6, 4];
const S = H.frame("Screen/SlotPicker", {fill: "#F3F4F6", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 16}); S.resize(375, 700); S.primaryAxisSizingMode = "FIXED"; S.counterAxisSizingMode = "FIXED"; sec.appendChild(S); S.x = 240; S.y = 100;
H.add(S, H.txt("Đặt cổng cho đội xe, chiều 26/11", 20, "Bold", "#111827", "Text/Title"), ["FILL", null]);
for (const [truck, port, taken] of [["A", "Xe tải A, cổng DC 150 kW", "15:00"], ["B", "Xe tải B, cổng AC 11 kW", "14:00"]]) {
  H.add(S, H.txt(port, 15, "Semi Bold", "#111827", "Text/Truck " + truck));
  const r = H.frame("Row/Slots " + truck, {layout: "HORIZONTAL", gap: 8}); S.appendChild(r); r.primaryAxisSizingMode = "AUTO"; r.counterAxisSizingMode = "AUTO";
  for (const t of ["14:00", "14:30", "15:00"]) { const i = (t === taken ? vs[1] : vs[0]).createInstance(); i.name = "Slot " + truck + " " + t; r.appendChild(i); i.findOne(n => n.name === "Text/Time").characters = t; } }
const sb = H.frame("Button/Summary", {fill: "#0F766E", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(S, sb, ["FILL", "FIXED"]); sb.resize(sb.width, 48); sb.appendChild(H.txt("Xem tóm tắt đơn", 16, "Bold", "#FFFFFF", "Text sum"));
const P = H.frame("Panel/BookingSummary", {fill: "#FFFFFF", radius: 16, layout: "VERTICAL", gap: 8, pad: 24}); P.resize(375, 100); P.counterAxisSizingMode = "FIXED"; P.primaryAxisSizingMode = "AUTO"; sec.appendChild(P); P.x = 680; P.y = 100;
H.add(P, H.txt("Tóm tắt đơn đặt", 18, "Bold", "#111827", "Text/PT"), ["FILL", null]);
for (const [n, t] of [["Text/LineA", "Xe tải A: 40 kWh x 4.500đ = ...đ"], ["Text/LineB", "Xe tải B: 5 kWh x 3.850đ = ...đ"], ["Text/TotalSum", "Tổng dự kiến: ...đ"], ["Text/Hold", "Giữ chỗ đến giờ hẹn + 15 phút. Hủy trước giờ hẹn: không mất phí."]]) H.add(P, H.txt(t, 14, n === "Text/TotalSum" ? "Bold" : "Regular", "#374151", n), ["FILL", null]);
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT03", 0.6)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_chon_khung_gio.png", [bt.canvas_box("Slot/TimeSlot"), bt.canvas_box("Row/Slots A"), bt.canvas_box("Row/Slots B"), bt.canvas_box("Panel/BookingSummary")], crop=CROP)
    set_variant(bt, "Slot A 14:00", "Free", "Mine", "hinh2_buoc1_xe_a.png")
    set_variant(bt, "Slot B 14:30", "Free", "Mine")
    bt.focus("BT03", 0.6)
    bt.shot("hinh3_buoc1_xong.png", [bt.canvas_box("Slot A 14:00"), bt.canvas_box("Slot B 14:30")], crop=CROP)
    def bottom(b):
        boxes = overlay_opts(b, True)
        pb, po = pick(b, "Centered", "Bottom center"); b.click_box(po); b.pg.wait_for_timeout(700)
        return [pb] + boxes
    add_interaction(bt, "BT03", "Button/Summary", "Open overlay", "Panel/BookingSummary", "hinh4_buoc2_bottom_center.png", bottom)
    P = "H.find('Panel/BookingSummary')"
    edit_canvas(bt, "H.find('Text/LineA')", "Xe tải A: 40 kWh x 4.500đ = 180.000đ")
    edit_canvas(bt, "H.find('Text/LineB')", "Xe tải B: 5 kWh x 3.850đ = 19.250đ")
    edit_canvas(bt, "H.find('Text/TotalSum')", "Tổng dự kiến: 199.250đ")
    print("kiểm", bt.js("['Slot A 14:00','Slot B 14:30','Slot A 15:00','Slot B 14:00'].map(n=>n+':'+H.find(n).variantProperties.State)"),
          bt.js("(()=>{const a=H.find('Button/Summary').reactions[0].actions[0];return a.navigation+'/'+figma.getNodeById(a.destinationId).name})()"),
          bt.js("[H.find('Panel/BookingSummary').overlayPositionType,H.find('Panel/BookingSummary').overlayBackgroundInteraction]"), bt.js("H.find('Text/TotalSum').characters"))
    bt.build(BUILD)
    bt.close()
