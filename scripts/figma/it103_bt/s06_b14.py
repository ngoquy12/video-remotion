"""S06 bài 14: hai luồng Prototype. Luồng 1 điện thoại: thẻ gói -> mở rộng (Smart Animate), chọn HLV (overlay, đóng khi chạm ngoài).
Luồng 2 máy tính bảng: quét thẻ -> cảnh báo (overlay, không đóng khi chạm ngoài) -> Gia hạn sang danh sách gói. Mỗi luồng có Flow starting point."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_b04 import proto_tab, design_tab
from s06_proto import add_interaction, overlay_opts, pick, dump

PAGE = "IT103 BT S06"
BUILD = r"""
const sec = H.section(page, "BT14", 0, 12020, 2400, 1000);
H.label(sec, "BT14. Hai luồng Prototype của FitLife (chưa có tương tác)", 40, 30);
H.label(sec, "Luồng 1: Đăng ký gói (điện thoại)", 40, 66, "#2563EB", 16);
H.label(sec, "Luồng 2: Check-in thẻ hết hạn (máy tính bảng ở quầy)", 1240, 66, "#B91C1C", 16);
function scr(name, title, x, w, h, fill) { const f = H.frame(name, {fill: fill || "#F9FAFB", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 24}); f.resize(w, h);
  f.primaryAxisSizingMode = "FIXED"; f.counterAxisSizingMode = "FIXED"; sec.appendChild(f); f.x = x; f.y = 110; H.add(f, H.txt(title, 22, "Bold", "#111827", "Text/Title " + name), ["FILL", null]); return f; }
function btn(parent, name, label, fill, color) { const b = H.frame(name, {fill, radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(parent, b, ["FILL", "FIXED"]); b.resize(b.width, 48);
  b.appendChild(H.txt(label, 16, "Bold", color || "#1A1A1E", "Text " + name)); return b; }
function card(parent, name, expanded) { const c = H.frame(name, {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 12}); H.add(parent, c, ["FILL", "FIXED"]); c.resize(c.width, expanded ? 150 : 96);
  const t = H.txt("Gói 12 tháng  4.200.000đ", 16, "Semi Bold", "#111827", "Text/Plan"); c.appendChild(t); t.x = 16; t.y = 16;
  const bd = H.frame("Badge/Bonus", {fill: "#FDE68A", radius: 999, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); bd.resize(expanded ? 110 : 90, 24); bd.primaryAxisSizingMode = "FIXED"; bd.counterAxisSizingMode = "FIXED";
  bd.appendChild(H.txt("Tặng 2 tháng", 12, "Semi Bold", "#92400E", "Text bonus")); c.appendChild(bd); bd.x = 16; bd.y = expanded ? 104 : 56; bd.opacity = expanded ? 1 : 0; return c; }
const L = scr("Phone/Plans", "Chọn gói", 40, 375, 640); card(L, "Card/Plan12", false);
const E = scr("Phone/PlanDetail", "Chọn gói", 460, 375, 640); card(E, "Card/Plan12", true); btn(E, "Button/PickTrainer", "Chọn huấn luyện viên", "#FF6B00");
const M = H.frame("Modal/PickTrainer", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 12, pad: 24}); M.resize(320, 100); M.counterAxisSizingMode = "FIXED"; M.primaryAxisSizingMode = "AUTO";
sec.appendChild(M); M.x = 880; M.y = 110; H.add(M, H.txt("Chọn huấn luyện viên", 18, "Bold", "#111827", "Text/MT"), ["FILL", null]); H.add(M, H.txt("Anh Minh, chị Hà, anh Tuấn", 14, "Regular", "#374151", "Text/MB"), ["FILL", null]);
const S = scr("Tablet/Scan", "Quầy lễ tân: quét thẻ", 1240, 512, 384); btn(S, "Button/ScanCard", "Quét thẻ hội viên", "#2563EB", "#FFFFFF");
const A = H.frame("Alert/ExpiredCard", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 12, pad: 24}); A.resize(320, 100); A.counterAxisSizingMode = "FIXED"; A.primaryAxisSizingMode = "AUTO";
sec.appendChild(A); A.x = 1800; A.y = 110; H.add(A, H.txt("Thẻ đã hết hạn", 18, "Bold", "#B91C1C", "Text/AT"), ["FILL", null]); btn(A, "Button/RenewNow", "Gia hạn", "#FF6B00");
const P = scr("Tablet/PlanList", "Chọn gói gia hạn", 1240, 512, 384, "#FFF7ED");
P.y = 560;
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT14", 0.45)
    if mode == "probe":
        bt.select("Tablet/Scan"); proto_tab(bt)
        print(dump(bt, 1600, 60, 600)); bt.shot("p14.png", crop=None, width=1920)
        design_tab(bt); bt.close(); sys.exit()
    CROP = (300, 60, 1640, 945)
    def flows():
        return bt.js("figma.currentPage.flowStartingPoints.map(f=>f.name+':'+figma.getNodeById(f.nodeId).name)")
    print("flows trước", flows())
    bt.shot("hinh1_hai_luong.png", [bt.canvas_box("Phone/Plans"), bt.canvas_box("Tablet/Scan")], crop=CROP)
    def smart(b):
        ab = None
        for cur in ["Instant", "Dissolve", "Move in", "Smart animate"]:
            try:
                ab, ao = pick(b, cur, "Smart animate"); b.click_box(ao); b.pg.wait_for_timeout(800); break
            except RuntimeError:
                b.key("Escape") if False else None
        du = b._box("""(l)=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>d.getAttribute('aria-label')===l&&d.getBoundingClientRect().width>0);if(!e)return null;const r=e.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.x+r.width),Math.round(r.y+r.height)];}""", "Easing duration")
        b.pg.mouse.dblclick(du[0] + 40, (du[1] + du[3]) / 2); b.pg.keyboard.press("Control+a"); b.pg.keyboard.type("300"); b.pg.keyboard.press("Enter"); b.pg.wait_for_timeout(600)
        return [ab, du]
    add_interaction(bt, "BT14", "Card/Plan12", "Navigate to", "Phone/PlanDetail", "hinh2_buoc1_smart_animate.png", smart)
    add_interaction(bt, "BT14", "Button/PickTrainer", "Open overlay", "Modal/PickTrainer", "hinh3_buoc2_hlv.png", lambda b: overlay_opts(b, True))
    add_interaction(bt, "BT14", "Button/ScanCard", "Open overlay", "Alert/ExpiredCard", "hinh4_buoc3_canh_bao.png", lambda b: overlay_opts(b, False))
    add_interaction(bt, "BT14", "Button/RenewNow", "Navigate to", "Tablet/PlanList", None)
    print("flows sau nối", flows())
    # Bước 5: đặt tên hai luồng
    for fr, nm in [("Phone/Plans", "Đăng ký gói"), ("Tablet/Scan", "Check-in thẻ hết hạn")]:
        bt.select(fr); proto_tab(bt)
        cur = [x.split(":")[0] for x in flows() if x.endswith(":" + fr)][0]
        fb = bt.panel_box("Edit flow title")
        bt.click_box(fb); bt.pg.wait_for_timeout(600)
        bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(nm); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(700)
        if fr == "Tablet/Scan":
            bt.shot("hinh5_buoc5_ten_luong.png", [bt.layer_box(fr), (fb[0] - 30, fb[1] - 6, 1912, fb[3] + 6)], crop=(0, 60, 1920, 945), width=1280)
        design_tab(bt)
    print("flows cuối", flows())
    print("kiểm", bt.js("['Card/Plan12','Button/PickTrainer','Button/ScanCard','Button/RenewNow'].map(n=>{const a=H.find(n).reactions[0].actions[0];return n+':'+a.navigation+'/'+figma.getNodeById(a.destinationId).name+'/'+(a.transition?a.transition.type+' '+a.transition.duration:'instant')})"),
          bt.js("['Modal/PickTrainer','Alert/ExpiredCard'].map(n=>n+':'+H.find(n).overlayBackgroundInteraction)"))
    bt.build(BUILD)
    bt.close()
