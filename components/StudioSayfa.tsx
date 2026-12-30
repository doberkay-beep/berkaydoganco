import Link from "next/link";
import { EMAIL } from "@/lib/site";

/* Birlikte çalışmak (eski adı by. studio) — atölyenin hizmet yüzü: uygulama, web ve canlı veri işleri.
   Örnek işler atölyenin kendi ürünleri; müşteri adı yok. TR sayfada yazarlara yönelik iki sabit fiyatlı paket var (Kasım 2026). */

const MOR = "#E5382C";
const TURUNCU = "#E5382C";
const mono: React.CSSProperties = { fontFamily: "var(--font-grotesk)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase" };
const serif: React.CSSProperties = { fontFamily: "var(--font-serif, Georgia), Georgia, serif" };
const appYazi: React.CSSProperties = { fontFamily: "ui-serif, 'New York', Georgia, serif", fontWeight: 700, lineHeight: 1 };
const bolum: React.CSSProperties = { maxWidth: "1080px", margin: "0 auto", padding: "clamp(3rem, 8vh, 5.5rem) clamp(1.25rem, 5vw, 3rem)" };
const kart: React.CSSProperties = { background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "24px", backdropFilter: "blur(12px)" };

type Hizmet = { b: string; s: string };
type Paket = { b: string; s: string; maddeler: string[]; sure: string; fiyat: string; ornek: string; ornekHref: string };
type Is = { ad: string; renk: string; m: string; teknik: string; href: string; link: string; gorsel: string; alt: string };
export type StudioMetin = {
  dil: "tr" | "en";
  alt: string; baslik: string; giris: string; uzaktan: string;
  hizmetEtiket: string; hizmetler: Hizmet[];
  /** Yalnız TR: yazarlara yönelik sabit fiyatlı paketler. */
  paketEtiket?: string; paketBaslik?: string; paketler?: Paket[];
  isEtiket: string; isler: Is[];
  surecEtiket: string; surec: Hizmet[];
  ilkeEtiket: string; ilkeler: Hizmet[];
  /** Radyolara özel sayfaya bağlantı. */
  radyo: string; radyoHref: string;
  iletisimBaslik: string; iletisimMetin: string; konu: string;
  atolye: string; atolyeHref: string; anaSayfa: string;
};

export const STUDIO_EN: StudioMetin = {
  dil: "en",
  alt: "Work together",
  baslik: "Apps and websites, made with a writer's care.",
  giris: "I'm Berkay Doğan, a published writer and developer. I design and build iOS apps, websites and live data products, from the first sketch to the App Store, and I write every word on the screen as carefully as a line in a book.",
  uzaktan: "Available for remote projects in the Netherlands, the UK and across Europe.",
  hizmetEtiket: "What I build",
  hizmetler: [
    { b: "iOS apps", s: "Native SwiftUI apps with maps, audio, location and live updates, designed for the latest iOS and shipped to the App Store." },
    { b: "Websites and web apps", s: "Fast, accessible sites and web apps in Next.js: portfolios, product pages, bilingual sites, dashboards." },
    { b: "Live data and backends", s: "Postgres and Supabase backends, realtime updates, scheduled jobs and APIs that stay quick under load." },
    { b: "Localization", s: "Interfaces translated and checked in up to 50 languages, with copy that reads naturally in each." },
  ],
  isEtiket: "Selected work",
  isler: [
    { ad: "nowby", renk: TURUNCU, m: "What is playing on the radio right now? A live view of what radio stations are playing, with charts built from real airplay counts, artist pages and a world radio atlas.", teknik: "Next.js · Supabase · realtime · SwiftUI iOS app · 50 languages", href: "https://nowby.co", link: "nowby.co", gorsel: "/by/nowby-en.jpg", alt: "nowby live station list" },
    { ad: "hereby", renk: MOR, m: "A location-based app for iPhone, Apple Watch and Android: leave a line where you are, and only someone who comes to that place can read it. Poetry walks, time capsules, moderation tools.", teknik: "SwiftUI · MapKit · PostGIS · Supabase · 50 languages", href: "/en/hereby", link: "About hereby.", gorsel: "/by/hereby-en.jpg", alt: "hereby map with nearby traces" },
    { ad: "writtenby", renk: MOR, m: "A book written by the world, built inside hereby.: one question a day, one line from where you stand, and a printed book at the end of the year.", teknik: "SwiftUI · Supabase · consent and moderation flows", href: "/en/writtenby", link: "About writtenby.", gorsel: "/by/writtenby-en.jpg", alt: "writtenby. writing screen" },
  ],
  surecEtiket: "How we work",
  surec: [
    { b: "A short call", s: "You tell me what you need; I ask the questions that shape the scope." },
    { b: "A clear proposal", s: "A written scope with what will be built, what won't, and a fixed price." },
    { b: "Weekly progress", s: "A working build to try every week, so nothing surprises you at the end." },
    { b: "Launch and care", s: "Store submission, launch, and fixes after release." },
  ],
  ilkeEtiket: "Principles",
  ilkeler: [
    { b: "No dark patterns.", s: "No manipulative design, no endless feeds by default. My own apps run without ads or likes." },
    { b: "Words matter.", s: "Every button, empty state and error message is written, not filled in." },
    { b: "Small and direct.", s: "You work with the person who designs and builds your product." },
  ],
  radyo: "Run a radio station? See what I build for radio", radyoHref: "/en/studio/radio",
  iletisimBaslik: "Have a project in mind?",
  iletisimMetin: "Write a few lines about what you'd like to build. I reply personally.",
  konu: "Project enquiry",
  atolye: "Part of the by. workshop", atolyeHref: "/en/by", anaSayfa: "/en",
};

export const STUDIO_TR: StudioMetin = {
  dil: "tr",
  alt: "Birlikte çalışmak",
  baslik: "Uygulama ve web siteleri, bir yazarın özeniyle.",
  giris: "Ben Berkay Doğan; kitapları yayımlanmış bir yazar ve geliştiriciyim. iOS uygulamaları, web siteleri ve canlı veri ürünleri tasarlıyor ve geliştiriyorum: ilk çizimden App Store'a kadar. Ekrandaki her kelimeyi bir kitaptaki satır kadar özenle yazıyorum.",
  uzaktan: "Türkiye'den ve uzaktan projelere açığım.",
  paketEtiket: "Yazarlar için",
  paketBaslik: "İki net paket, sabit fiyat.",
  paketler: [
    { b: "Yazar sitesi", s: "Kitapların, biyografin, basın kitin ve iletişim bilgin tek bir yerde; adınla aratan seni bulsun diye.", maddeler: ["Kitap sayfaları: kapak, tanıtım, satın alma bağlantıları", "Biyografi ve indirilebilir basın kiti", "Google için yapılandırılmış veri, arama motoru kayıtları ve Wikidata yazar kaydı", "Telefonda hızlı ve kusursuz; alan adı bağlantısı"], sure: "1–2 haftada teslim", fiyat: "10.000 TL", ornek: "Örnek: berkaydogan.co", ornekHref: "/" },
    { b: "Kitap tanıtım paketi", s: "Kitabından tek bir satır, gerçek bir görüntünün üstünde, otuz saniyede.", maddeler: ["3 adet 30 saniyelik dikey video (Reels, Shorts, TikTok)", "1 story kartı ve 1 akış görseli", "Satır seçimi birlikte; müzik paylaşırken platformdan eklenir"], sure: "3–5 günde teslim", fiyat: "3.500 TL", ornek: "Örnek: Tek Söz videoları", ornekHref: "/tek-soz" },
  ],
  hizmetEtiket: "Neler yapıyorum",
  hizmetler: [
    { b: "iOS uygulamaları", s: "Harita, ses, konum ve canlı güncellemeler içeren yerel SwiftUI uygulamaları; güncel iOS için tasarlanıp App Store'a çıkarılır." },
    { b: "Web siteleri ve web uygulamaları", s: "Next.js ile hızlı, erişilebilir siteler: portfolyo, ürün sayfası, iki dilli site, panel." },
    { b: "Canlı veri ve altyapı", s: "Postgres ve Supabase altyapıları, gerçek zamanlı güncellemeler, zamanlanmış işler ve yük altında hızlı kalan API'ler." },
    { b: "Yerelleştirme", s: "50 dile kadar çevrilip kontrol edilmiş arayüzler; her dilde doğal okunan metinler." },
  ],
  isEtiket: "Örnek işler",
  isler: [
    { ad: "nowby", renk: TURUNCU, m: "Radyoda şu an ne çalıyor? Radyoları canlı izleyen; gerçek çalınma sayılarına dayanan listeler, sanatçı sayfaları ve dünya radyo atlası.", teknik: "Next.js · Supabase · gerçek zamanlı · SwiftUI iOS uygulaması · 50 dil", href: "https://nowby.co", link: "nowby.co", gorsel: "/by/nowby-4.5.jpg", alt: "nowby canlı istasyon listesi" },
    { ad: "hereby", renk: MOR, m: "Konum tabanlı bir uygulama (iPhone, Apple Watch, Android): bulunduğun yere bir satır bırak, onu yalnızca oraya gelen okusun. Şiir yürüyüşleri, zaman kapsülleri, moderasyon araçları.", teknik: "SwiftUI · MapKit · PostGIS · Supabase · 50 dil", href: "/hereby", link: "hereby.'yi tanı", gorsel: "/by/hereby-9.jpg", alt: "hereby haritası ve yakındaki izler" },
    { ad: "writtenby", renk: MOR, m: "hereby.'nin içinde dünyanın yazdığı kitap: günde tek soru, bulunduğun yerden tek satır, yıl sonunda basılı kitap.", teknik: "SwiftUI · Supabase · izin ve moderasyon akışları", href: "/writtenby", link: "writtenby.'yi tanı", gorsel: "/by/writtenby-10.2.jpg", alt: "writtenby. yazma ekranı" },
  ],
  surecEtiket: "Nasıl çalışıyoruz",
  surec: [
    { b: "Kısa bir görüşme", s: "Ne istediğini anlatırsın; kapsamı belirleyen soruları ben sorarım." },
    { b: "Net bir teklif", s: "Neyin yapılacağı, neyin yapılmayacağı ve sabit fiyat yazılı olarak." },
    { b: "Haftalık ilerleme", s: "Her hafta denenebilir bir sürüm; sonda sürpriz olmaz." },
    { b: "Yayın ve bakım", s: "Mağaza başvurusu, yayın ve sonrasındaki düzeltmeler." },
  ],
  ilkeEtiket: "İlkeler",
  ilkeler: [
    { b: "Kandırmaca tasarım yok.", s: "Manipülatif tasarım ve varsayılan sonsuz akış yok. Kendi uygulamalarım reklamsız ve beğenisiz." },
    { b: "Kelimeler önemli.", s: "Her düğme, boş ekran ve hata mesajı doldurulmaz, yazılır." },
    { b: "Küçük ve doğrudan.", s: "Ürününü tasarlayan ve geliştiren kişiyle doğrudan çalışırsın." },
  ],
  radyo: "Radyonuz mu var? Radyolar için yaptıklarım", radyoHref: "/studio/radyo",
  iletisimBaslik: "Aklında bir proje mi var?",
  iletisimMetin: "Yapmak istediğin şeyi birkaç satırla yaz. Kendim cevap veriyorum.",
  konu: "Proje",
  atolye: "by. atölyesinin bir parçası", atolyeHref: "/by", anaSayfa: "/",
};

export function StudioSayfa({ m }: { m: StudioMetin }) {
  const posta = `mailto:${EMAIL}?subject=${encodeURIComponent(m.konu)}`;
  return (
    <main lang={m.dil}>
      <style>{`
        .st-izgara{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width:760px){.st-izgara{grid-template-columns:repeat(2,minmax(0,1fr))}}
        .st-is{display:grid;gap:clamp(1.2rem,3vw,2rem);grid-template-columns:minmax(0,1fr);align-items:center}
        @media (min-width:760px){.st-is{grid-template-columns:auto minmax(0,1fr)}}
        .st-is img{height:clamp(280px,40vw,360px);width:auto;border-radius:22px;border:1px solid var(--glass-border);justify-self:center}
      `}</style>

      {/* AÇILIŞ */}
      <section style={{ ...bolum, paddingTop: "max(84px, 9vh)", textAlign: "center" }}>
        {/* Yön B: hizmet sayfasında "by." adı tekrarlanmaz; işaret yalnız atölye sayfasında. */}
        <p style={{ fontFamily: "'Bodoni 72', 'Bodoni Moda', Didot, 'Libre Caslon Display', serif", fontStyle: "italic", fontSize: "clamp(2.6rem, 8vw, 4.6rem)", lineHeight: 1, margin: 0 }}>{m.alt}<span style={{ color: "#E5382C", fontStyle: "normal" }}>.</span></p>
        <h1 style={{ ...serif, fontWeight: 400, fontSize: "clamp(1.9rem, 5vw, 3.2rem)", lineHeight: 1.15, maxWidth: "760px", margin: "1.6rem auto 0" }}>{m.baslik}</h1>
        <p style={{ fontSize: "clamp(1.05rem, 2.2vw, 1.25rem)", lineHeight: 1.6, maxWidth: "640px", margin: "1.4rem auto 0", opacity: 0.85 }}>{m.giris}</p>
        <p style={{ ...mono, color: MOR, marginTop: "1.6rem" }}>{m.uzaktan}</p>
        <p style={{ marginTop: "0.9rem" }}><Link href={m.radyoHref} style={{ ...mono, color: "var(--ink)", opacity: 0.75 }}>{m.radyo} →</Link></p>
        <a href={posta} style={{ ...mono, display: "inline-block", marginTop: "1.8rem", padding: "0.95rem 1.6rem", borderRadius: "999px", background: MOR, color: "#fff", textDecoration: "none" }}>{m.iletisimBaslik}</a>
      </section>

      {/* PAKETLER (yalnız TR) */}
      {m.paketler && (
        <section style={bolum}>
          <p style={{ ...mono, color: MOR }}>{m.paketEtiket}</p>
          <h2 style={{ ...serif, fontWeight: 400, fontSize: "clamp(1.7rem, 4vw, 2.4rem)", marginTop: "0.8rem" }}>{m.paketBaslik}</h2>
          <div className="st-izgara" style={{ marginTop: "1.6rem" }}>
            {m.paketler.map((p) => (
              <div key={p.b} style={{ ...kart, padding: "clamp(1.3rem, 3vw, 1.8rem)", display: "flex", flexDirection: "column" }}>
                <h3 style={{ ...serif, fontSize: "1.55rem", fontWeight: 600 }}>{p.b}</h3>
                <p style={{ marginTop: "0.6rem", lineHeight: 1.6, opacity: 0.85 }}>{p.s}</p>
                <ul style={{ margin: "1rem 0 0", paddingLeft: "1.1rem", lineHeight: 1.7, opacity: 0.8 }}>
                  {p.maddeler.map((x) => <li key={x}>{x}</li>)}
                </ul>
                <div style={{ marginTop: "auto", paddingTop: "1.4rem", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "1rem", flexWrap: "wrap" }}>
                  <span style={{ ...appYazi, fontSize: "1.9rem", color: MOR }}>{p.fiyat}</span>
                  <span style={{ ...mono, opacity: 0.6 }}>{p.sure}</span>
                </div>
                <Link href={p.ornekHref} style={{ ...mono, display: "inline-block", marginTop: "0.9rem", color: MOR, textDecoration: "none" }}>{p.ornek}</Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* HİZMETLER */}
      <section style={bolum}>
        <p style={{ ...mono, opacity: 0.6 }}>{m.hizmetEtiket}</p>
        <div className="st-izgara" style={{ marginTop: "1.6rem" }}>
          {m.hizmetler.map((h) => (
            <div key={h.b} style={{ ...kart, padding: "clamp(1.3rem, 3vw, 1.8rem)" }}>
              <h2 style={{ ...serif, fontSize: "1.45rem", fontWeight: 600 }}>{h.b}</h2>
              <p style={{ marginTop: "0.6rem", lineHeight: 1.6, opacity: 0.8 }}>{h.s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ÖRNEK İŞLER */}
      <section style={bolum}>
        <p style={{ ...mono, opacity: 0.6 }}>{m.isEtiket}</p>
        <div style={{ display: "grid", gap: "clamp(2.5rem, 6vh, 4rem)", marginTop: "1.8rem" }}>
          {m.isler.map((i) => (
            <article key={i.ad} className="st-is">
              <img src={i.gorsel} alt={i.alt} loading="lazy" decoding="async" />
              <div>
                <h2 style={{ ...appYazi, fontSize: "clamp(2.6rem, 7vw, 3.8rem)" }}>{i.ad}<span style={{ color: i.renk }}>.</span></h2>
                <p style={{ marginTop: "0.9rem", lineHeight: 1.65, fontSize: "1.05rem", opacity: 0.85, maxWidth: "520px" }}>{i.m}</p>
                <p style={{ ...mono, opacity: 0.55, marginTop: "1rem", letterSpacing: "0.08em" }}>{i.teknik}</p>
                {i.href.startsWith("http")
                  ? <a href={i.href} target="_blank" rel="noopener" style={{ ...mono, display: "inline-block", marginTop: "1.1rem", color: i.renk, textDecoration: "none" }}>{i.link}</a>
                  : <Link href={i.href} style={{ ...mono, display: "inline-block", marginTop: "1.1rem", color: i.renk, textDecoration: "none" }}>{i.link}</Link>}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SÜREÇ */}
      <section style={bolum}>
        <p style={{ ...mono, opacity: 0.6 }}>{m.surecEtiket}</p>
        <ol style={{ listStyle: "none", padding: 0, marginTop: "1.6rem", display: "grid", gap: "1rem" }}>
          {m.surec.map((s, n) => (
            <li key={s.b} style={{ ...kart, padding: "clamp(1.1rem, 2.6vw, 1.5rem)", display: "flex", gap: "1.2rem", alignItems: "baseline" }}>
              <span style={{ ...appYazi, fontSize: "2rem", color: MOR, minWidth: "1.4em" }}>{n + 1}</span>
              <div>
                <h3 style={{ ...serif, fontSize: "1.25rem", fontWeight: 600 }}>{s.b}</h3>
                <p style={{ marginTop: "0.35rem", lineHeight: 1.6, opacity: 0.8 }}>{s.s}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* İLKELER */}
      <section style={{ ...bolum, maxWidth: "860px" }}>
        <p style={{ ...mono, opacity: 0.6 }}>{m.ilkeEtiket}</p>
        <div style={{ display: "grid", gap: "1.2rem", marginTop: "1.4rem" }}>
          {m.ilkeler.map((i) => (
            <p key={i.b} style={{ ...serif, fontSize: "clamp(1.15rem, 2.4vw, 1.4rem)", lineHeight: 1.55 }}>
              <strong style={{ fontWeight: 600 }}>{i.b}</strong> <span style={{ opacity: 0.8 }}>{i.s}</span>
            </p>
          ))}
        </div>
      </section>

      {/* İLETİŞİM */}
      <section style={{ ...bolum, textAlign: "center", paddingBottom: "clamp(4rem, 12vh, 7rem)" }}>
        <h2 style={{ ...serif, fontWeight: 400, fontSize: "clamp(1.9rem, 5vw, 3rem)" }}>{m.iletisimBaslik}</h2>
        <p style={{ marginTop: "0.9rem", fontSize: "1.1rem", opacity: 0.8 }}>{m.iletisimMetin}</p>
        <a href={posta} style={{ fontFamily: "var(--font-grotesk)", fontWeight: 700, fontSize: "clamp(1.3rem, 3vw, 2rem)", letterSpacing: "-0.02em", color: "var(--ink)", display: "inline-block", marginTop: "1.2rem" }}>{EMAIL}</a>
        <p style={{ ...mono, opacity: 0.6, marginTop: "2.6rem" }}><Link href={m.atolyeHref} style={{ color: "inherit", textDecoration: "none" }}>{m.atolye}</Link></p>
        <p style={{ marginTop: "1.2rem", opacity: 0.7 }}><Link href={m.anaSayfa} style={{ color: "inherit" }}>berkaydogan.co</Link></p>
      </section>
    </main>
  );
}
