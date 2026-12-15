#!/bin/sh
# Składa strony z plików źródłowych. Polski: site/polski to kopia artefaktu "Ósemka z polskiego" + src/shared/badge.html przed </body>.
set -e
cd "$(dirname "$0")"
{ cat src/matma/head.html; echo "<script>"; cat src/matma/data.js; echo; cat src/matma/app.js; echo "</script>"; cat src/shared/badge.html; echo "</body></html>"; } > site/matma/index.html
# kryteria CKE wypracowania kopiowane z aplikacji z polskiego, żeby oba miejsca były zgodne
awk '/^const KRYTERIA = \[/{f=1} f{print} f && /^\];/{exit}' site/polski/index.html > /tmp/kryteria.js
{ cat src/korepetytor/head.html; echo "<script>"; cat /tmp/kryteria.js; cat src/korepetytor/body.js; echo "</script></body></html>"; } > site/korepetytor/index.html
echo "ok"
