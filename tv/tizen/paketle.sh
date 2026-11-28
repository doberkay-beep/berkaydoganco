#!/bin/sh
# frameby. Samsung Tizen paketi. Uygulama kodu tv/webos ile ortak: index.html, css, js, fonts oradan kopyalanır;
# Tizen'e özgü olanlar burada: config.xml, img/icon.png (512x423) ve index.html'e eklenen webapis.js satırı.
#   build/app/                       paketlenecek klasör (imzasız)
#   build/frameby-tizen-<sürüm>.wgt  Tizen Studio CLI varsa, imzalı paket (Samsung sertifika profiliyle)
# İmza profili adı: TIZEN_PROFIL (varsayılan "frameby"). Kurulum ve sertifika: README.md.
set -e
cd "$(dirname "$0")"
WEBOS=../webos
rm -rf build
mkdir -p build/app
cp -R "$WEBOS/index.html" "$WEBOS/css" "$WEBOS/js" "$WEBOS/fonts" build/app/
mkdir -p build/app/img
cp config.xml build/app/
cp img/icon.png build/app/img/icon.png
# İnternet yokken ilk açılış için paketteki katalog (sunucudaki her zaman önce denenir).
cp ../../public/frameby/katalog.json build/app/katalog.json
# Samsung Product API (ekran koruyucu kapatma için webapis.appcommon). Yol yalnız TV'de çözülür.
sed 's#<link rel="stylesheet" href="css/frameby.css">#<link rel="stylesheet" href="css/frameby.css">\
<script src="$WEBAPIS/webapis/webapis.js"></script>#' "$WEBOS/index.html" > build/app/index.html
grep -q 'webapis/webapis.js' build/app/index.html

TIZEN_BIN="${TIZEN_BIN:-$HOME/tizen-studio/tools/ide/bin/tizen}"
if [ ! -x "$TIZEN_BIN" ] && command -v tizen >/dev/null 2>&1; then TIZEN_BIN=$(command -v tizen); fi
if [ ! -x "$TIZEN_BIN" ]; then
  echo "Tizen Studio CLI bulunamadı ($TIZEN_BIN). Kurulum: README.md › Tizen Studio."
  echo "Paketlenecek klasör hazır (imzasız): $(pwd)/build/app"
  exit 1
fi
"$TIZEN_BIN" package -t wgt -s "${TIZEN_PROFIL:-frameby}" -o "$(pwd)/build" -- "$(pwd)/build/app"
# Uygulama adı "frameby." olduğu için Tizen dosyayı "frameby..wgt" adlandırıyor; sürümlü ada çevir.
SURUM=$(sed -n 's/.*<widget [^>]*version="\([0-9.]*\)".*/\1/p' config.xml)
mv build/*.wgt "build/frameby-tizen-$SURUM.wgt"
ls -l build/*.wgt
