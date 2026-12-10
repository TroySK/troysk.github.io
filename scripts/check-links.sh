#!/usr/bin/env bash
# Verify that every Troysk property linked from the resume is live.
# Social profiles are intentionally excluded (they bot-block curl).
# convertaudiovideo.com bot-blocks curl at the TLS level (a real
# browser gets 200), so it is warn-only here; verify it manually
# in a browser if it ever reports WARN.
set -u
fail=0
check() {
  url="$1"; warn_only="${2:-}"
  code="000"
  for attempt in 1 2; do
    code=$(curl -sL -o /dev/null -m 25 -w "%{http_code}" -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36" "$url" || echo "000")
    case "$code" in 2*|3*) break ;; esac
    sleep 5
  done
  case "$code" in
    2*|3*) echo "OK   $code $url" ;;
    *)
      if [ -n "$warn_only" ]; then
        echo "WARN $code $url (curl-blocked; check in a browser)"
      else
        echo "FAIL $code $url"; fail=1
      fi
      ;;
  esac
}
check "https://www.troysk.com/"
check "https://www.troysk.com/resume.html"
check "https://www.troysk.com/12-in-12.html"
check "https://www.troysk.com/Resume.pdf"
check "https://screenrecord.in/"
check "https://tenminutedate.com/"
check "https://auctionchai.com/"
check "https://onlinefreeinvoicegenerator.com/"
check "https://selfhostedapp.com/"
check "https://xrecommend.com/"
check "https://convertaudiovideo.com/" warn-only
check "https://aiphotoeditorapp.com/"
check "https://unhurriedmeditation.com/"
check "https://repscounter.com/"
check "https://squarefeetcalculator.troysk.com/"
check "https://1000truefans.xyz/"
exit $fail
