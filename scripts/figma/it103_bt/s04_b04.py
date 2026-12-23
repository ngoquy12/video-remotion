"""S04 bài 4: dọn cây layer màn hình Báo cáo cuối ca (xóa layer ẩn, gỡ Group thừa, đổi tên)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT04", 0, 3980, 1500, 560);
H.label(sec, "BT04. Màn hình Báo cáo cuối ca, bảng Layers đang rối (bạn dọn cái này)", 40, 30);
const scr = H.frame("Frame 1", {fill: "#F3F4F6", stroke: "#D1D5DB", w: 640, h: 400, clip: true}); scr.x = 40; scr.y = 100; sec.appendChild(scr);
const top = H.frame("Frame 12", {fill: "#B91C1C", w: 640, h: 56}); scr.appendChild(top);
const tt = H.txt("Báo cáo cuối ca - Ca sáng - Thu ngân: Lan", 16, "Bold", "#FFFFFF", "Text 3"); tt.x = 20; tt.y = 18; top.appendChild(tt);
const card = H.frame("Rectangle 40", {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 8, w: 296, h: 120}); card.x = 20; card.y = 76; scr.appendChild(card);
const c1 = H.txt("Doanh thu ca", 14, "Medium", "#6B7280", "Text 5"); c1.x = 16; c1.y = 16; card.appendChild(c1);
const c2 = H.txt("5.000.000đ", 28, "Bold", "#111827", "Text 6"); c2.x = 16; c2.y = 44; card.appendChild(c2);
const net = H.txt("Doanh thu thuần: 4.500.000đ", 16, "Semi Bold", "#047857", "Text 8"); net.x = 20; net.y = 216; scr.appendChild(net);
const g22 = figma.group([net], scr); g22.name = "Group 22";
const g21 = figma.group([g22], scr); g21.name = "Group 21";
const h1 = figma.createRectangle(); h1.name = "Rectangle 61"; h1.resize(200, 40); h1.x = 340; h1.y = 76; h1.fills = H.fill("#FDE68A"); scr.appendChild(h1); h1.visible = false;
const h2 = H.frame("Frame 44", {fill: "#DBEAFE", w: 200, h: 60}); h2.x = 340; h2.y = 140; scr.appendChild(h2); h2.visible = false;
const btn = H.frame("Rectangle 52", {fill: "#B91C1C", radius: 8, w: 200, h: 48}); btn.x = 420; btn.y = 332; scr.appendChild(btn);
const bt = H.txt("In báo cáo", 16, "Bold", "#FFFFFF", "Text 9"); bt.x = 56; bt.y = 13; btn.appendChild(bt);
const lb = H.txt("Cây layer mong đợi sau khi dọn:\n\nScreen/ShiftReport\n   Button/PrintReport\n   Text 8\n   SummaryCard/Revenue\n   Navbar/TopBar\n\n(không còn Group 21, Group 22,\nRectangle 61, Frame 44)", 16, "Medium", "#047857", "Huong dan ket qua");
lb.x = 720; lb.y = 100; sec.appendChild(lb); lb.locked = true;
return scr.children.map(n => n.name);
"""

RENAME = [("Frame 1", "Screen/ShiftReport"), ("Frame 12", "Navbar/TopBar"), ("Rectangle 40", "SummaryCard/Revenue"), ("Rectangle 52", "Button/PrintReport")]
CROP = (0, 180, 1250, 760)


def name_xy(bt, name):
    return bt.pg.evaluate("""(n)=>{const e=[...document.querySelectorAll('div,span')].find(d=>{const b=d.getBoundingClientRect();return b.x<300&&b.y>250&&b.y<940&&b.width>0&&d.children.length===0&&d.textContent===n});
        const b=e.getBoundingClientRect();if(b.x>225)return [b.x-12,b.y+b.height/2];return [b.x+Math.min(b.width,20)/2,b.y+b.height/2];}""", name)


def click_layer(bt, name, double=False):
    x, y = name_xy(bt, name)
    (bt.pg.mouse.dblclick if double else bt.pg.mouse.click)(x, y)
    bt.pg.wait_for_timeout(800)


if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    bt.focus("BT04", 0.85)
    bt.select("Rectangle 61"); bt.key("Escape")
    bt.shot("hinh1_cay_layer_roi.png", [(lambda a, b: (a[0], min(a[1], b[1]), a[2], max(a[3], b[3])))(bt.layer_box("Rectangle 61"), bt.layer_box("Frame 44")), bt.layer_box("Group 21")], crop=CROP)
    # Bước 1: xóa 2 layer ẩn
    click_layer(bt, "Rectangle 61")
    bt.shot("hinh2_buoc1_xoa_layer_an.png", [bt.layer_box("Rectangle 61")], crop=CROP)
    bt.key("Delete")
    click_layer(bt, "Frame 44"); bt.key("Delete")
    # Bước 2: gỡ 2 Group thừa
    click_layer(bt, "Group 21")
    bt.shot("hinh3_buoc2_chon_group.png", [bt.layer_box("Group 21")], crop=CROP)
    bt.key("Control+Shift+g")
    print("sau gỡ 1", bt.js("figma.currentPage.selection.map(n=>n.name)"))
    bt.key("Control+Shift+g")
    print("sau gỡ 2", bt.js("figma.currentPage.selection.map(n=>n.name)"))
    bt.key("Escape")
    bt.shot("hinh4_buoc2_da_go_group.png", [bt.layer_box("Text 8")], crop=CROP)
    # Bước 3: đổi tên
    click_layer(bt, "Frame 1", double=True)
    bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Screen/ShiftReport"); bt.pg.wait_for_timeout(500)
    bt.shot("hinh5_buoc3_doi_ten.png", [tuple(bt.js("(()=>{const b=document.activeElement.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)]})()"))], crop=CROP)
    bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    for old, new in RENAME[1:]:
        click_layer(bt, old, double=True)
        bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(new); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    bt.key("Escape")
    bt.shot("hinh6_buoc3_cay_layer_sach.png", [bt.layer_box("Screen/ShiftReport")], crop=CROP)
    print("kiểm", bt.js("(()=>{const s=H.find('Screen/ShiftReport');return s?s.children.map(n=>n.name+(n.visible?'':'(ẩn)')):null})()"))
    bt.build(BUILD)
    bt.close()
