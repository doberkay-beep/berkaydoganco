---
name: Berkay Doğan
description: Şair ve yazar Berkay Doğan'ın sitesi; "Boğaz" tasarımı
colors:
  lacivert: "#0b1a2e"
  derin: "#0d2743"
  bogaz: "#2e6fa7"
  turkuaz: "#3fb8c0"
  sabah-mavisi: "#eaf2f9"
  kizil: "#e5382c"
  zemin-sabah: "#f5f9fc"
  zemin-gece: "#07121f"
  soluk-sabah: "#4a6886"
  soluk-gece: "#93acc6"
typography:
  display:
    fontFamily: "Libre Caslon Display, Georgia, serif"
    fontSize: "clamp(46px, 6vw, 92px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Libre Caslon Display, Georgia, serif"
    fontSize: "clamp(40px, 5vw, 72px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Libre Caslon Display, Georgia, serif"
    fontSize: "clamp(30px, 3vw, 40px)"
    fontWeight: 400
    letterSpacing: "-0.02em"
  app-name:
    fontFamily: "Bodoni Moda, Bodoni 72, serif"
    fontSize: "clamp(44px, 5vw, 72px)"
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontSize: "18px"
    lineHeight: 1.65
  label:
    fontFamily: "Libre Franklin, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
rounded:
  foto: "6px"
  kaide: "8px"
  yaprak: "32px"
  hap: "999px"
spacing:
  kenar: "40px"
  kenar-mobil: "20px"
  icerik: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.sabah-mavisi}"
    textColor: "{colors.lacivert}"
    rounded: "{rounded.hap}"
    height: "56px"
    padding: "0 8px 0 28px"
  button-secondary:
    rounded: "{rounded.hap}"
    height: "48px"
    padding: "0 24px"
  arrow-circle:
    size: "40px"
    rounded: "{rounded.hap}"
---

# Design System: Berkay Doğan

## Overview

**Creative North Star: "Boğaz"**

Site, İstanbul Boğazı'nda bir sabah ve bir alacakaranlık gibi. Aydınlık tema sabah, karanlık tema alacakaranlık. Gradyan yalnız gök ve su yüzeyinde durur (açılış, kapanış, iç sayfaların üst şeridi) ve üstünde hep SVG film greni vardır. Geri kalan her şey sakin: düz zemin, ince çizgili satırlar, Caslon başlıklar.

Berkay ilk taslaklardaki gradyan harfi, cam kartları ve rengârenk kutuları "çocuk işi" buldu. Bu yön o yüzden reddedildi. Modernlik düğmelerden ve hareketten gelir, süsten gelmez.

**Key Characteristics:**
- Gradyan yalnız yüzeyde (gök/su), harfte ya da kartta asla
- Tek kızıl nokta: adın sonunda ve haber işaretinde
- Bölümler kart değil, ince çizgiyle ayrılan satırlar
- Hap düğme + gradyan ok dairesi
- Dizeler yalnız yayımlanmış kitaplardan (lib/sozler.ts, lib/goruntu)

## Colors

- **Lacivert** `#0b1a2e`: sabahta yazı, gecede derin gök
- **Boğaz** `#2e6fa7` ve **turkuaz** `#3fb8c0`: yalnız gradyan yüzeylerde, ok dairesinde ve odak halkasında
- **Sabah mavisi** `#eaf2f9`: gecede yazı, sabahta gök
- **Kızıl** `#e5382c`: tek vurgu; adın sonundaki nokta ve haber işareti. Başka yerde kullanılmaz.
- Zeminler: sabah `#f5f9fc`, gece `#07121f`. İkincil yazı `--soluk`, çizgiler yazının %12'si.

Gök gradyanları `components/modern/modern.module.css` (`.tema`, `.gece`, `.sabah`) ve iç sayfalar için `app/bogaz.css` (`--bogaz-ufuk`) içinde tanımlı.

## Typography

- **Libre Caslon Display** (`--font-manset`): dize, başlıklar, kitap adları, menü perdesi
- **Bodoni Moda** (`--font-bodoni`): yalnız uygulama adları (hereby., nowby., frameby.)
- **Libre Caslon Text** (`--font-sans`): gövde metni ve alıntılar
- **Libre Franklin** (`--font-etiket`): etiketler, düğmeler, menü, küçük yazılar

Başlıklar 400 ağırlıkta ve sıkı harf aralığında (-0.03em). Büyük harf etiket, "eyebrow", numaralı bölüm başı (01/02) yok.

## Layout

İçerik en çok 1280px, kenar boşluğu 40px (mobilde 20px). Açılış iki sütun: solda günün dizesi (7fr), sağda günün fotoğrafı (5fr). İçerik açılışın üstüne 32px yuvarlak köşeli bir "yaprak" olarak biner. Mobil kırılım 900px. Mobil menü `<details>` ile, betiksiz çalışır.

## Elevation & Depth

Düz. Derinlik yalnız fotoğraflarda ve kitap kapaklarında uzun, yumuşak gölgeyle verilir. Cam, bulanık arka plan (backdrop-filter) yok.

## Shapes

Fotoğraflar 6px, kitap kaidesi 8px, yaprak 32px, düğmeler tam hap (999px). Ok dairesi tam yuvarlak.

## Components

- **Ana düğme**: hap, açık zemin, koyu yazı, sağda Boğaz→turkuaz gradyanlı ok dairesi. Üzerine gelince 2px kalkar, ok -45° döner.
- **İkinci düğme**: altı çizili yazı; üzerine gelince çizgi sağa doğru silinir.
- **Çerçeveli düğme**: 48px hap, ince çerçeve.
- **İç sayfa düğmeleri** (`.cg-btn`): `app/bogaz.css` ile aynı hap diline çekilir.
- **Satır listeleri**: ince alt çizgi, solda başlık, sağda küçük bilgi.

Hareketler `cubic-bezier(.16, 1, .3, 1)` ile, 0.3–0.8 sn. `prefers-reduced-motion` açıkken açılış hareketleri kapanır.

## Do's and Don'ts

**Yap:**
- Gradyanı gök gibi kullan: geniş yüzeyde, grenle birlikte
- Yeni sayfayı `lib/menu.ts` içindeki `menuGruplari`na ekle
- Her değişikliği aydınlık ve karanlık temada gözle kontrol et

**Yapma:**
- Gradyan harf, cam kart, rozet, rengârenk kutu
- Kızılı ikinci bir yerde vurgu rengi olarak kullanmak
- Uydurma dize; yalnız yayımlanmış kitaplardaki dizeler
- Unicode simgeler, emoji ikonlar, büyük harfli üst etiketler
