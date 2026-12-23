"""S05 bài 5: màn hình thanh toán viện phí. Nhân bản Desktop -> Mobile 375, đổi Row/Content sang dọc, khối Fill, padding 16."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer

PAGE = "IT103 BT S05"
BUILD = r"""
const sec = H.section(page, "BT05", 0, 3960, 1980, 1000);
H.label(sec, "BT05. Màn hình thanh toán viện phí bản Desktop 1440px (bạn làm thêm bản Mobile)", 40, 30);
const F = H.frame("Frame/Desktop", {fill: "#F9FAFB", stroke: "#D1D5DB", layout: "VERTICAL", gap: 24, pad: 32}); sec.appendChild(F); F.x = 40; F.y = 90;
F.resize(1440, 100); F.counterAxisSizingMode = "FIXED"; F.primaryAxisSizingMode = "AUTO"; F.strokesIncludedInLayout = false;
H.add(F, H.txt("Thanh toán viện phí: Bệnh nhân Nguyễn Văn An (có BHYT)", 24, "Bold", "#111827", "Text/Title"), ["FILL", null]);
const R = H.frame("Row/Content", {layout: "HORIZONTAL", gap: 24}); H.add(F, R, ["FILL", "HUG"]);
const T = H.frame("Table/Cost", {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 12, layout: "VERTICAL", gap: 0, pad: [8, 16, 8, 16]}); H.add(R, T, ["FILL", "HUG"]);
[["Khám bệnh (trong danh mục BHYT)", "200.000đ", "#111827"], ["Xét nghiệm (trong danh mục BHYT)", "150.000đ", "#111827"], ["BHYT chi trả 80%", "-280.000đ", "#047857"], ["Thuốc ngoài danh mục (tự trả 100%)", "85.000đ", "#111827"]].forEach(([a, b, c], i) => {
  const r = H.frame("Row/Cost " + (i + 1), {layout: "HORIZONTAL", justify: "SPACE_BETWEEN", align: "CENTER", gap: 16}); H.add(T, r, ["FILL", "FIXED"]); r.resize(r.width, 48);
  H.add(r, H.txt(a, 15, "Regular", "#374151", "Text/Item " + (i + 1)), ["FILL", null]); r.appendChild(H.txt(b, 15, "Semi Bold", c, "Text/Amount " + (i + 1))); });
const S = H.frame("Panel/Summary", {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 12, layout: "VERTICAL", gap: 16, pad: 24}); R.appendChild(S); S.resize(360, 100); S.layoutSizingHorizontal = "FIXED"; S.layoutSizingVertical = "HUG";
H.add(S, H.txt("Tổng phải trả", 15, "Regular", "#6B7280", "Text/TotalLabel"), ["FILL", null]); H.add(S, H.txt("155.000đ", 32, "Bold", "#111827", "Text/Total"), ["FILL", null]);
const b = H.frame("Button/Pay", {fill: "#2563EB", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(S, b, ["FILL", "FIXED"]); b.resize(b.width, 48); b.appendChild(H.txt("Thanh toán 155.000đ", 16, "Bold", "#FFFFFF", "Text/PayLabel"));
return [F.width, T.width, S.width];
"""

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("Frame/Desktop", 0.6)
    if mode == "probe":
        bt.select("Row/Content")
        print(bt.js('''[...document.querySelectorAll('[aria-label],[data-tooltip]')].filter(d=>{const b=d.getBoundingClientRect();return b.x>1600&&b.width>0&&b.y>250&&b.y<320}).map(d=>(d.getAttribute('aria-label')||'')+'|'+(d.getAttribute('data-tooltip')||'')+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))'''))
        bt.close(); sys.exit()
    CROP = (300, 60, 1640, 945)

    def msel(name):
        """chọn layer bên trong Frame/Mobile (tên trùng với bản Desktop) rồi nhấp thật vào dòng Layers."""
        bt.js("figma.currentPage.selection=[]"); bt.key("Escape"); bt.pg.keyboard.press("Alt+l"); bt.pg.wait_for_timeout(300)
        bt.js("(n)=>{figma.currentPage.selection=[H.find('Frame/Mobile',H.find('BT05')).findOne(x=>x.name===n)]}", name); bt.pg.wait_for_timeout(700)
        click_layer(bt, name)
        assert bt.js("figma.currentPage.selection.length===1&&(()=>{let x=figma.currentPage.selection[0];while(x&&x.name!=='Frame/Mobile')x=x.parent;return !!x})()"), name

    bt.shot("hinh1_ban_desktop.png", [bt.canvas_box("Table/Cost"), bt.canvas_box("Panel/Summary")], crop=CROP)
    # Bước 1: nhân bản, đổi tên, W 375
    bt.js("figma.currentPage.selection=[]"); bt.key("Escape"); bt.pg.keyboard.press("Alt+l")
    bt.focus("BT05", 0.6); fb = bt.js("(()=>{const x=H.find('Frame/Desktop',H.find('BT05'));const b=x.absoluteBoundingBox;const v=figma.viewport.bounds;const z=figma.viewport.zoom;const r=document.querySelector('canvas').getBoundingClientRect();return [r.x+(b.x-v.x)*z+20,r.y+(b.y-v.y)*z-9]})()")
    bt.pg.mouse.click(*fb); bt.pg.wait_for_timeout(700)
    print("chọn", bt.js("figma.currentPage.selection.map(n=>n.name+'/'+n.parent.name)"))
    bt.key("Control+d")
    assert bt.js("figma.currentPage.selection[0].parent.name") == "BT05"
    bt.key("Control+r"); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Frame/Mobile"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(700)
    print("frames", bt.js("figma.currentPage.findAll(n=>n.name.startsWith('Frame/')).map(n=>[n.name,n.x])"))
    bt.js("figma.currentPage.selection=[H.find('Frame/Mobile',H.find('BT05'))]"); bt.pg.wait_for_timeout(600); bt.type_into("Width", 375)
    bt.focus("Frame/Mobile", 0.85); bt.js("figma.currentPage.selection=[H.find('Frame/Mobile',H.find('BT05'))]"); bt.pg.wait_for_timeout(600)
    bt.shot("hinh2_buoc1_mobile_vo.png", [bt.layer_box("Frame/Mobile"), bt.panel_box("Width"), bt.canvas_box("Frame/Mobile")])
    print("b1", bt.js("H.find('Frame/Mobile',H.find('BT05')).findOne(n=>n.name==='Panel/Summary').absoluteBoundingBox.x+360-H.find('Frame/Mobile',H.find('BT05')).absoluteBoundingBox.x"), bt.js("Math.round(H.find('Frame/Mobile',H.find('BT05')).findOne(n=>n.name==='Table/Cost').width)"))
    # Bước 2: Row/Content dọc
    msel("Row/Content")
    v = bt.panel_box("Vertical")
    bt.shot("hinh3_buoc2_chon_vertical.png", [bt.layer_box("Row/Content"), v])
    bt.click_box(v)
    print("b2", bt.js("H.find('Frame/Mobile',H.find('BT05')).findOne(n=>n.name==='Row/Content').layoutMode"), bt.js("['Table/Cost','Panel/Summary'].map(n=>{const x=H.find('Frame/Mobile',H.find('BT05')).findOne(y=>y.name===n);return n+':'+x.layoutSizingHorizontal+':'+Math.round(x.width)})"))
    # Bước 3: hai khối Fill
    msel("Table/Cost"); bt.key("Control+a")
    print("chọn", bt.js("figma.currentPage.selection.map(n=>n.name)"))
    bt.open_dropdown("Width"); opt = bt.menu_box("Fill container")
    bt.shot("hinh4_buoc3_fill.png", [bt.layer_box("Table/Cost"), opt])
    bt.click_box(opt)
    # Bước 4: padding 16
    bt.js("figma.currentPage.selection=[H.find('Frame/Mobile',H.find('BT05'))]"); bt.pg.wait_for_timeout(600); ph = bt.type_into("Horizontal padding", 16); pv = bt.type_into("Vertical padding", 16)
    bt.focus("Frame/Mobile", 0.85); bt.js("figma.currentPage.selection=[H.find('Frame/Mobile',H.find('BT05'))]"); bt.pg.wait_for_timeout(600)
    bt.shot("hinh5_buoc4_mobile_xong.png", [bt.panel_box("Horizontal padding"), bt.panel_box("Vertical padding"), bt.canvas_box("Frame/Mobile")])
    print("kiểm", bt.js("['Row/Content','Table/Cost','Panel/Summary','Button/Pay'].map(n=>{const x=H.find('Frame/Mobile',H.find('BT05')).findOne(y=>y.name===n);return n+':'+(x.layoutMode||'')+':'+x.layoutSizingHorizontal+':'+Math.round(x.width)})"), bt.node("Frame/Mobile", ["width", "height", "paddingLeft"]))
    # Điểm cộng: kịch bản không BHYT trên Mobile
    msel("Row/Cost 3"); bt.key("Delete")
    print("bonus", bt.js("H.find('Frame/Mobile',H.find('BT05')).findOne(n=>n.name==='Table/Cost').children.map(n=>n.name)"), bt.js("H.find('Frame/Desktop',H.find('BT05')).findOne(n=>n.name==='Table/Cost').children.length"))
    bt.build(BUILD)
    bt.close()
