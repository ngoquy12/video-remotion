# duyệt lệnh chỉ đọc của reviewer (agent con); lệnh ghi vào scratchpad cũng được; dừng ở lệnh khác hoặc khi reviewer xong
P() { MSYS_NO_PATHCONV=1 python -X utf8 scripts/desktop/aidd_s14.py "$@"; }; n=0
for i in $(seq 1 200); do t=$(P screen)
  if echo "$t" | grep -q "Do you want"; then
    blk=$(echo "$t" | awk '/(Bash|PowerShell) command|Read file/{f=1;next} f && /Do you want/{exit} f && !/Tip:/' )
    first=$(echo "$blk" | grep -v '^\s*$' | head -1 | sed 's/^[ │]*//')
    all=$(echo "$blk" | sed 's/2>&1//g; s/2>\/dev\/null//g')
    bad='git (checkout|switch|commit|stash|reset|restore|add|worktree|push|merge|rebase|branch -[dD])|npm install|rm -rf (/d|D:)'
    ok=0
    echo "$first" | grep -Eq '^(cd [^&]*&& )?(npm test|node |git (diff|log|show|status|rev-parse|merge-base|cat-file|ls-files|grep|branch)|cat |ls|grep |sed -n|head |tail |Read\(|echo )' && ok=1
    echo "$all" | grep -Eq "scratchpad|[$]SCR" && ok=1
    if [ $ok = 1 ] && ! echo "$all" | grep -Eq "$bad"; then
      if ! echo "$all" | grep -Eq "scratchpad|[$]SCR" && echo "$all" | grep -v scratchpad | grep -Eq '(^|[^0-9&])> *[^&/]'; then echo "CAN QUYET (ghi tep): $first"; break; fi
      echo "DUYET: $first"; n=$((n+1)); sleep 2; P key Enter; sleep 3; continue
    else echo "CAN QUYET: $first"; break; fi
  fi
  echo "$t" | grep -q "Waiting for 1 background agent\|general-purpose  Review\|esc to interrupt" || break
  sleep 5
done; echo "vong $i, duyet $n"; P screen | grep -v '^\s*$' | tail -${1:-40}
