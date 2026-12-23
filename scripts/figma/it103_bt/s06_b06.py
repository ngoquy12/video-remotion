"""S06 bài 6: đọc số đo AI Checker, sửa màn hình Gia hạn VIP: thu nhỏ ảnh, xóa huy hiệu, tăng khoảng trống quanh nút."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer

PAGE = "IT103 BT S06"
BUILD = r"""
const sec = H.section(page, "BT06", 0, 4300, 1000, 900);
H.label(sec, "BT06. Màn hình Gia hạn gói VIP (bạn sửa theo số đo AI Checker)", 40, 30);
const S = H.frame("Screen/RenewVIP", {fill: "#FFFFFF", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 20}); S.resize(375, 760); S.primaryAxisSizingMode = "FIXED"; S.counterAxisSizingMode = "FIXED";
sec.appendChild(S); S.x = 40; S.y = 90;
H.add(S, H.txt("Gia hạn gói VIP", 22, "Bold", "#111827", "Text/Title"), ["FILL", null]);
const img = H.frame("Image/Trainer", {fill: "#FDBA74", radius: 12, layout: "VERTICAL", align: "CENTER", justify: "CENTER"}); H.add(S, img, ["FILL", "FIXED"]); img.resize(img.width, 240);
img.appendChild(H.txt("Ảnh huấn luyện viên", 16, "Semi Bold", "#7C2D12", "Text img"));
const bd = H.frame("Badge/Sale", {fill: "#DC2626", radius: 999, layout: "HORIZONTAL", pad: [8, 16, 8, 16]}); bd.primaryAxisSizingMode = "AUTO"; bd.counterAxisSizingMode = "AUTO"; S.appendChild(bd);
bd.appendChild(H.txt("GIẢM SỐC 30%", 16, "Bold", "#FFFFFF", "Text sale"));
H.add(S, H.txt("Gói VIP 12 tháng", 18, "Semi Bold", "#111827", "Text/Plan"), ["FILL", null]);
H.add(S, H.txt("4.200.000đ  (350.000đ / tháng)", 16, "Regular", "#374151", "Text/Price"), ["FILL", null]);
const cta = H.frame("Row/CTA", {fill: "#F9FAFB", layout: "VERTICAL", pad: 16}); H.add(S, cta, ["FILL", "HUG"]);
const b = H.frame("Button/Renew", {fill: "#FF6B00", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(cta, b, ["FILL", "FIXED"]); b.resize(b.width, 48);
b.appendChild(H.txt("Gia hạn ngay", 16, "Bold", "#1A1A1E", "Text renew"));
return [img.height, cta.paddingTop];
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("Screen/RenewVIP", 0.85)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_man_hinh_truoc.png", [bt.canvas_box("Image/Trainer"), bt.canvas_box("Badge/Sale"), bt.canvas_box("Button/Renew")], crop=CROP)
    # Bước 1: ảnh cao 80
    bt.select("Image/Trainer"); click_layer(bt, "Image/Trainer"); h = bt.type_into("Height", 80)
    bt.shot("hinh2_buoc1_anh_80.png", [bt.layer_box("Image/Trainer"), bt.panel_box("Height")])
    # Bước 2: xóa huy hiệu
    bt.select("Badge/Sale"); click_layer(bt, "Badge/Sale"); bt.key("Delete")
    # Bước 3: khoảng trống quanh nút 24
    bt.select("Row/CTA"); click_layer(bt, "Row/CTA")
    ph = bt.type_into("Horizontal padding", 24); pv = bt.type_into("Vertical padding", 24)
    bt.shot("hinh3_buoc3_padding_24.png", [bt.layer_box("Row/CTA"), bt.panel_box("Horizontal padding"), bt.panel_box("Vertical padding")])
    bt.focus("Screen/RenewVIP", 0.85)
    bt.shot("hinh4_sau_khi_sua.png", [bt.canvas_box("Screen/RenewVIP")], crop=CROP)
    print("kiểm", bt.node("Image/Trainer", ["height"]), bt.js("!!H.find('Badge/Sale')"), bt.node("Row/CTA", ["paddingTop", "paddingLeft"]))
    bt.build(BUILD)
    bt.close()
