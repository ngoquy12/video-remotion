#!/bin/bash
# Lồng tiếng và dựng video lần đầu cho 4 lesson Session 15 (Sắp xếp cơ bản).
set -e
cd "$HOME/Desktop/KS26_video_remotion"
source .venv/bin/activate
for L in "$HOME/Desktop/KS26_hoc_lieu/IT-301 CTDL GT/Session 15 - Ly thuyet Sap xep co ban/Lesson 0"*; do
  echo "=== $L"; python scripts/make_video.py "$L"
done
echo "XONG. Báo lại để chạy tao_popup.py ghi mốc thời gian popup và xuất xlsx."
