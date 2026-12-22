import Link from "next/link";
import { DESTEK_EMAIL, NOWBY_APP_STORE, NOWBY_MS_STORE, NOWBY_PLAY } from "@/lib/site";
import { IzinliRadyolar } from "@/components/IzinliRadyolar";
import { MagazaRozetleri } from "@/components/MagazaRozetleri";
import { NowbyIlkeler } from "@/components/NowbyIlkeler";

/* nowby. — by. atölyesinin ikinci işi. Radyoda şu an ne çalıyor?
   Canlı site nowby.co'da; bu sayfa uygulamaları tanıtır. 4 Ara 2026: nowby.co vitriniyle (simdi-radyo components/Vitrin.tsx)
   aynı cümleler, aynı cihaz anlatımları ve aynı özellik listesi; biri değişince öteki de değişir. */

const TURUNCU = "#E5382C";
const appYazi: React.CSSProperties = { fontFamily: "ui-serif, 'New York', Georgia, serif", fontWeight: 700, lineHeight: 1 };
const mono: React.CSSProperties = { fontFamily: "var(--font-grotesk)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase" };
const serif: React.CSSProperties = { fontFamily: "var(--font-serif, Georgia), Georgia, serif" };
const bolum: React.CSSProperties = { maxWidth: "1080px", margin: "0 auto", padding: "clamp(3rem, 8vh, 5.5rem) clamp(1.25rem, 5vw, 3rem)" };
const kart: React.CSSProperties = { background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "24px", backdropFilter: "blur(12px)" };

type Madde = { b: string; s: string; yer?: string };
export type NowbyMetin = {
  dil: "tr" | "en";
  alt: string; giris: string; durum: string; yakinda: string; dinle: string; indir: string; indirMs: string;
  film?: { src: string; kapak: string; aciklama: string; etiket: string; baslik: string; metin: string; not: string };
  cihazlarAlt: string; ekranEtiket: string; ekranBaslik: string; ekranGiris: string; ekranlar: (Madde & { c: string; d?: string })[];
  radyoEtiket: string; radyoBaslik: string; radyoMetin: string; radyoIzin: string; radyoRozet: string;
  arabaEtiket: string; arabaBaslik: string; arabaMetin: string; arabaAlt1: string; arabaAlt2: string; arabaNot: string;
  icerikEtiket: string; icerikBaslik: string; icerikGiris: string; icerik: Madde[];
  soruEtiket: string; sorular: string[];
  ilkeler: string; kapanis: string;
  atolye: string; atolyeHref: string; anaSayfa: string;
  destek: string; gizlilik: string; gizlilikHref: string;
};

export const NOWBY_TR: NowbyMetin = {
  dil: "tr",
  alt: "Radyoda şu an ne çalıyor?",
  giris: "nowby. radyolarda tam bu dakika ne çaldığını gösterir, tek dokunuşla dinletir. iPhone, iPad, Mac, Apple TV, Apple Watch, Android ve Windows'ta; ücretsiz, reklamsız, hesapsız.",
  durum: "App Store'da: iPhone, iPad, Mac, Apple TV, Apple Watch, CarPlay",
  yakinda: "Windows için Microsoft Store'da · Android için Google Play'de",
  dinle: "nowby.co: radyoda şu an ne çalıyor",
  indir: "App Store'dan indir",
  indirMs: "Microsoft Store'dan indir",
  cihazlarAlt: "nowby. dört ekranda: Apple TV, MacBook, iPad ve iPhone. Radyolarda şu an çalan şarkılar.",
  ekranEtiket: "Her ekranda",
  ekranBaslik: "Her ekranda aynı frekans.",
  ekranGiris: "nowby. artık cebinde, masanda, bileğinde ve salonunda. Uygulamalar ücretsiz, reklamsız ve hesap istemez; favorilerin iCloud ile bütün Apple cihazlarında seninle gelir.",
  ekranlar: [
    { c: "iPhone", d: "App Store'da", b: "Cebinde, canlı.", s: "Canlı liste, widget, Sürüş modu, alarm." },
    { c: "iPad", d: "App Store'da", b: "Kucağında, üç sütun.", s: "Kenar çubuğu ve şarkı kartlarıyla geniş düzen." },
    { c: "Mac", d: "App Store'da", b: "Masanda, yan panelde.", s: "Çalışırken yanında; altta boydan boya çalar." },
    { c: "Apple TV", d: "App Store'da", b: "Salonda, kocaman.", s: "Salonun radyosu; şarkı kartları büyük ekranda." },
    { c: "Apple Watch", d: "iPhone ile gelir", b: "Bileğinde, tek dokunuş.", s: "Bileğinde radyo; kadranda günün 1 numarası." },
    { c: "Windows", d: "Microsoft Store'da", b: "Bilgisayarında, Store'dan.", s: "Microsoft Store'dan, bilgisayarına kurulan nowby." },
    { c: "Android", d: "Google Play'de", b: "Telefonunda, Play'den.", s: "Google Play'den, telefonuna kurulan nowby." },
    { c: "CarPlay", d: "App Store'da", b: "Arabada, gözün yolda.", s: "Arabada: şimdi çalanlar ve favorilerin; dokun, dinle." },
    { c: "Web", d: "nowby.co", b: "Tarayıcında, kurmadan.", s: "nowby.co'da radyolarda şu an ne çaldığını gör; dinlemek uygulamada." },
  ],
  arabaEtiket: "Arabada",
  arabaBaslik: "Yol boyunca, aynı frekans.",
  arabaMetin: "nowby. artık CarPlay'de: radyolarda şu an çalanlar ve favorilerin araba ekranında. Bir radyoya dokunursun, çalar. Yazı yok, göz yolda kalır.",
  arabaAlt1: "nowby. CarPlay'de: radyolarda şu an çalanlar",
  arabaAlt2: "nowby. CarPlay'de: favori radyolar ve çalan şarkılar",
  arabaNot: "",
  radyoEtiket: "Radyolar için",
  radyoBaslik: "Yalnız izin veren radyolar.",
  radyoMetin: "nowby. yayınları kaydetmez ve aktarmaz; dinleyiciyi radyonun kendi resmî yayınına götürür. Uygulamalarda yalnız yazılı izin veren radyolar yer alır; izin veren radyo aynı gün eklenir, istemeyen aynı gün çıkar.",
  radyoIzin: "Radyonuz için yazın",
  radyoRozet: "Rozet ve şu an çalan kutusu",
  icerikEtiket: "Uygulamada daha fazlası",
  icerikBaslik: "Sitede olmayan şeyler.",
  icerikGiris: "Bunlar yalnız uygulamalarda var; çünkü telefon, saat ya da araba istiyorlar.",
  icerik: [
    { b: "Sürüş modu", s: "Arabada dev düğmeler; ekran kapanmaz, tek dokunuşla radyo değişir.", yer: "iPhone" },
    { b: "Radyo alarmı", s: "Sabah sevdiğin radyoyla uyan; ses yavaş yavaş açılır.", yer: "iPhone · iPad" },
    { b: "Av Defteri", s: "Radyoda yakaladığın şarkıları topla, sanatçıları izle.", yer: "iPhone · iPad · Mac" },
    { b: "Frekansım", s: "Bu ay ne dinledin? Ay sonunda sana özel bir karne.", yer: "iPhone · iPad · Mac" },
    { b: "Birlikte dinle", s: "Bir oda aç, arkadaşına gönder; aynı radyoyu aynı anda dinleyin.", yer: "iPhone · iPad · Mac" },
    { b: "Bileğinde, kadranında", s: "Apple Watch'ta radyo, kadranda günün 1 numarası; ana ekranda widget.", yer: "Apple Watch · widget" },
    { b: "Widget ve Canlı Etkinlik", s: "Favori radyolarında ne çalıyor, uygulamayı açmadan gör ve dinle; çalan şarkı kilit ekranında ve Dinamik Ada'da.", yer: "iPhone" },
    { b: "Bugün nasılsın?", s: "Sakin, enerjik, hüzünlü, odak ya da neşeli: ruh haline uyan, şu an çalan radyolar.", yer: "iPhone" },
    { b: "Siri ile", s: "\"nowby'da Radyo Eksen'i aç\", \"nowby'da ne çalıyor?\", \"nowby'da şarkıyı yakala\".", yer: "iPhone · Siri" },
    { b: "Frekans Falı", s: "Bir frekans seç, kitaplardan bir dize çıksın.", yer: "iPhone · iPad" },
  ],
  soruEtiket: "Atölyenin dört sorusu",
  sorular: ["“Şu an radyoda ne çalıyor?”", "Gözünü ekrandan alır, kulağını şehre verir.", "Şarkıları sayar, insanları değil.", "Frekans Falı'nda kitaplardan bir dize."],
  ilkeler: "Reklam yok · Beğeni yok · Takipçi yok",
  kapanis: "Önce sözler, sonra frekanslar.",
  atolye: "by. atölyesinin bir işi", atolyeHref: "/by", anaSayfa: "/",
  destek: "Soru, öneri ya da eklenmesini istediğin bir radyo", gizlilik: "Gizlilik", gizlilikHref: "/nowby/gizlilik",
};

export const NOWBY_EN: NowbyMetin = {
  dil: "en",
  film: {
    src: "/nowby/film-en.mp4", kapak: "/nowby/film-en-kapak.jpg",
    aciklama: "A glass of tea by a rainy kitchen window at night, with the words: It's 2 a.m. here. Somewhere, it just turned midnight. Then a phone screen: Chase midnight is chosen in the nowby app, and the radio moves to a station in Italy. No speech.",
    etiket: "Chase midnight",
    baslik: "Where is it midnight right now?",
    metin: "Ask nowby. on your iPhone. It finds a place where midnight has just passed and takes you to a radio station there. One night, at 2 a.m. in Istanbul, that place was Italy.",
    not: "The opening scene is made with AI. The app screen is a real recording.",
  },
  alt: "What is playing on the radio right now?",
  giris: "nowby. shows what stations are playing this very minute and lets you listen with one tap. On iPhone, iPad, Mac, Apple TV, Apple Watch, Android and Windows; free, no ads, no account.",
  durum: "On the App Store: iPhone, iPad, Mac, Apple TV, Apple Watch, CarPlay",
  yakinda: "Windows on the Microsoft Store · Android on Google Play",
  dinle: "nowby.co: what's playing right now",
  indir: "Download on the App Store",
  indirMs: "Get it on the Microsoft Store",
  cihazlarAlt: "nowby. on four screens: Apple TV, MacBook, iPad and iPhone, showing what stations are playing right now.",
  ekranEtiket: "On every screen",
  ekranBaslik: "The same frequency, on every screen.",
  ekranGiris: "nowby. is in your pocket, on your desk, on your wrist and in your living room. The apps are free, have no ads and need no account; your favorites follow you across Apple devices through iCloud.",
  ekranlar: [
    { c: "iPhone", d: "On the App Store", b: "In your pocket, live.", s: "Live list, widget, driving mode, alarm." },
    { c: "iPad", d: "On the App Store", b: "On your lap, three columns.", s: "A wide layout with a sidebar and song cards." },
    { c: "Mac", d: "On the App Store", b: "On your desk, in a side panel.", s: "Beside your work, with a full-width player." },
    { c: "Apple TV", d: "On the App Store", b: "In the living room, huge.", s: "The living-room radio, song cards on the big screen." },
    { c: "Apple Watch", d: "Comes with iPhone", b: "On your wrist, one tap.", s: "Radio on your wrist; today's number one on the face." },
    { c: "Windows", d: "On the Microsoft Store", b: "On your PC, from the Store.", s: "nowby. for your PC, from the Microsoft Store." },
    { c: "Android", d: "On Google Play", b: "On your phone, from Play.", s: "nowby. for your phone, from Google Play." },
    { c: "CarPlay", d: "On the App Store", b: "In the car, eyes on the road.", s: "In the car: what's playing now and your favorites; tap and listen." },
    { c: "Web", d: "nowby.co", b: "In your browser, nothing to install.", s: "See what stations are playing right now on nowby.co; listening is in the app." },
  ],
  arabaEtiket: "In the car",
  arabaBaslik: "The same frequency, all the way.",
  arabaMetin: "nowby. is now on CarPlay: what stations are playing right now and your favorites, on the car screen. Tap a station and it plays. No typing, eyes stay on the road.",
  arabaAlt1: "nowby. on CarPlay: what stations are playing now",
  arabaAlt2: "nowby. on CarPlay: favorite stations and their songs",
  arabaNot: "",
  radyoEtiket: "For stations",
  radyoBaslik: "Only stations that said yes.",
  radyoMetin: "nowby. does not record or relay broadcasts; it sends listeners to the station's own official stream. Only stations that have given written permission appear in the apps; a station that says yes is added the same day, and one that would rather not be listed is removed the same day.",
  radyoIzin: "Write to us about your station",
  radyoRozet: "Badge and now-playing box",
  icerikEtiket: "More in the app",
  icerikBaslik: "What the website does not have.",
  icerikGiris: "These live only in the apps, because they need a phone, a watch or a car.",
  icerik: [
    { b: "Driving mode", s: "Big buttons in the car; the screen stays on, one tap changes the station.", yer: "iPhone" },
    { b: "Radio alarm", s: "Wake up to your station; the volume rises slowly.", yer: "iPhone · iPad" },
    { b: "Catch log", s: "Collect the songs you catch on the radio and follow artists.", yer: "iPhone · iPad · Mac" },
    { b: "My frequency", s: "What did you listen to this month? A report card just for you.", yer: "iPhone · iPad · Mac" },
    { b: "Listen together", s: "Open a room, send it to a friend, hear the same station at the same moment.", yer: "iPhone · iPad · Mac" },
    { b: "On your wrist", s: "Radio on Apple Watch, today's number one on the face, a widget on the home screen.", yer: "Apple Watch · widget" },
    { b: "Widgets and Live Activity", s: "See what's playing on your favourite stations and listen without opening the app; the song on your Lock Screen and in the Dynamic Island.", yer: "iPhone" },
    { b: "How are you today?", s: "Calm, energetic, melancholic, focus or cheerful: stations playing right now that fit your mood.", yer: "iPhone" },
    { b: "With Siri", s: "\"Play KEXP on nowby\", \"What's playing on nowby?\", \"Catch this song in nowby\".", yer: "iPhone · Siri" },
    { b: "Frequency Fortune", s: "Pick a frequency and draw a line from the books.", yer: "iPhone · iPad" },
  ],
  soruEtiket: "The workshop's four questions",
  sorular: ["“What's on the radio right now?”", "It takes your eyes off the screen and gives your ears to the city.", "It counts songs, not people.", "A line from the books in the Frequency Fortune."],
  ilkeler: "No ads · No likes · No followers",
  kapanis: "First words, then frequencies.",
  atolye: "A work of the by. workshop", atolyeHref: "/en/by", anaSayfa: "/en",
  destek: "Questions, ideas, or a station you'd like added", gizlilik: "Privacy", gizlilikHref: "/en/nowby/privacy",
};

function Logo({ boy }: { boy: string }) {
  return (
    <span style={{ ...appYazi, fontSize: boy, letterSpacing: "-0.01em" }}>
      nowby<span style={{ color: TURUNCU }}>.</span>
    </span>
  );
}

export function NowbySayfa({ m }: { m: NowbyMetin }) {
  return (
    <main lang={m.dil}>
      <style>{`
        .nb-ekranlar{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width:700px){.nb-ekranlar{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media (min-width:1000px){.nb-ekranlar{grid-template-columns:repeat(3,minmax(0,1fr))}}
        .nb-araba{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width:860px){.nb-araba{grid-template-columns:repeat(2,minmax(0,1fr))}}
        .nb-icerik{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width:760px){.nb-icerik{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media (min-width:1000px){.nb-icerik{grid-template-columns:repeat(3,minmax(0,1fr))}}
        .nb-sorular{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width:760px){.nb-sorular{grid-template-columns:repeat(2,minmax(0,1fr))}}
      `}</style>

      {/* AÇILIŞ */}
      <section style={{ ...bolum, paddingTop: "max(84px, 9vh)", paddingBottom: "1.5rem", textAlign: "center" }}>
        <Logo boy="clamp(3.6rem, 14vw, 6.2rem)" />
        <h1 style={{ ...serif, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(1.6rem, 4.4vw, 2.7rem)", lineHeight: 1.2, marginTop: "1rem" }}>{m.alt}</h1>
        <p style={{ ...serif, fontSize: "clamp(1.1rem, 2.4vw, 1.4rem)", lineHeight: 1.55, margin: "1.3rem auto 0", maxWidth: "640px", opacity: 0.85 }}>{m.giris}</p>
        <p style={{ ...mono, color: TURUNCU, marginTop: "1.6rem" }}>{m.durum}</p>
        <p style={{ ...mono, opacity: 0.6, marginTop: "0.6rem" }}>{m.yakinda}</p>
        <div style={{ marginTop: "1.4rem" }}>
          <MagazaRozetleri dil={m.dil === "en" ? "en" : "tr"} rozetler={[
            { magaza: "app-store", href: NOWBY_APP_STORE },
            { magaza: "google-play", href: NOWBY_PLAY },
            { magaza: "microsoft-store", href: NOWBY_MS_STORE },
          ]} />
        </div>
        <p style={{ marginTop: "1rem" }}>
          <a href="https://nowby.co" style={{ ...mono, color: TURUNCU, textDecoration: "none" }}>{m.dinle} →</a>
        </p>
      </section>

      {/* LANSMAN SAHNESİ */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 clamp(0.75rem, 3vw, 2rem)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={m.dil === "en" ? "/nowby/cihazlar-2-en.webp" : "/nowby/cihazlar-2.webp"} alt={m.cihazlarAlt} width={2400} height={1240} style={{ width: "100%", height: "auto", display: "block" }} />
      </section>

      {/* FİLM: "Gece yarısını kovala" (23 Ara 2026). Yapay zekâ sahnesi etiketli; radyo yayını sesi yok. */}
      {m.film && (
        <section className="nb-film" style={bolum} aria-labelledby="nb-film-baslik">
          <style>{`.nb-film{display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:clamp(1.8rem,6vw,5rem);align-items:center}.nb-film video{width:100%;aspect-ratio:9/16;display:block;background:#0B1A2E;border-radius:24px}@media(max-width:760px){.nb-film{grid-template-columns:1fr;text-align:center}.nb-film video{max-width:320px;margin:0 auto}.nb-film-yazi{order:-1}}`}</style>
          <video src={m.film.src} poster={m.film.kapak} controls playsInline preload="none" aria-label={m.film.aciklama} />
          <div className="nb-film-yazi">
            <p style={{ ...mono, opacity: 0.6 }}>{m.film.etiket}</p>
            <h2 id="nb-film-baslik" style={{ ...serif, fontWeight: 400, fontSize: "clamp(2rem, 5.4vw, 3.4rem)", lineHeight: 1.1, marginTop: "0.8rem", textWrap: "balance" }}>{m.film.baslik}</h2>
            <p style={{ marginTop: "1rem", lineHeight: 1.65, opacity: 0.85 }}>{m.film.metin}</p>
            <p style={{ marginTop: "1rem", lineHeight: 1.55, opacity: 0.7, fontSize: "0.9rem" }}>{m.film.not}</p>
          </div>
        </section>
      )}

      {/* HER EKRANDA */}
      <section style={bolum}>
        <p style={{ ...mono, opacity: 0.6, textAlign: "center" }}>{m.ekranEtiket}</p>
        <h2 style={{ ...serif, fontWeight: 400, fontSize: "clamp(2rem, 5.4vw, 3.4rem)", lineHeight: 1.1, marginTop: "0.8rem", textAlign: "center" }}>{m.ekranBaslik}</h2>
        <p style={{ marginTop: "1rem", lineHeight: 1.65, opacity: 0.85, maxWidth: "640px", marginLeft: "auto", marginRight: "auto", textAlign: "center" }}>{m.ekranGiris}</p>
        <div className="nb-ekranlar" style={{ marginTop: "2.2rem" }}>
          {m.ekranlar.map((e) => (
            <div key={e.c} style={{ ...kart, padding: "1.3rem 1.2rem" }}>
              <p style={{ ...mono, color: TURUNCU, textTransform: "none", letterSpacing: "0.04em", fontSize: "0.85rem", display: "flex", justifyContent: "space-between", gap: "0.5rem" }}>
                <span>{e.c}</span>
                {e.d && <span style={{ opacity: 0.6, color: "var(--ink)" }}>{e.d}</span>}
              </p>
              <h3 style={{ ...serif, fontSize: "1.25rem", fontWeight: 600, marginTop: "0.6rem", lineHeight: 1.25 }}>{e.b}</h3>
              <p style={{ marginTop: "0.5rem", lineHeight: 1.55, opacity: 0.78, fontSize: "0.95rem" }}>{e.s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* İÇİNDE NELER VAR */}
      <section style={bolum}>
        <p style={{ ...mono, opacity: 0.6 }}>{m.icerikEtiket}</p>
        <h2 style={{ ...serif, fontWeight: 400, fontSize: "clamp(1.8rem, 4.6vw, 2.8rem)", lineHeight: 1.15, marginTop: "0.8rem" }}>{m.icerikBaslik}</h2>
        <p style={{ marginTop: "0.8rem", lineHeight: 1.65, opacity: 0.85, maxWidth: "680px" }}>{m.icerikGiris}</p>
        <div className="nb-icerik" style={{ marginTop: "1.6rem" }}>
          {m.icerik.map((i, n) => (
            <div key={i.b} style={{ ...kart, padding: "clamp(1.3rem, 3vw, 1.8rem)" }}>
              <span style={{ ...appYazi, fontSize: "2.2rem", color: TURUNCU }}>{String(n + 1).padStart(2, "0")}</span>
              <h3 style={{ ...serif, fontSize: "1.35rem", marginTop: "0.7rem", fontWeight: 600 }}>{i.b}</h3>
              <p style={{ marginTop: "0.5rem", lineHeight: 1.6, opacity: 0.8 }}>{i.s}</p>
              {i.yer && <p style={{ ...mono, opacity: 0.55, marginTop: "0.9rem", textTransform: "none", letterSpacing: "0.04em" }}>{i.yer}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ARABADA — CarPlay (19 Kas 2026: iOS 1.0.3 ile App Store'da) */}
      <section style={bolum}>
        <p style={{ ...mono, opacity: 0.6, textAlign: "center" }}>{m.arabaEtiket}</p>
        <h2 style={{ ...serif, fontWeight: 400, fontSize: "clamp(2rem, 5.4vw, 3.4rem)", lineHeight: 1.1, marginTop: "0.8rem", textAlign: "center" }}>{m.arabaBaslik}</h2>
        <p style={{ marginTop: "1rem", lineHeight: 1.65, opacity: 0.85, maxWidth: "640px", marginLeft: "auto", marginRight: "auto", textAlign: "center" }}>{m.arabaMetin}</p>
        <div className="nb-araba" style={{ marginTop: "2rem" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/nowby/carplay-simdi.jpg" alt={m.arabaAlt1} width={1400} height={845} loading="lazy" style={{ width: "100%", height: "auto", borderRadius: "18px", display: "block" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/nowby/carplay-favoriler.jpg" alt={m.arabaAlt2} width={1400} height={845} loading="lazy" style={{ width: "100%", height: "auto", borderRadius: "18px", display: "block" }} />
        </div>
        {m.arabaNot && <p style={{ ...mono, opacity: 0.6, marginTop: "1.2rem", textAlign: "center" }}>{m.arabaNot}</p>}
      </section>

      {/* RADYOLAR İÇİN — 19 Kas 2026: uygulamalar yalnız yazılı izinli radyoları gösterir */}
      <section style={{ ...bolum, maxWidth: "900px" }}>
        <p style={{ ...mono, opacity: 0.6 }}>{m.radyoEtiket}</p>
        <h2 style={{ ...serif, fontWeight: 400, fontSize: "clamp(1.8rem, 4.6vw, 2.8rem)", lineHeight: 1.15, marginTop: "0.8rem" }}>{m.radyoBaslik}</h2>
        <p style={{ marginTop: "1rem", lineHeight: 1.65, opacity: 0.85, maxWidth: "680px" }}>{m.radyoMetin}</p>
        <p style={{ marginTop: "1.4rem", display: "flex", gap: "1.4rem", flexWrap: "wrap" }}>
          <a href={`mailto:${DESTEK_EMAIL}?subject=nowby.`} style={{ ...mono, color: TURUNCU, textDecoration: "none" }}>{m.radyoIzin} →</a>
          <a href="https://nowby.co/rozet" style={{ ...mono, color: TURUNCU, textDecoration: "none" }}>{m.radyoRozet} →</a>
        </p>
        <NowbyIlkeler dil={m.dil} />
        <IzinliRadyolar dil={m.dil} />
      </section>

      {/* DÖRT SORU */}
      <section style={{ ...bolum, maxWidth: "900px" }}>
        <p style={{ ...mono, opacity: 0.6 }}>{m.soruEtiket}</p>
        <div className="nb-sorular" style={{ marginTop: "1.4rem" }}>
          {m.sorular.map((s) => (
            <p key={s} style={{ ...serif, fontStyle: "italic", fontSize: "clamp(1.2rem, 2.6vw, 1.5rem)", lineHeight: 1.4, borderTop: "1px solid var(--glass-border)", paddingTop: "1rem" }}>{s}</p>
          ))}
        </div>
      </section>

      {/* KAPANIŞ */}
      <section style={{ ...bolum, textAlign: "center", paddingBottom: "clamp(4rem, 12vh, 7rem)" }}>
        <Logo boy="3rem" />
        <p style={{ ...serif, fontStyle: "italic", fontSize: "clamp(1.2rem, 2.8vw, 1.6rem)", marginTop: "1.1rem" }}>{m.kapanis}</p>
        <p style={{ ...mono, color: TURUNCU, marginTop: "1.2rem" }}>{m.ilkeler}</p>
        <p style={{ marginTop: "1.6rem" }}>
          <a href="https://nowby.co" style={{ ...mono, color: TURUNCU, textDecoration: "none" }}>{m.dinle}</a>
        </p>
        <p style={{ marginTop: "2.4rem", lineHeight: 1.6, opacity: 0.85 }}>
          {m.destek}: <a href={`mailto:${DESTEK_EMAIL}`} style={{ color: "var(--ink)", textDecoration: "underline" }}>{DESTEK_EMAIL}</a>
          {" · "}<Link href={m.gizlilikHref} style={{ color: "inherit" }}>{m.gizlilik}</Link>
        </p>
        <p style={{ ...mono, opacity: 0.6, marginTop: "1.6rem" }}><Link href={m.atolyeHref} style={{ color: "inherit", textDecoration: "none" }}>{m.atolye}</Link></p>
        <p style={{ marginTop: "1.2rem", opacity: 0.7 }}><Link href={m.anaSayfa} style={{ color: "inherit" }}>berkaydogan.co</Link></p>
      </section>
    </main>
  );
}
