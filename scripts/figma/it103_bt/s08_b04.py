"""S08 bài 4: bảng tồn kho vật tư buồng phòng. Đổi Variant mức tồn theo ngưỡng, khóa nút Xuất kho, sửa thanh tỉ lệ, thử co màn hình 1024."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_b04 import design_tab
from s06_proto import set_variant

PAGE = "IT103 BT S08"
BUILD = r"""
const sec = H.section(page, "BT04", 0, 4500, 2000, 1000);
H.label(sec, "BT04. Bảng tồn kho vật tư buồng phòng", 40, 30);
function comp(name, fill, color, text, w, h, stroke) { const c = figma.createComponent(); c.name = name; c.fills = H.fill(fill); if (stroke) { c.strokes = H.fill(stroke); c.strokeWeight = 1; }
  c.cornerRadius = h > 30 ? 8 : 999; c.layoutMode = "HORIZONTAL"; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER"; c.paddingLeft = c.paddingRight = 10;
  c.resize(w, h); c.primaryAxisSizingMode = h > 30 ? "FIXED" : "AUTO"; c.counterAxisSizingMode = "FIXED"; c.appendChild(H.txt(text, h > 30 ? 14 : 12, "Semi Bold", color, "Label")); return c; }
function setOf(list, name, x) { list.forEach(v => sec.appendChild(v)); const S = figma.combineAsVariants(list, sec); S.name = name; S.x = x; S.y = 100; S.layoutMode = "VERTICAL"; S.itemSpacing = 8; S.paddingLeft = S.paddingRight = S.paddingTop = S.paddingBottom = 12; S.primaryAxisSizingMode = "AUTO"; S.counterAxisSizingMode = "AUTO"; S.strokes = H.fill("#9747FF"); S.dashPattern = [6, 4]; return S; }
const lv = [comp("Level=Enough", "#DCFCE7", "#166534", "Đủ cấp phát", 80, 24), comp("Level=Low", "#FEF3C7", "#92400E", "Cần bổ sung", 80, 24), comp("Level=Urgent", "#FEE2E2", "#B91C1C", "Khẩn cấp", 80, 24)];
lv.forEach(c => { c.primaryAxisSizingMode = "FIXED"; c.resize(110, 24); }); setOf(lv, "Badge/StockLevel", 1520);
const ex = [comp("State=Default", "#0F766E", "#FFFFFF", "Xuất kho", 110, 36), comp("State=Disabled", "#F3F4F6", "#9CA3AF", "Xuất kho", 110, 36, "#E5E7EB")];
setOf(ex, "Button/Export", 1720);
const F = H.frame("Screen/Inventory", {fill: "#F3F4F6", stroke: "#D1D5DB", layout: "HORIZONTAL"}); F.resize(1440, 820); F.primaryAxisSizingMode = "FIXED"; F.counterAxisSizingMode = "FIXED"; F.strokesIncludedInLayout = false; sec.appendChild(F); F.x = 40; F.y = 100;
const sb = H.frame("Sidebar Kho", {fill: "#0F172A", layout: "VERTICAL", gap: 8, pad: 24}); F.appendChild(sb); sb.resize(240, 820); sb.layoutSizingHorizontal = "FIXED"; sb.layoutSizingVertical = "FILL";
H.add(sb, H.txt("Khách sạn Sen Vàng", 18, "Bold", "#FFFFFF", "Text/Brand Kho"));
for (const t of ["Tổng quan", "Phòng", "Kho vật tư", "Hóa đơn"]) { const it = H.frame("Nav Kho " + t, {fill: t === "Kho vật tư" ? "#1E293B" : null, radius: 8, layout: "HORIZONTAL", align: "CENTER", pad: [0, 12, 0, 12]}); H.add(sb, it, ["FILL", "FIXED"]); it.resize(it.width, 40); it.appendChild(H.txt(t, 14, t === "Kho vật tư" ? "Bold" : "Regular", t === "Kho vật tư" ? "#FFFFFF" : "#94A3B8", "Text nav kho " + t)); }
const mc = H.frame("Main/Inventory", {layout: "VERTICAL", gap: 24, pad: 24}); F.appendChild(mc); mc.layoutSizingHorizontal = "FILL"; mc.layoutSizingVertical = "FILL";
H.add(mc, H.txt("Kho vật tư buồng phòng", 22, "Bold", "#111827", "Text/InvTitle"), ["FILL", null]);
const T = H.frame("Table/Inventory", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", pad: [8, 16, 8, 16]}); H.add(mc, T, ["FILL", "HUG"]);
const cols = [["Vật tư", 200], ["Tồn", 80], ["Định mức", 90], ["Tỉ lệ (1% = 1px)", 150], ["Mức tồn", 110], ["Thao tác", 0]];
function row(name, vals, header) { const r = H.frame(name, {layout: "HORIZONTAL", align: "CENTER", gap: 16}); H.add(T, r, ["FILL", "FIXED"]); r.resize(r.width, header ? 40 : 60); return r; }
const hr = row("Row/InvHead"); cols.forEach(([c, w]) => { const n = H.txt(c, 14, "Semi Bold", "#6B7280", "Head inv " + c); hr.appendChild(n); if (w) { n.textAutoResize = "HEIGHT"; n.layoutSizingHorizontal = "FIXED"; n.resize(w, n.height); } else n.layoutSizingHorizontal = "FILL"; });
for (const [it, ton, dm, bar, lvl, st] of [["Khăn tắm", 240, 200, 100, 0, 0], ["Dép", 60, 100, 100, 2, 0], ["Nước suối", 18, 120, 15, 0, 0], ["Bàn chải", 120, 150, 80, 1, 0]]) {
  const r = row("Row/Inv " + it);
  [it, String(ton), String(dm)].forEach((v, i) => { const n = H.txt(v, 14, i ? "Regular" : "Medium", "#111827", "Text/Inv " + cols[i][0] + " " + it); r.appendChild(n); n.textAutoResize = "HEIGHT"; n.layoutSizingHorizontal = "FIXED"; n.resize(cols[i][1], n.height); });
  const cell = H.frame("Cell bar " + it, {layout: "HORIZONTAL", align: "CENTER"}); r.appendChild(cell); cell.resize(150, 24); cell.primaryAxisSizingMode = "FIXED"; cell.counterAxisSizingMode = "FIXED";
  const tr = figma.createFrame(); tr.name = "Track " + it; tr.fills = H.fill("#E5E7EB"); tr.cornerRadius = 4; tr.resize(100, 10); tr.clipsContent = true; cell.appendChild(tr);
  const b = figma.createRectangle(); b.name = "Bar " + it; b.fills = H.fill(lvl === 2 && it !== "Dép" ? "#B91C1C" : "#0F766E"); b.cornerRadius = 4; b.resize(bar, 10); tr.appendChild(b); b.x = 0; b.y = 0;
  const L = lv[lvl].createInstance(); L.name = "Level " + it; r.appendChild(L);
  const E = ex[st].createInstance(); E.name = "Export " + it; r.appendChild(E); }
H.add(mc, H.txt("Ngưỡng: từ 100% định mức trở lên = Đủ cấp phát; từ 20% đến dưới 100% = Cần bổ sung; dưới 20% = Khẩn cấp, khóa Xuất kho.", 13, "Regular", "#6B7280", "Text/InvRule"), ["FILL", null]);
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    bt.key("Escape"); design_tab(bt)
    print("build", bt.build(BUILD))
    bt.focus("Screen/Inventory", 0.55)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_bang_ton_kho.png", [bt.canvas_box("Row/Inv Dép"), bt.canvas_box("Row/Inv Nước suối")], crop=CROP)
    # Bước 1: ví dụ mẫu Dép -> Low (có ảnh)
    set_variant(bt, "Level Dép", "Urgent", "Low", "hinh2_buoc1_muc_ton.png")
    # Bước 2: thanh tỉ lệ Dép
    bt.select("Bar Dép"); click_layer(bt, "Bar Dép"); bt.type_into("Width", 60)
    bt.shot("hinh3_buoc2_thanh_ti_le.png", [bt.layer_box("Bar Dép"), bt.panel_box("Width")])
    # Bước 3: co màn hình 1024 rồi trả 1440
    bt.select("Screen/Inventory"); click_layer(bt, "Screen/Inventory"); bt.type_into("Width", 1024)
    bt.focus("Screen/Inventory", 0.55)
    bt.select("Screen/Inventory")
    bt.shot("hinh4_buoc3_man_1024.png", [bt.layer_box("Screen/Inventory"), bt.panel_box("Width")])
    t1024 = bt.js("H.find('Table/Inventory').width")
    bt.select("Screen/Inventory"); click_layer(bt, "Screen/Inventory"); bt.type_into("Width", 1440)
    # Bước 4: Nước suối tự làm (không ảnh)
    set_variant(bt, "Level Nước suối", "Enough", "Urgent")
    set_variant(bt, "Export Nước suối", "Default", "Disabled")
    print("kiểm", bt.js("['Dép','Nước suối','Khăn tắm','Bàn chải'].map(i=>i+':'+H.find('Level '+i).variantProperties.Level+'/'+H.find('Export '+i).variantProperties.State)"),
          bt.js("H.find('Bar Dép').width"), "table1024", t1024, "now", bt.js("[H.find('Screen/Inventory').width, H.find('Table/Inventory').width]"))
    bt.build(BUILD)
    bt.close()
