/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { WebSiteSchema, PersonSchema, MurekkepBookSchema, TasfiyeBookSchema } from "@/components/Schema";
import { KITAPLAR } from "@/lib/kitaplar";
import { site, EMAIL, YOUTUBE_URL, INSTAGRAM_URL, SUBSTACK_URL, X_URL } from "@/lib/site";
import { BASIN } from "@/lib/basinda";
import { YAYINDA } from "@/lib/yazilar";
import { ustMenu } from "@/lib/menu";
import { KARELER, OZEL_GUNLER } from "@/lib/goruntu";
import { TemaDugmesi } from "@/components/TemaDugmesi";
import { SON_HABER } from "@/lib/haber";
import { ayrilmis, TUR_ADI } from "@/lib/etkinlikler";
import { gununKaresi, type GunKaresi } from "@/lib/gununKaresi";
import { Bodoni_Moda } from "next/font/google";
import { MobilMenu, Ok } from "@/components/modern/Parcalar";
import s from "@/components/modern/modern.module.css";

// hreflang çifti: Türkçe ana sayfa ↔ İngilizce sayfa (/en/).
// alternates sığ birleşir — layout'taki RSS bağlantısı burada yeniden verilir.
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { tr: "/", en: "/en/", "x-default": "/" },
    types: { "application/rss+xml": [{ url: "/feed.xml", title: "Berkay Doğan — Yazılar" }] },
  },
};

/* Ana sayfa, 5 Ara 2026 "Boğaz" tasarımı (impeccable ile): açılış ve kapanış gradyanlı bir gök (aydınlık temada sabah,
   karanlıkta alacakaranlık), arası ince çizgili sade bir yaprak. Önce günün dizesi, sonra kitaplar.
   Bütün metinler sitenin mevcut kaynaklarından: lib/sozler (yayımlanmış, doğrulanmış dizeler),
   lib/kitaplar, lib/site (Hakkımda), lib/yazilar, lib/basinda. Yeni metin yazılmaz. */

// "Yakında" listesi tarihe bağlı: sayfa günde bir yenilensin, geçen etkinlik kendiliğinden düşsün.
// Günün dizesi sunucuda seçilir (İstanbul saati); saatte bir yenilenir ki gün dönünce en geç bir saatte değişsin.
export const revalidate = 3600;

const t = site.tr;
const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
function tarih(iso: string, sadeceAy = false) {
  const [y, m, d] = iso.split("-").map(Number);
  return sadeceAy || !d ? `${AY[m - 1]} ${y}` : `${d} ${AY[m - 1]} ${y}`;
}
const dis = { target: "_blank", rel: "noopener noreferrer" } as const;
const KITAP_ADI = { mvk: "Mürekkep ve Köz", tas: "Tasfiye" } as const;

// Açılış: Berkay'ın kendi fotoğrafları ve yanlarındaki doğrulanmış dizeler (lib/goruntu).
const kaynak = (k: (typeof KARELER)[number]) => `${KITAP_ADI[k.k]}${k.p ? `, s. ${k.p}` : ""}`;
const KARELER_GUN: GunKaresi[] = KARELER.map((k) => ({ no: k.no, w: k.w, h: k.h, s: k.s, kaynak: kaynak(k) }));
// Özel günlerde ("AA-GG") dönen sıra yerine sabit kare; kaynak satırı kitaba bağlanır.
const OZEL: Record<string, GunKaresi> = Object.fromEntries(
  OZEL_GUNLER.map((o) => [o.gun, { ...KARELER_GUN.find((k) => k.no === o.no)!, git: o.git }]),
);

// by. kapısındaki "by" için: Bodoni 72 yalnız Mac'te var; her cihazda aynı görünsün diye web yazı tipi.
const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: "400", variable: "--font-bodoni", display: "swap", preload: false });

// Şerit: açılıştakinden farklı, kısa dizeli üç kare (sabit; sayfa her gün aynı üçlüyü göstermesin diye açılış döner).
const SERIT = KARELER_GUN.filter((k) => ["0219", "0734", "0254"].includes(k.no));

// "Yakında": önümüzdeki 45 gün (lib/etkinlikler; yalnız teyitli kayıtlar). Boşsa bölüm görünmez.
function yakinda() {
  const sinir = Date.now() + 45 * 86400000;
  return ayrilmis().gelecek.filter((e) => new Date(e.tarihISO).getTime() <= sinir).slice(0, 4);
}

const UYGULAMALAR = [
  { ad: "hereby", href: "/hereby/", metin: "Bir yerde aklından geçen satırı oraya bırakmanı sağlıyor; o satırı yalnızca oraya gelen okuyabiliyor." },
  { ad: "nowby", href: "/nowby/", metin: "Yayınlarının paylaşılmasına izin veren radyolarda o an çalan şarkıları tek ekranda gösteriyor." },
  { ad: "frameby", href: "/frameby/", metin: "Bir şehrin karesi, o anın radyosu: İstanbul'dan gerçek yerler, gerçek saatler; arkada bir radyo canlı çalar." },
];

export default function Page() {
  const [tasfiye, murekkep] = KITAPLAR;
  const yazilar = [...YAYINDA].sort((a, b) => b.dateISO.localeCompare(a.dateISO)).slice(0, 3);
  const sonBasin = [...BASIN].sort((a, b) => b.tarihISO.localeCompare(a.tarihISO))[0];
  const menu = ustMenu("tr");
  const buAy = yakinda();
  const k = gununKaresi(KARELER_GUN, OZEL);
  // Kapanış: "Ben yine seni seçtim İstanbul." (MvK s. 115); açılışta o gün aynı kare varsa "Yazmak, varoluşun en sessiz itirafıdır."
  const son = KARELER_GUN.find((g) => g.no === (k.no === "0323" ? "0406" : "0323"))!;

  return (
    <>
      <WebSiteSchema />
      <PersonSchema />
      <MurekkepBookSchema />
      <TasfiyeBookSchema />

      {/* gz-ana: layout'taki genel üst çubuğu gizler (gazete.css); bu sayfanın kendi satırı var. */}
      <div className={`${s.sayfa} ${s.tema} ${bodoni.variable} gz-ana`} id="top">
        <section className={`${s.ufuk} ${s.acilis}`} aria-label="Günün fotoğrafı ve dizesi">
          <div className={s.isik} aria-hidden />
          <div className={s.gren} aria-hidden />
          <header className={s.ust}>
            <Link href="/" className={s.marka}>Berkay Doğan<span className={s.nokta} aria-hidden /></Link>
            <nav className={s.menu} aria-label="Ana menü">{menu.map(([href, ad]) => <a key={href} href={href}>{ad}</a>)}</nav>
            <span className={s.sagUst}>
              <a href="/en/" lang="en" hrefLang="en">English</a>
              <TemaDugmesi lang="tr" className={s.temaDugme} />
              <MobilMenu menu={menu} lang="tr" />
            </span>
          </header>

          <h1 className="sr-only">Berkay Doğan: şair, yazar, uygulama geliştiricisi</h1>
          <div className={s.kahraman}>
            <div>
              <p className={s.dize}>{k.s}</p>
              <p className={s.kaynak}>{k.git ? <a href={`/git/${k.git}/`}>{k.kaynak}</a> : k.kaynak}</p>
              <div className={s.dugmeler}>
                <Link href="/kitaplar/" className={s.dugmeAna}>Kitaplar <span className={s.okDaire}><Ok /></span></Link>
                <Link href="/by/" className={s.dugmeIkinci}>Uygulamalar</Link>
              </div>
            </div>
            <figure className={s.foto}>
              <img src={`/goruntu/${k.no}.jpg`} alt="Berkay Doğan'ın fotoğrafı" width={k.w} height={k.h} fetchPriority="high" />
              <figcaption>Fotoğraf: Berkay Doğan</figcaption>
            </figure>
          </div>
          <div className={s.kimlik}>
            <span>Berkay Doğan, şair, yazar, uygulama geliştiricisi. İstanbul.</span>
            {SON_HABER && (
              <span className={s.haber}><i aria-hidden />{SON_HABER.url ? <a href={SON_HABER.url}>{SON_HABER.metin}</a> : SON_HABER.metin}</span>
            )}
          </div>
        </section>

        <main className={s.yaprak}>
          {/* 13 Ara 2026: iki kapı — kime ne sunulduğu ilk ekranda belli olsun (Gemini incelemesi, Berkay onayı) */}
          <section className={s.bolum} aria-label="Kimin için">
            <div className={s.kapilar}>
              <Link href="/ogrenciler/" className={s.kapi}>
                <span className={s.kapiSoru}>Öğrenci ya da öğretmen misin?</span>
                <span className={s.kapiMetin}>Ödevin için röportaj, okulun için söyleşi, derste tartışmak için kitaplardan cümleler ve bir yazma çağrısı.</span>
                <span className={s.okDaire}><Ok /></span>
              </Link>
              <Link href="/press/" className={s.kapi}>
                <span className={s.kapiSoru}>Basından ya da bir kurumdan mısın?</span>
                <span className={s.kapiMetin}>Basın kiti, fotoğraflar ve söyleşi konuları; müzeler, radyolar ve okullarla birlikte yapılan işler.</span>
                <span className={s.okDaire}><Ok /></span>
              </Link>
            </div>
          </section>

          <section className={s.bolum} aria-labelledby="kitaplar-baslik">
            <div className={s.baslikSatir}>
              <h2 id="kitaplar-baslik">Kitaplar</h2>
              <Link href="/kitaplar/" className={s.bagla}>Bütün kitaplar <Ok /></Link>
            </div>
            <div className={s.kitaplar}>
              {[tasfiye, murekkep].map((b, i) => {
                const a = b.slug === tasfiye.slug ? b.alintilar[2] : null;
                return (
                  <article key={b.slug} className={s.kitap}>
                    <Link href={`/kitaplar/${b.slug}/`} className={`${s.kaide} ${i ? s.kaide2 : ""}`} aria-label={`${b.ad} kitap sayfası`}>
                      <img src={b.kapak} srcSet={`${b.kapak400} 400w, ${b.kapak} ${b.kapakW}w`} sizes="(max-width: 900px) 70vw, 420px" alt={`${b.ad} kapağı`} loading="lazy" />
                    </Link>
                    <h3><Link href={`/kitaplar/${b.slug}/`}>{b.ad}</Link></h3>
                    <p className={s.meta}>{b.tur}, {b.altBaslik}. İskenderiye Yayınları, {b.cikis}.</p>
                    <p className={s.alinti}>“{a ? a.text : t.books.murekkep.excerpt}”</p>
                    <div className={s.dugmeler}>
                      <Link href={`/kitaplar/${b.slug}/`} className={s.dugmeKoyu}>Kitap sayfası</Link>
                      <a href={b.slug === tasfiye.slug ? "/git/trendyol/" : "/git/mvk-trendyol/"} {...dis} className={s.bagla}>Trendyol’da satın al <Ok dis /></a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className={s.bolum} aria-labelledby="goruntu-baslik">
            <div className={s.baslikSatir}>
              <h2 id="goruntu-baslik">Görüntü ve dize</h2>
              <Link href="/goruntu/" className={s.bagla}>Bütün fotoğraflar <Ok /></Link>
            </div>
            <div className={s.serit3}>
              {SERIT.map((g) => (
                <figure key={g.no}>
                  <Link href="/goruntu/"><img src={`/goruntu/${g.no}.jpg`} alt="Berkay Doğan'ın fotoğrafı" width={g.w} height={g.h} loading="lazy" /></Link>
                  <figcaption>“{g.s}”<span>{g.kaynak}</span></figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className={s.bolum} aria-labelledby="yazar-baslik">
            <div className={s.baslikSatir}>
              <h2 id="yazar-baslik">Yazar</h2>
              <Link href="/hakkimda/" className={s.bagla}>Hakkımda <Ok /></Link>
            </div>
            <div className={s.yazar}>
              <div>
                <p className={s.giris}>{t.about.paras[0]}</p>
                <p className={s.govde}>{t.about.paras[1]}</p>
                <div className={s.dugmeler}>
                  <Link href="/ogrenciler/" className={s.dugmeKoyu}>Öğrenciler için</Link>
                  <Link href="/hakkimda/" className={s.bagla}>Hakkımda <Ok /></Link>
                </div>
              </div>
              <img className={s.portre} src="/images/portre-dikey-600.jpg" srcSet="/images/portre-dikey-600.jpg 600w, /images/portre-dikey.jpg 827w" sizes="(max-width: 900px) 80vw, 420px" alt="Berkay Doğan portresi" width={600} height={750} loading="lazy" />
            </div>
          </section>

          <section className={s.bolum} aria-labelledby="by-baslik">
            <div className={s.baslikSatir}>
              <h2 id="by-baslik">by. atölyesi</h2>
              <Link href="/by/" className={s.bagla}>Bütün uygulamalar <Ok /></Link>
            </div>
            <ul className={s.uygulamalar}>
              {UYGULAMALAR.map((u, i) => (
                <li key={u.ad}>
                  <Link href={u.href} className={s.uygulama}>
                    <span className={`${s.serit} ${s["serit" + i]}`} aria-hidden />
                    <span className={s.uygAd}>{u.ad}<span className={s.nokta} aria-hidden /></span>
                    <span className={s.uygMetin}>{u.metin}</span>
                    <span className={s.okDaire}><Ok /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className={s.bolum} aria-labelledby="yazilar-baslik">
            <div className={s.baslikSatir}>
              <h2 id="yazilar-baslik">Yazılar</h2>
              <Link href="/yazilar/" className={s.bagla}>Bütün yazılar <Ok /></Link>
            </div>
            <ul className={s.yazilar}>
              {yazilar.map((y) => (
                <li key={y.slug}>
                  <Link href={`/yazilar/${y.slug}/`}>
                    <time dateTime={y.dateISO}>{tarih(y.dateISO)}</time>
                    <span>{y.title}</span>
                    <Ok />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {buAy.length > 0 && (
            <section className={s.bolum} aria-labelledby="ajanda-baslik">
              <div className={s.baslikSatir}>
                <h2 id="ajanda-baslik">Yakında</h2>
                <Link href="/sahne/" className={s.bagla}>Bütün etkinlikler <Ok /></Link>
              </div>
              <ul className={`${s.yazilar} ${s.ajanda}`}>
                {buAy.map((e) => {
                  const ic = <><time dateTime={e.tarihISO}>{tarih(e.tarihISO.slice(0, 10))}</time><span>{e.baslik}</span><small>{e.tur ? `${TUR_ADI[e.tur]}, ` : ""}{e.mekan}, {e.sehir}</small></>;
                  return <li key={e.tarihISO + e.baslik}>{e.link ? <a href={e.link}>{ic}</a> : <Link href="/sahne/">{ic}</Link>}</li>;
                })}
              </ul>
            </section>
          )}

          <section className={s.bolum} aria-labelledby="basin-baslik">
            <div className={s.baslikSatir}>
              <h2 id="basin-baslik">Basında</h2>
              <Link href="/press/" className={s.bagla}>Basın odası <Ok /></Link>
            </div>
            <ul className={s.yazilar}>
              <li>
                <a href={sonBasin.url} {...(sonBasin.url.startsWith("http") ? dis : {})}>
                  <time dateTime={sonBasin.tarihISO}>{sonBasin.yayin}</time>
                  <span>{sonBasin.baslik.tr}</span>
                  <Ok dis={sonBasin.url.startsWith("http")} />
                </a>
              </li>
            </ul>
          </section>
        </main>

        <footer className={`${s.ufuk} ${s.son}`} id="contact">
          <div className={s.gren} aria-hidden />
          <p className={s.sonDize}>{son.s}</p>
          <p className={s.kaynak}>{son.kaynak}</p>
          <div className={s.dugmeler}>
            <a href={`mailto:${EMAIL}`} className={s.dugmeAna}>Yaz <span className={s.okDaire}><Ok /></span></a>
            <a href="/en/" lang="en" hrefLang="en" className={s.dugmeIkinci}>English</a>
          </div>
          <div className={s.sonAlt}>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span>
              <a href={INSTAGRAM_URL} {...dis}>Instagram</a>
              <a href={YOUTUBE_URL} {...dis}>YouTube</a>
              <a href={SUBSTACK_URL} {...dis}>Substack</a>
              <a href={X_URL} {...dis}>X</a>
              <span>© 2026 · İstanbul</span>
            </span>
          </div>
        </footer>
      </div>
    </>
  );
}
