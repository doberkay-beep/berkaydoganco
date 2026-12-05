/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { WebSiteSchema, PersonSchema, MurekkepBookSchema, TasfiyeBookSchema } from "@/components/Schema";
import { KITAPLAR } from "@/lib/kitaplar";
import { site, EMAIL, YOUTUBE_URL, INSTAGRAM_URL, SUBSTACK_URL } from "@/lib/site";
import { BASIN } from "@/lib/basinda";
import { YAYINDA } from "@/lib/yazilar";
import { ustMenu } from "@/lib/menu";
import { KARELER, OZEL_GUNLER } from "@/lib/goruntu";
import { TemaDugmesi } from "@/components/TemaDugmesi";
import { MenuDugmesi } from "@/components/anasayfa/MenuDugmesi";
import { SON_HABER } from "@/lib/haber";
import { ayrilmis, TUR_ADI } from "@/lib/etkinlikler";
import { GununKaresi } from "@/components/anasayfa/GununKaresi";
import { gununKaresi, type GunKaresi } from "@/lib/gununKaresi";
import { Bodoni_Moda } from "next/font/google";
import s from "@/components/anasayfa/ilkSayfa.module.css";

// hreflang çifti: Türkçe ana sayfa ↔ İngilizce sayfa (/en/).
// alternates sığ birleşir — layout'taki RSS bağlantısı burada yeniden verilir.
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { tr: "/", en: "/en/", "x-default": "/" },
    types: { "application/rss+xml": [{ url: "/feed.xml", title: "Berkay Doğan — Yazılar" }] },
  },
};

/* "İlk sayfa" (taslak, 24 Kas): bir kitabın iç kapağı gibi. Önce bir dize, sonra ad, sonra kitaplar.
   Bütün metinler sitenin mevcut kaynaklarından: lib/sozler (yayımlanmış, doğrulanmış dizeler),
   lib/kitaplar, lib/site (Hakkımda), lib/yazilar, lib/basinda. Yeni metin yazılmaz. */

// "Yakında" listesi tarihe bağlı: sayfa günde bir yenilensin, geçen etkinlik kendiliğinden düşsün.
export const revalidate = 86400;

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

export default function Page() {
  const [tasfiye, murekkep] = KITAPLAR;
  const yazilar = [...YAYINDA].sort((a, b) => b.dateISO.localeCompare(a.dateISO)).slice(0, 3);
  const sonBasin = [...BASIN].sort((a, b) => b.tarihISO.localeCompare(a.tarihISO))[0];
  const menu = ustMenu("tr");
  const buAy = yakinda();

  return (
    <>
      <WebSiteSchema />
      <PersonSchema />
      <MurekkepBookSchema />
      <TasfiyeBookSchema />

      {/* gz-ana: layout'taki genel üst çubuğu gizler (gazete.css); bu sayfanın kendi satırı var. */}
      <div className={`${s.sayfa} ${bodoni.variable} gz-ana`} id="top">
        <header className={s.ust}>
          <Link href="/" className={s.marka}>Berkay Doğan</Link>
          <nav className={s.menu} aria-label="Ana menü">
            {menu.map(([href, ad]) => <a key={href} href={href}>{ad}</a>)}
          </nav>
          <span className={s.sag}>
            <b>Türkçe</b>
            <a href="/en/" lang="en" hrefLang="en">English</a>
            <TemaDugmesi lang="tr" className="tema-dugme" />
            <MenuDugmesi lang="tr" className={s.menuAc} />
          </span>
        </header>
        {SON_HABER && (
          <p className={s.haber}>
            <span>{tarih(SON_HABER.tarihISO)}</span>
            {SON_HABER.url ? <a href={SON_HABER.url}>{SON_HABER.metin}</a> : SON_HABER.metin}
          </p>
        )}

        <h1 className="sr-only">Berkay Doğan: şair, yazar, uygulama geliştiricisi</h1>
        <section className={s.acilis} aria-label="Günün fotoğrafı ve dizesi">
          <GununKaresi
            kareler={KARELER_GUN}
            ilk={gununKaresi(KARELER_GUN, OZEL)}
            ozel={OZEL}
            imza={<p className={s.imza}><b>Berkay Doğan<span className={s.nokta} aria-hidden /></b>Şair, yazar, uygulama geliştiricisi. İstanbul.</p>}
          />
        </section>

        {/* Yön B: üç kapı. Alt satırlar yalnız mevcut adlardan (kitap, bölüm ve uygulama adları). */}
        <nav className={s.kapilar} aria-label="Siteye üç kapı">
          <Link href="/kitaplar/" className={s.kapi}>
            <span className={s.kapiOk} aria-hidden>→</span>
            <span><span className={s.kapiAd}>Kitaplar</span>
              <span className={s.kapiAlt} style={{ display: "block" }}>{tasfiye.ad} · {murekkep.ad}</span></span>
          </Link>
          <Link href="/yazilar/" className={s.kapi}>
            <span className={s.kapiOk} aria-hidden>→</span>
            <span><span className={s.kapiAd}>Yazılar</span>
              <span className={s.kapiAlt} style={{ display: "block" }}>Gece Notları · Kavramlar Sözlüğü · Köz Takvimi</span></span>
          </Link>
          <Link href="/by/" className={`${s.kapi} ${s.kapiGece}`} aria-label="by. — uygulamalar: hereby., nowby., frameby., writtenby.">
            <span className={s.kapiNo}>Uygulamalar</span><span className={s.kapiOk} aria-hidden>→</span>
            <span><span className={s.kapiAd}>by<span className={s.kapiNabiz} aria-hidden /></span>
              <span className={s.kapiAlt} style={{ display: "block" }}>hereby. · nowby. · frameby. · writtenby.</span></span>
          </Link>
        </nav>

        <main>
          <section className={s.bolum} aria-labelledby="kitaplar-baslik">
            <h2 id="kitaplar-baslik" className={s.etiket}>Kitaplar</h2>
            <div className={s.kitaplar}>
              {[tasfiye, murekkep].map((k) => {
                const a = k.slug === tasfiye.slug ? k.alintilar[2] : null;
                return (
                  <article key={k.slug} className={s.kitap}>
                    <Link href={`/kitaplar/${k.slug}/`}>
                      <img src={k.kapak} srcSet={`${k.kapak400} 400w, ${k.kapak} ${k.kapakW}w`} sizes="(max-width: 860px) 240px, 340px" alt={`${k.ad} kapağı`} loading="lazy" />
                    </Link>
                    <h3><Link href={`/kitaplar/${k.slug}/`}>{k.ad}</Link></h3>
                    <p className={s.tur}>{k.tur} · {k.altBaslik} · İskenderiye Yayınları, {k.cikis}</p>
                    <p className={s.alinti}>“{a ? a.text : t.books.murekkep.excerpt}”</p>
                    <p className={s.baglar}>
                      <Link href={`/kitaplar/${k.slug}/`}>Kitap sayfası</Link>
                      <a href={k.slug === tasfiye.slug ? "/git/trendyol/" : "/git/mvk-trendyol/"} {...dis}>Satın al ↗</a>
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className={s.bolum} aria-labelledby="goruntu-baslik">
            <h2 id="goruntu-baslik" className={s.etiket}>Görüntü ve dize</h2>
            <div className={s.serit}>
              {SERIT.map((k) => (
                <figure key={k.no}>
                  <Link href="/goruntu/"><img src={`/goruntu/${k.no}.jpg`} alt="Berkay Doğan'ın fotoğrafı" width={k.w} height={k.h} loading="lazy" /></Link>
                  <figcaption>“{k.s}”<span>{k.kaynak}</span></figcaption>
                </figure>
              ))}
            </div>
            <p className={s.tumu}><Link href="/goruntu/">Bütün fotoğraflar</Link></p>
          </section>

          <section className={s.bolum} aria-labelledby="yazar-baslik">
            <h2 id="yazar-baslik" className={s.etiket}>Yazar</h2>
            <div className={s.yazar}>
              <div>
                <p className={s.giris}>{t.about.paras[0]}</p>
                <p>{t.about.paras[1]}</p>
                <p className={s.baglar}><Link href="/hakkimda/">Hakkımda</Link><Link href="/ogrenciler/">Öğrenciler için</Link></p>
              </div>
              <img src="/images/portre-dikey-600.jpg" srcSet="/images/portre-dikey-600.jpg 600w, /images/portre-dikey.jpg 827w" sizes="(max-width: 860px) 260px, 400px" alt="Berkay Doğan portresi" width={600} height={750} loading="lazy" />
            </div>
          </section>

          <section className={s.bolum} aria-labelledby="yazilar-baslik">
            <h2 id="yazilar-baslik" className={s.etiket}>Yazılar</h2>
            <ul className={s.liste}>
              {yazilar.map((y) => (
                <li key={y.slug}>
                  <Link href={`/yazilar/${y.slug}/`}>{y.title}</Link>
                  <time dateTime={y.dateISO}>{tarih(y.dateISO)}</time>
                </li>
              ))}
            </ul>
            <p className={s.tumu}><Link href="/yazilar/">Bütün yazılar</Link></p>
          </section>

          {buAy.length > 0 && (
            <section className={s.bolum} aria-labelledby="ajanda-baslik">
              <h2 id="ajanda-baslik" className={s.etiket}>Yakında</h2>
              <ul className={`${s.liste} ${s.ajanda}`}>
                {buAy.map((e) => (
                  <li key={e.tarihISO + e.baslik}>
                    <time dateTime={e.tarihISO}>{tarih(e.tarihISO.slice(0, 10))}</time>
                    {e.link ? <a href={e.link}>{e.baslik}</a> : <Link href="/sahne/">{e.baslik}</Link>}
                    <span className={s.yer}>{e.tur ? `${TUR_ADI[e.tur]} · ` : ""}{e.mekan}, {e.sehir}</span>
                  </li>
                ))}
              </ul>
              <p className={s.tumu}><Link href="/sahne/">Bütün etkinlikler</Link></p>
            </section>
          )}

          <section className={s.bolum} aria-label="Basın ve atölye">
            <div className={`${s.satirlar} ${s.ikili}`}>
              <p>
                <b>Basında</b>
                <a href={sonBasin.url} {...(sonBasin.url.startsWith("http") ? dis : {})}>{sonBasin.yayin}: {sonBasin.baslik.tr}</a>
                {" · "}<Link href="/press/">Basın odası</Link>
              </p>
              {/* Cümleler Hakkımda metninden (lib/site about.paras[4]) ve frameby. sayfasından. */}
              <div className={s.atolye}>
                <b>by. atölyesi</b>
                <p><Link href="/hereby/">hereby.</Link> Bir yerde aklından geçen satırı oraya bırakmanı sağlıyor; o satırı yalnızca oraya gelen okuyabiliyor.</p>
                <p><Link href="/nowby/">nowby.</Link> Yayınlarının paylaşılmasına izin veren radyolarda o an çalan şarkıları tek ekranda gösteriyor.</p>
                <p><Link href="/frameby/">frameby.</Link> Bir şehrin karesi, o anın radyosu: İstanbul'dan gerçek yerler, gerçek saatler; arkada bir radyo canlı çalar.</p>
              </div>
            </div>
          </section>
        </main>

        <footer className={s.alt} id="contact">
          <a className={s.posta} href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <span>
            <a href={INSTAGRAM_URL} {...dis}>Instagram</a>
            <a href={YOUTUBE_URL} {...dis}>YouTube</a>
            <a href={SUBSTACK_URL} {...dis}>Substack</a>
            <a href="/en/" lang="en" hrefLang="en">English</a>
            <span>© 2026 · İstanbul</span>
          </span>
        </footer>
      </div>
    </>
  );
}
