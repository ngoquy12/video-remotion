# chờ tới hộp hỏi tiếp theo hoặc agent xong lượt; in phần cuối màn hình
P() { MSYS_NO_PATHCONV=1 python -X utf8 scripts/desktop/aidd_s06.py "$@"; }
for i in $(seq 1 100); do sleep 3; t=$(P screen)
  echo "$t" | grep -q "Do you want" && break
  echo "$t" | grep -q "esc to interrupt" || { echo "$t" | tail -4 | grep -q "manual mode on" && break; }
done
echo "$t" | grep -v '^\s*$' | tail -${1:-25}
