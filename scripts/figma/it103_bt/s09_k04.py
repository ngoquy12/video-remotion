"""S09 kiểm tra đầu giờ 4: thanh tiến trình thu phạt và mở khóa. Sửa State các bước ở khung A, B; nối Modal (Open overlay), đặt tên Unlock Flow, Xác nhận -> khung B, Hủy -> Close overlay; điền số."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_b04 import design_tab, proto_tab
from s06_proto import add_interaction, overlay_opts, set_variant
from s06_b01 import edit_canvas
from s09_k01 import LIB

PAGE = "IT103 BT S09"
BUILD = LIB + r"""
const sec = H.section(page, "KT04", 0, 3200, 2500, 1000);
H.label(sec, "KT04. Thanh tiến trình thu phạt và mở khóa (Smart Library)", 40, 30);
function step(st) { const c = figma.createComponent(); c.name = "State=" + st; c.layoutMode = "HORIZONTAL"; c.itemSpacing = 8; c.counterAxisAlignItems = "CENTER"; c.primaryAxisSizingMode = "AUTO"; c.counterAxisSizingMode = "AUTO"; c.fills = [];
  const d = H.frame("Dot", {fill: st === "Done" ? "#DCFCE7" : st === "Current" ? "#047857" : "#E2E8F0", radius: 16, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); d.resize(32, 32); d.primaryAxisSizingMode = "FIXED"; d.counterAxisSizingMode = "FIXED"; c.appendChild(d);
  d.appendChild(H.txt(st === "Done" ? "✓" : "•", 14, "Bold", st === "Done" ? "#065F46" : st === "Current" ? "#FFFFFF" : "#64748B", "Text/Num"));
  c.appendChild(H.txt("Tên bước", 14, st === "Current" ? "Semi Bold" : "Regular", st === "Upcoming" ? "#64748B" : "#0F172A", "Text/StepName")); return c; }
const ss = [step("Done"), step("Current"), step("Upcoming")]; setOf(sec, ss, "Step/Item", 2060, 520);
const names = ["1. Kiểm tra hồ sơ", "2. Thu tiền phạt", "3. Hoàn tất và mở khóa"];
function screen(key, x, states, locked) {
  const S = H.frame(key === "A" ? "Screen/Locked" : "Screen/Unlocked", {fill: "#F8FAFC", stroke: "#E2E8F0", layout: "VERTICAL", gap: 24, pad: 32}); S.resize(960, 100); S.counterAxisSizingMode = "FIXED"; S.primaryAxisSizingMode = "AUTO"; sec.appendChild(S); S.x = x; S.y = 100;
  H.add(S, H.txt(key === "A" ? "Khung A: sinh viên đang bị khóa" : "Khung B: đã thu phạt, mở khóa", 24, "Semi Bold", "#0F172A", "Text/H1 " + key), ["FILL", null]);
  const nav = H.frame("Nav/Stepper " + key, {layout: "HORIZONTAL", align: "CENTER", gap: 16}); H.add(S, nav, ["FILL", "HUG"]);
  states.forEach((st, i) => { if (i) { const ln = figma.createRectangle(); ln.name = "Line " + key + i; ln.resize(48, 2); ln.fills = H.fill("#CBD5E1"); nav.appendChild(ln); }
    const it = ss[["Done", "Current", "Upcoming"].indexOf(st)].createInstance(); it.name = "Step " + key + (i + 1); nav.appendChild(it);
    it.findOne(n => n.name === "Text/StepName").characters = names[i]; });
  const card = H.frame("Card/Student " + key, {fill: "#FFFFFF", stroke: locked ? "#DC2626" : "#E2E8F0", radius: 12, layout: "VERTICAL", gap: 8, pad: 16}); H.add(S, card, ["FILL", "HUG"]);
  H.add(card, H.txt("SV-2026-0733 · Trần Quốc Bảo · Ngôn ngữ Anh", 16, "Semi Bold", "#0F172A", "Text/Student " + key), ["FILL", null]);
  H.add(card, H.txt(locked ? "Nợ phạt: ... VNĐ (trễ 4 ngày)" : "Nợ phạt: 0 VNĐ", 14, "Regular", locked ? "#991B1B" : "#065F46", "Text/Debt " + key), ["FILL", null]);
  if (locked) { const al = H.frame("Alert/LockError", {fill: "#FEE2E2", radius: 8, layout: "HORIZONTAL", align: "CENTER", pad: 16}); H.add(S, al, ["FILL", "HUG"]); H.add(al, H.txt("(câu báo lỗi) ...", 14, "Semi Bold", "#991B1B", "Text/LockError"), ["FILL", null]); }
  const br = H.frame("Row/Actions " + key, {layout: "HORIZONTAL", gap: 16}); H.add(S, br, ["FILL", "HUG"]);
  const bm = H.frame("Button/BorrowMore " + key, {fill: locked ? "#E2E8F0" : "#047857", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [0, 16, 0, 16]}); H.add(br, bm, ["HUG", "FIXED"]); bm.resize(bm.width, 44); bm.appendChild(H.txt("Mượn thêm", 14, "Semi Bold", locked ? "#94A3B8" : "#FFFFFF", "Text borrow " + key));
  if (locked) { const cn = H.frame("Button/CollectNow", {fill: "#DC2626", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [0, 16, 0, 16]}); H.add(br, cn, ["HUG", "FIXED"]); cn.resize(cn.width, 44); cn.appendChild(H.txt("Thu tiền phạt ngay", 14, "Semi Bold", "#FFFFFF", "Text collect")); }
  return S; }
screen("A", 40, ["Upcoming", "Upcoming", "Upcoming"], true);
screen("B", 1040, ["Done", "Done", "Current"], false);
const M = H.frame("Modal/FineSettlement", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 16, pad: 24}); M.resize(400, 100); M.counterAxisSizingMode = "FIXED"; M.primaryAxisSizingMode = "AUTO"; sec.appendChild(M); M.x = 2060; M.y = 100;
H.add(M, H.txt("Xác nhận thu tiền phạt", 20, "Semi Bold", "#0F172A", "Text/ModalTitle KT04"), ["FILL", null]);
H.add(M, H.txt("SV-2026-0733 · trễ 4 ngày · 5.000 VNĐ/ngày", 14, "Regular", "#334155", "Text/ModalInfo"), ["FILL", null]);
const mr = H.frame("Row/ModalButtons KT04", {layout: "HORIZONTAL", gap: 16}); H.add(M, mr, ["FILL", "HUG"]);
const ok = H.frame("Button/ConfirmCollect", {fill: "#047857", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [0, 16, 0, 16]}); H.add(mr, ok, ["FILL", "FIXED"]); ok.resize(ok.width, 44); H.add(ok, H.txt("Xác nhận thu ... VNĐ", 14, "Semi Bold", "#FFFFFF", "Text/ConfirmLabel"));
const cc = H.frame("Button/CancelSettle", {fill: "#FFFFFF", stroke: "#CBD5E1", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [0, 16, 0, 16]}); H.add(mr, cc, ["FIXED", "FIXED"]); cc.resize(96, 44); H.add(cc, H.txt("Hủy", 14, "Semi Bold", "#0F172A", "Text cancel KT04"));
const N = H.frame("Note/KT04", {fill: "#FFFBEB", stroke: "#F59E0B", radius: 8, layout: "VERTICAL", gap: 8, pad: 16}); N.resize(400, 100); N.counterAxisSizingMode = "FIXED"; N.primaryAxisSizingMode = "AUTO"; sec.appendChild(N); N.x = 2060; N.y = 700;
H.add(N, H.txt("Ghi chú của bạn", 14, "Bold", "#92400E", "Text/NoteTitle KT04"), ["FILL", null]);
[["C", "C: ..."], ["R", "R: ..."], ["A", "A: ..."], ["F", "F: ..."], ["T", "T: ..."], ["Calc", "Phép tính tiền nợ: ..."], ["Contrast", "Tương phản chữ trên Variant Current: ..."], ["H1", "Heuristic #1 ở: ..."], ["H9", "Heuristic #9 ở: ..."]].forEach(([k, t]) => H.add(N, H.txt(t, 13, "Regular", "#0F172A", "Text/N4 " + k), ["FILL", null]));
return "ok";
"""

def flows(bt):
    return bt.js("figma.currentPage.flowStartingPoints.map(f=>f.name+':'+figma.getNodeById(f.nodeId).name)")

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    bt.key("Escape"); design_tab(bt)
    print("build", bt.build(BUILD))
    bt.focus("KT04", 0.4)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_file_mau.png", [bt.canvas_box("Nav/Stepper A"), bt.canvas_box("Nav/Stepper B"), bt.canvas_box("Modal/FineSettlement"), bt.canvas_box("Note/KT04")], crop=CROP)
    # Bước 1: khung A
    set_variant(bt, "Step A1", "Upcoming", "Done", "hinh2_buoc1_buoc_a.png")
    set_variant(bt, "Step A2", "Upcoming", "Current")
    # Bước 2: khung B
    set_variant(bt, "Step B3", "Current", "Done")
    print("override", bt.js("['A1','A2','A3','B1','B2','B3'].map(k=>{const i=H.find('Step '+k);return k+':'+i.variantProperties.State+'/'+i.findOne(n=>n.name==='Text/StepName').characters+'/'+i.findOne(n=>n.name==='Text/Num').characters})"))
    # Bước 3: mở Modal + tên luồng
    add_interaction(bt, "KT04", "Button/CollectNow", "Open overlay", "Modal/FineSettlement", "hinh3_buoc3_mo_modal.png", lambda b: overlay_opts(b, False), zoom=0.4)
    print("flows", flows(bt))
    bt.select("Screen/Locked"); proto_tab(bt)
    fb = bt.panel_box("Edit flow title"); bt.click_box(fb); bt.pg.wait_for_timeout(600)
    bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Unlock Flow"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(800)
    bt.shot("hinh4_buoc3_ten_luong.png", [bt.layer_box("Screen/Locked"), (fb[0] - 30, fb[1] - 6, 1912, fb[3] + 6)], crop=(0, 60, 1920, 945), width=1280)
    design_tab(bt)
    # Bước 4: Xác nhận -> khung B, Hủy -> đóng
    add_interaction(bt, "KT04", "Button/ConfirmCollect", "Navigate to", "Screen/Unlocked", "hinh5_buoc4_sang_khung_b.png", zoom=0.4)
    add_interaction(bt, "KT04", "Button/CancelSettle", "Close overlay", None, None, zoom=0.4)
    # Bước 5: chữ
    edit_canvas(bt, "H.find('Text/Debt A')", "Nợ phạt: 20.000 VNĐ (trễ 4 ngày)")
    edit_canvas(bt, "H.find('Text/ConfirmLabel')", "Xác nhận thu 20.000 VNĐ")
    edit_canvas(bt, "H.find('Text/LockError')", "Sinh viên còn nợ phạt 20.000 VNĐ. Hãy chọn Thu tiền phạt ngay để mở khóa quyền mượn.")
    edit_canvas(bt, "H.find('Text/N4 Calc')", "Phép tính tiền nợ: 4 x 5.000 = 20.000 VNĐ")
    print("kiểm", bt.js("['A1','A2','A3','B1','B2','B3'].map(k=>k+':'+H.find('Step '+k).variantProperties.State)"), flows(bt),
          bt.js("['Button/CollectNow','Button/ConfirmCollect','Button/CancelSettle'].map(n=>{const a=H.find(n).reactions[0].actions[0];return n+':'+a.type+'/'+(a.navigation||'')+'/'+(a.destinationId?figma.getNodeById(a.destinationId).name:'')})"),
          bt.js("H.find('Modal/FineSettlement').overlayBackgroundInteraction"), bt.js("['Text/Debt A','Text/ConfirmLabel','Text/LockError'].map(n=>H.find(n).characters)"))
    bt.build(BUILD)
    bt.close()
