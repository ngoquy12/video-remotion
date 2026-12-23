# tự duyệt theo bảng của lab S12: sửa/tạo tệp ngoài test/ -> Yes; lệnh trong danh sách cho phép -> Yes; còn lại dừng để người quyết
P() { MSYS_NO_PATHCONV=1 python -X utf8 scripts/desktop/aidd_s16.py "$@"; }
ALLOW='^(cd "D:/aidd-s16/phong-tap-api" && )?(npm test|npm run check|node --test|node -e|node scripts/|git grep|grep |sed -n|git status|git diff|git log|git show|git rev-parse|git merge-base|git branch|ls|cat|Get-ChildItem|Get-Content)'
for k in $(seq 1 40); do
  t=$(P screen)
  if echo "$t" | grep -q "Do you want to \(make this edit\|create\|overwrite\)"; then
    f=$(echo "$t" | awk '/^ (Edit|Create) file/{getline; print substr($0,1,88); exit}' | sed 's/^ *//')
    if echo "$t" | grep -q "Edit file" && echo "$f" | grep -qi '^test'; then echo "CAN QUYET (sua test co san): $f"; break; fi
    sleep 2.5; P key Enter; sleep 2; bash scripts/desktop/aidd_s16_wait.sh 1 >/dev/null; continue
  fi
  if echo "$t" | grep -q "Do you want to proceed?"; then
    c=$(echo "$t" | awk '/^ (PowerShell|Bash) command/{f=1;next} f{l=substr($0,1,88); if (l ~ /[^ ]/ && l !~ /Tip:/) {print l; exit}}' | sed 's/^[ │]*//')
    rest=$(echo "$c" | sed 's#^cd "D:/aidd-s16/phong-tap-api" && ##')
    if echo "$c" | grep -Eq "$ALLOW" && ! echo "$rest" | grep -q '\.\./\|;\|&&\|rm \|git add\|git commit\|npm install\|npm start'; then
      echo "TU DUYET: $c"; sleep 2.5; P key Enter; sleep 2; bash scripts/desktop/aidd_s16_wait.sh 1 >/dev/null; continue
    fi
    echo "CAN QUYET: $c"
  fi
  break
done
P screen | grep -v '^\s*$' | tail -${1:-25}
