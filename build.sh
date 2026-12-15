#!/bin/sh
# Składa strony w site/ z plików w src/.
#  - polski: src/polski = kopia artefaktu "Ósemka z polskiego" z claude.ai (bez zmian) + wstawki z src/shared
#  - matma:  src/matma/head.html + data.js + app.js + wstawki z src/shared
#  - korepetytor: src/korepetytor + kryteria CKE wypracowania skopiowane z aplikacji z polskiego
set -e
cd "$(dirname "$0")"
mkdir -p site/polski site/matma site/korepetytor
python3 - <<'PY'
src = open("src/polski/index.html", encoding="utf-8").read()
sync = open("src/shared/sync.html", encoding="utf-8").read()
badge = open("src/shared/badge.html", encoding="utf-8").read()
assert src.count("<body>") == 1 and "</body>" in src
out = src.replace("<body>", "<body>\n" + sync, 1)
i = out.rfind("</body>")
out = out[:i] + badge + out[i:]
open("site/polski/index.html", "w", encoding="utf-8").write(out)
PY
cp src/polski/wzory.js site/polski/wzory.js
{ cat src/matma/head.html; cat src/shared/sync.html; echo "<script>"; cat src/matma/data.js; echo; cat src/matma/app.js; echo "</script>"; cat src/shared/badge.html; echo "</body></html>"; } > site/matma/index.html
awk '/^const KRYTERIA = \[/{f=1} f{print} f && /^\];/{exit}' src/polski/index.html > /tmp/kryteria.js
{ cat src/korepetytor/head.html; echo "<script>"; cat /tmp/kryteria.js; cat src/korepetytor/body.js; echo "</script></body></html>"; } > site/korepetytor/index.html
echo "ok"
