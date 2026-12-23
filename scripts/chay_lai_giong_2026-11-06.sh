#!/bin/bash
# Lồng tiếng lại các lesson đã sửa lời đọc sau thẩm định 2026-11-06, và lồng tiếng lần đầu Session 09.
set -e
cd "$HOME/Desktop/KS26_video_remotion"
source .venv/bin/activate
G="$HOME/Desktop/KS26_hoc_lieu/IT-301 CTDL GT"
for L in \
  "Session 01 - Ly thuyet Tong quan CTDL GT va do phuc tap/Lesson 01 - Gioi thieu mon hoc va vai tro cua thuat toan" \
  "Session 01 - Ly thuyet Tong quan CTDL GT va do phuc tap/Lesson 04 - Do phuc tap khong gian" \
  "Session 03 - Ly thuyet De quy/Lesson 03 - Call stack va loi thuong gap khi viet de quy" \
  "Session 05 - Ly thuyet Mang va Danh sach dong/Lesson 02 - Python list la mang dong" \
  "Session 05 - Ly thuyet Mang va Danh sach dong/Lesson 03 - Chi phi cac thao tac tren list" \
  "Session 05 - Ly thuyet Mang va Danh sach dong/Lesson 04 - Mo hop den list voi DynamicArray" \
  "Session 07 - Ly thuyet Danh sach lien ket/Lesson 04 - Danh sach lien ket doi"; do
  echo "=== $L (lồng tiếng lại)"; python scripts/make_video.py "$G/$L" --revoice
done
for L in "$G/Session 09 - Ly thuyet Stack Queue va Deque/Lesson 0"*; do
  echo "=== $L (lần đầu)"; python scripts/make_video.py "$L"
done
echo "XONG. Báo lại để chạy tao_popup.py ghi mốc thời gian."
