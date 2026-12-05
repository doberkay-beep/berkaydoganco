/* eslint-disable @next/next/no-img-element */
/* Modern ana sayfa taslakları, 2. tur (5 Ara 2026). Dünya: Boğaz'da alacakaranlık / sabah.
   Gradyan bir yüzeydir (gök ve su), harfte, camda ya da kartta değil; üstünde ince film greni.
   a = koyu (alacakaranlık), b = açık (sabah). Metinler yalnız mevcut kaynaklardan. */
import Link from "next/link";
import { KITAPLAR } from "@/lib/kitaplar";
import { YAYINDA } from "@/lib/yazilar";
import { KARELER, OZEL_GUNLER } from "@/lib/goruntu";
import { ustMenu } from "@/lib/menu";
import { gununKaresi, type GunKaresi } from "@/lib/gununKaresi";
import { Bodoni_Moda } from "next/font/google";
import s from "./modern.module.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: "400", variable: "--font-bodoni", display: "swap", preload: false });

const KITAP_ADI = { mvk: "Mürekkep ve Köz", tas: "Tasfiye" } as const;
const GUN: GunKaresi[] = KARELER.map((k) => ({ no: k.no, w: k.w, h: k.h, s: k.s, kaynak: `${KITAP_ADI[k.k]}${k.p ? `, s. ${k.p}` : ""}` }));
const OZEL: Record<string, GunKaresi> = Object.fromEntries(OZEL_GUNLER.map((o) => [o.gun, { ...GUN.find((k) => k.no === o.no)!, git: o.git }]));
const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const tarih = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return `${d} ${AY[m - 1]} ${y}`; };
const dis = { target: "_blank", rel: "noopener noreferrer" } as const;

const UYGULAMALAR = [
  { ad: "hereby", href: "/hereby/", metin: "Bir yerde aklından geçen satırı oraya bırakmanı sağlıyor; o satırı yalnızca oraya gelen okuyabiliyor." },
  { ad: "nowby", href: "/nowby/", metin: "Yayınlarının paylaşılmasına izin veren radyolarda o an çalan şarkıları tek ekranda gösteriyor." },
  { ad: "frameby", href: "/frameby/", metin: "Bir şehrin karesi, o anın radyosu: İstanbul'dan gerçek yerler, gerçek saatler; arkada bir radyo canlı çalar." },
];

function Ok({ dis: disari = false }: { dis?: boolean }) {
  return (
    <svg className={s.okSvg} viewBox="0 0 16 16" aria-hidden width="16" height="16">
      {disari
        ? <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

export function ModernAna({ yon }: { yon: "a" | "b" }) {
  const k = gununKaresi(GUN, OZEL);
  const [tasfiye, murekkep] = KITAPLAR;
  const yazilar = [...YAYINDA].sort((a, b) => b.dateISO.localeCompare(a.dateISO)).slice(0, 3);
  const menu = ustMenu("tr");
  const son = GUN.find((g) => g.no === "0219")!;

  return (
    <div className={`${s.sayfa} ${bodoni.variable} ${yon === "a" ? s.gece : s.sabah} gz-ana`}>
      <section className={`${s.ufuk} ${s.acilis}`}>
        <div className={s.isik} aria-hidden />
        <div className={s.gren} aria-hidden />
        <header className={s.ust}>
          <Link href="/" className={s.marka}>Berkay Doğan<span className={s.nokta} aria-hidden /></Link>
          <nav className={s.menu} aria-label="Ana menü">{menu.map(([href, ad]) => <a key={href} href={href}>{ad}</a>)}</nav>
          <a href="/en/" lang="en" className={s.dil}>English</a>
          {/* Mobil menü: <details>, betiksiz de çalışır. */}
          <details className={s.mobilMenu}>
            <summary aria-label="Menüyü aç">Menü<span className={s.cizgiler} aria-hidden><i /><i /></span></summary>
            <div className={s.perde}>
              <div className={s.gren} aria-hidden />
              <nav aria-label="Mobil menü">
                {menu.map(([href, ad], i) => <a key={href} href={href} style={{ "--i": i } as React.CSSProperties}>{ad}</a>)}
              </nav>
              <div className={s.perdeAlt}>
                <a href="/en/" lang="en">English</a>
                <span>İstanbul</span>
              </div>
            </div>
          </details>
        </header>

        <div className={s.kahraman}>
          <div className={s.kahramanYazi}>
            <h1 className={s.dize}>{k.s}</h1>
            <p className={s.kaynak}>{k.kaynak}</p>
            <div className={s.dugmeler}>
              <Link href="/kitaplar/" className={s.dugmeAna}>Kitaplar <span className={s.okDaire}><Ok /></span></Link>
              <Link href="/by/" className={s.dugmeIkinci}>Uygulamalar</Link>
            </div>
          </div>
          <figure className={s.foto}>
            <img src={`/goruntu/${k.no}.jpg`} alt="Berkay Doğan'ın fotoğrafı" width={k.w} height={k.h} />
            <figcaption>Fotoğraf: Berkay Doğan</figcaption>
          </figure>
        </div>
        <p className={s.kimlik}>Berkay Doğan, şair, yazar, uygulama geliştiricisi. İstanbul.</p>
      </section>

      <main className={s.yaprak}>
        <section className={s.bolum} aria-labelledby="m-kitaplar">
          <div className={s.baslikSatir}>
            <h2 id="m-kitaplar">Kitaplar</h2>
            <Link href="/kitaplar/" className={s.bagla}>Bütün kitaplar <Ok /></Link>
          </div>
          <div className={s.kitaplar}>
            {[tasfiye, murekkep].map((b, i) => (
              <article key={b.slug} className={s.kitap}>
                <Link href={`/kitaplar/${b.slug}/`} className={`${s.kaide} ${i ? s.kaide2 : ""}`}>
                  <img src={b.kapak} alt={`${b.ad} kapağı`} loading="lazy" />
                </Link>
                <h3><Link href={`/kitaplar/${b.slug}/`}>{b.ad}</Link></h3>
                <p className={s.meta}>{b.tur}, {b.altBaslik}. İskenderiye Yayınları, {b.cikis}.</p>
                <div className={s.dugmeler}>
                  <Link href={`/kitaplar/${b.slug}/`} className={s.dugmeKoyu}>Kitap sayfası</Link>
                  <a href={b.slug === tasfiye.slug ? "/git/trendyol/" : "/git/mvk-trendyol/"} {...dis} className={s.bagla}>Trendyol’da satın al <Ok dis /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={s.bolum} aria-labelledby="m-by">
          <div className={s.baslikSatir}>
            <h2 id="m-by">by. atölyesi</h2>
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

        <section className={s.bolum} aria-labelledby="m-yazilar">
          <div className={s.baslikSatir}>
            <h2 id="m-yazilar">Yazılar</h2>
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
      </main>

      <footer className={`${s.ufuk} ${s.son}`}>
        <div className={s.gren} aria-hidden />
        <p className={s.sonDize}>{son.s}</p>
        <p className={s.kaynak}>{son.kaynak}</p>
        <div className={s.dugmeler}>
          <a href="/#contact" className={s.dugmeAna}>İletişim <span className={s.okDaire}><Ok /></span></a>
          <a href="/en/" lang="en" className={s.dugmeIkinci}>English</a>
        </div>
        <small>© 2026 · İstanbul</small>
      </footer>
    </div>
  );
}
