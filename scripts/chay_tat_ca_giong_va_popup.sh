#!/bin/bash
# Lồng tiếng và dựng video còn thiếu, rồi ghi mốc thời gian popup và xuất xlsx.
# Mặc định chỉ làm phần chưa có: lesson nào đã có Video/video.mp4 và Video/voice/timeline.json thì bỏ qua.
#   BAT_LAI=1 bash chay_tat_ca_giong_va_popup.sh    làm lại cả lesson đã có video (chạy lại cả danh sách lồng tiếng lại)
# Nhật ký: ~/Desktop/KS26_video_remotion/chay_tat_ca.log (không ghi dòng tiến độ "Rendered x/y")
D="$HOME/Desktop/KS26_video_remotion"
LOG="$D/chay_tat_ca.log"
G="$HOME/Desktop/KS26_hoc_lieu/IT-301 CTDL GT"
LOI=()
: > "$LOG"
cd "$D" && source .venv/bin/activate

# Lọc đầu ra: dòng tiến độ chỉ hiện trên một dòng ở màn hình, không ghi vào nhật ký.
loc() { tr '\r' '\n' | awk -v LF="$LOG" '/^(Rendered|Encoded) /{printf "\r%s   ", $0; fflush(); next} {print; print >> LF; fflush()}'; echo; }

lam_mot() {   # $1 = thư mục lesson; $2 = cờ thêm (vd --revoice)
  local L="$1"; shift
  if [ -z "$BAT_LAI" ] && [ -f "$L/Video/video.mp4" ] && [ -f "$L/Video/voice/timeline.json" ] && [ "$L/Video/video.mp4" -nt "$L/Video/KICH_BAN_THU_AM.md" ] && [ "$L/Video/video.mp4" -nt "$L/Video/scenes.tsx" ]; then
    echo "BỎ QUA (đã có video mới hơn kịch bản): ${L#$G/}"; return
  fi
  echo "=== ${L#$G/}"
  python scripts/make_video.py "$L" "$@" 2>&1 | loc
  if [ "${PIPESTATUS[0]}" -ne 0 ]; then LOI+=("video: ${L#$G/}"); fi
}

echo "########## 1/3 Lồng tiếng và dựng video"
if [ -n "$BAT_LAI" ]; then
  for R in \
    "Session 01 - Ly thuyet Tong quan CTDL GT va do phuc tap/Lesson 01 - Gioi thieu mon hoc va vai tro cua thuat toan" \
    "Session 01 - Ly thuyet Tong quan CTDL GT va do phuc tap/Lesson 04 - Do phuc tap khong gian" \
    "Session 03 - Ly thuyet De quy/Lesson 03 - Call stack va loi thuong gap khi viet de quy" \
    "Session 05 - Ly thuyet Mang va Danh sach dong/Lesson 02 - Python list la mang dong" \
    "Session 05 - Ly thuyet Mang va Danh sach dong/Lesson 03 - Chi phi cac thao tac tren list" \
    "Session 05 - Ly thuyet Mang va Danh sach dong/Lesson 04 - Mo hop den list voi DynamicArray" \
    "Session 07 - Ly thuyet Danh sach lien ket/Lesson 04 - Danh sach lien ket doi"; do
    lam_mot "$G/$R" --revoice
  done
fi
for L in "$G"/Session*/Lesson*; do
  [ -f "$L/Video/KICH_BAN_THU_AM.md" ] && [ -f "$L/Video/scenes.tsx" ] || continue
  lam_mot "$L"
done

echo; echo "########## 2/3 Ghi mốc thời gian popup"
# tao_popup.py cần openpyxl: chọn Python có sẵn openpyxl (môi trường .venv của video không có).
PYP=""
for P in python python3 "$HOME/anaconda3/bin/python" /usr/bin/python3; do
  if command -v "$P" >/dev/null 2>&1 && "$P" -c "import openpyxl" >/dev/null 2>&1; then PYP="$P"; break; fi
done
if [ -z "$PYP" ]; then echo "Không tìm thấy Python có openpyxl. Cài: python3 -m pip install openpyxl"; LOI+=("popup: thiếu openpyxl"); else
  SO=0
  for L in "$G"/Session*/Lesson*; do
    [ -f "$L/Video/popup.md" ] && [ -f "$L/Video/voice/timeline.json" ] || continue
    "$PYP" -X utf8 scripts/tao_popup.py "$L" > /tmp/tao_popup_ra.txt 2>&1; kq=$?
    cat /tmp/tao_popup_ra.txt >> "$LOG"
    if [ "$kq" -ne 0 ]; then echo "LỖI popup: ${L#$G/}"; tail -2 /tmp/tao_popup_ra.txt; LOI+=("popup: ${L#$G/}"); else SO=$((SO+1)); fi
  done
  echo "Đã ghi mốc popup cho $SO lesson."
fi

echo; echo "################ KẾT QUẢ ################"
if [ ${#LOI[@]} -eq 0 ]; then echo "Không có bước nào lỗi."; else echo "Các bước lỗi (xem $LOG):"; printf ' - %s\n' "${LOI[@]}"; fi
