"""S07 bài 1: màn hình đặt cổng sạc dùng Component có Variant. Sửa trạng thái cổng 03 (Busy, nút Disabled), nối overlay xác nhận và màn hình Đã giữ chỗ."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_b04 import proto_tab, design_tab
from s06_proto import add_interaction, overlay_opts, dump, set_variant
from s06_b01 import edit_canvas

PAGE = "IT103 BT S07"
BUILD = r"""
const sec = H.section(page, "BT01", 0, 0, 1700, 900);
H.label(sec, "BT01. Màn hình đặt cổng sạc (bạn sửa và nối Prototype)", 40, 30);
function comp(name, fill, text, color, w, h, stroke) { const c = figma.createComponent(); c.name = name; c.fills = H.fill(fill); if (stroke) { c.strokes = H.fill(stroke); c.strokeWeight = 1; }
  c.cornerRadius = h > 30 ? 8 : 999; c.layoutMode = "HORIZONTAL"; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER"; c.paddingLeft = c.paddingRight = 12;
  c.resize(w, h); c.primaryAxisSizingMode = h > 30 ? "FIXED" : "AUTO"; c.counterAxisSizingMode = "FIXED"; c.appendChild(H.txt(text, h > 30 ? 16 : 12, "Bold", color, "Label")); return c; }
const badges = [comp("Status=Available", "#CCFBF1", "Sẵn sàng", "#0F766E", 80, 24), comp("Status=Busy", "#FEF3C7", "Đang bận", "#92400E", 80, 24), comp("Status=Maintenance", "#E5E7EB", "Bảo trì", "#374151", 80, 24)];
badges.forEach(b => sec.appendChild(b));
const BS = figma.combineAsVariants(badges, sec); BS.name = "Badge/PortStatus"; BS.x = 40; BS.y = 100; BS.layoutMode = "VERTICAL"; BS.itemSpacing = 8; BS.paddingLeft = BS.paddingRight = BS.paddingTop = BS.paddingBottom = 12; BS.primaryAxisSizingMode = "AUTO"; BS.counterAxisSizingMode = "AUTO"; BS.strokes = H.fill("#9747FF"); BS.dashPattern = [6, 4];
const btns = [comp("State=Default", "#0F766E", "Đặt cổng", "#FFFFFF", 140, 48), comp("State=Disabled", "#FFFFFF", "Đặt cổng", "#6B7280", 140, 48, "#D1D5DB")];
btns.forEach(b => sec.appendChild(b));
const BB = figma.combineAsVariants(btns, sec); BB.name = "Button/Book"; BB.x = 40; BB.y = 260; BB.layoutMode = "VERTICAL"; BB.itemSpacing = 8; BB.paddingLeft = BB.paddingRight = BB.paddingTop = BB.paddingBottom = 12; BB.primaryAxisSizingMode = "AUTO"; BB.counterAxisSizingMode = "AUTO"; BB.strokes = H.fill("#9747FF"); BB.dashPattern = [6, 4];
H.label(sec, "Component có sẵn", 40, 70, "#6B7280", 14);
const S = H.frame("Screen/PortList", {fill: "#F3F4F6", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 16}); S.resize(375, 640); S.primaryAxisSizingMode = "FIXED"; S.counterAxisSizingMode = "FIXED"; sec.appendChild(S); S.x = 280; S.y = 100;
H.add(S, H.txt("Trạm sạc Hồ Gươm: chọn cổng", 20, "Bold", "#111827", "Text/Title"), ["FILL", null]);
[["01", "DC 60 kW", "4.500đ/kWh"], ["02", "DC 150 kW", "4.500đ/kWh"], ["03", "AC 11 kW", "3.850đ/kWh"]].forEach(([id, t, p]) => {
  const c = H.frame("Card/Port " + id, {fill: "#FFFFFF", radius: 12, layout: "HORIZONTAL", align: "CENTER", gap: 12, pad: 12}); H.add(S, c, ["FILL", "HUG"]);
  const info = H.frame("Info " + id, {layout: "VERTICAL", gap: 4}); H.add(c, info, ["FILL", "HUG"]);
  H.add(info, H.txt("Cổng " + id + "  " + t, 15, "Semi Bold", "#111827", "Text/Port " + id)); H.add(info, H.txt(p, 13, "Regular", "#4B5563", "Text/Price " + id));
  const bi = badges[0].createInstance(); bi.name = "Badge " + id; info.appendChild(bi);
  const bb = btns[0].createInstance(); bb.name = "Book " + id; c.appendChild(bb); });
const M = H.frame("Modal/ConfirmPort", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 12, pad: 24}); M.resize(320, 100); M.counterAxisSizingMode = "FIXED"; M.primaryAxisSizingMode = "AUTO"; sec.appendChild(M); M.x = 720; M.y = 100;
H.add(M, H.txt("Xác nhận giữ cổng 02", 18, "Bold", "#111827", "Text/MT"), ["FILL", null]);
for (const t of ["Dự kiến sạc 30 kWh", "Thời gian dự kiến: ... phút", "Chi phí dự kiến: ...đ", "Đỗ quá 30 phút sau khi đầy: 1.000đ/phút"]) H.add(M, H.txt(t, 14, "Regular", "#374151", "Text/M " + t.slice(0, 8)), ["FILL", null]);
const ok = H.frame("Button/Confirm", {fill: "#0F766E", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(M, ok, ["FILL", "FIXED"]); ok.resize(ok.width, 48); ok.appendChild(H.txt("Xác nhận", 16, "Bold", "#FFFFFF", "Text ok"));
const D = H.frame("Screen/Booked", {fill: "#ECFDF5", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 24}); D.resize(375, 640); D.primaryAxisSizingMode = "FIXED"; D.counterAxisSizingMode = "FIXED"; sec.appendChild(D); D.x = 1100; D.y = 100;
H.add(D, H.txt("Đã giữ cổng 02", 22, "Bold", "#065F46", "Text/Done"), ["FILL", null]);
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT01", 0.55)
    if mode == "probe":
        bt.select("Badge 03"); click_layer(bt, "Badge 03"); print(dump(bt, 1600, 60, 300)); bt.shot("p1.png", crop=None, width=1920)
        bt.close(); sys.exit()
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_man_hinh.png", [bt.canvas_box("Card/Port 03"), bt.canvas_box("Modal/ConfirmPort"), bt.canvas_box("Screen/Booked")], crop=CROP)
    set_variant(bt, "Badge 03", "Available", "Busy", "hinh2_buoc1_badge_busy.png")
    set_variant(bt, "Book 03", "Default", "Disabled", "hinh3_buoc2_nut_disabled.png")
    add_interaction(bt, "BT01", "Book 02", "Open overlay", "Modal/ConfirmPort", "hinh4_buoc3_overlay.png", lambda b: overlay_opts(b, False))
    add_interaction(bt, "BT01", "Button/Confirm", "Navigate to", "Screen/Booked", "hinh5_buoc4_xac_nhan.png")
    M = "H.find('Modal/ConfirmPort')"
    edit_canvas(bt, M + ".children[2]", "Thời gian dự kiến: 12 phút")
    edit_canvas(bt, M + ".children[3]", "Chi phí dự kiến: 135.000đ")
    bt.focus("BT01", 0.55)
    bt.shot("hinh6_ket_qua.png", [bt.canvas_box("Card/Port 03")], crop=CROP)
    print("kiểm", bt.js("['Badge 03','Book 03','Book 02'].map(n=>n+':'+JSON.stringify(H.find(n).variantProperties))"),
          bt.js("['Book 02','Button/Confirm'].map(n=>{const a=H.find(n).reactions[0].actions[0];return n+':'+a.navigation+'/'+figma.getNodeById(a.destinationId).name})"),
          bt.js("H.find('Modal/ConfirmPort').overlayBackgroundInteraction"), bt.js(M + ".children.slice(2,4).map(n=>n.characters)"))
    bt.build(BUILD)
    bt.close()
