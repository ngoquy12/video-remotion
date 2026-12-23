"""S08 bài 3: bảng điều phối buồng phòng. Sửa Variant trạng thái phòng + khóa nút, nối 2 overlay (bàn giao 402, duyệt hủy BK-9002), điền số."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_b04 import design_tab
from s06_proto import add_interaction, overlay_opts, set_variant
from s06_b01 import edit_canvas
from s08_b01 import SHELL

PAGE = "IT103 BT S08"
BUILD = SHELL + r"""
const sec = H.section(page, "BT03", 0, 3300, 2000, 1000);
H.label(sec, "BT03. Bảng điều phối buồng phòng (bạn sửa trạng thái và nối 2 hộp)", 40, 30);
function comp(name, fill, color, text, w, h, stroke) { const c = figma.createComponent(); c.name = name; c.fills = H.fill(fill); if (stroke) { c.strokes = H.fill(stroke); c.strokeWeight = 1; }
  c.cornerRadius = h > 30 ? 8 : 999; c.layoutMode = "HORIZONTAL"; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER"; c.paddingLeft = c.paddingRight = 10;
  c.resize(w, h); c.primaryAxisSizingMode = h > 30 ? "FIXED" : "AUTO"; c.counterAxisSizingMode = "FIXED"; c.appendChild(H.txt(text, h > 30 ? 14 : 12, "Semi Bold", color, "Label")); return c; }
const st = [comp("Status=Ready", "#DCFCE7", "#166534", "Sẵn sàng", 80, 24), comp("Status=Occupied", "#DBEAFE", "#1E40AF", "Đang ở", 80, 24), comp("Status=Dirty", "#FEF3C7", "#92400E", "Chờ dọn", 80, 24), comp("Status=Maintenance", "#E5E7EB", "#374151", "Bảo trì", 80, 24)];
st.forEach(x => sec.appendChild(x)); const ST = figma.combineAsVariants(st, sec); ST.name = "Badge/RoomStatus"; ST.x = 1520; ST.y = 100; ST.layoutMode = "VERTICAL"; ST.itemSpacing = 8; ST.paddingLeft = ST.paddingRight = ST.paddingTop = ST.paddingBottom = 12; ST.primaryAxisSizingMode = "AUTO"; ST.counterAxisSizingMode = "AUTO"; ST.strokes = H.fill("#9747FF"); ST.dashPattern = [6, 4];
const hb = [comp("State=Default", "#0F766E", "#FFFFFF", "Bàn giao", 120, 40), comp("State=Disabled", "#F3F4F6", "#9CA3AF", "Bàn giao", 120, 40, "#E5E7EB")];
hb.forEach(x => sec.appendChild(x)); const HB = figma.combineAsVariants(hb, sec); HB.name = "Button/Handover"; HB.x = 1700; HB.y = 100; HB.layoutMode = "VERTICAL"; HB.itemSpacing = 8; HB.paddingLeft = HB.paddingRight = HB.paddingTop = HB.paddingBottom = 12; HB.primaryAxisSizingMode = "AUTO"; HB.counterAxisSizingMode = "AUTO"; HB.strokes = H.fill("#9747FF"); HB.dashPattern = [6, 4];
const [F, mc] = shell(sec, "Screen/RoomBoard", 40, 100, "Phòng", 0);
H.add(mc, H.txt("Điều phối buồng phòng, sáng 26/11", 22, "Bold", "#111827", "Text/RTitle"), ["FILL", null]);
const grid = H.frame("Row/Rooms", {layout: "HORIZONTAL", gap: 16, wrap: true, counterGap: 16}); H.add(mc, grid, ["FILL", "HUG"]);
for (const [rm, type, s] of [["302", "Deluxe King", 1], ["105", "Standard Twin", 0], ["402", "Suite Ocean View", 0], ["501", "Suite Ocean", 0], ["210", "Deluxe King", 0]]) {
  const c = H.frame("Card/Room " + rm, {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 8, pad: 16}); grid.appendChild(c); c.resize(200, 100); c.counterAxisSizingMode = "FIXED"; c.primaryAxisSizingMode = "AUTO";
  H.add(c, H.txt("Phòng " + rm, 16, "Bold", "#111827", "Text/Room " + rm)); H.add(c, H.txt(type, 13, "Regular", "#6B7280", "Text/Type " + rm));
  const b = st[s].createInstance(); b.name = "RoomStatus " + rm; c.appendChild(b);
  const h = hb[0].createInstance(); h.name = "Handover " + rm; c.appendChild(h); }
const q = H.frame("Card/CancelRequest", {fill: "#FFFFFF", radius: 12, layout: "HORIZONTAL", align: "CENTER", gap: 16, pad: 16}); H.add(mc, q, ["FILL", "HUG"]);
const qt = H.txt("Yêu cầu hủy BK-9002: hủy trước 40 giờ, cọc 300.000đ", 14, "Regular", "#111827", "Text/Req"); q.appendChild(qt); qt.layoutGrow = 1;
const qb = H.frame("Button/ReviewCancel", {fill: "#FFFFFF", stroke: "#B91C1C", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); q.appendChild(qb); qb.resize(140, 40); qb.primaryAxisSizingMode = "FIXED"; qb.counterAxisSizingMode = "FIXED"; qb.appendChild(H.txt("Duyệt hủy", 14, "Bold", "#B91C1C", "Text rc"));
function modal(name, title, lines, btn, y) { const M = H.frame(name, {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 10, pad: 24}); M.resize(380, 100); M.counterAxisSizingMode = "FIXED"; M.primaryAxisSizingMode = "AUTO"; sec.appendChild(M); M.x = 1520; M.y = y;
  H.add(M, H.txt(title, 18, "Bold", "#111827", "Text/MT " + name), ["FILL", null]); lines.forEach(([n, t]) => H.add(M, H.txt(t, 14, "Regular", "#374151", n), ["FILL", null]));
  const b = H.frame("Button/OK " + name, {fill: "#0F766E", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(M, b, ["FILL", "FIXED"]); b.resize(b.width, 48); b.appendChild(H.txt(btn, 16, "Bold", "#FFFFFF", "Text okb " + name)); return M; }
modal("Modal/Handover402", "Bàn giao phòng 402", [["Text/H1", "Khách đến 09:00, giá 1.500.000đ, cọc 500.000đ"], ["Text/H2", "Phụ thu nhận sớm: ...đ"], ["Text/H3", "Tổng: ...đ. Còn phải thu: ...đ"]], "Xác nhận bàn giao", 320);
modal("Modal/Cancel9002", "Duyệt hủy BK-9002", [["Text/C1", "Hủy trước 40 giờ, cọc 300.000đ"], ["Text/C2", "Hoàn cho khách: ...đ"]], "Xác nhận duyệt", 620);
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    bt.key("Escape"); design_tab(bt)
    print("build", bt.build(BUILD))
    bt.focus("BT03", 0.45)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_bang_phong.png", [bt.canvas_box("Card/Room 501"), bt.canvas_box("Card/Room 210"), bt.canvas_box("Modal/Handover402"), bt.canvas_box("Modal/Cancel9002")], crop=CROP)
    set_variant(bt, "RoomStatus 501", "Ready", "Dirty", "hinh2_buoc1_cho_don.png")
    set_variant(bt, "Handover 501", "Default", "Disabled", "hinh3_buoc1_khoa_nut.png")
    set_variant(bt, "RoomStatus 210", "Ready", "Maintenance"); set_variant(bt, "Handover 210", "Default", "Disabled")
    add_interaction(bt, "BT03", "Handover 402", "Open overlay", "Modal/Handover402", "hinh4_buoc2_ban_giao.png", lambda b: overlay_opts(b, False), zoom=0.45)
    add_interaction(bt, "BT03", "Button/ReviewCancel", "Open overlay", "Modal/Cancel9002", "hinh5_buoc3_duyet_huy.png", lambda b: overlay_opts(b, False), zoom=0.45)
    edit_canvas(bt, "H.find('Text/H2')", "Phụ thu nhận sớm: 450.000đ")
    edit_canvas(bt, "H.find('Text/H3')", "Tổng: 1.950.000đ. Còn phải thu: 1.450.000đ")
    edit_canvas(bt, "H.find('Text/C2')", "Hoàn cho khách: 0đ (giữ cọc 300.000đ)")
    print("kiểm", bt.js("['501','210','402'].map(r=>r+':'+H.find('RoomStatus '+r).variantProperties.Status+'/'+H.find('Handover '+r).variantProperties.State)"),
          bt.js("['Handover 402','Button/ReviewCancel'].map(n=>{const a=H.find(n).reactions[0].actions[0];return n+':'+a.navigation+'/'+figma.getNodeById(a.destinationId).name})"),
          bt.js("['Modal/Handover402','Modal/Cancel9002'].map(n=>H.find(n).overlayBackgroundInteraction)"))
    bt.build(BUILD)
    bt.close()
