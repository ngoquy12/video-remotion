"""S06 bài 15: tối ưu màn hình So sánh gói theo số đo AI Checker: gỡ banner, thu nhỏ ảnh, nút gán token brand, tăng khoảng trống quanh nút."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer

PAGE = "IT103 BT S06"
BUILD = r"""
for (const col of await figma.variables.getLocalVariableCollectionsAsync()) if (col.name.startsWith("BT15")) col.remove();
const sec = H.section(page, "BT15", 0, 13220, 1000, 960);
H.label(sec, "BT15. Màn hình So sánh gói (bản Before, bạn làm bản After)", 40, 30);
const T = figma.variables.createVariableCollection("BT15 Tokens"); T.renameMode(T.modes[0].modeId, "Value");
const vb = figma.variables.createVariable("color/brand/primary", T, "COLOR"); vb.setValueForMode(T.modes[0].modeId, H.C("#FF6B00"));
const S = H.frame("Screen/ComparePlans", {fill: "#FFFFFF", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 20}); S.resize(375, 812); S.primaryAxisSizingMode = "FIXED"; S.counterAxisSizingMode = "FIXED";
sec.appendChild(S); S.x = 40; S.y = 90;
H.add(S, H.txt("So sánh gói VIP", 22, "Bold", "#111827", "Text/Title"), ["FILL", null]);
const bn = H.frame("Banner/Promo", {fill: "#7C3AED", radius: 12, layout: "VERTICAL", align: "CENTER", justify: "CENTER", pad: 16}); H.add(S, bn, ["FILL", "FIXED"]); bn.resize(bn.width, 96);
bn.appendChild(H.txt("SIÊU SALE CUỐI NĂM - GIẢM ĐẾN 40%", 16, "Bold", "#FFFFFF", "Text banner"));
const im = H.frame("Image/Coach", {fill: "#FDBA74", radius: 12, layout: "VERTICAL", align: "CENTER", justify: "CENTER"}); H.add(S, im, ["FILL", "FIXED"]); im.resize(im.width, 200);
im.appendChild(H.txt("Ảnh huấn luyện viên", 16, "Semi Bold", "#7C2D12", "Text img"));
for (const [a, b] of [["Gói 6 tháng", "2.400.000đ"], ["Gói 12 tháng", "4.200.000đ"]]) { const r = H.frame("Row/Price " + a, {layout: "HORIZONTAL", justify: "SPACE_BETWEEN"}); H.add(S, r, ["FILL", "HUG"]);
  r.appendChild(H.txt(a, 16, "Semi Bold", "#111827", "T " + a)); r.appendChild(H.txt(b, 16, "Bold", "#111827", "P " + a)); }
H.add(S, H.txt("Quyền lợi: tủ đồ riêng, khăn tắm, 2 buổi PT miễn phí", 14, "Regular", "#374151", "Text/Benefits"), ["FILL", null]);
const cta = H.frame("Row/CTA", {layout: "VERTICAL", pad: 16}); H.add(S, cta, ["FILL", "HUG"]);
const b = H.frame("Button/VIP", {fill: "#7C3AED", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(cta, b, ["FILL", "FIXED"]); b.resize(b.width, 48);
b.appendChild(H.txt("Đăng ký VIP", 16, "Bold", "#1A1A1E", "Text vip"));
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("Screen/ComparePlans", 0.85)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_before.png", [bt.canvas_box("Banner/Promo"), bt.canvas_box("Image/Coach"), bt.canvas_box("Button/VIP")], crop=CROP)
    # Bước 1: gỡ banner
    bt.select("Banner/Promo"); click_layer(bt, "Banner/Promo"); bt.key("Delete")
    # Bước 2: thu nhỏ ảnh
    bt.select("Image/Coach"); click_layer(bt, "Image/Coach"); bt.type_into("Height", 64)
    bt.shot("hinh2_buoc2_anh_64.png", [bt.layer_box("Image/Coach"), bt.panel_box("Height")])
    # Bước 3: nút gán token
    bt.select("Button/VIP"); click_layer(bt, "Button/VIP")
    fb = bt.panel_box("Fill, Apply styles and variables"); bt.pg.mouse.click(fb[0] + 8, fb[1] + 8); bt.pg.wait_for_timeout(1200)
    srch = bt.js("""(()=>{const e=[...document.querySelectorAll('input[placeholder=Search]')].find(d=>d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [b.x+20,b.y+b.height/2]})()""")
    bt.pg.mouse.click(*srch); bt.pg.keyboard.type("primary"); bt.pg.wait_for_timeout(1000)
    it = bt._box("""(t)=>{const h=[...document.querySelectorAll('div,span')].find(d=>d.children.length===0&&d.textContent.trim()==='BT15 Tokens'&&d.getBoundingClientRect().width>0);const hy=h?h.getBoundingClientRect().y:0;
        const es=[...document.querySelectorAll('div,span')].filter(d=>d.children.length===0&&d.textContent.trim()===t&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x>1300&&d.getBoundingClientRect().y>hy);if(!es.length)return null;const b=es[0].getBoundingClientRect();return [Math.round(b.x)-30,Math.round(b.y)-6,Math.round(b.x)+200,Math.round(b.y+b.height)+6];}""", "primary")
    bt.shot("hinh3_buoc3_token_nut.png", [bt.layer_box("Button/VIP"), fb, it])
    bt.click_box(it); bt.pg.wait_for_timeout(800); bt.key("Escape")
    # Bước 4: khoảng trống quanh nút
    bt.select("Row/CTA"); click_layer(bt, "Row/CTA"); bt.type_into("Horizontal padding", 24); bt.type_into("Vertical padding", 24)
    bt.focus("Screen/ComparePlans", 0.85)
    bt.shot("hinh4_after.png", [bt.canvas_box("Screen/ComparePlans")], crop=CROP)
    print("kiểm", bt.js("!!H.find('Banner/Promo')"), bt.node("Image/Coach", ["height"]), bt.node("Row/CTA", ["paddingTop", "paddingLeft"]),
          bt.js("(async()=>{const f=H.find('Button/VIP').fills[0];const id=f.boundVariables&&f.boundVariables.color&&f.boundVariables.color.id;if(!id)return 'none';const v=await figma.variables.getVariableByIdAsync(id);return v.name+' @ '+(await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId)).name})()"))
    bt.build(BUILD)
    bt.close()
