import Link from "next/link";

/* writtenby. — by. atölyesinin üçüncü işi, hereby.'nin içinde yaşar.
   Dünyanın yazdığı kitap (Dünya 2027, İstanbul'dan başladı): günde tek soru, bulunduğun yerden tek satır, yıl bitince basılı kitap. */

const MOR = "#E5382C";
const appYazi: React.CSSProperties = { fontFamily: "ui-serif, 'New York', Georgia, serif", fontWeight: 700, lineHeight: 1 };
const mono: React.CSSProperties = { fontFamily: "var(--font-grotesk)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase" };
const serif: React.CSSProperties = { fontFamily: "var(--font-serif, Georgia), Georgia, serif" };
const bolum: React.CSSProperties = { maxWidth: "1080px", margin: "0 auto", padding: "clamp(3rem, 8vh, 5.5rem) clamp(1.25rem, 5vw, 3rem)" };
const kart: React.CSSProperties = { background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "24px", backdropFilter: "blur(12px)" };

type Adim = { b: string; s: string };
export type WrittenbyMetin = {
  dil: "tr" | "en";
  alt: string; giris: string; telefon: string; deneme: string;
  nasilEtiket: string; adimlar: Adim[];
  izinEtiket: string; izinBaslik: string; izinler: string[];
  kitapEtiket: string; kitapBaslik: string; kitapMetin: string;
  ornekEtiket: string; ornekSoru: string;
  yaz: string; eskiAd: string; yakinda: string; herebyLink: string; herebyHref: string;
  atolye: string; atolyeHref: string; anaSayfa: string;
  sanatci?: { etiket: string; baslik: string; metin: string; link: string; href: string };
};

export const WRITTENBY_TR: WrittenbyMetin = {
  dil: "tr",
  alt: "Dünyanın yazdığı kitap",
  giris: "Her gün herkese aynı soru. Bulunduğun yerden tek bir satır. Yıl bitince bu satırlardan basılı bir kitap.",
  telefon: "writtenby. ekranı: günün sorusu, tek satır ve basım izni",
  deneme: "Dünya 2027 başladı · 31 Aralık'a kadar açık",
  nasilEtiket: "Nasıl işler",
  adimlar: [
    { b: "Günün sorusu.", s: "Her gün herkese aynı soru gelir; şimdilik Türkçe ve İngilizce. İstersen soruyu bırakıp özgür bir satır da yazabilirsin." },
    { b: "Tek satır.", s: "Bulunduğun yerden, kendi dilinde, en fazla 140 karakter. Günde yalnız bir satır; yazdıktan sonra değişmez." },
    { b: "Yerinde okunur.", s: "Satırını o yere gelenler okur. Beğeni yok, sıralama yok, takipçi yok." },
    { b: "Yıl bitince kitap.", s: "Satırlar Berkay Doğan tarafından derlenir ve basılı bir kitap olur. Satırın kitaba girerse bunu uygulamada, Satırlarım'da görürsün." },
  ],
  izinEtiket: "Senin satırın",
  izinBaslik: "Basım iznini sen verirsin.",
  izinler: [
    "Basım izni kendiliğinden kapalıdır; sen açmadıkça hiçbir satır kitaba girmez.",
    "İzin vermesen de satırın yazdığın yerde okunabilir.",
    "Seçilirse satırın mahlasınla ya da adsız basılır.",
    "Satırın kendi dilinde durur; çevirisi ancak sen ayrıca izin verirsen basılır.",
    "Basım izni 18 yaş ve üstü içindir.",
    "Kitap satılabilir; satırı basılanlara ödeme yapılmaz.",
    "Kitap hazırlanırken satırını, dilini bilen gönüllü bir okur da görebilir.",
    "Kitap baskıya gidene kadar iznini geri alabilir, satırını tamamen çekebilirsin.",
    "Satırlarda telefon, e-posta ya da link paylaşılamaz; şikâyet edilen satırlar incelenir.",
  ],
  kitapEtiket: "İlk kitap",
  kitapBaslik: "Dünya 2027",
  kitapMetin: "1 Ocak 2027'de İstanbul'dan başladı, 31 Aralık'ta kapanıyor. Nerede olursan ol yazabilirsin: bir iskeleden, bir mutfaktan, bir gece otobüsünden. Herkese aynı soru, herkes kendi dilinde. Kitaba girmek bir ödül değil, bir derleme kararı.",
  ornekEtiket: "Bir günün sorusu",
  ornekSoru: "Bugün nerede durdun?",
  yaz: "Yazmak için hereby. uygulamasını indir, Kitap bölümünü aç.",
  eskiAd: "Uygulamanın eski sürümlerinde adı İstanbul 2027; aynı kitap.",
  yakinda: "writtenby., iPhone'da ve Android'de hereby.'nin içinde.",
  herebyLink: "hereby.'yi tanı", herebyHref: "/hereby",
  atolye: "by. atölyesinin bir işi", atolyeHref: "/by", anaSayfa: "/",
  sanatci: {
    etiket: "İkinci katman",
    baslik: "Dünyanın satırları arasında, imzalı sayfalar.",
    metin: "Seçilmiş sanatçılar kendi eserleriyle writtenby.'de yer alır; konu serbest, biçim serbest. Günü geldiğinde dünyanın satırlarıyla aynı kitapta buluşurlar.",
    link: "Sanatçılar için", href: "/writtenby/sanatcilar",
  },
};

export const WRITTENBY_EN: WrittenbyMetin = {
  dil: "en",
  alt: "A book written by the world",
  giris: "The same question for everyone, every day. One line from where you stand. Once the year is over, a printed book made of those lines.",
  telefon: "The writtenby. screen: the question of the day, one line and print permission",
  deneme: "World 2027 has begun · Open until December 31",
  nasilEtiket: "How it works",
  adimlar: [
    { b: "The question of the day.", s: "Every day everyone gets the same question, in Turkish and English for now. You can also skip it and write a free line." },
    { b: "One line.", s: "From where you are, in your own language, up to 140 characters. Only one line a day; it can't be changed once written." },
    { b: "Read where it was written.", s: "Those who come to that place can read your line. No likes, no rankings, no followers." },
    { b: "A book once the year is over.", s: "Berkay Doğan compiles the lines into a printed book. If your line is in it, you'll see that in the app, under My lines." },
  ],
  izinEtiket: "Your line",
  izinBaslik: "Print permission is yours to give.",
  izinler: [
    "Print permission is off by default; no line enters the book unless you turn it on.",
    "Even without it, your line can be read where you wrote it.",
    "If chosen, your line is printed under your pen name or anonymously.",
    "Your line stays in its own language; a translation is printed only if you also give permission for it.",
    "Print permission is for people aged 18 and over.",
    "The book may be sold; contributors aren't paid.",
    "While the book is being made, a volunteer who reads your language may see your line.",
    "Until the book goes to print, you can revoke permission or withdraw your line entirely.",
    "Lines can't include phone numbers, emails or links; reported lines are reviewed.",
  ],
  kitapEtiket: "The first book",
  kitapBaslik: "World 2027",
  kitapMetin: "It began in Istanbul on January 1, 2027 and closes on December 31. Wherever you are, you can write: from a pier, a kitchen, a night bus. The same question for everyone, each in their own language. Getting into the book isn't a prize, it's an editorial choice.",
  ornekEtiket: "One day's question",
  ornekSoru: "Where did you stop today?",
  yaz: "To write, download the hereby. app and open the Book tab.",
  eskiAd: "Older versions of the app call it Istanbul 2027; it's the same book.",
  yakinda: "writtenby. is inside hereby., on iPhone and Android.",
  herebyLink: "Meet hereby.", herebyHref: "/en/hereby",
  atolye: "A work of the by. workshop", atolyeHref: "/en/by", anaSayfa: "/en",
  sanatci: {
    etiket: "The second layer",
    baslik: "Among the world's lines, signed pages.",
    metin: "Selected artists take their place on writtenby. with their own work; any subject, any form. When the day comes, they meet the world's lines in the same book.",
    link: "For artists", href: "/en/writtenby/artists",
  },
};

function Logo({ boy }: { boy: string }) {
  return (
    <span style={{ ...appYazi, fontSize: boy, letterSpacing: "-0.01em" }}>
      written<span style={{ color: MOR }}>by.</span>
    </span>
  );
}

// .wb-ekran: ekran kaydının (590×1282) yalnız soru + satır bölümü, 326–779 arası. Uygulamanın üstünde 2.1'e kadar eski kitap adı yazıyor; 2.1 çıkınca tam ekran yeniden çekilecek.
export function WrittenbySayfa({ m }: { m: WrittenbyMetin }) {
  return (
    <main lang={m.dil}>
      <style>{`
        .wb-telefon{width:clamp(270px,35vw,410px);padding:clamp(14px,1.6vw,20px) clamp(4px,.6vw,8px);border-radius:30px;
          background:#000;box-shadow:0 40px 80px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.1)}
        .wb-ekran{aspect-ratio:590/453;overflow:hidden}
        .wb-telefon video{height:auto!important;margin-top:-55.25%}
        .wb-acilis{display:grid;gap:clamp(2rem,5vw,3.5rem);grid-template-columns:minmax(0,1fr);align-items:center;justify-items:center;text-align:center}
        @media (min-width:1000px){.wb-acilis{grid-template-columns:minmax(0,1.2fr) auto;justify-items:start;text-align:left}}
        .wb-adimlar{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width:760px){.wb-adimlar{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media (prefers-reduced-motion: reduce){.wb-telefon{display:none}}
      `}</style>

      {/* AÇILIŞ */}
      <section style={{ ...bolum, paddingTop: "max(84px, 9vh)" }}>
        <div className="wb-acilis">
          <div>
            <Logo boy="clamp(3.4rem, 13vw, 5.6rem)" />
            <p style={{ ...serif, fontStyle: "italic", fontSize: "clamp(1.4rem, 3.4vw, 2.1rem)", marginTop: "0.9rem" }}>{m.alt}</p>
            <p style={{ ...serif, fontSize: "clamp(1.15rem, 2.4vw, 1.45rem)", lineHeight: 1.55, marginTop: "1.4rem", maxWidth: "560px", opacity: 0.85 }}>{m.giris}</p>
            <p style={{ ...mono, color: MOR, marginTop: "1.6rem" }}>{m.deneme}</p>
            <p style={{ ...serif, fontSize: "1.08rem", lineHeight: 1.5, marginTop: "0.9rem" }}>{m.yaz}</p>
            {/* 1 Oca 2027: bağlantı müze sayfasına gidiyordu; yazmak isteyen doğrudan mağazaya ulaşsın */}
            <p style={{ ...serif, fontSize: "1.08rem", marginTop: "0.5rem", wordSpacing: 0 }}>
              {([["App Store", "https://apps.apple.com/app/id6825787016"], ["Google Play", "https://play.google.com/store/apps/details?id=co.berkaydogan.hereby"]] as const).map(([ad, href]) => (
                <a key={ad} href={href} style={{ textDecoration: "underline", textUnderlineOffset: "4px", display: "inline-flex", alignItems: "center", minHeight: "44px", margin: "0 0.7rem" }}>{ad}</a>
              ))}
            </p>
            <p style={{ ...serif, fontSize: "0.98rem", lineHeight: 1.5, marginTop: "0.45rem", opacity: 0.72, textWrap: "balance" }}>{m.eskiAd}</p>
          </div>
          <div className="wb-telefon" style={{ transform: "rotate(2deg)" }}><div className="wb-ekran">
            <video src={m.dil === "en" ? "/writtenby/ekran-2027-en.mp4" : "/writtenby/ekran-2027.mp4"} poster={m.dil === "en" ? "/writtenby/poster-2027-en.jpg" : "/writtenby/poster-2027.jpg"} autoPlay muted loop playsInline preload="metadata" aria-label={m.telefon}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div></div>
        </div>
      </section>

      {/* NASIL İŞLER */}
      <section style={bolum}>
        <p style={{ ...mono, opacity: 0.6 }}>{m.nasilEtiket}</p>
        <div className="wb-adimlar" style={{ marginTop: "1.6rem" }}>
          {m.adimlar.map((a, n) => (
            <div key={a.b} style={{ ...kart, padding: "clamp(1.3rem, 3vw, 1.9rem)" }}>
              <span style={{ ...appYazi, fontSize: "2.6rem", color: MOR }}>{n + 1}</span>
              <h2 style={{ ...serif, fontSize: "1.45rem", marginTop: "0.8rem", fontWeight: 600 }}>{a.b}</h2>
              <p style={{ marginTop: "0.5rem", lineHeight: 1.6, opacity: 0.8 }}>{a.s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BİR GÜNÜN SORUSU */}
      <section style={{ ...bolum, textAlign: "center" }}>
        <p style={{ ...mono, color: MOR }}>{m.ornekEtiket}</p>
        <p style={{ ...serif, fontStyle: "italic", fontWeight: 700, fontSize: "clamp(2.4rem, 7vw, 4.4rem)", lineHeight: 1.1, marginTop: "1rem" }}>{m.ornekSoru}</p>
      </section>

      {/* SENİN SATIRIN */}
      <section style={{ ...bolum, maxWidth: "860px" }}>
        <p style={{ ...mono, opacity: 0.6 }}>{m.izinEtiket}</p>
        <h2 style={{ ...serif, fontSize: "clamp(1.7rem, 4.4vw, 2.6rem)", lineHeight: 1.2, marginTop: "0.8rem", fontWeight: 400 }}>{m.izinBaslik}</h2>
        <ul style={{ listStyle: "none", padding: 0, marginTop: "1.6rem", display: "grid", gap: "0.9rem" }}>
          {m.izinler.map((i) => (
            <li key={i} style={{ display: "flex", gap: "0.8rem", lineHeight: 1.6, fontSize: "1.05rem" }}>
              <span aria-hidden style={{ color: MOR, flexShrink: 0 }}>—</span><span style={{ opacity: 0.85 }}>{i}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* İLK KİTAP */}
      <section style={bolum}>
        <div style={{ ...kart, padding: "clamp(2rem, 6vw, 3.5rem)", textAlign: "center" }}>
          <p style={{ ...mono, opacity: 0.6 }}>{m.kitapEtiket}</p>
          <h2 style={{ ...appYazi, fontSize: "clamp(3rem, 10vw, 5.5rem)", marginTop: "0.8rem" }}>{m.kitapBaslik}</h2>
          <p style={{ ...serif, fontSize: "clamp(1.1rem, 2.4vw, 1.35rem)", lineHeight: 1.6, maxWidth: "620px", margin: "1.2rem auto 0", opacity: 0.85 }}>{m.kitapMetin}</p>
        </div>
      </section>

      {/* İKİNCİ KATMAN: SANATÇILAR */}
      {m.sanatci && (
        <section style={{ ...bolum, maxWidth: "860px", textAlign: "center" }}>
          <p style={{ ...mono, color: MOR }}>{m.sanatci.etiket}</p>
          <h2 style={{ ...serif, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(1.8rem, 5vw, 2.8rem)", lineHeight: 1.2, marginTop: "0.9rem" }}>{m.sanatci.baslik}</h2>
          <p style={{ ...serif, fontSize: "clamp(1.1rem, 2.4vw, 1.3rem)", lineHeight: 1.6, maxWidth: "600px", margin: "1.1rem auto 0", opacity: 0.85 }}>{m.sanatci.metin}</p>
          <p style={{ marginTop: "1.6rem" }}>
            <Link href={m.sanatci.href} style={{ ...mono, color: MOR, textDecoration: "none" }}>{m.sanatci.link}</Link>
          </p>
        </section>
      )}

      {/* KAPANIŞ */}
      <section style={{ ...bolum, textAlign: "center", paddingBottom: "clamp(4rem, 12vh, 7rem)" }}>
        <Logo boy="3rem" />
        <p style={{ ...serif, fontSize: "clamp(1.15rem, 2.6vw, 1.5rem)", marginTop: "1.2rem" }}>{m.yakinda}</p>
        <p style={{ marginTop: "1.4rem" }}>
          <Link href={m.herebyHref} style={{ ...mono, color: MOR, textDecoration: "none" }}>{m.herebyLink}</Link>
        </p>
        <p style={{ ...mono, opacity: 0.6, marginTop: "2.4rem" }}><Link href={m.atolyeHref} style={{ color: "inherit", textDecoration: "none" }}>{m.atolye}</Link></p>
        <p style={{ marginTop: "1.2rem", opacity: 0.7 }}><Link href={m.anaSayfa} style={{ color: "inherit" }}>berkaydogan.co</Link></p>
      </section>
    </main>
  );
}
