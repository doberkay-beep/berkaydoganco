/* BASIN KİTİ — public/basin/ altına tek ZIP + tek sayfalık PDF bülten üretir.
   Kaynak: lib/basinKiti.ts, lib/basinda.ts, lib/site.ts (sitedeki Basın Odası ile aynı veri).
   Çalıştırma (yalnız Google Chrome gerekir; PDF Chrome'un başsız modundan basılır):
     node scripts/basin-kiti.mts
   Bülten metni değişince yeniden çalıştırıp çıktıyı commit'le. */

import { mkdirSync, writeFileSync, copyFileSync, rmSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { BIO_KISA_TR, BIO_ORTA_TR, BIO_KISA_EN, BIO_ORTA_EN, KUNYE, RAKAMLAR, KONULAR } from "../lib/basinKiti.ts";
import { BASIN, BASIN_TUR, EKRAN, ALINTI_GRUPLARI } from "../lib/basinda.ts";
import { registerHooks } from "node:module";

// lib/ dosyaları Next tarzı uzantısız import kullanır ("./sozler") — Node'a .ts'yi denemesini söyle.
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith(".") && !/\.[cm]?[jt]sx?$/.test(spec)) {
      try { return next(spec + ".ts", ctx); } catch { /* olduğu gibi dene */ }
    }
    return next(spec, ctx);
  },
});
const { site } = await import("../lib/site.ts");

const KOK = join(dirname(fileURLToPath(import.meta.url)), "..");
const CIKTI = join(KOK, "public", "basin");
const GECICI = join(KOK, ".basin-kiti-tmp", "berkay-dogan-basin-kiti");
rmSync(join(KOK, ".basin-kiti-tmp"), { recursive: true, force: true });
mkdirSync(join(GECICI, "gorseller"), { recursive: true });
mkdirSync(CIKTI, { recursive: true });

const tarihTR = (iso: string, sadeceAy?: boolean) =>
  new Date(iso).toLocaleDateString("tr-TR", sadeceAy ? { month: "long", year: "numeric" } : { day: "numeric", month: "long", year: "numeric" });

/* 1) Metinler */
writeFileSync(join(GECICI, "biyografi-tr.txt"),
  `BERKAY DOĞAN — BİYOGRAFİ\n\nTEK CÜMLE\n${BIO_KISA_TR}\n\nKISA PARAGRAF\n${BIO_ORTA_TR}\n\nUZUN\n${site.tr.about.paras.join("\n\n")}\n`);
writeFileSync(join(GECICI, "biography-en.txt"),
  `BERKAY DOĞAN — BIOGRAPHY\n\nONE LINE\n${BIO_KISA_EN}\n\nSHORT\n${BIO_ORTA_EN}\n\nLONG\n${site.en.about.paras.join("\n\n")}\n`);
writeFileSync(join(GECICI, "kunye.txt"), KUNYE.map((f) => `${f.k}: ${f.v}`).join("\n") + "\n");
writeFileSync(join(GECICI, "alintilar.txt"),
  `Berkay Doğan'ın söyleşilerdeki kendi sözleri, harfi harfine.\n\n` +
  ALINTI_GRUPLARI.map((g) => `KAYNAK: ${g.kaynak.ad} — ${g.kaynak.url}\n\n` + g.cumleler.map((a) => `“${a}”`).join("\n\n")).join("\n\n\n") + "\n");
writeFileSync(join(GECICI, "soylesi-konulari.txt"), KONULAR.map((k) => `• ${k}`).join("\n") + "\n");
writeFileSync(join(GECICI, "basinda.txt"),
  [
    ...BASIN.map((b) => ({ iso: b.tarihISO, satir: `${tarihTR(b.tarihISO, b.sadeceAy)} · ${b.yayin} · ${BASIN_TUR[b.tur].tr} — ${b.baslik.tr}\n${b.url}` })),
    ...EKRAN.map((e) => ({ iso: e.tarihISO, satir: `${tarihTR(e.tarihISO)} · ${e.kanal} · TV — ${e.baslik}${e.link ? `\n${e.link}` : ""}` })),
  ].sort((a, b) => b.iso.localeCompare(a.iso)).map((x) => x.satir).join("\n\n") + "\n");
writeFileSync(join(GECICI, "OKU-BENI.txt"),
  "Berkay Doğan basın kiti — berkaydogan.co/press\n\nTüm metin ve görseller haber ve tanıtım amaçlı serbestçe kullanılabilir.\nKredi: Berkay Doğan / berkaydogan.co\nİletişim: hello@berkaydogan.co\n");

/* 2) Görseller */
const GORSEL: [string, string][] = [
  ["images/portre.jpg", "berkay-dogan-portre.jpg"],
  ["murekkep-ve-koz-on-kapak.jpg", "murekkep-ve-koz-on-kapak.jpg"],
  ["murekkep-ve-koz-arka-kapak.jpg", "murekkep-ve-koz-arka-kapak.jpg"],
  ["tasfiye-on-kapak.jpg", "tasfiye-on-kapak.jpg"],
  ["tasfiye-arka-kapak.jpg", "tasfiye-arka-kapak.jpg"],
  ["muhur.png", "bd-muhur.png"],
  ["muhur.svg", "bd-muhur.svg"],
];
for (const [kaynak, ad] of GORSEL) copyFileSync(join(KOK, "public", kaynak), join(GECICI, "gorseller", ad));

/* 3) PDF bülten — tek sayfa A4, "ilk sayfa" teması (29 Kas): by. kremi, mürekkep siyahı, Libre Caslon + Libre Franklin, tek ince çizgi; kızıl yalnız etiket noktalarında */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const kitapSatiri = KUNYE.find((f) => f.k === "Kitaplar")?.v ?? "";
const ytSatiri = KUNYE.find((f) => f.k === "YouTube")?.v ?? "";
const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Libre+Franklin:wght@400;600&display=block" rel="stylesheet">
<style>
@page{size:A4;margin:0}*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"Libre Caslon Text",Georgia,serif;color:#0b1a2e;background:radial-gradient(70% 55mm at 88% 0,rgba(63,184,192,.38),rgba(63,184,192,0) 70%),radial-gradient(60% 50mm at 0 0,rgba(46,111,167,.28),rgba(46,111,167,0) 70%),linear-gradient(180deg,#d6e6f4 0,#eaf2f9 40mm,#f5f9fc 85mm) no-repeat,#f5f9fc;-webkit-print-color-adjust:exact;print-color-adjust:exact;width:210mm;height:297mm;padding:16mm 17mm 13mm;display:flex;flex-direction:column;font-size:8.4pt;line-height:1.5}
.et,.ust,.k,.rak span,.alt,li,.kay{font-family:"Libre Franklin",Arial,sans-serif}
.ust{display:flex;justify-content:space-between;align-items:center;font-size:7.6pt;color:#4a6886;border-bottom:.5px solid rgba(11,26,46,.16);padding-bottom:3mm}
.ust b{color:#0b1a2e;font-weight:600}
h1{font-family:"Libre Caslon Display",Georgia,serif;font-weight:400;font-size:38pt;letter-spacing:-.01em;margin-top:8mm;line-height:1}
.unvan{font-family:"Libre Franklin",Arial,sans-serif;font-size:9.5pt;color:#4a6886;margin-top:2.5mm}
.imza{font-style:italic;font-size:12pt;margin-top:5mm}
.lead{font-size:9.2pt;line-height:1.62;margin-top:4.5mm}
.k{font-size:7.6pt;color:#4a6886;font-weight:600;margin:6mm 0 2mm}
.k::before{content:"";display:inline-block;width:1.5mm;height:1.5mm;border-radius:50%;background:#2e6fa7;margin-right:2.2mm;vertical-align:.1em}
.rak{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}
.rak div{border-top:.5px solid rgba(11,26,46,.16);padding-top:2mm}
.rak b{display:block;font-family:"Libre Caslon Display",Georgia,serif;font-size:19pt;font-weight:400;letter-spacing:-.01em;line-height:1.1}
.rak span{font-size:6.9pt;color:#4a6886;line-height:1.4;display:block;margin-top:.8mm}
.iki{display:grid;grid-template-columns:1fr 1fr;gap:8mm}
ul{list-style:none}li{font-size:7.9pt;padding:1.1mm 0;border-top:.5px solid rgba(11,26,46,.12)}
li b{font-weight:600}
.al{font-style:italic;font-size:10pt;line-height:1.42;margin-bottom:2.4mm}
.alt{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;border-top:.5px solid rgba(11,26,46,.16);padding-top:3mm;font-size:7.8pt;color:#4a6886}
.alt b{font-family:"Libre Caslon Display",Georgia,serif;font-size:12pt;font-weight:400;color:#0b1a2e}
</style></head><body>
<div class="ust"><span><b>Basın bülteni</b> · ${esc(new Date().toLocaleDateString("tr-TR", { month: "long", year: "numeric" }))}</span><span>berkaydogan.co/press</span></div>
<h1>Berkay Doğan<span style="color:#e5382c">.</span></h1>
<p class="unvan">Şair ve yazar · İstanbul</p>
<p class="imza">“Yazmak, varoluşun en sessiz itirafıdır.”</p>
<p class="lead">${esc(BIO_ORTA_TR)}</p>
<p class="k">Rakamlarla</p>
<div class="rak">${[...RAKAMLAR.slice(0, 3), { deger: "__SIMDI__", aciklama: "__SIMDI_ACK__" }]
  .map((r) => `<div><b>${esc(r.deger)}</b><span>${esc(r.aciklama)}</span></div>`).join("")}</div>
<div class="iki">
  <div>
    <p class="k">Basında</p>
    <ul>${BASIN.slice(0, 8).map((b) => `<li><b>${esc(b.yayin)}</b> · ${esc(BASIN_TUR[b.tur].tr)} · ${esc(tarihTR(b.tarihISO, b.sadeceAy))}</li>`).join("")}${BASIN.length + EKRAN.length > 8 ? `<li style="color:#4a6886">ve ${BASIN.length + EKRAN.length - 8} çıkış daha (TV dahil) — tam liste basın kitinde</li>` : ""}</ul>
    <p class="k">Söyleşi konuları</p>
    <ul>${KONULAR.slice(0, 4).map((k) => `<li>${esc(k)}</li>`).join("")}</ul>
  </div>
  <div>
    <p class="k">Kendi sözleriyle</p>
    ${ALINTI_GRUPLARI.flatMap((g) => g.cumleler.slice(0, 2)).map((a) => `<p class="al">“${esc(a)}”</p>`).join("")}
    <p class="kay" style="font-size:6.8pt;color:#4a6886">${ALINTI_GRUPLARI.map((g) => esc(g.kaynak.ad)).join(" · ")}</p>
    <p class="k">Kitaplar</p>
    <p>${esc(kitapSatiri)} — İskenderiye Yayınları</p>
    ${ytSatiri ? `<p class="k">İzle</p><p>${esc(ytSatiri)}</p>` : ""}
  </div>
</div>
<div class="alt"><div><b>İletişim</b><br>hello@berkaydogan.co</div><div style="text-align:right">Biyografiler, görseller, kitap künyeleri:<br><b>berkaydogan.co/press</b></div></div>
</body></html>`;

// nowby canlı sayısı (yoksa yerine dördüncü rakam)
let simdi: { deger: string; aciklama: string } = RAKAMLAR[3];
try {
  const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpb3V6aXpibHJrb2ptc3F2YmprIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY3ODExMTQsImV4cCI6MjEwMjM1NzExNH0.rAPFD8zjD_LdGf4hnZW_asnxUS705XCxTII-RqhmZDM";
  const r = await fetch("https://uiouzizblrkojmsqvbjk.supabase.co/rest/v1/ana_ozet?select=veri&id=eq.1", { headers: { apikey: ANON, Authorization: `Bearer ${ANON}` } });
  const v = (await r.json())?.[0]?.veri;
  if (v?.ay_toplam) {
    const gun = new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long" });
    simdi = { deger: Number(v.ay_toplam).toLocaleString("tr-TR"), aciklama: `şarkı bu ay Türkiye radyolarında çaldı — nowby sayımı (${gun} itibarıyla)` };
  }
} catch { /* çevrimdışı: dördüncü rakam kalır */ }
const sonHtml = html.replace("__SIMDI__", esc(simdi.deger)).replace("__SIMDI_ACK__", esc(simdi.aciklama));

// PDF: Chrome'un başsız modu (puppeteer gerekmez). Yazı tipi yüklensin diye sanal zaman payı.
const htmlYol = join(KOK, ".basin-kiti-tmp", "bulten.html");
writeFileSync(htmlYol, sonHtml);
const pdfYol = join(CIKTI, "berkay-dogan-basin-bulteni.pdf");
execFileSync("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", [
  "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=8000",
  `--print-to-pdf=${pdfYol}`, `file://${htmlYol}`,
], { stdio: "ignore" });
copyFileSync(pdfYol, join(GECICI, "berkay-dogan-basin-bulteni.pdf"));

/* 4) ZIP */
const zipYol = join(CIKTI, "berkay-dogan-basin-kiti.zip");
if (existsSync(zipYol)) rmSync(zipYol);
execFileSync("zip", ["-rqX", zipYol, "berkay-dogan-basin-kiti"], { cwd: dirname(GECICI) });
rmSync(join(KOK, ".basin-kiti-tmp"), { recursive: true, force: true });
console.log("tamam:", pdfYol, zipYol);
