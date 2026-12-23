"""S06 bài 9: dựng luồng Prototype hủy gói: nút Hủy gói mở overlay, Giữ gói đóng overlay, Xác nhận hủy sang màn hình Đã hủy."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s06_b04 import proto_tab, design_tab

PAGE = "IT103 BT S06"
BUILD = r"""
const sec = H.section(page, "BT09", 0, 7000, 1500, 820);
H.label(sec, "BT09. Ba Frame của luồng Hủy gói (chưa có tương tác)", 40, 30);
function scr(name, title, x, fill) { const f = H.frame(name, {fill: fill || "#F9FAFB", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 24}); f.resize(375, 640);
  f.primaryAxisSizingMode = "FIXED"; f.counterAxisSizingMode = "FIXED"; sec.appendChild(f); f.x = x; f.y = 100; H.add(f, H.txt(title, 22, "Bold", "#111827", "Text/Title " + name), ["FILL", null]); return f; }
function btn(parent, name, label, fill, color, stroke) { const b = H.frame(name, {fill, radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(parent, b, ["FILL", "FIXED"]); b.resize(b.width, 48);
  if (stroke) { b.strokes = H.fill(stroke); b.strokeWeight = 1; } b.appendChild(H.txt(label, 16, "Bold", color || "#1A1A1E", "Text " + name)); return b; }
const A = scr("Screen/PlanActive", "Gói của tôi", 40);
H.add(A, H.txt("Gói 6 tháng, còn 85 ngày", 16, "Regular", "#374151", "Text/Info"), ["FILL", null]);
btn(A, "Button/CancelPlan", "Hủy gói", "#FFFFFF", "#B91C1C", "#B91C1C");
const M = H.frame("Modal/ConfirmCancel", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 12, pad: 24}); M.resize(320, 100); M.counterAxisSizingMode = "FIXED"; M.primaryAxisSizingMode = "AUTO";
sec.appendChild(M); M.x = 460; M.y = 100;
H.add(M, H.txt("Hủy gói 6 tháng?", 18, "Bold", "#111827", "Text/ModalTitle"), ["FILL", null]);
H.add(M, H.txt("Bạn sẽ mất 85 ngày còn lại. Việc này không hoàn tác được.", 14, "Regular", "#374151", "Text/ModalBody"), ["FILL", null]);
btn(M, "Button/Keep", "Giữ gói", "#FF6B00"); btn(M, "Button/ConfirmCancel", "Xác nhận hủy", "#FFFFFF", "#B91C1C", "#B91C1C");
const C = scr("Screen/Cancelled", "Đã hủy gói", 860, "#FEF2F2");
return "ok";
"""


def dump(bt, x0=1100, y0=60, y1=940):
    return bt.js(f'''[...document.querySelectorAll('[aria-label],[data-tooltip],button,input,[role=option]')].filter(d=>{{const b=d.getBoundingClientRect();return b.x>{x0}&&b.width>0&&b.y>{y0}&&b.y<{y1}}}).map(d=>d.tagName+'|'+(d.getAttribute('aria-label')||'')+'|'+(d.value||d.textContent.trim().slice(0,22))+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))''')


if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT09", 0.65)
    if mode == "probe":
        bt.select("Button/CancelPlan"); proto_tab(bt)
        ad = bt.panel_box("Add action"); bt.pg.mouse.click(ad[0] + 8, ad[1] + 8); bt.pg.wait_for_timeout(1200)
        print("AFTER+", dump(bt)); bt.shot("p9.png", crop=None, width=1920)
        design_tab(bt); bt.close(); sys.exit()

    def dlg_x():
        return bt.js("(()=>{const e=[...document.querySelectorAll('[aria-label=\"Create action\"]')].find(d=>d.getBoundingClientRect().width>0);return e?Math.round(e.getBoundingClientRect().x)-260:1300})()")

    def pick(btn_text, option, near_x=None):
        near_x = dlg_x() if near_x is None else near_x
        b = bt._box("""([t,x])=>{const es=[...document.querySelectorAll('button')].filter(d=>d.textContent.trim()===t&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x>x);if(!es.length)return null;const b=es[es.length-1].getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)];}""", [btn_text, near_x])
        bt.click_box(b); bt.pg.wait_for_timeout(900)
        bt.js("""(t)=>{const e=[...document.querySelectorAll('[role=option]')].find(d=>d.textContent.trim()===t);if(e)e.scrollIntoView({block:'center'});}""", option); bt.pg.wait_for_timeout(500)
        o = bt._box("""(t)=>{const e=[...document.querySelectorAll('[role=option]')].find(d=>d.textContent.trim()===t&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x)+2,Math.round(b.y)+1,Math.round(b.x+b.width)-2,Math.round(b.y+b.height)-1];}""", option)
        return b, o

    def add_interaction(layer, action, dest, shot=None, extra=None, drag_shot=None):
        bt.focus("BT09", 0.65); bt.select(layer); proto_tab(bt)
        boxes = []
        if dest:
            src = bt.canvas_box(layer); dst = bt.canvas_box(dest)
            hx, hy = src[2] - 4, (src[1] + src[3]) / 2
            m = bt.pg.mouse; m.move(hx, hy); bt.pg.wait_for_timeout(400); m.down(); bt.pg.wait_for_timeout(200)
            tx, ty = (dst[0] + dst[2]) / 2, (dst[1] + dst[3]) / 2
            for i in range(1, 21):
                m.move(hx + (tx - hx) * i / 20, hy + (ty - hy) * i / 20); bt.pg.wait_for_timeout(25)
            bt.pg.wait_for_timeout(400)
            if drag_shot:
                bt.shot(drag_shot, [(hx - 10, hy - 10, hx + 10, hy + 10), dst], crop=(300, 60, 1640, 945))
            m.up(); bt.pg.wait_for_timeout(1200)
            for _ in range(3):
                if bt.js("!![...document.querySelectorAll('[aria-label=\"Create action\"]')].find(d=>d.getBoundingClientRect().width>0)"):
                    break
                bt.key("Escape"); design_tab(bt); bt.select(layer); proto_tab(bt)
                row = tuple(bt.js("""(()=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>/Remove .*interaction/.test(d.getAttribute('aria-label'))&&d.getBoundingClientRect().width>0);const b=e.getBoundingClientRect();return [1696,Math.round(b.y)-2,1880,Math.round(b.y+b.height)+2];})()"""))
                bt.pg.mouse.click(1720, (row[1] + row[3]) / 2); bt.pg.wait_for_timeout(1000)
            if action != "Navigate to":
                ab, ao = pick("Navigate to", action); bt.click_box(ao); bt.pg.wait_for_timeout(900); boxes.append(ab)
        else:
            ad = bt.panel_box("Add action"); ad = (ad[0], ad[1], ad[0] + 16, ad[1] + 16); bt.pg.mouse.click(ad[0] + 8, ad[1] + 8); bt.pg.wait_for_timeout(1200)
            ab, ao = pick("None", action); bt.click_box(ao); bt.pg.wait_for_timeout(900); boxes += [ad, ab]
        if extra:
            boxes += extra()
        print(layer, dump(bt, dlg_x(), 150, 800))
        if shot:
            bt.shot(shot, [bt.layer_box(layer)] + boxes, crop=(0, 60, 1920, 945), width=1280)
        design_tab(bt)

    def overlay_opts():
        cb = bt._box("""(l)=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>d.getAttribute('aria-label')===l&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+190),Math.round(b.y+b.height)];}""", "Close when clicking outside")
        on = bt.js("(()=>{const e=[...document.querySelectorAll('[aria-label=\"Close when clicking outside\"]')].find(d=>d.getBoundingClientRect().width>0);return e.checked||e.getAttribute('aria-checked')==='true'})()")
        print("close outside đang", on)
        if on:
            bt.pg.mouse.click(cb[0] + 8, (cb[1] + cb[3]) / 2); bt.pg.wait_for_timeout(600)
        bg = bt._box("""(l)=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>d.getAttribute('aria-label')===l&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+120),Math.round(b.y+b.height)];}""", "Background")
        bt.pg.mouse.click(bg[0] + 8, (bg[1] + bg[3]) / 2); bt.pg.wait_for_timeout(700)
        return [cb, bg]

    bt.shot("hinh1_ba_frame.png", [bt.canvas_box("Button/CancelPlan"), bt.canvas_box("Button/Keep"), bt.canvas_box("Button/ConfirmCancel")], crop=(300, 60, 1640, 945))
    add_interaction("Button/CancelPlan", "Open overlay", "Modal/ConfirmCancel", "hinh3_buoc1_mo_overlay.png", overlay_opts, drag_shot="hinh2_buoc1_keo_noi.png")
    add_interaction("Button/Keep", "Close overlay", None, "hinh4_buoc2_dong_overlay.png")
    add_interaction("Button/ConfirmCancel", "Navigate to", "Screen/Cancelled", "hinh5_buoc3_sang_da_huy.png")
    bt.focus("BT09", 0.65); bt.select("Button/CancelPlan"); proto_tab(bt)
    bt.shot("hinh6_ket_qua_noi_day.png", [bt.canvas_box("BT09")], crop=(300, 60, 1640, 945))
    design_tab(bt)
    print("kiểm", bt.js("['Button/CancelPlan','Button/Keep','Button/ConfirmCancel'].map(n=>{const r=H.find(n).reactions[0];return n+':'+(r?r.trigger.type+'/'+r.actions[0].type+'/'+(r.actions[0].navigation||'')+'/'+(r.actions[0].destinationId?figma.getNodeById(r.actions[0].destinationId).name:''):'none')})"), bt.js("[H.find('Modal/ConfirmCancel').overlayBackgroundInteraction, JSON.stringify(H.find('Modal/ConfirmCancel').overlayBackground), H.find('Modal/ConfirmCancel').overlayPositionType]"))
    bt.build(BUILD)
    bt.close()
