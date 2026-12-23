"""S06 bài 11: Navigate to (bản sao màn hình nền) và Open overlay. Xóa bản sao, nối 2 hộp thoại bằng overlay."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_proto import add_interaction, overlay_opts

PAGE = "IT103 BT S06"
BUILD = r"""
const sec = H.section(page, "BT11", 0, 9120, 1900, 900);
H.label(sec, "BT11. Màn hình Gói của tôi và hai hộp thoại", 40, 30);
function scr(name, title, x, fill) { const f = H.frame(name, {fill: fill || "#F9FAFB", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 24}); f.resize(375, 640);
  f.primaryAxisSizingMode = "FIXED"; f.counterAxisSizingMode = "FIXED"; sec.appendChild(f); f.x = x; f.y = 100; H.add(f, H.txt(title, 22, "Bold", "#111827", "Text/Title " + name), ["FILL", null]); return f; }
function btn(parent, name, label, fill, color) { const b = H.frame(name, {fill, radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(parent, b, ["FILL", "FIXED"]); b.resize(b.width, 48);
  b.appendChild(H.txt(label, 16, "Bold", color || "#1A1A1E", "Text " + name)); return b; }
function dialog(name, title, body, btnLabel) { const M = H.frame(name, {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 12, pad: 24}); M.resize(320, 100); M.counterAxisSizingMode = "FIXED"; M.primaryAxisSizingMode = "AUTO";
  H.add(M, H.txt(title, 18, "Bold", "#111827", "Text/T " + name), ["FILL", null]); H.add(M, H.txt(body, 14, "Regular", "#374151", "Text/B " + name), ["FILL", null]); btn(M, "Button/OK " + name, btnLabel, "#FF6B00"); return M; }
const A = scr("Screen/MyPlanB", "Gói của tôi", 40);
btn(A, "Button/Trainer", "Chọn huấn luyện viên", "#FFFFFF"); A.findOne(n => n.name === "Button/Trainer").strokes = H.fill("#D1D5DB");
btn(A, "Button/Scan2", "Mô phỏng quét thẻ hết hạn", "#2563EB", "#FFFFFF");
const copy = scr("Screen/MyPlanB + Alert", "Gói của tôi", 460, "#E5E7EB");
const dimmed = dialog("Alert copy", "Thẻ đã hết hạn", "Vui lòng gia hạn để check-in.", "Gia hạn"); copy.appendChild(dimmed); dimmed.layoutPositioning = "ABSOLUTE"; dimmed.x = 27; dimmed.y = 220;
H.label(sec, "Cách A (bản sao màn hình nền có hộp)", 460, 66, "#B91C1C", 14);
const al = dialog("Alert/Expired2", "Thẻ đã hết hạn", "Vui lòng gia hạn để check-in.", "Gia hạn"); sec.appendChild(al); al.x = 900; al.y = 100;
const tr = dialog("Modal/Trainer", "Chọn huấn luyện viên", "Anh Minh, chị Hà, anh Tuấn", "Xong"); sec.appendChild(tr); tr.x = 900; tr.y = 400;
H.label(sec, "Cách B (Frame hộp riêng, dùng Open overlay)", 900, 66, "#047857", 14);
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT11", 0.6)
    bt.shot("hinh1_hai_cach.png", [bt.canvas_box("Screen/MyPlanB + Alert"), bt.canvas_box("Alert/Expired2"), bt.canvas_box("Modal/Trainer")], crop=(300, 60, 1640, 945))
    # Bước 1: xóa bản sao
    bt.select("Screen/MyPlanB + Alert"); click_layer(bt, "Screen/MyPlanB + Alert")
    bt.shot("hinh2_buoc1_xoa_ban_sao.png", [bt.layer_box("Screen/MyPlanB + Alert")])
    bt.key("Delete")
    # Bước 2: quét thẻ -> overlay cảnh báo, không đóng khi chạm ngoài
    add_interaction(bt, "BT11", "Button/Scan2", "Open overlay", "Alert/Expired2", "hinh3_buoc2_canh_bao.png", lambda b: overlay_opts(b, False))
    # Bước 3: chọn HLV -> overlay, đóng khi chạm ngoài
    add_interaction(bt, "BT11", "Button/Trainer", "Open overlay", "Modal/Trainer", "hinh4_buoc3_hlv.png", lambda b: overlay_opts(b, True))
    print("kiểm", bt.js("!!H.find('Screen/MyPlanB + Alert')"), bt.js("['Button/Scan2','Button/Trainer'].map(n=>{const r=H.find(n).reactions[0];return n+':'+r.actions[0].navigation+'/'+figma.getNodeById(r.actions[0].destinationId).name})"),
          bt.js("['Alert/Expired2','Modal/Trainer'].map(n=>n+':'+H.find(n).overlayBackgroundInteraction+':'+H.find(n).overlayBackground.type)"))
    bt.build(BUILD)
    bt.close()
