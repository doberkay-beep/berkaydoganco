/* eslint-disable @next/next/no-img-element */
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
import "@/app/yazi-bodoni.css";
import { MobilMenu, Ok } from "@/components/modern/Parcalar";
import s from "@/components/modern/modern.module.css";
import { fotoSet } from "@/lib/fotoSet";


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

// Sitenin cümlesi (Berkay, 14 Ara 2026): Mürekkep ve Köz'den, lib/goruntu kare 0406 ile aynı doğrulanmış dize.
const ILKE = "Yazmak, varoluşun en sessiz itirafıdır.";

export default function AnaSayfa() {
  const [tasfiye, murekkep] = KITAPLAR;
  const yazilar = [...YAYINDA].sort((a, b) => b.dateISO.localeCompare(a.dateISO)).slice(0, 3);
  const sonBasin = [...BASIN].sort((a, b) => b.tarihISO.localeCompare(a.tarihISO))[0];
  const menu = ustMenu("tr");
  const [yolculuk, eserler] = t.about.paras[0].split("; sonra ");
  const buAy = yakinda();
  const k0 = gununKaresi(KARELER_GUN, OZEL);
  const k = k0.s === ILKE ? KARELER_GUN.find((g) => g.no === "0323")! : k0;
  // Kapanış: "Ben yine seni seçtim İstanbul." (MvK s. 115); açılışta o gün aynı kare varsa "Bir umut daha gökyüzünden kaydı…" (s. 28). Manşet sözü (ILKE) kapanışta tekrarlanmaz.
  const son = KARELER_GUN.find((g) => g.no === (k.no === "0323" ? "0334" : "0323"))!;

  return (
    <>
      <WebSiteSchema />
      <PersonSchema />
      <MurekkepBookSchema />
      <TasfiyeBookSchema />

      {/* gz-ana: layout'taki genel üst çubuğu gizler (gazete.css); bu sayfanın kendi satırı var. */}
      <div className={`${s.sayfa} ${s.tema} yazi-bodoni gz-ana`} id="top">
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
              <p className={s.ustYazi}>Şair, yazar</p>
              <p className={s.ilke}>{ILKE}</p>
              <p className={s.ilkeKaynak}>Mürekkep ve Köz</p>
              <div className={s.gunun}>
                <span className={s.gununEtiket}>Bugünün dizesi</span>
                <p className={s.gununDize}>“{k.s}”</p>
                <p className={s.kaynak}>{k.git ? <a href={`/git/${k.git}/`}>{k.kaynak}</a> : k.kaynak}</p>
              </div>
              {/* 14 Ara 2026 üçlü masa: iki kapı ilk ekranda, kaydırmadan (okur / gençler ve kurumlar) */}
              <div className={s.kapilarUst}>
                <Link href="/kitaplar/" className={s.kapiUst}>
                  <span className={s.kapiSoru}>Okur için</span>
                  <span className={s.kapiMetin}>Kitaplar, yazılar, film ve kavramlar sözlüğü.</span>
                  <span className={s.okDaire}><Ok /></span>
                </Link>
                <Link href="/ogrenciler/" className={s.kapiUst}>
                  <span className={s.kapiSoru}>Yazmaya başlamak isteyenler için</span>
                  <span className={s.kapiMetin}>Gençler için yazma çağrısı, ilk adımlar ve söyleşiler.</span>
                  <span className={s.okDaire}><Ok /></span>
                </Link>
              </div>
              {/* 21 Ara 2026: müze açılışıyla ilk ekranda tek satır */}
              <Link href="/hereby/muze/" className={s.muzeSatir}>
                <span className={s.muzeNokta} aria-hidden />
                <span><strong>Açık Hava Edebiyat Müzesi</strong> · Duvarı olmayan bir müze</span>
                <Ok />
              </Link>
              {/* 1 Oca 2027: yılın ana işi ilk ekranda */}
              <Link href="/writtenby/" className={s.davetSatir}>
                <span><strong>Dünya 2027</strong> · Her gün bir soru, yıl bitince bir kitap</span>
                <Ok />
              </Link>
              <Link href="/ogrenciler/#soylesi" className={s.davetSatir}>
                <span><strong>Öğretmenler ve kulüpler</strong> · Okulunuza söyleşiye davet edin</span>
                <Ok />
              </Link>
            </div>
            <figure className={s.foto}>
              <img src={`/goruntu/${k.no}.jpg`} srcSet={fotoSet(`/goruntu/${k.no}.jpg`, k.w)} sizes="(max-width: 900px) 100vw, 640px" alt="Berkay Doğan'ın fotoğrafı" width={k.w} height={k.h} fetchPriority="high" />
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
          <section className={s.bolum} aria-labelledby="yazar-baslik">
            <div className={s.baslikSatir}>
              <h2 id="yazar-baslik">Yazar</h2>
              <Link href="/hakkimda/" className={s.bagla}>Hakkımda <Ok /></Link>
            </div>
            <div className={s.yazar}>
              <div>
                {/* Sekiz yıllık yolculuk baskın, bir yılın sayısı ikincil (metin aynen lib/site.ts'ten) */}
                <p className={s.giris}>{yolculuk};<span className={s.girisSonra}>sonra {eserler}</span></p>
                <p className={s.govde}>{t.about.paras[1]}</p>
                <div className={s.dugmeler}>
                  <Link href="/ogrenciler/" className={s.dugmeKoyu}>Öğrenciler için</Link>
                  <Link href="/hakkimda/" className={s.bagla}>Hakkımda <Ok /></Link>
                </div>
              </div>
              <img className={s.portre} src="/images/portre-dikey-600.jpg" srcSet="/images/portre-dikey-600.jpg 600w, /images/portre-dikey.jpg 827w" sizes="(max-width: 900px) 80vw, 420px" alt="Berkay Doğan portresi" width={600} height={750} loading="lazy" />
            </div>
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
                      <Link href={`/kitaplar/${b.slug}/`} className={s.dugmeKoyu}>Kitap sayfası<span className="sr-only">: {b.ad}</span></Link>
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
                  <Link href="/goruntu/" aria-label={`Görüntü ve dize sayfası: “${g.s}”`}><img src={`/goruntu/${g.no}.jpg`} srcSet={fotoSet(`/goruntu/${g.no}.jpg`, g.w)} sizes="(max-width: 900px) 100vw, 420px" alt="" width={g.w} height={g.h} loading="lazy" /></Link>
                  <figcaption>“{g.s}”<span>{g.kaynak}</span></figcaption>
                </figure>
              ))}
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

          <section className={s.bolum} aria-labelledby="gundem-baslik">
            <div className={s.baslikSatir}>
              <h2 id="gundem-baslik">Gündem</h2>
              <Link href="/sahne/" className={s.bagla}>Bütün etkinlikler <Ok /></Link>
            </div>
            {buAy.length > 0 && (
              <>
                <h3 className={s.altBaslik}>Yakında</h3>
                <ul className={`${s.yazilar} ${s.ajanda}`}>
                  {buAy.map((e) => {
                    const ic = <><time dateTime={e.tarihISO}>{tarih(e.tarihISO.slice(0, 10))}</time><span>{e.baslik}</span><small>{e.tur ? `${TUR_ADI[e.tur]}, ` : ""}{e.mekan}, {e.sehir}</small></>;
                    return <li key={e.tarihISO + e.baslik}>{e.link ? <a href={e.link}>{ic}</a> : <Link href="/sahne/">{ic}</Link>}</li>;
                  })}
                </ul>
              </>
            )}
            <h3 className={s.altBaslik}>Basında <Link href="/press/" className={s.altBagla}>Basın odası <Ok /></Link></h3>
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
            <a href={`mailto:${EMAIL}`} className={s.dugmeAna}>Bana yaz <span className={s.okDaire}><Ok /></span></a>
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
