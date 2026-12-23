"""S08 bài 5: đối soát tài chính cuối ngày. Tích 3 ô đối soát (Variant), mở nút Chốt, nối overlay, nhân bản thẻ tổng, điền số."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_b04 import design_tab
from s06_proto import add_interaction, overlay_opts, set_variant
from s06_b01 import edit_canvas

PAGE = "IT103 BT S08"
BUILD = r"""
const sec = H.section(page, "BT05", 0, 5700, 2000, 1000);
H.label(sec, "BT05. Đối soát tài chính cuối ngày", 40, 30);
function setOf(list, name, x, y) { list.forEach(v => sec.appendChild(v)); const S = figma.combineAsVariants(list, sec); S.name = name; S.x = x; S.y = y; S.layoutMode = "VERTICAL"; S.itemSpacing = 8; S.paddingLeft = S.paddingRight = S.paddingTop = S.paddingBottom = 12; S.primaryAxisSizingMode = "AUTO"; S.counterAxisSizingMode = "AUTO"; S.strokes = H.fill("#9747FF"); S.dashPattern = [6, 4]; return S; }
function box(on) { const c = figma.createComponent(); c.name = "State=" + (on ? "Checked" : "Unchecked"); c.resize(22, 22); c.cornerRadius = 6; c.fills = H.fill(on ? "#0F766E" : "#FFFFFF"); c.strokes = H.fill(on ? "#0F766E" : "#9CA3AF"); c.strokeWeight = 2;
  c.layoutMode = "HORIZONTAL"; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER"; c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "FIXED"; if (on) c.appendChild(H.txt("✓", 14, "Bold", "#FFFFFF", "Tick")); return c; }
const cb = [box(false), box(true)]; setOf(cb, "Checkbox/Reconcile", 1520, 100);
function btn(st) { const c = figma.createComponent(); c.name = "State=" + st; c.fills = H.fill(st === "Default" ? "#0F766E" : "#F3F4F6"); if (st !== "Default") { c.strokes = H.fill("#E5E7EB"); c.strokeWeight = 1; } c.cornerRadius = 8;
  c.layoutMode = "HORIZONTAL"; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER"; c.resize(200, 44); c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "FIXED"; c.appendChild(H.txt("Chốt đối soát", 15, "Bold", st === "Default" ? "#FFFFFF" : "#9CA3AF", "Label")); return c; }
const bs = [btn("Default"), btn("Disabled")]; setOf(bs, "Button/Settle", 1640, 100);
const F = H.frame("Screen/Settlement", {fill: "#F3F4F6", stroke: "#D1D5DB", layout: "HORIZONTAL"}); F.resize(1440, 820); F.primaryAxisSizingMode = "FIXED"; F.counterAxisSizingMode = "FIXED"; F.strokesIncludedInLayout = false; sec.appendChild(F); F.x = 40; F.y = 100;
const sb = H.frame("Sidebar Settle", {fill: "#0F172A", layout: "VERTICAL", gap: 8, pad: 24}); F.appendChild(sb); sb.resize(240, 820); sb.layoutSizingHorizontal = "FIXED"; sb.layoutSizingVertical = "FILL";
H.add(sb, H.txt("Khách sạn Sen Vàng", 18, "Bold", "#FFFFFF", "Text/Brand Settle"));
for (const t of ["Tổng quan", "Đơn đặt phòng", "Đối soát", "Cài đặt"]) { const it = H.frame("Nav Settle " + t, {fill: t === "Đối soát" ? "#1E293B" : null, radius: 8, layout: "HORIZONTAL", align: "CENTER", pad: [0, 12, 0, 12]}); H.add(sb, it, ["FILL", "FIXED"]); it.resize(it.width, 40); it.appendChild(H.txt(t, 14, t === "Đối soát" ? "Bold" : "Regular", t === "Đối soát" ? "#FFFFFF" : "#94A3B8", "Text nav settle " + t)); }
const mc = H.frame("Main/Settlement", {layout: "VERTICAL", gap: 24, pad: 24}); F.appendChild(mc); mc.layoutSizingHorizontal = "FILL"; mc.layoutSizingVertical = "FILL";
H.add(mc, H.txt("Đối soát tài chính ngày 26/11", 22, "Bold", "#111827", "Text/SettleTitle"), ["FILL", null]);
const rs = H.frame("Row/Summary", {layout: "HORIZONTAL", gap: 24}); H.add(mc, rs, ["FILL", "HUG"]);
const sc = H.frame("Card/Sum", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 4, pad: 16}); H.add(rs, sc, ["FILL", "HUG"]);
H.add(sc, H.txt("Thu thêm", 13, "Regular", "#6B7280", "Text/SumLabel")); H.add(sc, H.txt("...đ", 24, "Bold", "#111827", "Text/SumValue"));
const T = H.frame("Table/Settlement", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", pad: [8, 16, 8, 16]}); H.add(mc, T, ["FILL", "HUG"]);
for (const [id, desc] of [["BK-0905", "Nhận phòng 08:00, giá 1.800.000đ/đêm, ở 1 đêm, cọc 600.000đ"], ["BK-0907", "Khách hủy trước 96 giờ, cọc 500.000đ"], ["BK-0912", "Khách hủy trước 30 giờ, cọc 700.000đ"]]) {
  const r = H.frame("Row/Settle " + id, {layout: "HORIZONTAL", align: "CENTER", gap: 16}); H.add(T, r, ["FILL", "FIXED"]); r.resize(r.width, 56);
  const c = cb[0].createInstance(); c.name = "Check " + id; r.appendChild(c);
  const a = H.txt(id, 14, "Semi Bold", "#111827", "Text/Id " + id); r.appendChild(a); a.textAutoResize = "HEIGHT"; a.layoutSizingHorizontal = "FIXED"; a.resize(90, a.height);
  const d = H.txt(desc, 14, "Regular", "#374151", "Text/Desc " + id); r.appendChild(d); d.textAutoResize = "HEIGHT"; d.layoutSizingHorizontal = "FIXED"; d.resize(460, d.height);
  const m = H.txt("...", 14, "Medium", "#111827", "Text/Money " + id); r.appendChild(m); m.layoutSizingHorizontal = "FILL"; }
H.add(mc, H.txt("Quy tắc: nhận trước 12:00 phụ thu 30% giá một đêm. Hủy từ 72 giờ trở lên hoàn 100% cọc, dưới 72 giờ giữ cọc. Chỉ chốt khi đã tích đủ các đơn.", 13, "Regular", "#6B7280", "Text/SettleRule"), ["FILL", null]);
const sbtn = bs[1].createInstance(); sbtn.name = "Button Settle"; mc.appendChild(sbtn);
const M = H.frame("Modal/Settle", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 10, pad: 24}); M.resize(380, 100); M.counterAxisSizingMode = "FIXED"; M.primaryAxisSizingMode = "AUTO"; sec.appendChild(M); M.x = 1520; M.y = 400;
H.add(M, H.txt("Chốt đối soát ngày 26/11?", 18, "Bold", "#111827", "Text/SettleMT"), ["FILL", null]);
H.add(M, H.txt("Thu thêm: ...đ. Hoàn khách: ...đ. Giữ cọc: ...đ", 14, "Regular", "#374151", "Text/SettleSum"), ["FILL", null]);
const ok = H.frame("Button/ConfirmSettle", {fill: "#0F766E", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(M, ok, ["FILL", "FIXED"]); ok.resize(ok.width, 48); ok.appendChild(H.txt("Xác nhận chốt", 16, "Bold", "#FFFFFF", "Text okSettle"));
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    bt.key("Escape"); design_tab(bt)
    print("build", bt.build(BUILD))
    bt.focus("BT05", 0.45)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_doi_soat.png", [bt.canvas_box("Table/Settlement"), bt.canvas_box("Button Settle"), bt.canvas_box("Modal/Settle")], crop=CROP)
    # Bước 1: tích 3 ô
    set_variant(bt, "Check BK-0905", "Unchecked", "Checked", "hinh2_buoc1_tich.png")
    set_variant(bt, "Check BK-0907", "Unchecked", "Checked"); set_variant(bt, "Check BK-0912", "Unchecked", "Checked")
    # Bước 2: mở nút Chốt
    set_variant(bt, "Button Settle", "Disabled", "Default", "hinh3_buoc2_mo_nut.png")
    # Bước 3: overlay
    add_interaction(bt, "BT05", "Button Settle", "Open overlay", "Modal/Settle", "hinh4_buoc3_overlay.png", lambda b: overlay_opts(b, False), zoom=0.45)
    # Bước 4: nhân bản thẻ tổng 2 lần
    bt.key("Escape"); design_tab(bt)
    bt.select("Card/Sum"); click_layer(bt, "Card/Sum")
    bt.key("Control+d"); bt.pg.wait_for_timeout(800); bt.key("Control+d"); bt.pg.wait_for_timeout(1000)
    bt.focus("Main/Settlement", 0.55); bt.select("Row/Summary")
    bt.shot("hinh5_buoc4_nhan_ban.png", [bt.canvas_box("Row/Summary")])
    print("cards", bt.js("H.find('Row/Summary').children.map(c=>c.name+':'+c.findOne(n=>n.name==='Text/SumLabel').characters)"))
    # Bước 5: điền số
    edit_canvas(bt, "H.find('Row/Summary').children[1].findOne(n=>n.name==='Text/SumLabel')", "Hoàn khách")
    edit_canvas(bt, "H.find('Row/Summary').children[2].findOne(n=>n.name==='Text/SumLabel')", "Giữ cọc")
    for i, v in enumerate(["1.740.000đ", "500.000đ", "700.000đ"]):
        edit_canvas(bt, f"H.find('Row/Summary').children[{i}].findOne(n=>n.name==='Text/SumValue')", v)
    edit_canvas(bt, "H.find('Text/Money BK-0905')", "Thu thêm 1.740.000đ (phụ thu 540.000đ)")
    edit_canvas(bt, "H.find('Text/Money BK-0907')", "Hoàn 500.000đ")
    edit_canvas(bt, "H.find('Text/Money BK-0912')", "Giữ cọc 700.000đ")
    edit_canvas(bt, "H.find('Text/SettleSum')", "Thu thêm: 1.740.000đ. Hoàn khách: 500.000đ. Giữ cọc: 700.000đ")
    bt.focus("Main/Settlement", 0.55)
    bt.shot("kiem_sau.png", [])
    print("kiểm", bt.js("['BK-0905','BK-0907','BK-0912'].map(i=>H.find('Check '+i).variantProperties.State)"), bt.js("H.find('Button Settle').variantProperties.State"),
          bt.js("(()=>{const a=H.find('Button Settle').reactions[0].actions[0];return a.navigation+'/'+figma.getNodeById(a.destinationId).name+'/'+H.find('Modal/Settle').overlayBackgroundInteraction})()"),
          bt.js("H.find('Row/Summary').children.map(c=>c.findOne(n=>n.name==='Text/SumLabel').characters+'='+c.findOne(n=>n.name==='Text/SumValue').characters)"),
          bt.js("['BK-0905','BK-0907','BK-0912'].map(i=>H.find('Text/Money '+i).characters)"), bt.js("H.find('Text/SettleSum').characters"))
    bt.build(BUILD)
    bt.close()
