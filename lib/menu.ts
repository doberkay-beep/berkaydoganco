import { ETKINLIKLER } from "@/lib/etkinlikler";
import { cevir } from "@/lib/dil/menu-ceviri";
import { tanitimBul, DILLER, HTML_LANG } from "@/lib/dil/tanitim";

/** Bir sayfanın öteki dildeki karşılığı; karşılığı yoksa öteki dilin ana sayfası. */
const ESLER: [tr: string, en: string][] = [
  ["/", "/en/"],
  ["/hereby/", "/en/hereby/"],
  ["/nowby/", "/en/nowby/"],
  ["/by/", "/en/by/"],
  ["/writtenby/sanatcilar/", "/en/writtenby/artists/"],
  ["/writtenby/", "/en/writtenby/"],
  ["/gidis/", "/en/departures/"],
  ["/studio/", "/en/studio/"],
  ["/yuruyus/galata-taksim/", "/en/walk/galata-taksim/"],
  ["/goruntu/", "/en/photographs/"],
  ["/frameby/", "/en/frameby/"],
  ["/hereby/kosullar/", "/en/hereby/terms/"],
  ["/hereby/gizlilik/", "/en/hereby/privacy/"],
  ["/frameby/kosullar/", "/en/frameby/terms/"],
  ["/frameby/gizlilik/", "/en/frameby/privacy/"],
  ["/studio/radyo/", "/en/studio/radio/"],
  ["/nowby/gizlilik/", "/en/nowby/privacy/"],
  ["/hereby/iz/", "/en/hereby/trace/"],
  ["/hereby/muze/", "/en/hereby/museum/"],
  ["/hereby/istanbul/", "/en/hereby/museum/"], // tek dilli sayfa; geri dönüş yukarıdaki satırdan müzeye
];
export function digerDil(yol: string): string {
  const y = yol.endsWith("/") ? yol : `${yol}/`;
  const en = y.startsWith("/en/");
  const es = ESLER.find(([t, e]) => (en ? e : t) === y);
  if (es) return en ? es[0] : es[1];
  return en ? "/" : "/en/";
}

/* Sitenin tek menü verisi (components/SiteMenu.tsx ve ana sayfanın site dizini okur).
   Yeni sayfa → buraya. Sunucu bileşenleri de çağırabilsin diye "use client" dışında. */

// Üçüncü alan: true = bir üstteki bağlantının alt sayfası, "ara" = grup içi ara başlık (bağlantı değil).
export type Baglanti = [href: string, ad: string, tur?: true | "ara"];
export type Grup = { baslik: string; ana?: boolean; linkler: Baglanti[] };

export function menuGruplari(lang: string): Grup[] {
  const gruplar = menuGruplariTrEn(lang === "tr" ? "tr" : "en");
  if (lang === "tr" || lang === "en") return gruplar;
  // Kendi tanıtım sayfası olan diller (/pt/, /es/, /fr/): menü o sayfanın bölümlerine gider; geri kalanı "İngilizce" satırında.
  const t = tanitimBul(lang);
  if (t) {
    const k = `/${t.dil}/#`;
    return [{
      baslik: cevir(lang, "Start here"),
      ana: true,
      linkler: [
        [`${k}${t.idler.livros}`, t.bolum.livros],
        [`${k}${t.idler.atelie}`, t.bolum.atelie],
        [`${k}${t.idler.museu}`, t.bolum.museu, true],
        [`${k}${t.idler.sobre}`, t.bolum.sobre],
        [`${k}${t.idler.contacto}`, t.bolum.contacto],
        ["/en/", t.dahaFazla, true],
      ],
    }];
  }
  // Öteki diller: İngilizce menü, etiketler o dile çevrilmiş (lib/dil/menu-ceviri).
  return gruplar.map((g) => ({ ...g, baslik: cevir(lang, g.baslik), linkler: g.linkler.map(([h, a, t]) => [h, cevir(lang, a), t] as Baglanti) }));
}

function menuGruplariTrEn(lang: "tr" | "en"): Grup[] {
  const tr = lang === "tr";
  return [
    {
      // Yön B (4 Ara 2026): üst menü beş başlık. Alt satırlar (↳) yalnız tam menüde görünür.
      baslik: tr ? "Başlangıç" : "Start here",
      ana: true,
      linkler: [
        [tr ? "/kitaplar/" : "/en/#books", tr ? "Kitaplar" : "Books"],
        ["/yazilar/", tr ? "Yazılar" : "Writing"],
        [tr ? "/by/" : "/en/by/", tr ? "Atölye (by.)" : "Studio (by.)"],
        [tr ? "/hakkimda/" : "/en/#about", tr ? "Hakkımda" : "About"],
        ...(tr ? [["/ogrenciler/", "Öğrenciler"] as Baglanti] : []),
        [tr ? "/press/" : "/en/#press-kit", tr ? "Basın odası" : "Press", true],
        ...(ETKINLIKLER.length > 0 ? [["/sahne/", tr ? "Sahne" : "On Stage", true] as Baglanti] : []),
        [tr ? "/#contact" : "/en/#contact", tr ? "İletişim" : "Contact"],
      ],
    },
    {
      baslik: tr ? "Okuma arşivi" : "Reading archive",
      linkler: [
        ["/notlar/", tr ? "Gece Notları" : "Night Notes"],
        ["/sozluk/", tr ? "Kavramlar Sözlüğü" : "Lexicon"],
        ["/takvim/", tr ? "Köz Takvimi" : "Ember Calendar"],
        ...(tr
          ? [["/mektup/", "Okur Mektupları"] as Baglanti, ["/gom/", "Sitene Göm", true] as Baglanti]
          : []),
      ],
    },
    {
      baslik: tr ? "Görüntü" : "Image",
      linkler: [
        ["/film/", tr ? "Tasfiye: film" : "Tasfiye: the film"],
        ["/video/", tr ? "İzle & Dinle" : "Watch & Listen"],
        ...(tr ? [["/tek-soz/", "Tek Söz"] as Baglanti] : []),
        ["/posterler/", tr ? "Posterler" : "Posters"],
        [tr ? "/goruntu/" : "/en/photographs/", tr ? "Görüntü ve Dize" : "Image and Line"] as Baglanti,
      ],
    },
    {
      baslik: tr ? "Uygulamalar" : "Apps",
      linkler: [
        [tr ? "/hereby/" : "/en/hereby/", "hereby."],
        [tr ? "/hereby/muze/" : "/en/hereby/museum/", tr ? "Açık Hava Edebiyat Müzesi" : "Open-Air Museum of Literature", true],
        [tr ? "/gidis/" : "/en/departures/", tr ? "Gidiş zinciri" : "Departure chain", true],
        [tr ? "/yuruyus/galata-taksim/" : "/en/walk/galata-taksim/", tr ? "Galata'dan Taksim'e" : "Galata to Taksim", true],
        [tr ? "/nowby/" : "/en/nowby/", "nowby."],
        [tr ? "/frameby/" : "/en/frameby/", "frameby."],
        [tr ? "/writtenby/" : "/en/writtenby/", "writtenby."],
        [tr ? "/writtenby/sanatcilar/" : "/en/writtenby/artists/", tr ? "Sanatçılar" : "Artists", true],
        [tr ? "/studio/" : "/en/studio/", tr ? "Birlikte çalışmak" : "Work together"],
      ],
    },
  ];
}

/** Üst çubuktaki beş başlık: ilk grubun alt satırları hariç. */
export function ustMenu(lang: string): [string, string][] {
  return menuGruplari(lang)[0].linkler.filter(([, , tur]) => !tur).map(([h, a]) => [h, a]);
}


/** Ana sayfa alt bilgisindeki kısa arşiv satırı: okuma arşivi + film, video ve posterler.
    Uygulamalar ve Öğrenciler için zaten sayfanın üstünde; tam liste menüde. */
const ARSIV = ["/notlar/", "/sozluk/", "/takvim/", "/mektup/", "/film/", "/video/", "/posterler/"];
export function arsivBaglantilari(lang: "tr" | "en"): Baglanti[] {
  const hepsi = menuGruplari(lang).flatMap((g) => g.linkler);
  return ARSIV.map((h) => hepsi.find(([href]) => href === h)).filter((b): b is Baglanti => !!b);
}

/** Sayfanın dili, yoldan (layout'taki ilk boyama betiği ile aynı tablo): /en/ İngilizce, /fr/ Fransızca,
    müze ortak sayfaları kendi dillerinde (Buenos Aires İspanyolca, Paris Fransızca, Dublin İngilizce, Lisboa Portekizce). */
const SABIT_DIL_YOLLARI: [string, string][] = [["/en/", "en"], ["/fr/", "fr"], ["/hereby/buenos-aires", "es"], ["/hereby/paris", "fr"], ["/hereby/dublin", "en"], ["/hereby/lisboa", "pt"]];
// Dil tanıtım sayfaları (/de/, /pt-br/ …) lib/dil/metinler'den; yeni dil buraya kendiliğinden girer.
export const DIL_YOLLARI: [string, string][] = [...SABIT_DIL_YOLLARI, ...Object.keys(DILLER).filter((k) => k !== "fr").map((k) => [`/${k}/`, HTML_LANG[k]] as [string, string])];
export function sayfaDili(yol: string): string {
  const y = yol === "/en" ? "/en/" : yol;
  return DIL_YOLLARI.find(([o]) => y.startsWith(o))?.[1] ?? "tr";
}
