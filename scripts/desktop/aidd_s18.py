"""Quay video thao tác thật cho lab Session 18 môn AI-Driven SD (Claude Code chạy thật trong terminal VS Code).

Quy trình "quay trước, đọc sau": kết quả của agent không cố định nên không canh theo giọng đọc có sẵn.
Bộ quay chạy nền ghi liên tục khung CDP screencast (kèm thời điểm); mỗi thao tác ghi một mốc vào events.jsonl.
Sau đó cắt, tăng tốc đoạn chờ, viết lời đọc theo đúng điều đã quay.

    python aidd_s04.py setup        # dựng D:\\aidd-s18 + hồ sơ VS Code riêng + cấu hình Claude Code riêng
    python aidd_s04.py code         # mở VS Code (CDP 9335) ở D:\\aidd-s18
    python aidd_s04.py rec OUT      # bộ quay (chạy nền); dừng khi có tệp OUT/STOP
    python aidd_s04.py type "text" | key Enter | screen | mark nhãn | shot tệp.png

Riêng tư: hồ sơ VS Code tách riêng; Claude Code dùng CLAUDE_CONFIG_DIR riêng (không plugin, không lịch sử của
người dùng); dấu nhắc bash không có tên người dùng/máy; tác giả commit là tên giả. Không quay màn hình rộng.
"""
import base64
import json
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path

for _s in (sys.stdout, sys.stderr):
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

ENGINE = Path(__file__).resolve().parents[2]
ROOT = ENGINE / "work_aidd"
UD, EXT = ROOT / "user-data", ROOT / "extensions"
CFG = ENGINE / "work_claude_cfg"
LAB = Path(r"D:\aidd-s18")
SRC = Path(r"D:\Rikkei Education\K24_hoc_lieu\AI-Driven SD\Session 18 - Thuc hanh Dung harness\Bai thuc hanh")
CODE = Path(os.environ["LOCALAPPDATA"]) / "Programs" / "Microsoft VS Code" / "Code.exe"
BASH = r"C:\Program Files\Git\bin\bash.exe"
PORT = 9335
EVENTS = ROOT / "events_s18.jsonl"

BASHRC = r"""
source /etc/bash.bashrc 2>/dev/null
source "/c/Program Files/Git/mingw64/share/git/completion/git-prompt.sh"
export PATH="$HOME/.local/bin:$PATH"
_p() { local b; b=$(__git_ps1 " (%s)"); PS1="\[\e[32m\]sinhvien\[\e[0m\] \[\e[33m\]\w\[\e[36m\]${b}\[\e[0m\]
\$ "; }
PROMPT_COMMAND=_p
cd /d/aidd-s18/xuong-gom-api
"""

SETTINGS = {
    "workbench.startupEditor": "none",
    "workbench.colorTheme": "Default Dark Modern",
    "workbench.tips.enabled": False,
    "workbench.secondarySideBar.defaultVisibility": "hidden",
    "workbench.layoutControl.enabled": False,
    "security.workspace.trust.enabled": False,
    "telemetry.telemetryLevel": "off",
    "update.mode": "none",
    "extensions.ignoreRecommendations": True,
    "chat.disableAIFeatures": True,
    "chat.commandCenter.enabled": False,
    "editor.fontSize": 18,
    "editor.minimap.enabled": False,
    "editor.stickyScroll.enabled": False,
    "[markdown]": {"editor.wordWrap": "wordWrapColumn", "editor.wordWrapColumn": 80},
    "terminal.integrated.enableMultiLinePasteWarning": "never",
    "window.zoomLevel": 1,
    "window.newWindowDimensions": "maximized",
    "files.autoSave": "off",
    "git.enabled": False,
    "terminal.integrated.fontSize": 17,
    "terminal.integrated.gpuAcceleration": "off",
    "terminal.integrated.defaultLocation": "editor",
    "terminal.integrated.enablePersistentSessions": False,
    "terminal.integrated.shellIntegration.enabled": False,
    "terminal.integrated.stickyScroll.enabled": False,
    "terminal.integrated.defaultProfile.windows": "Git Bash SV",
    "terminal.integrated.profiles.windows": {
        "Git Bash SV": {"path": BASH, "args": ["--rcfile", str(ROOT / "bashrc").replace("\\", "/"), "-i"], "icon": "terminal-bash"}},
    "terminal.integrated.env.windows": {
        "CLAUDE_CONFIG_DIR": str(CFG),
        "DISABLE_AUTOUPDATER": "1", "ENABLE_CLAUDEAI_MCP_SERVERS": "false",
        "GIT_AUTHOR_NAME": "Sinh vien", "GIT_AUTHOR_EMAIL": "sinhvien@vi-du.invalid",
        "GIT_COMMITTER_NAME": "Sinh vien", "GIT_COMMITTER_EMAIL": "sinhvien@vi-du.invalid",
        "TERM_PROGRAM_VERSION": "",
    },
}


def setup():
    for d in (UD / "User", EXT):
        d.mkdir(parents=True, exist_ok=True)
    (ROOT / "bashrc").write_text(BASHRC.lstrip(), encoding="utf-8", newline="\n")
    (UD / "User" / "settings.json").write_text(json.dumps(SETTINGS, indent=2, ensure_ascii=False), encoding="utf-8")
    if LAB.exists():
        raise SystemExit(f"đã có {LAB}: không tự xoá")
    LAB.mkdir()
    for f in ("lab_guide.md", "kiem_tra.mjs", "chay_hook.js", "luat.mjs"):
        shutil.copy2(SRC / f, LAB)
    shutil.copytree(SRC / "starter", LAB / "starter")
    subprocess.run(["node", "starter/tao_repo.js"], cwd=LAB, check=True)
    repo = LAB / "xuong-gom-api"
    sol = SRC / "Tai lieu giang vien" / "loi_giai" / ".claude"
    shutil.copytree(sol / "hooks", repo / ".claude" / "hooks")
    full = json.loads((sol / "settings.json").read_text(encoding="utf-8"))
    (ROOT / "s18_settings_day_du.json").write_text(json.dumps(full, indent=2) + "\n", encoding="utf-8", newline="\n")
    del full["hooks"]
    full["permissions"]["deny"] = [x for x in full["permissions"]["deny"] if not x.startswith("Read(")]
    (repo / ".claude" / "settings.json").write_text(json.dumps(full, indent=2) + "\n", encoding="utf-8", newline="\n")
    subprocess.run(["git", "init", "-q", "--bare", "may-chu-gia.git"], cwd=LAB, check=True)
    subprocess.run(["git", "remote", "add", "origin", "../may-chu-gia.git"], cwd=repo, check=True)
    print("Đã dựng", LAB)


def clean_env():
    """Bỏ biến môi trường của phiên Claude đang điều khiển (email, mã phiên...): VS Code và terminal của nó không được kế thừa."""
    return {k: v for k, v in os.environ.items()
            if not (k.upper().startswith(("CLAUDE", "ANTHROPIC", "MCP_", "VSCODE_")) or k.upper() == "CLAUDECODE")}


def code():
    subprocess.Popen(env=clean_env(), args=[str(CODE), f"--user-data-dir={UD}", f"--extensions-dir={EXT}", f"--remote-debugging-port={PORT}",
                      "--new-window", "--skip-welcome", "--skip-release-notes", "--disable-workspace-trust", str(LAB)],
                     creationflags=getattr(subprocess, "DETACHED_PROCESS", 0))
    print("VS Code (CDP", PORT, ")")


# ------------------------------------------------------------------ CDP
def page(p):
    b = p.chromium.connect_over_cdp(f"http://127.0.0.1:{PORT}")
    for ctx in b.contexts:
        for pg in ctx.pages:
            if "workbench" in pg.url and "aidd-s18" in pg.title():
                return b, pg
    raise SystemExit("không thấy cửa sổ VS Code")


def mark(kind, **kw):
    with EVENTS.open("a", encoding="utf-8") as f:
        f.write(json.dumps({"t": time.time(), "type": kind, **kw}, ensure_ascii=False) + "\n")


def rec(out):
    """Ghi khung screencast liên tục: OUT/frames/<thời điểm ms>.jpg. Dừng khi có OUT/STOP."""
    from playwright.sync_api import sync_playwright
    out = Path(out)
    fr = out / "frames"
    fr.mkdir(parents=True, exist_ok=True)
    (out / "STOP").unlink(missing_ok=True)
    with sync_playwright() as p:
        b, pg = page(p)
        cdp = pg.context.new_cdp_session(pg)
        n = [0]

        def on(ev):
            ts = ev["metadata"]["timestamp"]
            (fr / f"{int(ts * 1000)}.jpg").write_bytes(base64.b64decode(ev["data"]))
            n[0] += 1
            try:
                cdp.send("Page.screencastFrameAck", {"sessionId": ev["sessionId"]})
            except Exception:
                pass
        cdp.on("Page.screencastFrame", on)
        cdp.send("Page.startScreencast", {"format": "jpeg", "quality": 90, "maxWidth": 1920, "maxHeight": 1080, "everyNthFrame": 1})
        mark("rec_start", out=str(out))
        print("đang quay", out, flush=True)
        last = time.time()
        while not (out / "STOP").exists():
            pg.wait_for_timeout(500)
            if time.time() - last > 30:  # khung hình đứng yên thì screencast không gửi: giữ kết nối sống
                last = time.time()
        cdp.send("Page.stopScreencast")
        mark("rec_stop", frames=n[0])
        print("dừng,", n[0], "khung", flush=True)


TERM_TEXT = """() => {
  const rows = [...document.querySelectorAll('.terminal-wrapper.active .xterm-rows > div, .editor-instance .xterm-rows > div')];
  return rows.map(r => r.textContent.replace(/\\u00a0/g, ' ').replace(/\\s+$/, '')).join('\\n');
}"""



def gox(pg, text):
    """Gõ theo cụm chữ (insert_text): gõ từng phím bị rớt ký tự khi máy bận quay."""
    import re as _re
    for part in _re.findall(r"\S+\s*|\s+", text):
        pg.keyboard.insert_text(part)
        time.sleep(0.11)


def act(cmd, args):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b, pg = page(p)
        if cmd == "type":
            text = args[0]
            mark("type", text=text)
            for ch in text:
                pg.keyboard.insert_text(ch) if ord(ch) > 127 else pg.keyboard.type(ch)
                time.sleep(0.045)
        elif cmd == "paste":  # gõ một lần cả câu (câu yêu cầu dài)
            mark("type", text=args[0])
            pg.keyboard.insert_text(args[0])
        elif cmd == "key":
            for k in args:
                mark("key", combo=k)
                pg.keyboard.press(k)
                time.sleep(0.25)
        elif cmd == "screen":
            print(pg.evaluate(TERM_TEXT))
        elif cmd == "mark":
            mark("mark", label=" ".join(args))
        elif cmd == "shot":
            pg.screenshot(path=args[0])
        elif cmd == "js":
            print(pg.evaluate(args[0]))
        elif cmd == "tab":  # bấm tab trình soạn theo nhãn (ví dụ bash)
            pg.locator(".tabs-container .tab", has_text=args[0]).first.click()
            time.sleep(0.3)
            if args[0] in ("bash", "Claude Code", "Claude"):
                pg.locator(".editor-instance .xterm").first.click()
        elif cmd == "seq":  # nhiều thao tác một lần: tệp JSON [["type","..."],["key","Enter"],["wait",2],["goto",18]...]
            for st in json.loads(Path(args[0]).read_text(encoding="utf-8")):
                k, rest = st[0], st[1:]
                if k == "type":
                    mark("type", text=rest[0])
                    gox(pg, rest[0])
                elif k == "key":
                    for kk in rest:
                        mark("key", combo=kk)
                        pg.keyboard.press(kk)
                        time.sleep(0.25)
                elif k == "run":  # gõ lệnh, Enter, chờ
                    cmdline = "$ " + rest[0]

                    def dong_cuoi():
                        ls_ = [l for l in pg.evaluate(TERM_TEXT).splitlines() if l.strip()]
                        return ls_[-1].rstrip() if ls_ else ""
                    for lan in range(5):  # gõ, so dòng lệnh trên màn hình; sai thì xoá dòng gõ lại
                        mark("type", text=rest[0], lan=lan)
                        gox(pg, rest[0])
                        ok = False
                        for _ in range(10):
                            time.sleep(0.5)
                            d = dong_cuoi()
                            if d == cmdline:
                                ok = True
                                break
                            if d.startswith("$ ") and (len(d) > len(cmdline) or not cmdline.startswith(d)):
                                break
                        if ok:
                            break
                        mark("retype", got=dong_cuoi())
                        pg.keyboard.press("Control+u")
                        time.sleep(0.8)
                    else:
                        raise SystemExit("không gõ đúng được: " + rest[0])
                    mark("key", combo="Enter")
                    pg.keyboard.press("Enter")
                    for _ in range(3):  # Enter bị rớt: dòng cuối vẫn là dòng lệnh vừa gõ
                        time.sleep(2.0)
                        if dong_cuoi() == cmdline:
                            pg.keyboard.press("Enter")
                        else:
                            break
                    time.sleep(rest[1] if len(rest) > 1 else 2.5)
                elif k == "wait":
                    time.sleep(rest[0])
                elif k == "mark":
                    mark("mark", label=rest[0])
                elif k == "goto":
                    pg.keyboard.press("Control+g")
                    time.sleep(0.3)
                    pg.keyboard.type(str(rest[0]))
                    pg.keyboard.press("Enter")
                    time.sleep(0.3)
                elif k == "open":
                    pg.keyboard.press("Control+p")
                    time.sleep(0.7)
                    pg.keyboard.type(rest[0])
                    time.sleep(1.0)
                    pg.keyboard.press("Enter")
                    time.sleep(1.2)
                elif k == "tabi":  # bấm tab thứ n (0 = đầu) rồi bấm vào terminal của nó
                    pg.locator(".tabs-container .tab").nth(rest[0]).click()
                    time.sleep(0.4)
                    pg.locator(".editor-instance .xterm").first.click()
                    time.sleep(0.3)
                elif k == "tab":
                    pg.locator(".tabs-container .tab", has_text=rest[0]).first.click()
                    time.sleep(0.3)
                    if rest[0] in ("bash", "Claude Code", "Claude") or "Claude Code" in rest[0] if False else rest[0] in ("bash", "Claude Code", "Claude"):
                        pg.locator(".editor-instance .xterm").first.click()
        elif cmd == "cmd":  # lệnh VS Code qua bảng lệnh
            pg.keyboard.press("Control+Shift+P")
            time.sleep(0.4)
            pg.keyboard.type(args[0])
            time.sleep(0.6)
            pg.keyboard.press("Enter")


if __name__ == "__main__":
    c = sys.argv[1]
    if c == "setup":
        setup()
    elif c == "code":
        code()
    elif c == "rec":
        rec(sys.argv[2])
    else:
        act(c, sys.argv[2:])
