"""S05 bài 3: bảng điều phối hàng chờ 1440 -> 1200. Section/Queue Fill, thêm ô sức chứa bằng Ctrl+D, sửa số tiền sai trong bản nháp AI."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s04_b11 import start_edit

PAGE = "IT103 BT S05"
BUILD = r"""
const sec = H.section(page, "BT03", 0, 2020, 1560, 820);
H.label(sec, "BT03. Màn hình điều phối hàng chờ rộng 1440px (bạn sửa cái này)", 40, 30);
const M = H.frame("MainContainer", {fill: "#F9FAFB", stroke: "#D1D5DB", layout: "VERTICAL", gap: 24, pad: 32}); sec.appendChild(M); M.x = 40; M.y = 90;
M.resize(1440, 100); M.counterAxisSizingMode = "FIXED"; M.primaryAxisSizingMode = "AUTO"; M.strokesIncludedInLayout = false;
M.appendChild(H.txt("Điều phối hàng chờ: Phòng khám đa khoa, sáng 26/11", 24, "Bold", "#111827", "Text/Title"));
const R = H.frame("Row/Content", {layout: "HORIZONTAL", gap: 24}); H.add(M, R, ["FILL", "HUG"]);
const Q = H.frame("Section/Queue", {fill: "#F3F4F6", radius: 12, layout: "VERTICAL", gap: 12, pad: 16}); R.appendChild(Q); Q.resize(932, 100); Q.layoutSizingHorizontal = "FIXED"; Q.layoutSizingVertical = "HUG";
H.add(Q, H.txt("Hàng chờ (ưu tiên lên đầu)", 16, "Semi Bold", "#111827", "Text/QueueTitle"));
[["Q-001", "Ông Phạm Văn Hải", "73 tuổi, có BHYT", "Thu 40.000đ", "Ưu tiên"], ["Q-002", "Chị Đỗ Thu Hà", "29 tuổi, mang thai, không có BHYT", "Thu 40.000đ", "Ưu tiên"], ["Q-003", "Anh Vũ Minh Khôi", "32 tuổi, có BHYT", "Thu 40.000đ", ""]].forEach(([id, nm, info, fee, bd]) => {
  const c = H.frame("Card/Patient " + id, {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 8, layout: "HORIZONTAL", align: "CENTER", gap: 16, pad: 16}); H.add(Q, c, ["FILL", "HUG"]);
  const col = H.frame("Column/PatientInfo " + id, {layout: "VERTICAL", gap: 4}); H.add(c, col, ["FILL", "HUG"]);
  H.add(col, H.txt(id + "  " + nm, 16, "Semi Bold", "#111827", "Text/Name " + id), ["FILL", null]); H.add(col, H.txt(info, 14, "Regular", "#6B7280", "Text/Info " + id), ["FILL", null]);
  if (bd) { const b = H.frame("Badge/Priority " + id, {fill: "#FEF3C7", radius: 999, layout: "HORIZONTAL", pad: [4, 12, 4, 12]}); b.primaryAxisSizingMode = "AUTO"; b.counterAxisSizingMode = "AUTO"; b.appendChild(H.txt(bd, 13, "Semi Bold", "#92400E", "Text badge " + id)); c.appendChild(b); }
  c.appendChild(H.txt(fee, 16, "Bold", "#111827", "Text/Fee " + id)); });
const DL = H.frame("Section/DoctorLoad", {fill: "#F3F4F6", radius: 12, layout: "VERTICAL", gap: 12, pad: 16}); R.appendChild(DL); DL.resize(420, 100); DL.layoutSizingHorizontal = "FIXED"; DL.layoutSizingVertical = "HUG";
H.add(DL, H.txt("Tải của bác sĩ (08:00 - 09:00)", 16, "Semi Bold", "#111827", "Text/LoadTitle"));
function slot(n, on, k) { const s = figma.createRectangle(); s.name = "Slot " + n; s.resize(16, 16); s.cornerRadius = 4; s.fills = on ? H.fill(k) : []; s.strokes = H.fill(k); s.strokeWeight = 1.5; return s; }
[["Doctor 1", "BS. Tim mạch", 3, 4, "Đã nhận 3/5, còn 2 chỗ", "#2563EB"], ["Doctor 2", "BS. Nội tổng quát", 5, 5, "Đã nhận 5/5, khung giờ đã đầy", "#B91C1C"]].forEach(([id, nm, on, n, txt, k]) => {
  const c = H.frame("Card/" + id, {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 8, layout: "VERTICAL", gap: 8, pad: 16}); H.add(DL, c, ["FILL", "HUG"]);
  H.add(c, H.txt(nm, 16, "Semi Bold", "#111827", "Text/Doctor " + id));
  const rc = H.frame("Row/Capacity " + id, {layout: "HORIZONTAL", gap: 8}); c.appendChild(rc); rc.primaryAxisSizingMode = "AUTO"; rc.counterAxisSizingMode = "AUTO";
  for (let i = 1; i <= n; i++) rc.appendChild(slot(i, i <= on, k));
  H.add(c, H.txt(txt, 14, "Medium", k, "Text/Count " + id));
  if (id === "Doctor 2") { const t = H.txt("Gợi ý: chọn bác sĩ khác hoặc khung 09:00 - 10:00", 13, "Regular", "#6B7280", "Text/Suggest"); H.add(c, t, ["FILL", null]); t.visible = false; } });
return [M.width, Q.width, DL.width];
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("MainContainer", 0.62)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_man_hinh_1440.png", [bt.canvas_box("Section/Queue"), bt.canvas_box("Section/DoctorLoad")], crop=CROP)
    # Bước 1: thu về 1200 thấy lỗi
    bt.select("MainContainer"); bt.type_into("Width", 1200)
    bt.focus("MainContainer", 0.62); bt.select("MainContainer")
    bt.shot("hinh2_buoc1_1200_tran.png", [bt.panel_box("Width"), bt.canvas_box("Section/DoctorLoad")])
    print("b1", bt.node("MainContainer", ["width"]), bt.node("Section/Queue", ["width"]), bt.js("Math.round(H.find('Section/DoctorLoad').absoluteBoundingBox.x+420-H.find('MainContainer').absoluteBoundingBox.x)"))
    # Bước 2: Queue Fill
    bt.select("Section/Queue"); click_layer(bt, "Section/Queue")
    bt.open_dropdown("Width"); opt = bt.menu_box("Fill container")
    bt.shot("hinh3_buoc2_queue_fill.png", [bt.layer_box("Section/Queue"), opt])
    bt.click_box(opt)
    bt.focus("MainContainer", 0.62); bt.select("Section/Queue")
    bt.shot("hinh4_buoc2_xong.png", [bt.panel_box("Width"), bt.canvas_box("Section/Queue"), bt.canvas_box("Section/DoctorLoad")])
    print("b2", bt.node("Section/Queue", ["width", "layoutSizingHorizontal"]), bt.node("Section/DoctorLoad", ["width"]))
    # Bước 3: ô sức chứa
    bt.select("Slot 4"); click_layer(bt, "Slot 4"); bt.key("Control+d")
    bt.focus("Section/DoctorLoad", 1.2); bt.select("Row/Capacity Doctor 1")
    bt.shot("hinh5_buoc3_o_suc_chua.png", [bt.layer_box("Row/Capacity Doctor 1"), bt.panel_box("Width"), bt.canvas_box("Row/Capacity Doctor 1")])
    print("b3", bt.js("H.find('Row/Capacity Doctor 1').children.map(n=>n.name)"), bt.node("Row/Capacity Doctor 1", ["width"]))
    # Bước 4: sửa số tiền Q-002
    bt.focus("Section/Queue", 0.9)
    start_edit(bt, "Text/Fee Q-002"); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Thu 200.000đ"); bt.pg.wait_for_timeout(400)
    bt.shot("hinh6_buoc4_sua_tien.png", [bt.layer_box("Text/Fee Q-002"), bt.canvas_box("Text/Fee Q-002")])
    bt.key("Escape"); bt.key("Escape")
    print("b4", bt.node("Text/Fee Q-002", ["characters"]))
    # Điểm cộng
    bt.select("Text/Suggest"); click_layer(bt, "Text/Suggest"); bt.key("Control+Shift+h")
    print("bonus", bt.node("Text/Suggest", ["visible"]))
    bt.build(BUILD)
    bt.close()
