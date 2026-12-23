"""Thư viện làm bài tập Figma có ảnh chụp thật cho IT103 (sinh viên yếu).

Dùng Chrome 9333 đã đăng nhập Figma (scripts/figma/figma_chrome.py). Mỗi bài:
    bt = BT("<thư mục ra>", page="IT103 BT S04")
    bt.build(JS)                     # dựng Section bài tập bằng Plugin API (hàm async, nhận đối tượng H)
    bt.focus("BT02")                 # đưa Section vào giữa màn hình, zoom 100%
    bt.select("PosReceipt")          # chọn layer như sinh viên (bằng API) và cuộn bảng Layers tới nó
    b1 = bt.layer_box("PosReceipt")  # khung của dòng layer trong bảng Layers
    bt.open_dropdown("Width")        # bấm mũi tên cạnh ô Width
    b2 = bt.menu_box("Fill container")
    bt.shot("hinh2.png", [b1, b2])   # chụp, khoanh đỏ, đánh số 1, 2
    bt.click_box(b2)
"""
import base64, json, os, re
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

FONT = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 22)
RED = (220, 38, 38)

HELPERS = r"""
window.H = window.H || {};
H.C = (hex) => { const n = parseInt(hex.slice(1), 16); return { r: (n >> 16 & 255) / 255, g: (n >> 8 & 255) / 255, b: (n & 255) / 255 }; };
H.fill = (hex) => [{ type: "SOLID", color: H.C(hex) }];
H.fonts = async () => { for (const s of ["Regular", "Medium", "Semi Bold", "Bold"]) await figma.loadFontAsync({ family: "Inter", style: s }); };
H.txt = (s, size = 16, style = "Regular", color = "#1F2937", name) => { const t = figma.createText(); t.fontName = { family: "Inter", style }; t.fontSize = size; t.characters = s; t.fills = H.fill(color); if (name) t.name = name; return t; };
H.frame = (name, o = {}) => { const f = figma.createFrame(); f.name = name; f.fills = o.fill ? H.fill(o.fill) : []; if (o.stroke) { f.strokes = H.fill(o.stroke); f.strokeWeight = 1; }
  if (o.radius) f.cornerRadius = o.radius; f.clipsContent = !!o.clip;
  if (o.layout) { f.layoutMode = o.layout; f.itemSpacing = o.gap ?? 0; const p = o.pad ?? 0; [f.paddingTop, f.paddingRight, f.paddingBottom, f.paddingLeft] = Array.isArray(p) ? p : [p, p, p, p]; if (o.wrap) f.layoutWrap = "WRAP"; if (o.counterGap != null) f.counterAxisSpacing = o.counterGap; if (o.align) f.counterAxisAlignItems = o.align; if (o.justify) f.primaryAxisAlignItems = o.justify; }
  if (o.w || o.h) f.resize(o.w || 100, o.h || 100); return f; };
H.add = (parent, child, sizing) => { parent.appendChild(child); if (sizing) { if (sizing[0]) child.layoutSizingHorizontal = sizing[0]; if (sizing[1]) child.layoutSizingVertical = sizing[1]; } return child; };
H.page = async (name) => { let p = figma.root.children.find(x => x.name === name); if (!p) { p = figma.createPage(); p.name = name; } await figma.setCurrentPageAsync(p); return p; };
H.section = (page, name, x, y, w, h, title) => { const old = page.children.find(n => n.name === name); if (old) old.remove();
  const s = figma.createSection(); s.name = name; s.x = x; s.y = y; s.resizeWithoutConstraints(w, h); s.fills = H.fill("#F8FAFC"); page.appendChild(s); return s; };
H.label = (parent, s, x, y, color = "#111827", size = 20) => { const t = H.txt(s, size, "Bold", color); t.x = x; t.y = y; parent.appendChild(t); return t; };
H.snap = async (node, name) => { const bytes = await node.exportAsync({ format: "PNG", constraint: { type: "SCALE", value: 2 } }); const im = figma.createImage(bytes);
  const r = figma.createRectangle(); r.name = name; r.resize(node.width, node.height); r.fills = [{ type: "IMAGE", imageHash: im.hash, scaleMode: "FILL" }];
  const p = node.parent; p.appendChild(r); r.x = node.x; r.y = node.y; node.remove(); r.locked = true; return r; };
H.find = (name, root) => (root || figma.currentPage).findOne(n => n.name === name);
"""


class BT:
    def __init__(self, out_dir, page_name, file_key="meobl7T6o0vV0gG8i9bsIf"):
        self.out = out_dir
        os.makedirs(os.path.join(out_dir, "raw"), exist_ok=True)
        os.makedirs(os.path.join(out_dir, "anh"), exist_ok=True)
        self._p = sync_playwright().start()
        self.b = self._p.chromium.connect_over_cdp("http://127.0.0.1:9333")
        self.pg = [x for c in self.b.contexts for x in c.pages if f"figma.com/design/{file_key}" in x.url][0]
        self.pg.bring_to_front()
        self.page_name = page_name
        self.js(HELPERS)
        self.js(f"(async()=>{{await H.page({json.dumps(page_name)});}})()")
        self.shots = []

    def close(self):
        self._p.stop()

    # ---------- API ----------
    def js(self, code, arg=None):
        return self.pg.evaluate(code, arg) if arg is not None else self.pg.evaluate(code)

    def build(self, body):
        """body: thân hàm async dùng H, page = trang hiện tại. Trả về giá trị body return."""
        self.js(HELPERS)
        return self.js(f"(async()=>{{await H.fonts(); const page = await H.page({json.dumps(self.page_name)});\n{body}\n}})()")

    def focus(self, node_name, zoom=1.0):
        if not self.pg.evaluate("!![...document.querySelectorAll('div,span')].find(d=>d.children.length===0&&d.textContent.trim()==='Layers'&&d.getBoundingClientRect().x<300&&d.getBoundingClientRect().width>0)"):
            self.pg.mouse.click(28, 80); self.pg.wait_for_timeout(800)
        self.js("""([n,z])=>{const s=H.find(n); figma.currentPage.selection=[]; figma.viewport.scrollAndZoomIntoView([s]); figma.viewport.zoom=z; const b=s.absoluteBoundingBox; figma.viewport.center={x:b.x+b.width/2,y:b.y+b.height/2};}""", [node_name, zoom])
        self.pg.keyboard.press("Escape"); self.pg.mouse.move(1660, 300)  # bỏ chọn, đóng menu
        self.pg.keyboard.press("Escape")
        self.pg.wait_for_timeout(700)

    def select(self, *names):
        self.js("figma.currentPage.selection=[]"); self.pg.keyboard.press("Escape"); self.pg.mouse.move(1660, 300); self.pg.keyboard.press("Alt+l"); self.pg.wait_for_timeout(300)
        self.js("(ns)=>{figma.currentPage.selection=ns.map(n=>H.find(n));}", list(names))
        self.pg.wait_for_timeout(700)
        # cuộn bảng Layers tới layer đầu
        self.pg.evaluate("""(n)=>{const e=[...document.querySelectorAll('div')].find(d=>{const b=d.getBoundingClientRect();return b.x<300&&b.width>40&&d.children.length===0&&d.textContent.trim()===n});if(e)e.scrollIntoView({block:'center'});}""", names[0])
        self.pg.wait_for_timeout(400)

    def node(self, name, props):
        return self.js("([n,ps])=>{const x=H.find(n);const o={};for(const p of ps)o[p]=x[p];return o;}", [name, props])

    # ---------- DOM ----------
    def _box(self, js, arg):
        b = self.pg.evaluate(js, arg)
        if not b:
            raise RuntimeError(f"Không thấy: {arg}")
        return tuple(b)

    def layer_box(self, name):
        return self._box("""(n)=>{const all=[...document.querySelectorAll('div,span')].filter(d=>{const b=d.getBoundingClientRect();return b.x<300&&b.y>250&&b.y<940&&b.width>0&&d.children.length===0});
            let es=all.filter(d=>d.textContent===n); if(!es.length) es=all.filter(d=>d.textContent.trim()===n);
            if(!es.length)return null;const b=es[0].getBoundingClientRect();return [66,Math.round(b.y-6),296,Math.round(b.y+b.height+6)];}""", name)

    ALIAS = {"Width": "Horizontal resizing", "Height": "Vertical resizing"}

    def panel_box(self, label):
        """ô có aria-label hoặc data-tooltip = label ở bảng phải (Width/Height tự đổi sang Horizontal/Vertical resizing khi node nằm trong Auto Layout)."""
        try:
            return self._panel_box(label)
        except RuntimeError:
            if label in self.ALIAS:
                return self._panel_box(self.ALIAS[label])
            raise

    def _panel_box(self, label):
        return self._box("""(l)=>{const e=[...document.querySelectorAll('[aria-label],[data-tooltip]')].find(d=>{const b=d.getBoundingClientRect();return b.x>1600&&b.width>0&&(d.getAttribute('aria-label')===l||d.getAttribute('data-tooltip')===l)});
            if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)];}""", label)

    def text_box(self, text, region="any"):
        """phần tử lá có chữ đúng text (menu, nút, tiêu đề mục)."""
        return self._box("""([t,r])=>{const es=[...document.querySelectorAll('div,span,button,label,li')].filter(d=>{const b=d.getBoundingClientRect();if(!b.width||!b.height)return false;
              if(r==='right'&&b.x<1500)return false;if(r==='left'&&b.x>300)return false;return [...d.childNodes].some(c=>c.nodeType===3&&c.textContent.trim()===t)});
            if(!es.length){const f=[...document.querySelectorAll('div,span,button,label,li')].filter(d=>{const b=d.getBoundingClientRect();if(!b.width||!b.height)return false;
              if(r==='right'&&b.x<1500)return false;if(r==='left'&&b.x>300)return false;return d.textContent.trim()===t}).sort((a,b)=>{const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();return x.width*x.height-y.width*y.height});
              if(!f.length)return null;es.push(f[0]);}
            const e=es[es.length-1];const b=e.getBoundingClientRect();return [Math.round(b.x)-4,Math.round(b.y)-2,Math.round(b.x+b.width)+4,Math.round(b.y+b.height)+2];}""", [text, region])

    def menu_box(self, text):
        """mục trong menu thả xuống (role=option/menuitem), khớp đúng chữ."""
        b = self.pg.evaluate("""(t)=>{const e=[...document.querySelectorAll('[role=option],[role=menuitem],[role=menuitemcheckbox],[role=menuitemradio]')].find(e=>e.getBoundingClientRect().width>0&&e.textContent.trim()===t);
            if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x)+2,Math.round(b.y)+1,Math.round(b.x+b.width)-2,Math.round(b.y+b.height)-1];}""", text)
        if b:
            return tuple(b)
        b = self.text_box(text)
        return (b[0] - 26, b[1] - 3, b[2] + 30, b[3] + 3)

    def open_dropdown(self, label):
        x0, y0, x1, y1 = self.panel_box(label)
        for _ in range(3):
            self.pg.mouse.click(x1 - 10, (y0 + y1) / 2)
            self.pg.wait_for_timeout(900)
            if self.pg.evaluate("!![...document.querySelectorAll('[role=option],[role=menuitem],[role=menuitemcheckbox],[role=menuitemradio]')].find(e=>e.getBoundingClientRect().width>0)"):
                break
        return (x0, y0, x1, y1)

    def click_box(self, box, double=False):
        x, y = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
        (self.pg.mouse.dblclick if double else self.pg.mouse.click)(x, y)
        self.pg.wait_for_timeout(800)

    def type_into(self, label, value):
        box = self.panel_box(label)
        self.pg.mouse.dblclick(box[0] + 30, (box[1] + box[3]) / 2)
        self.pg.keyboard.press("Control+a"); self.pg.keyboard.type(str(value)); self.pg.keyboard.press("Enter")
        self.pg.wait_for_timeout(800)
        return box

    def canvas_box(self, name, pad=4):
        """khung của node trên canvas (toạ độ màn hình)."""
        return self._box("""(n)=>{const x=H.find(n);const b=x.absoluteRenderBounds||x.absoluteBoundingBox;const v=figma.viewport.bounds;const z=figma.viewport.zoom;
            const c=document.querySelector('canvas');const r=c.getBoundingClientRect();
            return [Math.round(r.x+(b.x-v.x)*z),Math.round(r.y+(b.y-v.y)*z),Math.round(r.x+(b.x+b.width-v.x)*z),Math.round(r.y+(b.y+b.height-v.y)*z)];}""", name)

    def key(self, k):
        self.pg.keyboard.press(k); self.pg.wait_for_timeout(700)

    # ---------- ảnh ----------
    def shot(self, name, boxes=(), crop=(0, 0, 1920, 945), width=1280):
        raw = os.path.join(self.out, "raw", name)
        for _ in range(12):  # đợi thông báo "Layers collapsed" (do Alt+L) tắt
            if not self.pg.evaluate("!![...document.querySelectorAll('div,span')].find(d=>d.children.length===0&&d.textContent.trim()==='Layers collapsed'&&d.getBoundingClientRect().width>0)"):
                break
            self.pg.wait_for_timeout(500)
        self.pg.screenshot(path=raw)
        im = Image.open(raw).convert("RGB")
        dr = ImageDraw.Draw(im)
        for i, (x0, y0, x1, y1) in enumerate(boxes, 1):
            dr.rounded_rectangle((x0 - 4, y0 - 4, x1 + 4, y1 + 4), radius=6, outline=RED, width=4)
            cx, cy = x0 - 4, y0 - 4
            dr.ellipse((cx - 16, cy - 16, cx + 16, cy + 16), fill=RED)
            dr.text((cx, cy), str(i), font=FONT, fill="white", anchor="mm")
        if crop:
            im = im.crop(crop)
        if im.width > width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        p = os.path.join(self.out, "anh", name)
        im.save(p, optimize=True)
        self.shots.append(p)
        return p


def upload_s3(files, folder):
    """Tải ảnh lên S3 qua lms-admin (tab đã đăng nhập trong Chrome 9333). Trả {tên: url}."""
    js = """async ({folder, name, b64}) => {
      const tok = (document.cookie.split('; ').find(c => c.startsWith('access_token=')) || '').split('=')[1];
      const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      const fd = new FormData(); fd.append('file', new Blob([bin], {type: 'image/png'}), name); fd.append('folder', folder);
      const r = await fetch('/api/storages/upload-image', {method: 'POST', body: fd, headers: tok ? {Authorization: 'Bearer ' + decodeURIComponent(tok)} : {}, credentials: 'include'});
      const t = await r.text(); if (!r.ok) return {ok: false, err: r.status + ' ' + t.slice(0, 200)};
      const j = JSON.parse(t); return {ok: true, url: (j.data || j).url};
    }"""
    out = {}
    with sync_playwright() as p:
        b = p.chromium.connect_over_cdp("http://127.0.0.1:9333")
        pg = [x for c in b.contexts for x in c.pages if "lms-admin" in x.url][0]
        for f in files:
            r = pg.evaluate(js, {"folder": folder, "name": os.path.basename(f), "b64": base64.b64encode(open(f, "rb").read()).decode()})
            if not r["ok"]:
                raise RuntimeError(r["err"])
            out[os.path.basename(f)] = r["url"]
    return out


def publish(md_path, anh_dir, folder):
    """Tải mọi ảnh anh/*.png lên S3 và thay link 'anh/x.png' trong md. Lưu s3_urls.json cạnh md."""
    d = os.path.dirname(md_path)
    s = open(md_path, encoding="utf-8").read()
    names = sorted(set(re.findall(r"\(anh/([^)]+\.png)\)", s)))
    urls = upload_s3([os.path.join(anh_dir, n) for n in names], folder)
    for n, u in urls.items():
        s = s.replace(f"(anh/{n})", f"({u})")
    open(md_path, "w", encoding="utf-8").write(s)
    old = {}
    jp = os.path.join(d, "s3_urls.json")
    if os.path.exists(jp):
        old = json.load(open(jp, encoding="utf-8"))
    old.update(urls)
    json.dump(old, open(jp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return urls
