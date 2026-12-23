"""S04 bài 2: Constraints khi màn hình thu ngân đổi từ 1024 sang 1280."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT02", 0, 2000, 1500, 1120);
H.label(sec, "BT02. Màn hình thu ngân rộng 1024px (bạn sửa cái này)", 40, 30);
const scr = H.frame("POS Screen", {fill: "#F3F4F6", stroke: "#D1D5DB", w: 1024, h: 600, clip: true});
scr.x = 40; scr.y = 90; sec.appendChild(scr);
const top = H.frame("Rectangle 3", {fill: "#B91C1C", w: 1024, h: 56}); top.x = 0; top.y = 0; scr.appendChild(top);
const tt = H.txt("Highlands POS - Quầy 02", 18, "Bold", "#FFFFFF", "Text 1"); tt.x = 24; tt.y = 16; top.appendChild(tt);
const menu = H.frame("Frame 7", {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 8, w: 640, h: 512}); menu.x = 16; menu.y = 72; scr.appendChild(menu);
const mt = H.txt("Danh sách món", 16, "Semi Bold", "#374151", "Text 2"); mt.x = 16; mt.y = 16; menu.appendChild(mt);
const names = ["Trà sen vàng","Phin sữa đá","Freeze trà xanh","Bạc xỉu","Trà thạch đào","Cold brew"];
for (let i = 0; i < 6; i++) { const c = H.frame("Card " + (i+1), {fill: "#FEF3C7", radius: 8, w: 192, h: 120}); c.x = 16 + (i % 3) * 208; c.y = 56 + Math.floor(i / 3) * 136; menu.appendChild(c);
  const ct = H.txt(names[i], 14, "Medium", "#92400E"); ct.x = 12; ct.y = 12; c.appendChild(ct); }
const rec = H.frame("Frame 12", {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 8, w: 336, h: 512}); rec.x = 672; rec.y = 72; scr.appendChild(rec);
const rt = H.txt("Hóa đơn", 16, "Semi Bold", "#374151", "Text 3"); rt.x = 16; rt.y = 16; rec.appendChild(rt);
const pay = H.frame("Button 2", {fill: "#B91C1C", radius: 8, w: 304, h: 48}); pay.x = 16; pay.y = 448; rec.appendChild(pay);
const pt = H.txt("Thanh toán 55.000đ", 16, "Bold", "#FFFFFF", "Text 4"); pt.x = 84; pt.y = 13; pay.appendChild(pt);
for (const n of [top, menu, rec]) n.constraints = {horizontal: "MIN", vertical: "MIN"};
H.label(sec, "Kết quả mong đợi khi kéo rộng ra 1280px (thu nhỏ để xem)", 40, 740, "#047857");
const ok = scr.clone(); ok.name = "Ket qua mong doi"; sec.appendChild(ok); ok.x = 40; ok.y = 790;
ok.findAll(() => true).forEach(n => n.name = n.name + " ");
const [a, b, c] = ["Rectangle 3 ", "Frame 7 ", "Frame 12 "].map(n => ok.findOne(x => x.name === n));
a.constraints = {horizontal: "STRETCH", vertical: "MIN"}; b.constraints = {horizontal: "STRETCH", vertical: "MIN"}; c.constraints = {horizontal: "MAX", vertical: "MIN"};
ok.resize(1280, 600); ok.rescale(0.5); ok.locked = true;
return [scr.width, ok.width];
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    # Hình 1: màn hình 1024 đang đúng; minh hoạ lỗi bằng cách kéo thử 1280 rồi hoàn tác
    bt.focus("BT02", 0.55)
    bt.shot("hinh1_man_hinh_1024.png", crop=(300, 60, 1670, 945))
    bt.js("(()=>{H.find('POS Screen').resize(1280,600)})()"); bt.pg.wait_for_timeout(600)
    bt.focus("POS Screen", 0.7)
    bt.shot("hinh2_loi_khi_1280.png", [bt.canvas_box("Frame 12")], crop=(300, 60, 1670, 945))
    bt.js("(()=>{H.find('POS Screen').resize(1024,600)})()")
    bt.focus("POS Screen", 0.7)
    # Bước 1: hóa đơn bám phải
    bt.select("Frame 12")
    cbtn = bt.panel_box("Constraints")
    if not bt.js("!!document.querySelector('[aria-label=\"Constraints\"][aria-expanded=\"true\"]')"):
        bt.click_box(cbtn)
    dd = bt.text_box("Left", "right")
    bt.click_box(dd)
    opt = bt.menu_box("Right")
    bt.shot("hinh3_buoc1_hoa_don_right.png", [bt.layer_box("Frame 12"), cbtn, opt])
    bt.click_box(opt)
    # Bước 2: thanh đỏ và danh sách món giãn hai bên
    bt.select("Rectangle 3", "Frame 7")
    dd = bt.text_box("Left", "right"); bt.click_box(dd)
    opt = bt.menu_box("Left + Right")
    bt.shot("hinh4_buoc2_left_and_right.png", [bt.layer_box("Rectangle 3"), opt])
    bt.click_box(opt)
    # Bước 3: kéo rộng 1280
    bt.select("POS Screen")
    wb = bt.type_into("Width", 1280)
    bt.focus("POS Screen", 0.7); bt.select("POS Screen")
    bt.shot("hinh5_buoc3_rong_1280.png", [bt.panel_box("Width"), bt.canvas_box("Frame 12")])
    print("kiểm", bt.node("Frame 12", ["x", "width"]), bt.node("Rectangle 3", ["width"]), bt.node("Frame 7", ["width"]),
          bt.node("Frame 12", ["constraints"]))
    # đặt lại trạng thái lỗi cho sinh viên
    bt.build(BUILD)
    bt.close()
