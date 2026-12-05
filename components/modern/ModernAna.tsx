/* eslint-disable @next/next/no-img-element */
/* Modern ana sayfa taslakları (5 Ara 2026, Berkay: "gradyan, mavi-turkuaz, modern düğmeler").
   Üç yön: a = Boğaz (fotoğraf tam ekran), b = Işık (açık gradyan + bento), c = Gece camı (koyu, cam kartlar).
   Metinler yalnız mevcut kaynaklardan: lib/goruntu (doğrulanmış dizeler), lib/kitaplar, lib/yazilar, ana sayfa satırları. */
import Link from "next/link";
import { KITAPLAR } from "@/lib/kitaplar";
import { YAYINDA } from "@/lib/yazilar";
import { KARELER, OZEL_GUNLER } from "@/lib/goruntu";
import { ustMenu } from "@/lib/menu";
import { gununKaresi, type GunKaresi } from "@/lib/gununKaresi";
import s from "./modern.module.css";

const KITAP_ADI = { mvk: "Mürekkep ve Köz", tas: "Tasfiye" } as const;
const GUN: GunKaresi[] = KARELER.map((k) => ({ no: k.no, w: k.w, h: k.h, s: k.s, kaynak: `${KITAP_ADI[k.k]}${k.p ? `, s. ${k.p}` : ""}` }));
const OZEL: Record<string, GunKaresi> = Object.fromEntries(OZEL_GUNLER.map((o) => [o.gun, { ...GUN.find((k) => k.no === o.no)!, git: o.git }]));
const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const tarih = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return `${d} ${AY[m - 1]} ${y}`; };
const dis = { target: "_blank", rel: "noopener noreferrer" } as const;

const UYGULAMALAR = [
  { ad: "hereby.", href: "/hereby/", metin: "Bir yerde aklından geçen satırı oraya bırakmanı sağlıyor; o satırı yalnızca oraya gelen okuyabiliyor." },
  { ad: "nowby.", href: "/nowby/", metin: "Yayınlarının paylaşılmasına izin veren radyolarda o an çalan şarkıları tek ekranda gösteriyor." },
  { ad: "frameby.", href: "/frameby/", metin: "Bir şehrin karesi, o anın radyosu: İstanbul'dan gerçek yerler, gerçek saatler; arkada bir radyo canlı çalar." },
];

export function ModernAna({ yon }: { yon: "a" | "b" | "c" }) {
  const k = gununKaresi(GUN, OZEL);
  const [tasfiye, murekkep] = KITAPLAR;
  const yazilar = [...YAYINDA].sort((a, b) => b.dateISO.localeCompare(a.dateISO)).slice(0, 3);
  const menu = ustMenu("tr");
  const kok = `${s.sayfa} ${s["yon" + yon.toUpperCase()]} gz-ana`;

  const ust = (
    <header className={s.ust}>
      <Link href="/" className={s.marka}>Berkay Doğan<span className={s.nokta} /></Link>
      <nav className={s.menu}>{menu.map(([href, ad]) => <a key={href} href={href}>{ad}</a>)}</nav>
      <a href="/kitaplar/" className={`${s.dugme} ${s.dugmeKucuk}`}>Kitaplar</a>
    </header>
  );

  const dugmeler = (
    <div className={s.dugmeler}>
      <Link href="/kitaplar/" className={`${s.dugme} ${s.dugmeAna}`}>Kitapları keşfet <span aria-hidden>→</span></Link>
      <Link href="/by/" className={`${s.dugme} ${s.dugmeCam}`}>Uygulamalar</Link>
    </div>
  );

  return (
    <div className={kok}>
      {yon === "a" && (
        <section className={s.kahramanA}>
          <img src={`/goruntu/${k.no}.jpg`} alt="Berkay Doğan'ın fotoğrafı" className={s.arkaFoto} />
          <div className={s.ortu} />
          {ust}
          <div className={s.kahramanIc}>
            <span className={s.rozet}><i /> Günün dizesi · {k.kaynak}</span>
            <h1 className={s.dev}>{k.s}</h1>
            <p className={s.alt}>Berkay Doğan · Şair, yazar, uygulama geliştiricisi. İstanbul.</p>
            {dugmeler}
          </div>
        </section>
      )}

      {yon !== "a" && (
        <>
          {ust}
          <section className={s.kahramanB}>
            <div className={s.parilti} aria-hidden />
            <div>
              <span className={s.rozet}><i /> Günün dizesi</span>
              <h1 className={s.dev}>{k.s}</h1>
              <p className={s.alt}>{k.kaynak} · Berkay Doğan, şair, yazar, uygulama geliştiricisi. İstanbul.</p>
              {dugmeler}
            </div>
            <figure className={s.fotoKart}>
              <img src={`/goruntu/${k.no}.jpg`} alt="Berkay Doğan'ın fotoğrafı" />
              <figcaption>Fotoğraf: Berkay Doğan</figcaption>
            </figure>
          </section>
        </>
      )}

      <section className={s.bolum}>
        <div className={s.baslikSatir}><h2>Kitaplar</h2><Link href="/kitaplar/" className={`${s.dugme} ${s.dugmeCizgi}`}>Hepsi →</Link></div>
        <div className={s.izgara2}>
          {[tasfiye, murekkep].map((b) => (
            <article key={b.slug} className={s.kart}>
              <img src={b.kapak} alt={`${b.ad} kapağı`} className={s.kapak} loading="lazy" />
              <div>
                <h3>{b.ad}</h3>
                <p className={s.soluk}>{b.tur} · {b.altBaslik} · {b.cikis}</p>
                <div className={s.dugmeler}>
                  <Link href={`/kitaplar/${b.slug}/`} className={`${s.dugme} ${s.dugmeAna}`}>Kitap sayfası</Link>
                  <a href={b.slug === tasfiye.slug ? "/git/trendyol/" : "/git/mvk-trendyol/"} {...dis} className={`${s.dugme} ${s.dugmeCizgi}`}>Satın al ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={s.bolum}>
        <div className={s.baslikSatir}><h2>by. atölyesi</h2><Link href="/by/" className={`${s.dugme} ${s.dugmeCizgi}`}>Uygulamalar →</Link></div>
        <div className={s.izgara3}>
          {UYGULAMALAR.map((u, i) => (
            <Link key={u.ad} href={u.href} className={`${s.kart} ${s.uygulama} ${s["renk" + i]}`}>
              <span className={s.uygAd}>{u.ad}</span>
              <p>{u.metin}</p>
              <span className={s.ok} aria-hidden>↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={s.bolum}>
        <div className={s.baslikSatir}><h2>Yazılar</h2><Link href="/yazilar/" className={`${s.dugme} ${s.dugmeCizgi}`}>Bütün yazılar →</Link></div>
        <div className={s.izgara3}>
          {yazilar.map((y) => (
            <Link key={y.slug} href={`/yazilar/${y.slug}/`} className={`${s.kart} ${s.yazi}`}>
              <time className={s.soluk}>{tarih(y.dateISO)}</time>
              <h3>{y.title}</h3>
              <span className={s.ok} aria-hidden>→</span>
            </Link>
          ))}
        </div>
      </section>

      <footer className={s.son}>
        <p className={s.sonDize}>{GUN.find((g) => g.no === "0219")?.s}</p>
        <div className={s.dugmeler}>
          <a href="/#contact" className={`${s.dugme} ${s.dugmeAna}`}>İletişim</a>
          <a href="/en/" className={`${s.dugme} ${s.dugmeCam}`}>English</a>
        </div>
        <small>© 2026 · İstanbul</small>
      </footer>
    </div>
  );
}
