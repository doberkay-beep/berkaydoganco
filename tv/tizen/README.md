# frameby. — Samsung Tizen TV

Samsung televizyonlar için frameby. (ilk sürüm 1.0.0, ABD, Public Seller). **Uygulama kodu `tv/webos` ile ortak:**
`index.html`, `css/`, `js/`, `fonts/` oradan kopyalanır; ne yaptığı, kaynakları, kumandası ve tarayıcıda deneme için
`tv/webos/README.md`. Bu klasörde yalnız Tizen'e özgü olanlar var.

| Dosya | Ne |
|---|---|
| `config.xml` | Tizen kimliği `FrmbyBdg26.frameby` (paket `FrmbyBdg26`), sürüm 1.0.0, profil `tv-samsung`, en düşük Tizen 3.0 (2017 TV'ler), ayrıcalıklar `internet` + `tv.inputdevice` (ikisi de herkese açık düzey) |
| `img/icon.png` | 512×423 ikon (LG/App Store ikonunun ortası; kaynak `by-atolye/frameby/magaza/lg/ikon/ikon-512.png`) |
| `paketle.sh` | `build/app` klasörünü kurar; Tizen Studio CLI varsa imzalı `build/*.wgt` üretir |

**Tizen kimliği bir kez seçilir, hiç değişmez.** Samsung'a yüklenen ilk paketten sonra her sürüm aynı kimlikle gelir.

## Ortak kodda Tizen için olanlar (`tv/webos/js/frameby.js`)

- **Geri tuşu 10009** (webOS'ta 461): menüde bir üst sayfa, galeride uygulamadan çıkış
  (`tizen.application.getCurrentApplication().exit()`).
- **Medya tuşları** (Oynat 415, Duraklat 19, Durdur 413, Oynat/Duraklat 10252) Tizen'de ancak kaydedilince gelir:
  açılışta `tizen.tvinputdevice.registerKey(...)`. Sesi kapatıp açar.
- **Ekran koruyucu:** `webapis.appcommon.setScreenSaver(SCREEN_SAVER_OFF)`. `webapis.js` yalnız Tizen paketinde
  yüklenir (`paketle.sh` `index.html`'e ekler; `$WEBAPIS` yolu yalnız TV'de çözülür, tarayıcıda 404 verir, zararsız).
  OLED yanığına karşı köşe yazısı ve imza 3 dakikada bir birkaç piksel kayar; "Yalnız kareler" ayarı radyoyu hiç
  açmaz (ikisi de webOS ile ortak kod, `tv/webos/README.md`).
- webOS'a dokunmaz: bu satırlar `window.tizen` / `window.webapis` yoksa hiçbir şey yapmaz. webOS paketi aynı kodla
  yeniden üretildi (ares-package uyarısız).

Tarayıcıda denendi (29 Kas 2026, `build/app` yerel sunucuda): galeri açıldı, 10009 Geri bildirimini, 10252 ses
açma/kapamayı verdi; konsoldaki tek hata `webapis.js` 404'ü. **Samsung emülatöründe ya da gerçek Samsung TV'de
denenmedi.**

## Tizen Studio (bir kez)

Samsung yalnız Tizen Studio ile paketlenmiş ve **iki imzalı** (`author-signature.xml` + `signature1.xml`) `.wgt`
kabul ediyor ([Launch Checklist](https://developer.samsung.com/tv-seller-office/checklists-for-distribution/launch-checklist.html),
[Registering Applications](https://developer.samsung.com/tv-seller-office/guides/applications/registering-application.html)).

1. CLI kurucu: `web-cli_Tizen_SDK_10.0_usa_macos-64.bin` (311 MB, 3 Kas 2025,
   [samsungtizenos.com/tools-download](https://samsungtizenos.com/tools-download/)). Kurulum yeri `~/tizen-studio`
   (Samsung'a göre Masaüstü'ne kurulursa düzgün çalışmıyor).
2. Paket yöneticisiyle TV eklentisi ve Samsung Certificate Extension
   (`~/tizen-studio/package-manager/package-manager-cli.bin`). Bu Mac'te kurulu (28 Kas 2026, Tizen CLI 2.5.25):
   `TV-SAMSUNG-Public-WebAppDevelopment` 10.0 ve `cert-add-on` 2.0.75. İki düzeltme gerekti: belgelerdeki sertifika
   eklentisi adresi 404 veriyordu (`extra --add -r https://download.tizen.org/sdk/extensions/tizen-certificate-extension_2.0.75.zip`,
   TV için `https://download.tizen.org/sdk/extensions/tv_extensions`); ana depo `http://` adresi 403 verdiği için
   `~/tizen-studio/.info/repository.info` `https://` yapıldı.
3. **Samsung sertifikası (Berkay):** Certificate Manager'da yeni profil `frameby`, tür "Samsung", cihaz türü TV;
   yazar ve dağıtıcı sertifikası için Samsung Account ile giriş (Seller Office'teki hesapla aynı). Sertifika şifresini
   Berkay seçer ve saklar; kaybolursa güncellemeler aynı imzayla yapılamaz.
   **Yapıldı (28 Kas 2026):** profil `frameby` (Samsung, TV), yazar sertifikası `~/SamsungCertificate/frameby/author.p12`.
   Dağıtıcı olarak DUID girilmedi, SDK'nın varsayılan dağıtıcı sertifikası seçildi: paket mağazaya gönderilebilir ama
   bir Samsung TV'ye doğrudan (geliştirici modu) kurulamaz. TV'de denemek için aynı profile o TV'nin DUID'iyle yeni bir
   dağıtıcı sertifikası eklenir; yazar sertifikası değişmez. Seller Office ön testi bu paketi **kabul etti** (28 Kas:
   "Pre-Test: Pass").
4. Paketle:

```bash
TIZEN_PROFIL=frameby sh tv/tizen/paketle.sh
```

Çıktı `tv/tizen/build/frameby-tizen-<sürüm>.wgt` (ilk paket 28 Kas: 313 KB, `author-signature.xml` + `signature1.xml`; kopyası
`~/Desktop/6-Uygulama-Paketleri/frameby/`). Sürüm yükseltirken `config.xml`'deki `version`'ı artır (Samsung: aynı ya da düşük sürüm kabul edilmez).

## Mağaza (Berkay'ın onayıyla)

**Durum (28 Kas 2026):** Seller Office'te uygulama kaydı `frameby` (Seller Office no **3202611052064**, Tizen Web Application,
varsayılan dil İngilizce). Paket v1.0.0 yüklendi, ön test **Pass**, durum "Ready To Submit". Algılanan: Tizen ID
FrmbyBdg26.frameby, API 3.0, ayrıcalıklar internet + tv.inputdevice, kaynak paylaşımı Hayır. Mağaza bölümlerinin hepsi
29 Kas'ta dolduruldu (metinler `by-atolye/frameby/magaza/samsung/METINLER.md`).

**29 Kas 2026: incelemeye gönderildi.** Request New Release, v1.0.0, 42 model grubu (2022–2026 Samsung TV'ler;
lisanslı `_LIC` grupları dışarıda), güncelleme isteğe bağlı. App Service'te hepsi "Submitted, 100% Rollout
(scheduled)". Samsung'un inceleme sonucu bekleniyor.

TV Seller Office (bireysel hesap, Türkiye, 29 Kas 2026) › Applications › Create App › paket yükleme (ön test
otomatik) › bilgiler. Public Seller yalnız **ABD**'de yayınlar; Türkiye ve diğer ülkeler partner sözleşmesi ister
(`by-atolye/frameby/SAMSUNG-ARASTIRMA.md`). İstenenler: saydam logo + arka plan görseli (ikon için), **dört ekran
görüntüsü** (JPEG, 500 KB altı, 1280×720 ya da 1920×1080), gizlilik adresi (berkaydogan.co/frameby/gizlilik).
Bu sürümde frameby+ ve ödeme yok (LG'deki gibi yalnız ücretsiz katmanlar).
