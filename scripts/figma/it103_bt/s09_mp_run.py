"""Chạy thử Mini project S09 theo phần: python s09_mp_run.py <out_dir> <p1|p2|p3|p4|p5>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_b04 import design_tab, proto_tab
from s06_proto import add_interaction, overlay_opts, set_variant, pick
from s06_b01 import edit_canvas
from s09_mp import BUILD, PAGE

CROP = (300, 60, 1640, 945)

def p1(bt):
    bt.focus("MP1", 0.42)
    bt.shot("hinh1_user_flow.png", [bt.canvas_box("Decision/1"), bt.canvas_box("Decision/2"), bt.canvas_box("Decision/3")], crop=CROP)
    for k, q in [("1", "Còn nợ phạt?"), ("2", "Đã đủ 3 quyển?"), ("3", "Trả muộn?")]:
        edit_canvas(bt, f"H.find('Text/Question Decision/{k}'.replace('Decision/',''))" if False else f"H.find('Text/Question {k}')", q)
    for k in ["1", "2", "3"]:
        edit_canvas(bt, f"H.find('Label/D{k} Down')", "Có"); edit_canvas(bt, f"H.find('Label/D{k} Right')", "Không")
    print("kiểm", bt.js("['1','2','3'].map(k=>H.find('Text/Question '+k).characters+' | '+H.find('Label/D'+k+' Down').characters+'/'+H.find('Label/D'+k+' Right').characters)"))

def p2(bt):
    bt.focus("MP2", 0.42)
    bt.shot("hinh2_design_system.png", [bt.canvas_box("Swatches/Colors"), bt.canvas_box("Table/Contrast"), bt.canvas_box("Button"), bt.canvas_box("Alert/OverdueFine")], crop=CROP)
    bt.key("Escape"); bt.pg.mouse.click(28, 315); bt.pg.wait_for_timeout(1500)
    col = tuple(bt.js("""(()=>{const e=[...document.querySelectorAll('div,span')].find(d=>d.children.length===0&&d.textContent.trim()==='MP Library'&&d.getBoundingClientRect().x<300&&d.getBoundingClientRect().width>0);const b=e.getBoundingClientRect();return [60,Math.round(b.y)-8,290,Math.round(b.y+b.height)+8];})()"""))
    bt.click_box(col); bt.pg.wait_for_timeout(1200)
    cell = tuple(bt.js("""(()=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>(d.getAttribute('aria-label')||'').startsWith('Solid color hex')&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x<1600);const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y)-4,Math.round(b.x+90),Math.round(b.y+b.height)+4];})()"""))
    print("ô đầu", bt.js("(()=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>(d.getAttribute('aria-label')||'').startsWith('Solid color hex')&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x<1600);return e.getAttribute('aria-label')})()"))
    bt.shot("hinh3_mo_variables.png", [(8, 296, 48, 352), col, cell], crop=(0, 0, 1100, 500), width=1100)
    bt.pg.mouse.click(cell[0] + 40, (cell[1] + cell[3]) / 2); bt.pg.wait_for_timeout(500)
    bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("047857"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(800)
    print("vals", bt.js("""(async()=>{const c=(await figma.variables.getLocalVariableCollectionsAsync()).find(c=>c.name==='MP Library');const v=await figma.variables.getVariableByIdAsync(c.variableIds[0]);const x=v.valuesByMode[c.modes[0].modeId];return v.name+':'+[x.r,x.g,x.b].map(t=>Math.round(t*255).toString(16).padStart(2,'0')).join('')})()"""))
    bt.key("Escape"); bt.pg.mouse.click(28, 80); bt.pg.wait_for_timeout(1200)
    bt.focus("MP2", 0.42)
    edit_canvas(bt, "H.find('Text/AlertBody Critical')", "Sinh viên còn nợ phạt 15.000 VNĐ (trễ 3 ngày x 5.000 VNĐ). Hãy chọn Thu tiền phạt ngay để mở khóa quyền mượn.")
    edit_canvas(bt, "H.find('Text/Contrast 1')", "1. Chữ trắng #FFFFFF trên color/primary (sau khi sửa): 5,48:1, kết luận: đạt")
    print("kiểm", bt.js("(()=>{const f=H.find('Button/GoCatalog').fills[0].color;return [f.r,f.g,f.b].map(t=>Math.round(t*255).toString(16).padStart(2,'0')).join('')})()"), bt.js("H.find('Alert/LockBanner').findOne(n=>n.name==='Text/AlertBody Critical').characters"))

def p3(bt):
    bt.focus("Screen/1 Lookup", 0.45)
    set_variant(bt, "Badge/Status SV-2026-0891", "Locked", "Eligible", "hinh4_man1_huy_hieu.png")
    for i, k in enumerate(["BK-CS-101", "BK-LIT-204", "BK-ECO-110", "BK-ENG-305"]):
        bt.select("Book " + k); click_layer(bt, "Book " + k)
        w = bt.open_dropdown("Width"); opt = bt.menu_box("Fill container")
        if i == 0: bt.shot("hinh5_man2_fill.png", [bt.layer_box("Book " + k), w, opt])
        bt.click_box(opt); bt.pg.wait_for_timeout(800)
    set_variant(bt, "Book BK-ENG-305", "Available", "OutOfStock")
    edit_canvas(bt, "H.find('Text/DueDate MP')", "Ngày hẹn trả: 13/04/2026")
    set_variant(bt, "Badge Loan 2", "Active", "DueSoon", "hinh6_man4_huy_hieu.png")
    set_variant(bt, "Badge Loan 3", "Active", "DueSoon"); set_variant(bt, "Badge Loan 4", "Active", "Overdue")
    edit_canvas(bt, "H.find('Alert/Fine').findOne(n=>n.name==='Text/AlertBody Warning')", "Sách trả quá hạn 5 ngày. Tổng tiền phạt: 25.000 VNĐ.")
    set_variant(bt, "Button/ConfirmLocked", "Default", "Disabled", "hinh7_man6_khoa_nut.png")
    print("kiểm", bt.js("H.find('Badge/Status SV-2026-0891').variantProperties.Status"), bt.js("['BK-CS-101','BK-LIT-204','BK-ECO-110','BK-ENG-305'].map(k=>{const i=H.find('Book '+k);return Math.round(i.width)+'/'+i.variantProperties.Availability+'/'+i.findOne(n=>n.name==='Badge/Stock').findOne(n=>n.name==='Label').characters})"),
          bt.js("['2','3','4','1'].map(k=>H.find('Badge Loan '+k).variantProperties.Status)"), bt.js("[H.find('Text/DueDate MP').characters, H.find('Button/ConfirmLocked').variantProperties.State, H.find('Alert/Fine').findOne(n=>n.name==='Text/AlertBody Warning').characters]"))

def p4(bt):
    Z = 0.2
    add_interaction(bt, "MP3", "Button/GoCatalog", "Navigate to", "Screen/2 Catalog", "hinh8_noi_man1_man2.png", zoom=Z)
    print("flows", bt.js("figma.currentPage.flowStartingPoints.map(f=>f.name+':'+figma.getNodeById(f.nodeId).name)"))
    bt.select("Screen/1 Lookup"); proto_tab(bt)
    fb = bt.panel_box("Edit flow title"); bt.click_box(fb); bt.pg.wait_for_timeout(600)
    bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Main Borrowing Flow"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(800)
    design_tab(bt)
    add_interaction(bt, "MP3", "Book BK-CS-101", "Navigate to", "Screen/3 Cart", None, zoom=Z)
    def drawer(b):
        bx = overlay_opts(b, False)
        pb, po = pick(b, "Centered", "Top right"); b.click_box(po); b.pg.wait_for_timeout(800)
        return bx + [pb]
    add_interaction(bt, "MP3", "Button/OpenCheckout", "Open overlay", "Drawer/BorrowCheckout", "hinh9_drawer.png", drawer, zoom=Z)
    add_interaction(bt, "MP3", "Button/ConfirmBorrow", "Navigate to", "Screen/4 Loans", None, zoom=Z)
    add_interaction(bt, "MP3", "Button/Return 4", "Open overlay", "Modal/ReturnConfirm", None, lambda b: overlay_opts(b, False), zoom=Z)
    add_interaction(bt, "MP3", "Button/CollectFine MP", "Close overlay", None, None, zoom=Z)
    print("kiểm", bt.js("figma.currentPage.flowStartingPoints.map(f=>f.name+':'+figma.getNodeById(f.nodeId).name)"),
          bt.js("['Button/GoCatalog','Book BK-CS-101','Button/OpenCheckout','Button/ConfirmBorrow','Button/Return 4','Button/CollectFine MP'].map(n=>{const r=H.find(n).reactions;if(!r.length)return n+': NONE';const a=r[0].actions[0];return n+':'+a.type+'/'+(a.navigation||'')+'/'+(a.destinationId?figma.getNodeById(a.destinationId).name:'')})"),
          bt.js("['Drawer/BorrowCheckout','Modal/ReturnConfirm'].map(n=>{const x=H.find(n);return n+':'+x.overlayPositionType+'/'+JSON.stringify(x.overlayBackground)+'/'+x.overlayBackgroundInteraction})"))

def p5(bt):
    bt.focus("Screen/1 Lookup", 0.45)
    for i, (old, new) in enumerate([("Frame 12", "Card/StudentProfile"), ("Frame 13", "Table/Loans"), ("Rectangle 45", "Divider/LockAlert")]):
        bt.key("Escape"); bt.select(old); click_layer(bt, old)
        if i == 0: bt.shot("hinh10_doi_ten_layer.png", [bt.layer_box(old)])
        bt.key("Control+r"); bt.pg.wait_for_timeout(700)
        bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(new); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(800)
    bt.focus("MP5", 0.45)
    bt.shot("hinh11_bao_cao.png", [bt.canvas_box("Report/AILog"), bt.canvas_box("Report/Heuristics"), bt.canvas_box("Report/Answers")], crop=CROP)
    edit_canvas(bt, "H.find('Text/H2')", "#2 Khớp với thực tế: dùng từ \"quyển\", \"phiếu mượn\", \"hạn trả\" như ở quầy thư viện")
    print("kiểm", bt.js("['Card/StudentProfile','Table/Loans','Divider/LockAlert','Frame 12','Frame 13','Rectangle 45'].map(n=>n+':'+!!H.find(n))"), bt.js("H.find('Text/H2').characters"))

if __name__ == "__main__":
    out, part = sys.argv[1], sys.argv[2]
    bt = BT(out, PAGE)
    bt.key("Escape"); design_tab(bt)
    print("build", bt.build(BUILD))
    globals()[part](bt)
    bt.build(BUILD)
    bt.close()
