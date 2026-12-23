"""Chạy một bản VS Code TÁCH RIÊNG để quay video (không đụng cấu hình/extension của người dùng).

    python scripts/desktop/vscode_demo.py start   # tạo hồ sơ sạch + thư mục dự án, mở VS Code cổng CDP 9334
    python scripts/desktop/vscode_demo.py reset   # xóa hồ sơ demo (extension đã cài trong demo) để quay lại từ đầu

Hồ sơ demo: video_remotion/work_vscode/{user-data, extensions, my-web}.
"""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ENGINE = Path(__file__).resolve().parents[2]
ROOT = ENGINE / "work_vscode"
UD, EXT, PROJ = ROOT / "user-data", ROOT / "extensions", ROOT / "my-web"
CODE = Path(os.environ["LOCALAPPDATA"]) / "Programs" / "Microsoft VS Code" / "Code.exe"
PORT = 9334

SETTINGS = {
    "workbench.startupEditor": "none",
    "workbench.colorTheme": "Default Dark Modern",
    "workbench.tips.enabled": False,
    "workbench.secondarySideBar.defaultVisibility": "hidden",
    "security.workspace.trust.enabled": False,
    "telemetry.telemetryLevel": "off",
    "update.mode": "none",
    "extensions.ignoreRecommendations": True,
    "chat.disableAIFeatures": True,
    "chat.commandCenter.enabled": False,
    "editor.fontSize": 20,
    "editor.minimap.enabled": False,
    "window.zoomLevel": 1,
    "window.newWindowDimensions": "maximized",
    "files.autoSave": "off",
    "liveServer.settings.donotShowInfoMsg": True,
    "liveServer.settings.NoBrowser": True,
    "liveServer.settings.donotVerifyTags": True,
    "workbench.statusBar.visible": True,
}


def start():
    for d in (UD / "User", EXT, PROJ):
        d.mkdir(parents=True, exist_ok=True)
    (UD / "User" / "settings.json").write_text(json.dumps(SETTINGS, indent=2), encoding="utf-8")
    subprocess.Popen([str(CODE), f"--user-data-dir={UD}", f"--extensions-dir={EXT}", f"--remote-debugging-port={PORT}",
                      "--new-window", "--skip-welcome", "--skip-release-notes", "--disable-workspace-trust", str(PROJ)],
                     creationflags=getattr(subprocess, "DETACHED_PROCESS", 0))
    print(f"VS Code demo đã mở (CDP {PORT}), dự án {PROJ}")


def reset():
    shutil.rmtree(ROOT, ignore_errors=True)
    print("Đã xóa hồ sơ demo", ROOT)


if __name__ == "__main__":
    {"start": start, "reset": reset}[sys.argv[1]]()
