/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { dilAlternatifleri } from "@/lib/dil/tanitim";
import Link from "next/link";
import { EMAIL, INSTAGRAM_URL, YOUTUBE_URL, SUBSTACK_URL, X_URL, SITE_URL, PERSON_ID } from "@/lib/site";
import { BIO_KISA_EN, BIO_ORTA_EN } from "@/lib/basinKiti";
import { EN_BOOKS, EN_FACTS, EN_RECOGNITION, EN_TOPICS, EN_IMAGES } from "@/lib/en";
import { KITAPLAR } from "@/lib/kitaplar";
import { ustMenu, arsivBaglantilari } from "@/lib/menu";
import { KopyalaMetin } from "@/components/KopyalaMetin";
import { MASADA } from "@/lib/masada";
import { TemaDugmesi } from "@/components/TemaDugmesi";
import { KARELER } from "@/lib/goruntu";
import { SON_HABER } from "@/lib/haber";
import "../yazi-bodoni.css";
import { MobilMenu, Ok } from "@/components/modern/Parcalar";
import s from "@/components/modern/modern.module.css";
import { fotoSet } from "@/lib/fotoSet";


/* /en/ — tek sayfalık İngilizce tanıtım + basın kiti, ana sayfayla aynı "Boğaz" düzeni (5 Ara 2026).
   Sunucuda İngilizce render edilir: Google bu sayfayı İngilizce olarak dizinler,
   ana sayfayla hreflang çifti kurar (app/page.tsx). Dize ÇEVRİLMEZ — kitaptan
   gösterilen satırlar Türkçe aslıyla, lang="tr". Metinler lib/en + lib/basinKiti'den. */

const DESC =
  "Berkay Doğan is an Istanbul-based Turkish poet and writer: author of Mürekkep ve Köz (poetry, 2025) and Tasfiye (essays, 2026); he builds the apps hereby., nowby. and frameby. Biography, books, press kit and contact in English.";

export const metadata: Metadata = {
  title: { absolute: "Berkay Doğan — Turkish Poet & Writer, Istanbul" },
  description: DESC,
  alternates: {
    canonical: "/en/",
    languages: dilAlternatifleri(), // 16 Ara 2026: 50 dille karşılıklı hreflang (dil sayfaları da bu kümeyi veriyor)
  },
  openGraph: {
    title: "Berkay Doğan — Turkish Poet & Writer, Istanbul",
    description: DESC,
    url: `${SITE_URL}/en/`,
    siteName: "berkaydogan.co",
    locale: "en_US",
    alternateLocale: ["tr_TR"],
    type: "profile",
  },
  twitter: { card: "summary_large_image" },
};

const dis = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function EnglishPage() {
  const profileLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/en/`,
    name: "Berkay Doğan — Turkish poet and writer",
    inLanguage: "en",
    mainEntity: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Berkay Doğan",
      url: SITE_URL,
      image: `${SITE_URL}/images/portre.jpg`,
      jobTitle: "Poet and writer",
    },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };

  const [tasfiye, murekkep] = EN_BOOKS;
  const kitap = (slug: string) => KITAPLAR.find((x) => x.slug === slug)!;
  const arsiv = arsivBaglantilari("en");
  const kare = KARELER.find((k) => k.s === murekkep.original) ?? KARELER.find((k) => k.no === "0406")!;

  const menu = ustMenu("en");
  const APPS = [
    { ad: "hereby", href: "/en/hereby/", metin: "Leave a thought in a place. Leave the line on your mind in the place you pass; only someone who comes there can read it. No likes, no followers. Free on the App Store and Google Play." },
    { ad: "nowby", href: "/en/nowby/", metin: "Shows, on one screen, the songs playing right now on stations that have given permission for their broadcasts to be shared. On iPhone, iPad, Mac, Apple TV, Apple Watch and Windows." },
    { ad: "frameby", href: "/en/frameby/", metin: "A frame of a city, the radio of that moment: real places in Istanbul, real hours, with a radio station playing live behind it. On iPhone and iPad." },
  ];

  return (
    <div className={`${s.sayfa} ${s.tema} yazi-bodoni gz-ana`} lang="en" id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileLd) }} />

      {/* Dize çevrilmez: Türkçe aslı, altında Berkay'ın onayladığı birebir anlam notu (lib/en).
          Fotoğraf, aynı dizeyle eşleşmiş kendi karesi (lib/goruntu); onaylı notu olan dize az olduğu için sabit. */}
      <section className={`${s.ufuk} ${s.acilis}`} aria-label="A photograph and a line from the books">
        <div className={s.isik} aria-hidden />
        <div className={s.gren} aria-hidden />
        <header className={s.ust}>
          <Link href="/en/" className={s.marka}>Berkay Doğan<span className={s.nokta} aria-hidden /></Link>
          <nav className={s.menu} aria-label="Main menu">{menu.map(([href, ad]) => <a key={href} href={href}>{ad}</a>)}</nav>
          <span className={s.sagUst}>
            <Link href="/" hrefLang="tr" lang="tr">Türkçe</Link>
            <TemaDugmesi lang="en" className={s.temaDugme} />
            <MobilMenu menu={menu} lang="en" />
          </span>
        </header>

        <h1 className="sr-only">Berkay Doğan: poet, writer, app developer</h1>
        <div className={s.kahraman}>
          <div>
            <p className={s.dize} lang="tr">{murekkep.original}</p>
            <p className={s.kaynak}>literally: “{murekkep.literally}” · <span lang="tr">{murekkep.title}</span></p>
            <div className={s.dugmeler}>
              <a href="#books" className={s.dugmeAna}>Books <span className={s.okDaire}><Ok /></span></a>
              <a href="#press-kit" className={s.dugmeIkinci}>Press kit</a>
            </div>
            <a href="/en/hereby/museum/" className={s.muzeSatir}>
              <span className={s.muzeNokta} aria-hidden />
              <span><strong>Open-Air Museum of Literature</strong> · A museum without walls</span>
              <Ok />
            </a>
            <a href="/en/writtenby/" className={s.davetSatir}>
              <span><strong>World 2027</strong> · One question a day, a book once the year is over</span>
              <Ok />
            </a>
          </div>
          <figure className={s.foto}>
            <img src={`/goruntu/${kare.no}.jpg`} srcSet={fotoSet(`/goruntu/${kare.no}.jpg`, kare.w)} sizes="(max-width: 900px) 100vw, 640px" alt="Photograph by Berkay Doğan" width={kare.w} height={kare.h} fetchPriority="high" />
            <figcaption>Photograph: Berkay Doğan</figcaption>
          </figure>
        </div>
        <div className={s.kimlik}>
          <span>Turkish poet, writer and app developer, Istanbul. His books are published in Turkish; this page is for international readers, editors and press.</span>
          {SON_HABER?.metinEn && (
            <span className={s.haber}><i aria-hidden />{SON_HABER.url ? <a href={SON_HABER.url}>{SON_HABER.metinEn}</a> : SON_HABER.metinEn}</span>
          )}
        </div>
      </section>

      <main className={s.yaprak}>
        <section className={s.bolum} id="books" aria-labelledby="books-heading">
          <span id="tasfiye" />
          <div className={s.baslikSatir}>
            <h2 id="books-heading">Books</h2>
            <span className={s.bagla}>published in Turkish</span>
          </div>
          <div className={s.kitaplar}>
            {[tasfiye, murekkep].map((b, i) => {
              const k = kitap(b.slug);
              return (
                <article key={b.slug} id={b.slug === murekkep.slug ? murekkep.slug : undefined} className={s.kitap}>
                  <Link href={`/kitaplar/${b.slug}/`} hrefLang="tr" className={`${s.kaide} ${i ? s.kaide2 : ""}`} aria-label={`${b.title} — book page in Turkish`}>
                    <img src={k.kapak} srcSet={`${k.kapak400} 400w, ${k.kapak} ${k.kapakW}w`} sizes="(max-width: 900px) 70vw, 420px" alt={`${b.title} — cover`} loading="lazy" />
                  </Link>
                  <h3 lang="tr"><Link href={`/kitaplar/${b.slug}/`} hrefLang="tr">{b.title}</Link></h3>
                  <p className={s.meta}>{b.genre} · {b.published} · <span lang="tr">{b.subtitle}</span>. {b.gloss}.</p>
                  {b.blurb.map((p, j) => <p key={j} className={s.govde}>{p}</p>)}
                  {b.original && <p className={s.alinti}><span lang="tr">“{b.original}”</span><span className={s.not}>literally: “{b.literally}”</span></p>}
                  <p className={s.not}><span lang="tr">İskenderiye Yayınları</span> · {b.pages} pages · ISBN {b.isbn}</p>
                  <div className={s.dugmeler}>
                    <Link href={`/kitaplar/${b.slug}/`} hrefLang="tr" className={s.dugmeKoyu}>Book page (Turkish)<span className="sr-only">: <span lang="tr">{b.title}</span></span></Link>
                    {b.slug === tasfiye.slug && <Link href="/film/" className={s.bagla}>Watch the short film <Ok /></Link>}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={s.bolum} id="about" aria-labelledby="about-heading">
          <div className={s.baslikSatir}><h2 id="about-heading">About</h2></div>
          <div className={s.yazar}>
            <div>
              <p className={s.giris}>{BIO_KISA_EN}</p>
              <p className={s.govde}>{BIO_ORTA_EN}</p>
              <div className={s.dugmeler}>
                <KopyalaMetin metin={BIO_KISA_EN} etiket="Copy one-line bio" tamam="Copied ✓" className={s.dugmeKoyu} />
                <KopyalaMetin metin={BIO_ORTA_EN} etiket="Copy short paragraph" tamam="Copied ✓" className={s.dugmeKoyu} />
              </div>
            </div>
            <figure style={{ margin: 0 }}>
              <img className={s.portre} src="/images/portre-dikey-600.jpg" srcSet="/images/portre-dikey-600.jpg 600w, /images/portre-dikey.jpg 827w" sizes="(max-width: 900px) 80vw, 420px" alt="Portrait of Berkay Doğan" width={600} height={750} loading="lazy" />
              <figcaption className={s.not}>Portrait · free to use with credit</figcaption>
            </figure>
          </div>
        </section>

        <section className={s.bolum} id="hereby" aria-labelledby="apps-heading">
          <div className={s.baslikSatir}>
            <h2 id="apps-heading">by. workshop</h2>
            <Link href="/en/by/" className={s.bagla}>All apps <Ok /></Link>
          </div>
          <ul className={s.uygulamalar}>
            {APPS.map((u, i) => (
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
          <div className={s.dugmeler}><Link href="/en/studio/" className={s.dugmeKoyu}>Work with the studio</Link></div>
        </section>

        <section className={s.bolum} aria-labelledby="facts-heading">
          <div className={s.baslikSatir}><h2 id="facts-heading">For the press</h2></div>
          <div className={s.sutunlar}>
            <div id="recognition">
              <h3 className={s.kucukBaslik}>Recognition</h3>
              <ul className={s.kisaListe}>
                {EN_RECOGNITION.map((r) => <li key={r.label}><b>{r.value}</b>{r.label}</li>)}
              </ul>
              <p className={s.not}>Coverage in the Turkish press is collected in the <Link href="/press/#basinda" hrefLang="tr">Press Room (Turkish)</Link>.</p>
            </div>
            <div id="topics">
              <h3 className={s.kucukBaslik}>Interview &amp; story ideas</h3>
              <ul className={s.kisaListe}>
                {EN_TOPICS.map((k) => <li key={k}>{k}</li>)}
              </ul>
            </div>
            <div>
              <h3 className={s.kucukBaslik}>Fact sheet</h3>
              <dl className={s.kisaListe}>
                {EN_FACTS.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section className={s.bolum} id="press-kit" aria-labelledby="press-heading">
          <div className={s.baslikSatir}><h2 id="press-heading">Press kit</h2></div>
          <div className={s.sutunlar}>
            <div>
              <div className={s.dugmeler} style={{ marginTop: 0 }}>
                <a href="/basin/berkay-dogan-basin-kiti.zip" download className={s.dugmeKoyu}>Download press kit (ZIP)</a>
              </div>
              <p className={s.not}>Free to use with credit. Includes biographies in Turkish and English, the author portrait, covers and logo. The fact sheet, quotes and one-page press release inside are in Turkish.</p>
            </div>
            <div>
              <h3 className={s.kucukBaslik}>Images</h3>
              <ul className={s.kisaListe}>
                {EN_IMAGES.map((g) => <li key={g.file}><b>{g.note}</b><a href={g.file} download>{g.name}</a></li>)}
              </ul>
              <p className={s.not}>All images may be used for news and promotional purposes. Credit: Berkay Doğan / berkaydogan.co</p>
            </div>
            <div>
              <h3 className={s.kucukBaslik}>On the desk</h3>
              <ul className={s.kisaListe}>
                {MASADA.map((m) => <li key={m.ad}><b>{m.durum.en}</b><span lang="tr">{m.ad}</span> · {m.tur.en}</li>)}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${s.ufuk} ${s.son}`} id="contact">
        <div className={s.gren} aria-hidden />
        <p className={s.sonDize}>Available for interviews in English.</p>
        <p className={s.kaynak} style={{ maxWidth: 620 }}>Translation and publishing rights: İskenderiye Yayınları — enquiries are welcome at the address below and will be forwarded. For review copies, please write to the same address.</p>
        <div className={s.dugmeler}>
          <a href={`mailto:${EMAIL}`} className={s.dugmeAna}>Write <span className={s.okDaire}><Ok /></span></a>
          <Link href="/" hrefLang="tr" lang="tr" className={s.dugmeIkinci}>Türkçe</Link>
        </div>
        <p className={s.kaynak}>Archive: {arsiv.map(([href, ad], i) => <span key={href}>{i ? " · " : ""}<a href={href}>{ad}</a></span>)}</p>
        <div className={s.sonAlt}>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <span>
            <a href={INSTAGRAM_URL} {...dis}>Instagram</a>
            <a href={YOUTUBE_URL} {...dis}>YouTube</a>
            <a href={SUBSTACK_URL} {...dis}>Substack (Turkish)</a>
            <a href={X_URL} {...dis}>X</a>
            <span>© 2026 · Istanbul</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
