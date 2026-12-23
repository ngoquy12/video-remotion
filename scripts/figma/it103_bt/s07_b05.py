"""S07 bài 5: hóa đơn phiên sạc 2 kịch bản. Điền dòng phụ phí (Text + Boolean), nhân bản hóa đơn B (bỏ phụ phí, Banner Info), nối PIN overlay -> thành công."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_b04 import proto_tab, design_tab
from s06_proto import add_interaction, overlay_opts, dump
from s06_b01 import edit_canvas

PAGE = "IT103 BT S07"
BUILD = r"""
const sec = H.section(page, "BT05", 0, 4360, 2000, 1080);
H.label(sec, "BT05. Hóa đơn phiên sạc (kịch bản A) và luồng thanh toán", 40, 30);
const R = figma.createComponent(); R.name = "Row/BillLine"; R.layoutMode = "HORIZONTAL"; R.itemSpacing = 8; R.counterAxisAlignItems = "CENTER"; R.resize(311, 32); R.primaryAxisSizingMode = "FIXED"; R.counterAxisSizingMode = "AUTO";
const lb = H.txt("Tiền điện", 14, "Regular", "#374151", "Label"); R.appendChild(lb); lb.layoutGrow = 1; lb.textAutoResize = "HEIGHT";
const ic = H.frame("Icon/Info", {fill: "#FEF3C7", radius: 999, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); ic.resize(20, 20); ic.primaryAxisSizingMode = "FIXED"; ic.counterAxisSizingMode = "FIXED"; R.appendChild(ic); ic.appendChild(H.txt("i", 12, "Bold", "#92400E", "Text i"));
const am = H.txt("0đ", 14, "Semi Bold", "#111827", "Amount"); R.appendChild(am);
const kL = R.addComponentProperty("label", "TEXT", "Tiền điện"); const kA = R.addComponentProperty("amount", "TEXT", "0đ"); const kI = R.addComponentProperty("showInfo", "BOOLEAN", false);
lb.componentPropertyReferences = {characters: kL}; am.componentPropertyReferences = {characters: kA}; ic.componentPropertyReferences = {visible: kI};
sec.appendChild(R); R.x = 40; R.y = 100;
function ban(type, fill, color, text) { const c = figma.createComponent(); c.name = "Type=" + type; c.fills = H.fill(fill); c.cornerRadius = 8; c.layoutMode = "HORIZONTAL"; c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 12; c.resize(311, 40); c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "AUTO";
  const t = H.txt(text, 13, "Medium", color, "Text notice"); c.appendChild(t); t.layoutGrow = 1; t.textAutoResize = "HEIGHT"; return c; }
const bs = [ban("Warning", "#FEF3C7", "#92400E", "Có phụ phí vì xe đỗ quá 30 phút sau khi sạc đầy."), ban("Info", "#CCFBF1", "#0F766E", "Phiên sạc ngắt do cổng vượt 70 độ C nên không tính phụ phí.")];
bs.forEach(b => sec.appendChild(b)); const BN = figma.combineAsVariants(bs, sec); BN.name = "Banner/Notice"; BN.x = 40; BN.y = 180; BN.layoutMode = "VERTICAL"; BN.itemSpacing = 8; BN.paddingLeft = BN.paddingRight = BN.paddingTop = BN.paddingBottom = 12; BN.primaryAxisSizingMode = "AUTO"; BN.counterAxisSizingMode = "AUTO"; BN.strokes = H.fill("#9747FF"); BN.dashPattern = [6, 4];
H.label(sec, "Component có sẵn", 40, 70, "#6B7280", 14);
const A = H.frame("Screen/BillA", {fill: "#FFFFFF", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 32}); A.resize(375, 640); A.primaryAxisSizingMode = "FIXED"; A.counterAxisSizingMode = "FIXED"; sec.appendChild(A); A.x = 440; A.y = 100;
H.add(A, H.txt("Hóa đơn phiên sạc", 22, "Bold", "#111827", "Text/Title"), ["FILL", null]);
const bi = bs[0].createInstance(); bi.name = "Banner"; H.add(A, bi, ["FILL", null]);
const r1 = R.createInstance(); r1.name = "Row Energy"; H.add(A, r1, ["FILL", null]); r1.setProperties({[kL]: "Cổng DC: 42,8 kWh x 4.500đ", [kA]: "192.600đ"});
const r2 = R.createInstance(); r2.name = "Row Fee"; H.add(A, r2, ["FILL", null]); r2.setProperties({[kL]: "Phụ phí đỗ quá giờ", [kA]: "...đ"});
H.add(A, H.txt("Tổng thanh toán: ...đ", 20, "Bold", "#111827", "Text/Total"), ["FILL", null]);
const pb = H.frame("Button/Pay", {fill: "#0F766E", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(A, pb, ["FILL", "FIXED"]); pb.resize(pb.width, 48); pb.appendChild(H.txt("Thanh toán ...đ", 16, "Bold", "#FFFFFF", "Text/PayLabel"));
const P = H.frame("Modal/PIN", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 12, pad: 24}); P.resize(320, 100); P.counterAxisSizingMode = "FIXED"; P.primaryAxisSizingMode = "AUTO"; sec.appendChild(P); P.x = 1300; P.y = 100;
H.add(P, H.txt("Nhập mã PIN ví điện tử", 18, "Bold", "#111827", "Text/PinTitle"), ["FILL", null]);
const row = H.frame("Row/PinBoxes", {layout: "HORIZONTAL", gap: 12}); P.appendChild(row); row.primaryAxisSizingMode = "AUTO"; row.counterAxisSizingMode = "AUTO";
for (let i = 0; i < 4; i++) { const b = H.frame("Pin " + (i + 1), {fill: "#F9FAFB", stroke: "#6B7280", radius: 8}); b.resize(48, 48); row.appendChild(b); }
const cp = H.frame("Button/ConfirmPin", {fill: "#0F766E", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(P, cp, ["FILL", "FIXED"]); cp.resize(cp.width, 48); cp.appendChild(H.txt("Xác nhận", 16, "Bold", "#FFFFFF", "Text cp"));
const D = H.frame("Screen/PaySuccess", {fill: "#ECFDF5", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 32}); D.resize(375, 640); D.primaryAxisSizingMode = "FIXED"; D.counterAxisSizingMode = "FIXED"; sec.appendChild(D); D.x = 1300; D.y = 300;
H.add(D, H.txt("Thanh toán thành công", 22, "Bold", "#065F46", "Text/Done"), ["FILL", null]);
const hb = H.frame("Button/BackHome", {fill: "#FFFFFF", stroke: "#0F766E", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(D, hb, ["FILL", "FIXED"]); hb.resize(hb.width, 48); hb.appendChild(H.txt("Về trang chính", 16, "Bold", "#0F766E", "Text home"));
D.y = 380;
return "ok";
"""


def sel_in(bt, expr):
    bt.key("Escape"); design_tab(bt)
    bt.js("figma.currentPage.selection=[]"); bt.key("Escape"); bt.pg.keyboard.press("Alt+l"); bt.pg.wait_for_timeout(300)
    nm = bt.js("(e)=>{const x=eval(e);figma.currentPage.selection=[x];return x.name}", expr); bt.pg.wait_for_timeout(800)
    click_layer(bt, nm); return nm


def panel_btn(bt, text):
    return bt._box("""(t)=>{const e=[...document.querySelectorAll('button')].find(d=>d.textContent.trim()===t&&d.getBoundingClientRect().x>1600&&d.getBoundingClientRect().y<400&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)];}""", text)


def prop_input(bt, value):
    return bt._box("""(v)=>{const es=[...document.querySelectorAll('input,textarea,[contenteditable=true]')].filter(d=>{const b=d.getBoundingClientRect();return b.x>1600&&b.width>40&&b.y<400&&(d.value===v||d.textContent.trim()===v)});if(!es.length)return null;const b=es[0].getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)];}""", value)


def type_prop(bt, box, txt):
    bt.click_box(box, double=True); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(txt); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)


def bool_switch(bt):
    """công tắc Boolean: input nằm ngay dưới dòng amount trong vùng thuộc tính."""
    return tuple(bt.js("""(()=>{const lab=[...document.querySelectorAll('div,span,label')].find(d=>d.children.length===0&&d.textContent.trim()==='showInfo'&&d.getBoundingClientRect().x>1600&&d.getBoundingClientRect().width>0);const r=lab.getBoundingClientRect();
        const row=[...document.querySelectorAll('input')].filter(d=>{const b=d.getBoundingClientRect();return b.width>0&&b.x>r.x+40&&Math.abs((b.y+b.height/2)-(r.y+r.height/2))<14});const b=row[0].getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+Math.max(b.width,28)),Math.round(b.y+Math.max(b.height,16))];})()"""))


if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT05", 0.5)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_hoa_don_a.png", [bt.canvas_box("Row Fee"), bt.canvas_box("Text/Total"), bt.canvas_box("Modal/PIN"), bt.canvas_box("Screen/PaySuccess")], crop=CROP)
    A = "H.find('Screen/BillA')"
    # Bước 1: Prototype trên A (lúc chưa có số)
    bt.js("figma.currentPage.selection=[]")
    def scoped(name):  # đặt tên tạm để add_interaction tìm đúng layer trong A
        return name
    add_interaction(bt, "BT05", "Button/Pay", "Open overlay", "Modal/PIN", "hinh2_buoc1_pin_overlay.png", lambda b: overlay_opts(b, False))
    add_interaction(bt, "BT05", "Button/ConfirmPin", "Navigate to", "Screen/PaySuccess", "hinh3_buoc1_thanh_cong.png")
    # Bước 1: dòng phụ phí
    sel_in(bt, A + ".findOne(n=>n.name==='Row Fee')")
    ab = prop_input(bt, "...đ"); sw = bool_switch(bt)
    bt.shot("hinh4_buoc2_dong_phu_phi.png", [bt.layer_box("Row Fee"), ab, sw])
    type_prop(bt, ab, "22.000đ"); bt.click_box(bool_switch(bt))
    # Bước 2: tổng và nút
    edit_canvas(bt, A + ".findOne(n=>n.name==='Text/Total')", "Tổng thanh toán: 214.600đ")
    edit_canvas(bt, A + ".findOne(n=>n.name==='Text/PayLabel')", "Thanh toán 214.600đ")
    # Bước 3: nhân bản sang B
    bt.focus("BT05", 0.5); design_tab(bt)
    fb = bt.js("(()=>{const x=H.find('Screen/BillA');const b=x.absoluteBoundingBox;const v=figma.viewport.bounds;const z=figma.viewport.zoom;const r=document.querySelector('canvas').getBoundingClientRect();return [r.x+(b.x-v.x)*z+20,r.y+(b.y-v.y)*z-9]})()")
    bt.pg.mouse.click(*fb); bt.pg.wait_for_timeout(700); bt.key("Control+d")
    bt.key("Control+r"); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Screen/BillB"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(700)
    B = "H.find('Screen/BillB')"
    print("B", bt.js(B + ".x"), bt.js(B + ".parent.name"))
    sel_in(bt, B + ".findOne(n=>n.name==='Row Fee')"); bt.key("Delete")
    sel_in(bt, B + ".findOne(n=>n.name==='Banner')")
    vb = panel_btn(bt, "Warning"); bt.click_box(vb); bt.pg.wait_for_timeout(900)
    ob = bt._box("""(t)=>{const es=[...document.querySelectorAll('[role=option]')].filter(d=>d.textContent.trim()===t&&d.getBoundingClientRect().width>0);if(!es.length)return null;const b=es[0].getBoundingClientRect();return [Math.round(b.x)+2,Math.round(b.y)+1,Math.round(b.x+b.width)-2,Math.round(b.y+b.height)-1];}""", "Info")
    bt.shot("hinh5_buoc4_banner_info.png", [bt.layer_box("Banner"), vb, ob])
    from PIL import Image, ImageFilter
    pth = os.path.join(out, "anh", "hinh5_buoc4_banner_info.png"); im = Image.open(pth); reg = (200, 40, 745, im.height); im.paste(im.crop(reg).filter(ImageFilter.GaussianBlur(6)), reg[:2]); im.save(pth)
    bt.click_box(ob); bt.pg.wait_for_timeout(800)
    sel_in(bt, B + ".findOne(n=>n.name==='Row Energy')")
    type_prop(bt, prop_input(bt, "Cổng DC: 42,8 kWh x 4.500đ"), "Cổng AC: 18,5 kWh x 3.850đ")
    type_prop(bt, prop_input(bt, "192.600đ"), "71.225đ")
    edit_canvas(bt, B + ".findOne(n=>n.name==='Text/Total')", "Tổng thanh toán: 71.225đ")
    edit_canvas(bt, B + ".findOne(n=>n.name==='Text/PayLabel')", "Thanh toán 71.225đ")
    bt.focus("BT05", 0.5)
    print("kiểm", bt.js("['Screen/BillA','Screen/BillB'].map(s=>{const f=H.find(s);return s+':'+f.children.map(n=>n.type==='INSTANCE'?(n.name+'='+JSON.stringify(Object.fromEntries(Object.entries(n.componentProperties).map(([k,v])=>[k.split('#')[0],v.value])))):(n.characters||n.name)).join(' | ')})"),
          bt.js("['Button/Pay','Button/ConfirmPin'].map(n=>{const a=H.find(n).reactions[0].actions[0];return n+':'+a.navigation+'/'+figma.getNodeById(a.destinationId).name})"), bt.js("H.find('Modal/PIN').overlayBackgroundInteraction"))
    bt.build(BUILD)
    bt.close()
