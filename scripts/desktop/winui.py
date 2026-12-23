"""Điều khiển cửa sổ Windows bằng Win32 API qua ctypes (không cần cài thêm gói) để quay video hướng dẫn.

- find_window(title_part): handle cửa sổ đầu tiên có tiêu đề chứa chuỗi.
- children(hwnd): danh sách control con (class, text, rect, visible, enabled).
- move/click/dblclick: chuột thật (SetCursorPos + mouse_event), di chuyển mượt để người xem theo kịp.
- key/type_text: bàn phím thật (keybd_event / SendInput Unicode).
- grab(path): chụp màn hình (PIL ImageGrab).
"""
import ctypes
import time
from ctypes import wintypes

user32 = ctypes.WinDLL("user32", use_last_error=True)
user32.SetProcessDPIAware()

EnumWindowsProc = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)


def _text(h):
    n = user32.GetWindowTextLengthW(h)
    buf = ctypes.create_unicode_buffer(n + 1)
    user32.GetWindowTextW(h, buf, n + 1)
    return buf.value


def _cls(h):
    buf = ctypes.create_unicode_buffer(256)
    user32.GetClassNameW(h, buf, 256)
    return buf.value


def rect(h):
    r = wintypes.RECT()
    user32.GetWindowRect(h, ctypes.byref(r))
    return (r.left, r.top, r.right - r.left, r.bottom - r.top)


def windows():
    out = []

    def cb(h, _):
        if user32.IsWindowVisible(h) and _text(h):
            out.append((h, _text(h), _cls(h)))
        return True
    user32.EnumWindows(EnumWindowsProc(cb), 0)
    return out


def find_window(part, timeout=60):
    t0 = time.time()
    while time.time() - t0 < timeout:
        for h, t, c in windows():
            if part.lower() in t.lower():
                return h
        time.sleep(0.3)
    return None


def children(hwnd):
    out = []

    def cb(h, _):
        out.append({"h": h, "cls": _cls(h), "text": _text(h), "rect": rect(h),
                    "visible": bool(user32.IsWindowVisible(h)), "enabled": bool(user32.IsWindowEnabled(h))})
        return True
    user32.EnumChildWindows(hwnd, EnumWindowsProc(cb), 0)
    return out


def control(hwnd, text_part=None, cls=None):
    for c in children(hwnd):
        if not c["visible"]:
            continue
        if cls and c["cls"] != cls:
            continue
        if text_part is None or text_part.lower() in c["text"].replace("&", "").lower():
            return c
    return None


def foreground(hwnd):
    user32.ShowWindow(hwnd, 9)
    user32.SetForegroundWindow(hwnd)


MOUSEEVENTF_LEFTDOWN, MOUSEEVENTF_LEFTUP = 0x0002, 0x0004


def cursor():
    p = wintypes.POINT()
    user32.GetCursorPos(ctypes.byref(p))
    return p.x, p.y


def move(x, y, dur=0.6):
    x0, y0 = cursor()
    n = max(2, int(dur * 60))
    for i in range(1, n + 1):
        k = i / n
        e = 1 - (1 - k) ** 3
        user32.SetCursorPos(int(x0 + (x - x0) * e), int(y0 + (y - y0) * e))
        time.sleep(dur / n)


def click(x, y, dur=0.6, double=False):
    move(x, y, dur)
    for _ in range(2 if double else 1):
        user32.mouse_event(MOUSEEVENTF_LEFTDOWN, 0, 0, 0, 0)
        time.sleep(0.05)
        user32.mouse_event(MOUSEEVENTF_LEFTUP, 0, 0, 0, 0)
        time.sleep(0.08)


def center(r):
    return r[0] + r[2] // 2, r[1] + r[3] // 2


VK = {"enter": 0x0D, "tab": 0x09, "esc": 0x1B, "space": 0x20, "alt": 0x12, "ctrl": 0x11, "shift": 0x10,
      "down": 0x28, "up": 0x26, "left": 0x25, "right": 0x27}


def key(*names):
    codes = [VK[n] if n in VK else ord(n.upper()) for n in names]
    for c in codes:
        user32.keybd_event(c, 0, 0, 0)
        time.sleep(0.03)
    for c in reversed(codes):
        user32.keybd_event(c, 0, 2, 0)
        time.sleep(0.03)


def grab(path, box=None):
    from PIL import ImageGrab
    ImageGrab.grab(bbox=box, all_screens=False).save(path)


def screen_size():
    return user32.GetSystemMetrics(0), user32.GetSystemMetrics(1)


def topmost(h, on=True):
    """Đặt/bỏ cửa sổ luôn nằm trên (để ảnh chụp vùng màn hình không lẫn cửa sổ khác)."""
    user32.SetWindowPos(h, -1 if on else -2, 0, 0, 0, 0, 0x0001 | 0x0002 | 0x0010)


def frame(h):
    """Khung nhìn thấy của cửa sổ (bỏ viền trong suốt của Windows 11), (x, y, w, h)."""
    r = wintypes.RECT()
    ctypes.WinDLL("dwmapi").DwmGetWindowAttribute(h, 9, ctypes.byref(r), ctypes.sizeof(r))
    return (r.left, r.top, r.right - r.left, r.bottom - r.top)


def client_origin(h):
    p = wintypes.POINT(0, 0)
    user32.ClientToScreen(h, ctypes.byref(p))
    return p.x, p.y


def move_window(h, x, y, w, hh):
    user32.ShowWindow(h, 9)
    user32.MoveWindow(h, x, y, w, hh, True)


def list_items(lb):
    """Các dòng của ListBox / TNewCheckListBox: [(chữ, (x, y, w, h) trên màn hình)]."""
    out = []
    n = user32.SendMessageW(lb, 0x018B, 0, 0)
    for k in range(n):
        L = user32.SendMessageW(lb, 0x018A, k, 0)
        buf = ctypes.create_unicode_buffer(L + 2)
        user32.SendMessageW(lb, 0x0189, k, buf)
        r = wintypes.RECT()
        user32.SendMessageW(lb, 0x0198, k, ctypes.byref(r))
        ox, oy = client_origin(lb)
        out.append((buf.value, (ox + r.left, oy + r.top, r.right - r.left, r.bottom - r.top)))
    return out
