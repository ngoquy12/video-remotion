"""Tách video hướng dẫn ứng dụng Rikkei Education (Android, iPhone) thành bản cho sinh viên và bản cho phụ huynh.

Mỗi bản giữ phần cài đặt + phần sử dụng của vai trò đó, dùng lại cảnh, giọng và đoạn quay của video gốc.
Chỉ sửa lời các cảnh nhắc tới vai trò còn lại (mở đầu, tổng kết, câu chuyển sang phần phụ huynh);
các cảnh đó cần tạo lại giọng: tao_giong.py <thư mục>/KICH_BAN_THU_AM.md --out <thư mục>/voice --only <REVOICE>.

python scripts/tach_video_vai_tro.py   -> tạo output/RikkeiApp_{Android,iOS}_{SinhVien,PhuHuynh}
"""
import json
import os
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "output"

# Bản Android
A_INTRO_PH = ("Chào mừng quý phụ huynh và toàn thể sinh viên đang học tập tại Rikkei Education.", "Chào mừng quý phụ huynh có con đang học tập tại Rikkei Education.")
A_INTRO_SV = ("Chào mừng quý phụ huynh và toàn thể sinh viên đang học tập tại Rikkei Education.", "Chào mừng các bạn sinh viên đang học tập tại Rikkei Education.")
END_SV = [
    ("mình gom lại ba ý chính", "mình gom lại hai ý chính"),
    ("Ba, phụ huynh chọn loại tài khoản phụ huynh để theo dõi việc học của con mỗi ngày. ", ""),
    ("quý phụ huynh và các bạn liên hệ", "các bạn liên hệ"),
    ("Cảm ơn quý phụ huynh và các bạn sinh viên đã theo dõi.", "Cảm ơn các bạn sinh viên đã theo dõi."),
]
def end_ph(hai: str):
    return [
        ("mình gom lại ba ý chính", "mình gom lại hai ý chính"),
        (hai, ""),
        ("Ba, phụ huynh chọn loại tài khoản phụ huynh", "Hai, quý phụ huynh chọn loại tài khoản phụ huynh"),
        ("quý phụ huynh và các bạn liên hệ", "quý phụ huynh liên hệ"),
        ("Cảm ơn quý phụ huynh và các bạn sinh viên đã theo dõi.", "Cảm ơn quý phụ huynh đã theo dõi."),
    ]
HAI_SV = "Hai, sinh viên đăng nhập bằng email nhà trường cấp để xem lịch học, điểm, thông báo và gửi đơn xin nghỉ. "
PH13_FIRST = "Có ứng dụng rồi, giờ mình mở lên và đăng nhập bằng tài khoản phụ huynh."

VARIANTS = [
    dict(src="RikkeiApp_huong_dan", dst="RikkeiApp_Android_SinhVien", role="sv", os="Android",
         keep=[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 17],
         text={1: [A_INTRO_SV, ("Video gồm ba phần: tải và cài ứng dụng, sử dụng với tài khoản sinh viên, rồi sử dụng với tài khoản phụ huynh.",
                                "Video gồm hai phần: tải và cài ứng dụng, rồi sử dụng với tài khoản sinh viên.")],
               17: END_SV}),
    dict(src="RikkeiApp_huong_dan", dst="RikkeiApp_Android_PhuHuynh", role="ph", os="Android",
         keep=[1, 2, 3, 4, 13, 14, 15, 16, 17],
         text={1: [A_INTRO_PH, ("Ứng dụng giúp xem lịch học", "Ứng dụng giúp quý phụ huynh xem lịch học"),
                   ("Video gồm ba phần: tải và cài ứng dụng, sử dụng với tài khoản sinh viên, rồi sử dụng với tài khoản phụ huynh.",
                    "Video gồm hai phần: tải và cài ứng dụng, rồi sử dụng với tài khoản phụ huynh.")],
               13: [("Sang phần dành cho phụ huynh, các bước cài đặt giống hệt sinh viên.", PH13_FIRST),
                    ("Phụ huynh không cần làm bước xác minh ảnh như sinh viên, chỉ cần", "Phụ huynh không cần làm bước xác minh ảnh, chỉ cần")],
               14: [("Các thẻ còn lại giống của sinh viên: lộ trình học tập,", "Các thẻ còn lại gồm lộ trình học tập,")],
               16: [("Ba tab cuối hoạt động giống bên sinh viên.", "Ba tab cuối là lịch học, thông báo và trang cá nhân.")],
               17: [("mình gom lại ba ý chính", "mình gom lại hai ý chính"), (HAI_SV, "")] + end_ph("")[2:]}),
    dict(src="RikkeiApp_iOS", dst="RikkeiApp_iOS_SinhVien", role="sv", os="iPhone",
         keep=[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 17],
         text={1: [A_INTRO_SV, ("Video gồm ba phần: cài đặt, sử dụng với tài khoản sinh viên, rồi sử dụng với tài khoản phụ huynh.",
                                "Video gồm hai phần: cài đặt, rồi sử dụng với tài khoản sinh viên.")],
               17: END_SV}),
    dict(src="RikkeiApp_iOS", dst="RikkeiApp_iOS_PhuHuynh", role="ph", os="iPhone",
         keep=[1, 2, 3, 4, 5, 13, 14, 15, 16, 17],
         text={1: [A_INTRO_PH, ("Video gồm ba phần: cài đặt, sử dụng với tài khoản sinh viên, rồi sử dụng với tài khoản phụ huynh.",
                                "Video gồm hai phần: cài đặt, rồi sử dụng với tài khoản phụ huynh.")],
               13: [("Sang phần dành cho phụ huynh.", PH13_FIRST),
                    ("Phụ huynh không cần bước xác minh như sinh viên.", "Phụ huynh không cần bước xác minh không phải người máy.")],
               14: [("lịch học hôm nay và thông báo mới giống bên sinh viên.", "lịch học hôm nay và thông báo mới nằm ngay bên dưới.")],
               17: [("mình gom lại ba ý chính", "mình gom lại hai ý chính"), (HAI_SV, "")] + end_ph("")[2:]}),
]

# Sửa hình (scenes.tsx) theo vai trò.
TSX_COMMON = {
    "sv": [
        ("<Chip>Hướng dẫn cho phụ huynh và sinh viên", "<Chip>Hướng dẫn cho sinh viên"),
        ("at('Chào mừng quý phụ huynh')", "at('Chào mừng các bạn sinh viên')"),
        ("at('Video gồm ba phần')", "at('Video gồm hai phần')"),
        ("<Kicker>Ba ý chính</Kicker>", "<Kicker>Hai ý chính</Kicker>"),
    ],
    "ph": [
        ("<Chip>Hướng dẫn cho phụ huynh và sinh viên", "<Chip>Hướng dẫn cho phụ huynh"),
        ("at('Video gồm ba phần')", "at('Video gồm hai phần')"),
        ("<Kicker>Ba ý chính</Kicker>", "<Kicker>Hai ý chính</Kicker>"),
        ('title="Chọn Phụ huynh" text="Cài đặt giống hệt sinh viên"', 'title="Chọn Phụ huynh" text="Rồi bấm Tiếp theo"'),
        ('text="Giống trang chủ của sinh viên"', 'text="Ngay bên dưới lời chào"'),
        ("{cue: 'Ba, phụ huynh chọn'", "{cue: 'Hai, quý phụ huynh chọn'"),
    ],
}


def drop_line(src: str, needle: str) -> str:
    lines = src.split("\n")
    out = [l for l in lines if needle not in l]
    assert len(out) == len(lines) - 1, needle
    return "\n".join(out)


def patch_tsx(src: str, v: dict) -> str:
    for a, b in TSX_COMMON[v["role"]]:
        if a not in src:
            print("  (bỏ qua, không có trong", v["dst"] + "):", a)
        src = src.replace(a, b)
    if v["role"] == "sv":
        src = drop_line(src, "<Chip>3 · Phụ huynh</Chip>")
        src = drop_line(src, "{cue: 'Ba, phụ huynh chọn'")
    else:
        src = src.replace("<Chip color={C.green} bg={C.greenSoft}>2 · Sinh viên</Chip>", "<Chip>2 · Phụ huynh</Chip>")
        src = src.replace("at('tài khoản sinh viên')}><Chip>2 · Phụ huynh", "at('tài khoản phụ huynh')}><Chip>2 · Phụ huynh")
        src = drop_line(src, "<Chip>3 · Phụ huynh</Chip>")
        src = drop_line(src, "{cue: 'Hai, sinh viên đăng nhập'")
    # Chỉ giữ thành phần các cảnh được dùng, đánh số lại S01..: make_video.py soát cụm từ theo tên SNN <-> canhNN.
    head, _, _ = src.partition("export const SCENE_COMPONENTS")
    starts = [m.start() for m in re.finditer(r"(?m)^/\* -+ \d+\.", head)]
    assert len(starts) == 17, len(starts)
    pre, blocks = head[:starts[0]], [head[a:b] for a, b in zip(starts, starts[1:] + [len(head)])]
    kept = []
    for i, n in enumerate(v["keep"], 1):
        b = re.sub(rf"\bS{n:02d}\b", f"S{i:02d}", blocks[n - 1])
        kept.append(re.sub(r"^/\* -+ \d+\.", f"/* ---------- {i}.", b))
    head = pre + "".join(kept)
    old_labels = json.loads(re.search(r"export const SECTION_LABELS = (\[.*?\]);", src).group(1).replace("'", '"'))
    keep = v["keep"]
    comps = ", ".join(f"S{i:02d}" for i in range(1, len(keep) + 1))
    labels = ", ".join("'" + old_labels[n - 1] + "'" for n in keep)
    last = len(keep) - 1
    tail = (
        f"export const SCENE_COMPONENTS: React.FC[] = [{comps}];\n"
        f"export const SECTION_LABELS = [{labels}];\n"
        f"export const PLAIN = new Set([0, {last}]);\n"
        f"export const FULL = new Set([1]);\n"
        f"export const PHONE = new Set([{', '.join(str(i) for i in range(2, last))}]);\n\n"
        "// Đầu trang chỉ còn logo (người dùng yêu cầu bỏ nhãn môn và số thứ tự cảnh).\n"
        "export const LOGO_ONLY = true;\n"
    )
    note = f"// Bản tách cho {'sinh viên' if v['role'] == 'sv' else 'phụ huynh'} từ output/{v['src']}, tạo bằng scripts/tach_video_vai_tro.py; cảnh giữ lại: {keep}.\n"
    return note + head + tail


def split_md(md: str):
    parts = re.split(r"(?m)^(?=## Phân cảnh )", md)
    return parts[0], parts[1:]


def build(v: dict):
    src, dst = ROOT / v["src"], ROOT / v["dst"]
    (dst / "voice").mkdir(parents=True, exist_ok=True)
    head, blocks = split_md((src / "KICH_BAN_THU_AM.md").read_text(encoding="utf-8"))
    who = "sinh viên" if v["role"] == "sv" else "phụ huynh"
    title_line, rest = head.split("\n", 1)
    base = re.sub(r" trên iPhone$", "", title_line.split(": ", 1)[1].strip())
    title = f"{base} dành cho {who}" + (" trên iPhone" if v["os"] == "iPhone" else " (Android)")
    head = f"# Kịch bản thu âm – Lesson 01: {title}\n" + re.sub(r"\d+ phân cảnh", f"{len(v['keep'])} phân cảnh", rest, count=1)
    head = head.replace("\n---", f"\nBản tách cho {who} từ output/{v['src']} (scripts/tach_video_vai_tro.py).\n\n---", 1)
    out_blocks, revoice = [], []
    timeline = json.loads((src / "voice" / "timeline.json").read_text(encoding="utf-8"))
    new_tl = {}
    for i, n in enumerate(v["keep"], 1):
        b = blocks[n - 1]
        b = re.sub(r"^## Phân cảnh \d+", f"## Phân cảnh {i}", b)
        b = b.replace(f"`canh{n:02d}`", f"`canh{i:02d}`")
        for a, c in v["text"].get(n, []):
            assert a in b, (v["dst"], n, a)
            b = b.replace(a, c)
        out_blocks.append(b if b.endswith("\n\n") else b.rstrip("\n") + "\n\n")
        wav_dst = dst / "voice" / f"canh{i:02d}.wav"
        if wav_dst.exists():
            wav_dst.unlink()
        if n in v["text"]:
            revoice.append(i)
        else:
            os.link(src / "voice" / f"canh{n:02d}.wav", wav_dst)
            new_tl[f"canh{i:02d}"] = timeline[f"canh{n:02d}"]
    (dst / "KICH_BAN_THU_AM.md").write_text(head + "".join(out_blocks).rstrip("\n") + "\n", encoding="utf-8")
    (dst / "voice" / "timeline.json").write_text(json.dumps(new_tl, indent=2, ensure_ascii=False), encoding="utf-8")
    for f in (src / "voice").iterdir():
        if f.suffix.lower() in (".mp4", ".json", ".png") and f.name not in ("timeline.json", "durations.json"):
            t = dst / "voice" / f.name
            if not t.exists():
                os.link(f, t)
    (dst / "scenes.tsx").write_text(patch_tsx((src / "scenes.tsx").read_text(encoding="utf-8"), v), encoding="utf-8")
    print(dst.name, "giữ", v["keep"], "-> tạo lại giọng cảnh", revoice)
    return dst, revoice


if __name__ == "__main__":
    plan = {}
    for v in VARIANTS:
        d, r = build(v)
        plan[str(d)] = r
    (ROOT / "tach_vai_tro_revoice.json").write_text(json.dumps(plan, indent=2, ensure_ascii=False), encoding="utf-8")
