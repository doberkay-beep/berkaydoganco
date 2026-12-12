/* ÖĞRETMEN KİTİ — public/ogretmen-kiti.pdf (6 sayfa A4, "ilk sayfa" teması, 29 Kas; 13 Ara: 5–6. sayfa ders saati okuması).
   5–6. sayfa metinleri (DERS_SIIRLER, DERS_DENEME) baskı PDF'lerinden birebir alınmıştır (13 Ara 2026,
   pypdf ile karşılaştırıldı; yalnız PDF'in "Y eşil" gibi harf boşluğu artıkları düzeltildi). Kelimeye dokunma.
   Kaynak: lib/ogrenciler.ts (12 cümle + tartışma sorusu; cümleler yalnız lib/sozler.ts
   korpusundan, baskıdan doğrulanmış), lib/basinKiti.ts (biyografi), lib/kitaplar.ts değil:
   künye satırları aşağıda sabit (ISBN'ler Berkay teyitli).
   Çalıştırma (yalnız Google Chrome gerekir): node scripts/ogretmen-kiti.mts
   Cümle, soru ya da biyografi değişince yeniden çalıştırıp PDF'i commit'le. */

import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { registerHooks } from "node:module";

const KOK = join(dirname(fileURLToPath(import.meta.url)), "..");

// lib/ dosyaları Next tarzı import kullanır ("@/lib/sozler", "./x") — Node'a çözdür.
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith("@/")) spec = pathToFileURL(join(KOK, spec.slice(2))).href;
    if ((spec.startsWith(".") || spec.startsWith("file:")) && !/\.[cm]?[jt]sx?$/.test(spec)) {
      try { return next(spec + ".ts", ctx); } catch { /* olduğu gibi dene */ }
    }
    return next(spec, ctx);
  },
});
const { CUMLELER, KONULAR_OGRENCI } = await import("../lib/ogrenciler.ts");
const { BIO_ORTA_TR } = await import("../lib/basinKiti.ts");

// 13 Ara 2026 — ders saati okuması. Şiir satırları baskıdaki dizilişle; düzyazılar paragraf olarak.
const DERS_SIIRLER: { ad: string; s: number; satirlar: string[]; duzyazi?: boolean; soru: string }[] = [
  { ad: "Hayat Sanatı", s: 19, satirlar: [
    "Dalgalara bakıyorum bugün,", "Ne anlatmaya çalışıyor diye düşünüyorum.", "Hayat dalgalı bir seyir değil mi?", "Bir aşağı bir yukarı.",
    "Ormanlara bakıyorum bugün,", "Yeşil yeşil huzur.", "Gecenin sessizliği gibi.", "Bulutlara bakıyorum bugün,", "Beyaz saflık dolu.",
    "Pamuk gibi yumuşak ve rahatlık veren.", "Toprağa bakıyorum, bize nimetler veren.", "Hayat güzellikler içinde karanlığa göz kırpma sanatı gibi değil mi?"],
    soru: "Son dizedeki “güzellikler içinde karanlığa göz kırpma sanatı” sizin için ne anlama geliyor? Doğaya bakıp böyle bir denge hissettiğiniz bir an oldu mu?" },
  { ad: "Kendine Lazımsın", s: 26, duzyazi: true, satirlar: [
    "Kimse senin nelerle başa çıkmaya çalıştığını, neleri yendiğini, yenemediğini, kimlerin yanında olmak istediğini, nelerin ağrıttığını başını, neler hissettiğini, neleri hissetmekten korktuğunu, içini, senden iyi bilemez. O yüzden dik yürü hep, kendine, sadece kendin lazımsın."],
    soru: "İnsanın kendi iç dünyasını en iyi kendisinin bilmesi yalnızlık duygusunu mu büyütür, yoksa dayanma gücü mü verir?" },
  { ad: "Doya Doya Yaşa", s: 41, satirlar: [
    "Aç sesini,", "Gümbür gümbür…", "Sokaklarda, yanıp sönen lambalarla…", "Gecelerde, konuşan denizle…", "Bağıra bağıra.",
    "Yaşa, yaşat.", "Sev, sevil.", "Her gün farklı gibi,", "Aynı yönde değil.", "Doya doya yaşa, yaşat."],
    soru: "Şiirdeki sokak lambaları ve konuşan deniz, insanın kendi sesini duyması ve duyurması için neden önemli olabilir?" },
  { ad: "İçimdeki Gökkuşağı", s: 50, satirlar: [
    "Gamsızlığı kenara koyduğumda,", "aklımın odalarını açtığımda, gerçekle yüzleşiyorum.", "Korkutuyor bu beni.", "Beynimin hücrelerini…",
    "Geleceğimi düşünüyorum. Olamayacaklar yüreğimi yakıyordu.", "Olabilecekler kalbime çarpıyordu, heyecanlandırıyordu.",
    "Renklerin arasında kaybolurken,", "doğanın dinginliğinde kendimi buldum.", "İmkansızı ararken, aramaktan yoruldum.",
    "Denizin içindeki gökkuşağı gibi hissediyorum,", "Nadir ve yönsüz.", "Korkup kaçan mürekkep balığının aksine, durup yüzleşiyorum.",
    "İçimdeki yansımamda tanıyorum kendimi.", "Kalbimi bırakıyordum doğanın içine..."],
    soru: "“Olamayacaklar”ın kaygısı ile “olabilecekler”in heyecanı arasında kaldığınızda, kaçmak yerine durup yüzleşmek neyi değiştirir?" },
];
const DERS_DENEME: { ad: string; s: number; metin: string; soru: string }[] = [
  { ad: "Karanlık Oksijen: Modern Dünyayı Solumak", s: 9,
    metin: "Nefes almak, varoluşumuzun en ilkel, en otonom ve şüphesiz en dürüst eylemidir. Doğumla attığımız o ilk çığlığın yakıtı, ölümle verdiğimiz son nefesin hüznüdür. Ancak bugün, göğe baktığımızda gördüğümüz gri bulutların, ekranlardan yüzümüze vuran soğuk mavi ışıkların ve görünmez veri dalgalarının ortasında, soluduğumuz şeyin doğasını sorgulamak zorundayız. Her nefes alışımızda içimize çektiğimiz şeyin salt azot, oksijen ve temiz bir yaşam vaadi olduğunu düşünmek, çağımızın en trajik ve en masum yanılgısıdır. Bizler, beton ormanların, fiber optik damarların ve algoritmik labirentlerin derinliklerinde, yepyeni ve tekinsiz bir gazı soluyoruz: Karanlık oksijen.",
    soru: "“Karanlık oksijen” benzetmesinden yola çıkarsak, ekranların ve hızlı veri akışının ruh hâliniz ve dikkatiniz üzerinde nasıl bir etkisi var?" },
  { ad: "Modern Dünyanın Prangaları: Konfor Alanı", s: 39,
    metin: "İnsanlık tarihi, doğanın acımasızlığına karşı verilmiş uzun ve yorucu bir mücadelenin tarihidir. Mağaraların soğuğundan, yırtıcı hayvanların tehdidinden, açlığın ve hastalıkların rastgele vuruşlarından kaçarak, kendimize güvenli alanlar inşa ettik. Bu çaba, şüphesiz en temel varoluşsal refleksimizdi. Ancak geldiğimiz noktada, binlerce yıllık bu hayatta kalma mücadelesinin zaferi tuhaf bir şekilde kendi yenilgimize dönüşüyor. Dış dünyanın tekinsizliğini duvarlar, ısıtma sistemleri, yalıtımlar ve dijital algoritmalarla dışarıda bıraktığımızda, sadece tehlikeyi değil, yaşamın kendisini de kapının ardında bıraktığımızı yeni yeni fark ediyoruz. O çok arzuladığımız, uğruna bedeller ödediğimiz güvenlik, modern dünyanın görünmez prangası haline gelmiş durumda. Bu prangaya verdiğimiz masum ve hatta cazip isim ise konfor alanıdır.",
    soru: "Güvenlik ve rahatlık veren alışkanlıklar hangi durumlarda “görünmez pranga”ya dönüşür? İnsan bu sınırları kırmaya ne zaman ihtiyaç duyar?" },
];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const resim = (ad: string) => pathToFileURL(join(KOK, "public", ad)).href;
const kitapAdi = (k: "mvk" | "tas") => (k === "mvk" ? "Mürekkep ve Köz" : "Tasfiye");

const kart = (c: (typeof CUMLELER)[number], i: number) => `
  <div class="kart">
    <span class="no">${String(i + 1).padStart(2, "0")}</span>
    <p class="cumle">“${esc(c.s)}”</p>
    <p class="kaynak">${kitapAdi(c.soz.k)}${c.soz.p ? `, s. ${c.soz.p}` : ""} · Berkay Doğan</p>
    <p class="soru"><span>Tartışma sorusu</span>${esc(c.soru)}</p>
  </div>`;

const ust = (sol: string, no: number) =>
  `<div class="ust"><span><b>Öğretmen kiti</b> · ${sol}</span><span>berkaydogan.co/ogrenciler</span></div>`;
const alt = (no: number) => `<div class="alt"><span>Berkay Doğan · Öğretmen kiti 2026</span><span>${no} / 6</span></div>`;

const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Libre+Franklin:wght@400;600&display=block" rel="stylesheet">
<style>
@page{size:A4;margin:0}*{margin:0;padding:0;box-sizing:border-box}
html,body{background:#f5f9fc;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{background:radial-gradient(70% 55mm at 88% 0,rgba(63,184,192,.38),rgba(63,184,192,0) 70%),radial-gradient(60% 50mm at 0 0,rgba(46,111,167,.28),rgba(46,111,167,0) 70%),linear-gradient(180deg,#d6e6f4 0,#eaf2f9 40mm,#f5f9fc 85mm) no-repeat,#f5f9fc}
body{font-family:"Libre Caslon Text",Georgia,serif;color:#0b1a2e;font-size:8.8pt;line-height:1.55}
.ust,.alt,.k,.no,.kaynak,.soru span,.etk b,li,.alt-baslik,.iletisim{font-family:"Libre Franklin",Arial,sans-serif}
.sayfa{width:210mm;height:297mm;padding:16mm 17mm 12mm;display:flex;flex-direction:column;page-break-after:always;position:relative}
.sayfa:last-child{page-break-after:auto}
.ust{display:flex;justify-content:space-between;font-size:7.6pt;color:#4a6886;border-bottom:.5px solid rgba(11,26,46,.16);padding-bottom:3mm}
.ust b{color:#0b1a2e;font-weight:600}
.alt{margin-top:auto;display:flex;justify-content:space-between;border-top:.5px solid rgba(11,26,46,.16);padding-top:2.5mm;font-size:7.4pt;color:#4a6886}
h1{font-family:"Libre Caslon Display",Georgia,serif;font-weight:400;font-size:44pt;letter-spacing:-.01em;line-height:1;margin-top:11mm}
.alt-baslik{font-size:10.5pt;color:#4a6886;margin-top:4mm;max-width:130mm;line-height:1.45}
.kapaklar{display:flex;gap:8mm;margin-top:9mm}
.kapaklar img{height:78mm;display:block;outline:.5px solid rgba(11,26,46,.2)}
.bio{font-size:9.3pt;line-height:1.65;margin-top:8mm}
.kutu{margin-top:7mm;border-top:.5px solid rgba(11,26,46,.16);border-bottom:.5px solid rgba(11,26,46,.16);padding:4mm 0;font-size:8.9pt;line-height:1.6}
.kutu b{font-weight:700}
.k{font-size:7.6pt;color:#4a6886;font-weight:600;margin:7mm 0 2.5mm}
.k::before{content:"";display:inline-block;width:1.5mm;height:1.5mm;border-radius:50%;background:#2e6fa7;margin-right:2.2mm;vertical-align:.1em}
.kartlar{display:grid;grid-template-columns:1fr 1fr;gap:6mm 9mm;margin-top:8mm}
.kart{border-top:.5px solid rgba(11,26,46,.16);padding-top:3mm;min-height:72mm;display:flex;flex-direction:column}
.no{font-size:7.6pt;font-weight:600;color:#4a6886}
.no::before{content:"";display:inline-block;width:1.5mm;height:1.5mm;border-radius:50%;background:#2e6fa7;margin-right:2mm;vertical-align:.1em}
.cumle{font-family:"Libre Caslon Display",Georgia,serif;font-size:15.5pt;font-weight:400;letter-spacing:-.005em;line-height:1.28;margin-top:2.5mm}
.kaynak{font-size:7.2pt;color:#4a6886;margin-top:2.5mm}
.soru{margin-top:auto;padding-top:4mm;font-size:9pt;line-height:1.5;font-style:italic}
.soru span{display:block;font-size:7.2pt;color:#4a6886;font-weight:600;margin-bottom:1mm;font-style:normal}
.etk{display:grid;grid-template-columns:repeat(2,1fr);gap:5mm 8mm}
.etk div{border-top:.5px solid rgba(11,26,46,.16);padding-top:2.5mm}
.etk b{display:block;font-weight:600;font-size:8.6pt;margin-bottom:1.5mm}
ul{list-style:none}li{font-size:8.2pt;padding:1.4mm 0;border-top:.5px solid rgba(11,26,46,.12)}
li b{font-weight:600}
.iki{display:grid;grid-template-columns:1fr 1fr;gap:8mm}
.cagri{margin-top:7mm;border-top:.5px solid rgba(11,26,46,.16);border-bottom:.5px solid rgba(11,26,46,.16);padding:4mm 0}
.cagri b{font-family:"Libre Caslon Display",Georgia,serif;font-weight:400;font-size:13pt;display:block;margin-bottom:1.5mm}
.iletisim{margin-top:6mm;font-size:9pt}
.iletisim b{font-weight:600}
.siirler{display:grid;grid-template-columns:1fr 1fr;gap:5mm 9mm;margin-top:6mm}
.siir{border-top:.5px solid rgba(11,26,46,.16);padding-top:3mm;display:flex;flex-direction:column}
.siir h3,.deneme h3{font-family:"Libre Caslon Display",Georgia,serif;font-weight:400;font-size:14pt;line-height:1.15}
.dize{font-size:8.6pt;line-height:1.5;margin-top:2mm}
.deneme{border-top:.5px solid rgba(11,26,46,.16);padding-top:3mm;margin-top:5mm}
.deneme .dize{font-size:8.8pt;line-height:1.6}
.adim{counter-reset:a}.adim li{font-size:8.6pt;padding:2mm 0}
</style></head><body>

<section class="sayfa">
  ${ust("Ücretsiz", 1)}
  <h1>Derste<br>tartışmak için</h1>
  <p class="alt-baslik">Berkay Doğan'ın kitaplarından 12 cümle, her birine bir tartışma sorusu, sınıfta kullanılabilecek dört etkinlik ve bir ders saatlik okuma: dört şiir, iki deneme bölümü.</p>
  <div class="kapaklar">
    <img src="${resim("murekkep-ve-koz-on-kapak.jpg")}" alt="">
    <img src="${resim("tasfiye-on-kapak.jpg")}" alt="">
  </div>
  <p class="bio">${esc(BIO_ORTA_TR)}</p>
  <div class="kutu"><b>Bu kit ne için?</b> Edebiyat, felsefe ya da Türkçe dersinde 10–40 dakikalık bir tartışma ya da yazma etkinliği için. Cümleler kitaplardan birebir alınmıştır; kaynak gösterilerek derste ve öğrenci ödevlerinde kullanılabilir. Okullara ve öğrenci kulüplerine çevrim içi ya da yüz yüze <b>ücretsiz söyleşi</b> için: berkaydogan.co/ogrenciler</div>
  ${alt(1)}
</section>

<section class="sayfa">
  ${ust("Cümleler ve sorular · 1–6", 2)}
  <div class="kartlar">${CUMLELER.slice(0, 6).map((c, i) => kart(c, i)).join("")}</div>
  ${alt(2)}
</section>

<section class="sayfa">
  ${ust("Cümleler ve sorular · 7–12", 3)}
  <div class="kartlar">${CUMLELER.slice(6, 12).map((c, i) => kart(c, i + 6)).join("")}</div>
  ${alt(3)}
</section>

<section class="sayfa">
  ${ust("Sınıfta nasıl kullanılır?", 4)}
  <p class="k" style="margin-top:8mm">Dört etkinlik</p>
  <div class="etk">
    <div><b>1 · On dakikalık tartışma</b>Bir cümleyi tahtaya yazın, altındaki soruyu sorun. Sınıfı ikiye bölün: bir grup cümleye katılsın, diğeri itiraz etsin. Her grup iki gerekçe sunsun.</div>
    <div><b>2 · Bir paragraflık yazı</b>Öğrenciler bir cümle seçip ona tek paragrafla katılsın ya da karşı çıksın. Kendi hayatından bir örnek vermesi istenebilir.</div>
    <div><b>3 · Yazara soru</b>Sınıf olarak yazara sormak istediğiniz üç soruyu seçin ve berkaydogan.co/ogrenciler üzerinden e-postayla gönderin. Yazılı olarak yanıtlanır.</div>
    <div><b>4 · Dizeyi yerine bırak</b>Her öğrenci derste okunan bir şiirden bir dize seçip ücretsiz hereby. uygulamasıyla (iPhone ve Android) okulda dizeye yakışan bir yere bıraksın. Bir sonraki derste herkes neden orayı seçtiğini anlatsın. Lisede öğretmen eşliğinde ve “Yalnız bana” seçeneğiyle yapılması önerilir; o zaman satırı yalnızca yazan görür.</div>
  </div>
  <div class="iki">
    <div>
      <p class="k">Söyleşi konuları (okul ve kulüpler için ücretsiz)</p>
      <ul>${KONULAR_OGRENCI.map(([b]) => `<li>${esc(b)}</li>`).join("")}</ul>
    </div>
    <div>
      <p class="k">Kitaplar</p>
      <ul>
        <li><b>Mürekkep ve Köz</b> · Bir Şairin Hesabı · Şiir<br>İskenderiye Yayınları, Aralık 2025 · 183 sayfa<br>ISBN 978-625-9620-32-9</li>
        <li><b>Tasfiye</b> · Bir Yazarın Hesabı · Deneme<br>İskenderiye Yayınları, Ağustos 2026 · 151 sayfa<br>ISBN 978-625-9031-24-8</li>
      </ul>
    </div>
  </div>
  <div class="cagri"><b>Öğrencileriniz için yazma çağrısı: Sesin Duyulsun</b><br>Lise ve üniversite öğrencilerinden kısa şiir (en fazla 30 dize) ya da deneme (en fazla 500 kelime); tema serbest. Son gün 31 Ocak 2027. Seçilen 5 metin sitede yayımlanır, ilk üçüne imzalı kitap seti gönderilir. Ayrıntılar: berkaydogan.co/ogrenciler</div>
  <p class="iletisim"><b>Söyleşi daveti, öğrenci röportajı, soru:</b><br>berkaydogan.co/ogrenciler · hello@berkaydogan.co</p>
  ${alt(4)}
</section>
<section class="sayfa">
  ${ust("Bir ders saati · Dört şiir", 5)}
  <p class="alt-baslik" style="margin-top:6mm">Mürekkep ve Köz'den sınıfta yüksek sesle okunabilecek dört metin. Satırlar kitaptaki hâliyle.</p>
  <div class="siirler">${DERS_SIIRLER.map((x) => `
    <div class="siir">
      <h3>${esc(x.ad)}</h3>
      <p class="kaynak">Mürekkep ve Köz, s. ${x.s} · Berkay Doğan</p>
      <p class="dize">${x.satirlar.map(esc).join(x.duzyazi ? " " : "<br>")}</p>
      <p class="soru"><span>Tartışma sorusu</span>${esc(x.soru)}</p>
    </div>`).join("")}</div>
  ${alt(5)}
</section>

<section class="sayfa">
  ${ust("Bir ders saati · İki deneme bölümü", 6)}
  ${DERS_DENEME.map((x, i) => `
  <div class="deneme"${i === 0 ? ' style="margin-top:8mm"' : ""}>
    <h3>${esc(x.ad)}</h3>
    <p class="kaynak">Tasfiye, s. ${x.s} · Berkay Doğan</p>
    <p class="dize">${esc(x.metin)}</p>
    <p class="soru"><span>Tartışma sorusu</span>${esc(x.soru)}</p>
  </div>`).join("")}
  <p class="k">Etkinlik · Şehrinde bir yer seç, oraya hangi dizeyi bırakırdın ve neden?</p>
  <ul class="adim">
    <li><b>1 · Yeri seç.</b> Yaşadığın şehirde senin için anlamı olan gerçek bir yer seç: bir durak, bir sahil, okul bahçesi, sık geçtiğin bir sokak.</li>
    <li><b>2 · Dizeyi seç.</b> Okuduğun şiirlerden bir dize ya da kısa bir bölüm seç; tek sözcüğünü değiştirmeden, şiirin adıyla birlikte yaz.</li>
    <li><b>3 · Bağı anlat.</b> Bu dizeyi neden tam o yere bırakmak istediğini, o yerin sende uyandırdığı duyguyla birkaç cümlede yaz ve sınıfla paylaş. İstersen 4. sayfadaki “Dizeyi yerine bırak” etkinliğindeki gibi hereby. ile oraya bırakabilirsin.</li>
  </ul>
  ${alt(6)}
</section>
</body></html>`;

if (CUMLELER.length < 12) throw new Error(`Korpusta doğrulanan cümle sayısı ${CUMLELER.length} (12 bekleniyordu); lib/ogrenciler.ts'e bak.`);

const GECICI = join(KOK, ".ogretmen-kiti-tmp");
rmSync(GECICI, { recursive: true, force: true });
mkdirSync(GECICI, { recursive: true });
const htmlYol = join(GECICI, "kit.html");
writeFileSync(htmlYol, html);
const pdfYol = join(KOK, "public", "ogretmen-kiti.pdf");
execFileSync("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", [
  "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--allow-file-access-from-files",
  "--virtual-time-budget=10000", `--print-to-pdf=${pdfYol}`, pathToFileURL(htmlYol).href,
], { stdio: "ignore" });
rmSync(GECICI, { recursive: true, force: true });
console.log("tamam:", pdfYol);
