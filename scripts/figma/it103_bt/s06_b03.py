"""S06 bài 3: thay 3 component nút tách theo nhãn bằng 1 component có thuộc tính Text `label`."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT

PAGE = "IT103 BT S06"
BUILD = r"""
const old = page.children.find(n => n.name === "PROBE"); if (old) old.remove();
const sec = H.section(page, "BT03", 0, 1680, 1100, 640);
H.label(sec, "BT03. Nút bấm: mỗi nhãn đang là một Component riêng (bạn rút gọn)", 40, 30);
function mk(name, label) { const c = figma.createComponent(); c.name = name; c.fills = H.fill("#FF6B00"); c.cornerRadius = 8; c.layoutMode = "HORIZONTAL";
  c.paddingLeft = c.paddingRight = 24; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER"; c.resize(160, 48); c.primaryAxisSizingMode = "AUTO"; c.counterAxisSizingMode = "FIXED";
  c.appendChild(H.txt(label, 16, "Bold", "#1A1A1E", "Label")); return c; }
H.label(sec, "Cách cũ: 3 Component, mỗi nhãn một cái", 40, 84, "#6B7280", 14);
[["Button Dang ky", "Đăng ký"], ["Button Gia han", "Gia hạn"], ["Button Huy", "Hủy gói"]].forEach(([n, l], i) => { const c = mk(n, l); sec.appendChild(c); c.x = 40 + i * 170; c.y = 120; c.opacity = 0.5; });
H.label(sec, "Component mới (bạn thêm thuộc tính label)", 40, 214, "#6B7280", 14);
const A = mk("Button/Action", "Đăng ký"); sec.appendChild(A); A.x = 40; A.y = 250;
const S = H.frame("Screen/MyPlan", {fill: "#F9FAFB", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 24}); sec.appendChild(S); S.x = 620; S.y = 120;
S.resize(375, 100); S.counterAxisSizingMode = "FIXED"; S.primaryAxisSizingMode = "AUTO";
H.add(S, H.txt("Gói của tôi: Gói 6 tháng", 20, "Bold", "#111827", "Text/Title"));
["Button 1", "Button 2", "Button 3"].forEach(n => { const i = A.createInstance(); i.name = n; H.add(S, i, ["FILL", null]); });
H.label(sec, "Màn hình cần 3 nút: Đăng ký, Gia hạn, Hủy gói", 620, 84, "#6B7280", 14);
return S.children.map(n => n.name);
"""

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT03", 0.9)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_cach_cu_va_man_hinh.png", [bt.canvas_box("Button Dang ky"), bt.canvas_box("Button/Action"), bt.canvas_box("Screen/MyPlan")], crop=CROP)
    # Bước 1: tạo thuộc tính Text
    bt.js("figma.currentPage.selection=[]"); bt.key("Escape"); bt.pg.keyboard.press("Alt+l")
    bt.js("figma.currentPage.selection=[H.find('Button/Action').findOne(n=>n.name==='Label')]"); bt.pg.wait_for_timeout(900)
    ap = bt.panel_box("Apply variable/property"); bt.click_box(ap); bt.pg.wait_for_timeout(1000)
    nv = bt.panel_box("New variable/property"); nv = (nv[0], nv[1], nv[0] + 16, nv[1] + 16)
    bt.shot("hinh2_buoc1_mo_thuoc_tinh.png", [bt.layer_box("Label"), ap, nv])
    bt.pg.mouse.click(nv[0] + 8, nv[1] + 8); bt.pg.wait_for_timeout(1200)
    bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("label"); bt.pg.wait_for_timeout(300)
    cp = bt.text_box("Create property")
    nb = tuple(bt.js("""(()=>{const b=document.activeElement.getBoundingClientRect();return [Math.round(b.x)-4,Math.round(b.y)-4,Math.round(b.x+b.width)+4,Math.round(b.y+b.height)+4];})()"""))
    bt.shot("hinh3_buoc1_dat_ten.png", [nb, cp], crop=(900, 60, 1920, 600), width=1020)
    bt.click_box(cp); bt.pg.wait_for_timeout(1000); bt.key("Escape")
    print("b1", bt.js("Object.keys(H.find('Button/Action').componentPropertyDefinitions)"))
    # Bước 2: đổi nhãn trên Instance
    def set_label(n, txt, shot=None):
        bt.js("figma.currentPage.selection=[]"); bt.key("Escape"); bt.pg.keyboard.press("Alt+l")
        bt.js("(n)=>{figma.currentPage.selection=[H.find(n)]}", n); bt.pg.wait_for_timeout(900)
        box = tuple(bt.js("""(()=>{const es=[...document.querySelectorAll('input,textarea,[contenteditable=true]')].filter(d=>{const b=d.getBoundingClientRect();return b.x>1600&&b.width>40&&b.y<400&&(d.value==='Đăng ký'||d.textContent.trim()==='Đăng ký')});
            if(!es.length)return null;const b=es[0].getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)];})()""") or (0, 0, 0, 0))
        if box == (0, 0, 0, 0):
            print("DUMP", bt.js("""[...document.querySelectorAll('input,textarea,[contenteditable],[aria-label]')].filter(d=>{const b=d.getBoundingClientRect();return b.x>1600&&b.width>0&&b.y<400}).map(d=>d.tagName+'|'+(d.getAttribute('aria-label')||'')+'|'+(d.value||d.textContent.trim().slice(0,20))+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))"""))
            bt.shot("probe_inst.png", crop=None, width=1920); raise SystemExit
        bt.click_box(box, double=True); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(txt); bt.pg.wait_for_timeout(300)
        if shot:
            bt.shot(shot, [bt.layer_box(n), box])
        bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    set_label("Button 2", "Gia hạn", "hinh4_buoc2_doi_nhan.png")
    set_label("Button 3", "Hủy gói")
    bt.focus("BT03", 0.9)
    bt.shot("hinh5_buoc2_xong.png", [bt.canvas_box("Screen/MyPlan")], crop=CROP)
    print("kiểm", bt.js("H.find('Screen/MyPlan').children.slice(1).map(n=>n.name+':'+n.findOne(x=>x.name==='Label').characters+':'+JSON.stringify(n.componentProperties))"))
    bt.build(BUILD)
    bt.close()
