# tự duyệt theo bảng của lab: sửa/tạo tệp -> Yes; lệnh trong danh sách cho phép -> Yes; còn lại dừng để người quyết
P() { MSYS_NO_PATHCONV=1 python -X utf8 scripts/desktop/aidd_s06.py "$@"; }
ALLOW='^(npm test|npm run check|node --test|node -e|node scripts/|git status|git diff|ls|cat|Get-ChildItem|Get-Content)'
for k in $(seq 1 40); do
  t=$(P screen)
  if echo "$t" | grep -q "Do you want to \(make this edit\|create\)"; then sleep 2.5; P key Enter; sleep 2; bash scripts/desktop/aidd_s06_wait.sh 1 >/dev/null; continue; fi
  if echo "$t" | grep -q "Get Card Tool" && echo "$t" | grep -q "Do you want to proceed?"; then sleep 3; P key Enter; sleep 2; bash scripts/desktop/aidd_s06_wait.sh 1 >/dev/null; continue; fi
  if echo "$t" | grep -q "Do you want to proceed?"; then
    # dòng lệnh: dòng khác rỗng đầu tiên sau tiêu đề "... command" (cột trái, cắt 88 ký tự)
    c=$(echo "$t" | awk '/^ (PowerShell|Bash) command/{f=1;next} f{l=substr($0,1,88); if (l ~ /[^ ]/) {print l; exit}}' | sed 's/^[ │]*//')
    if echo "$c" | grep -Eq "$ALLOW" && ! echo "$c" | grep -q '\.\./\|;\|&&\|rm \|git add\|git commit\|npm install\|npm start'; then
      echo "TU DUYET: $c"; sleep 2.5; P key Enter; sleep 2; bash scripts/desktop/aidd_s06_wait.sh 1 >/dev/null; continue
    fi
    echo "CAN QUYET: $c"
  fi
  break
done
P screen | grep -v '^\s*$' | tail -${1:-25}
