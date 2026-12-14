import Link from "next/link";
import { DurusmaVideo } from "./DurusmaVideo";
import { MagazaRozetleri, type Magaza } from "./MagazaRozetleri";

/* by. — Berkay Doğan'ın uygulama atölyesi. hereby., nowby. ve writtenby. bu atölyenin işleri.
   İşaret: New York Bold "by" (maske görseli) + mordan (hereby) turuncuya (nowby) akan nokta.
   Her iş kendi bölümünde: nowby beş cihazlık sahneyle, hereby ve writtenby gerçek ekran videosu + adımlarla. */

const MOR = "#E5382C";
const GECIS = MOR;
const VURGU = "#3FB8C0"; // yazıdaki vurgu turkuaz; kızıl yalnız nokta ve işaretlerde (DESIGN.md, 5 Ara Berkay onayı)
const appYazi: React.CSSProperties = { fontFamily: "'Bodoni 72', 'Bodoni Moda', Didot, 'Libre Caslon Display', 'Times New Roman', serif", fontWeight: 400, lineHeight: 1 }; // Yön B: by. sayfası baştan sona Bodoni
const mono: React.CSSProperties = { fontFamily: "var(--font-grotesk)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase" };
const serif: React.CSSProperties = { fontFamily: "var(--font-serif, Georgia), Georgia, serif" };
const bolum: React.CSSProperties = { maxWidth: "1180px", margin: "0 auto", padding: "clamp(3rem, 8vh, 5.5rem) clamp(1.25rem, 5vw, 3rem)" };
const kart: React.CSSProperties = { background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "24px", backdropFilter: "blur(12px)" };

// "by" glifi New York Bold'dan maske olarak (her cihazda aynı çizim, rengi temadan gelir); 634×600 oran.
export function Isaret({ boy }: { boy: string }) {
  return (
    <span role="img" aria-label="by." style={{ display: "inline-flex", alignItems: "flex-end", fontSize: boy, lineHeight: 1 }}>
      <span aria-hidden style={{
        display: "inline-block", width: "1.0567em", height: "1em", background: "currentColor",
        WebkitMaskImage: "url(/by/by-maske.png)", maskImage: "url(/by/by-maske.png)",
        WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
      }} />
      <span aria-hidden style={{ display: "inline-block", width: "0.2em", height: "0.2em", borderRadius: "50%", marginLeft: "0.04em", marginBottom: "0.235em", background: GECIS }} />
    </span>
  );
}

type Adim = { b: string; s: string };
type Cihaz = { tur: "tv" | "mac" | "ipad" | "iphone" | "saat"; c: string; b: string; s: string; alt: string };
type Is = {
  id: string; ad: string; renk: string; soru: string; href: string; link: string; m: string; ilke: string;
  video?: string; poster?: string; telefon?: string;
  adimlar?: Adim[];
  cihazBaslik?: string; cihazlar?: Cihaz[];
  ek?: { etiket: string; link: string; href: string };
  /* Nerede var: platform ve durum (App Store'da, Testte, Yakında…); href varsa mağazaya gider. */
  durum?: { c: string; d: string; href?: string }[];
};
type Soru = { b: string; s: string; h: string; n: string };
/* Yön B vitrini (4 Ara 2026): dört uygulama aynı boyda kareler. Cümleler uygulama sayfalarının onaylı metinlerinden. */
type VitrinKare = {
  id: string; ad: string; soru: string; islev?: string; cumle: string; href: string;
  gorsel: string; gorselAlt: string; tur: "telefon" | "kare";
  platform: string;
  rozetler?: { magaza: Magaza; href: string }[];
  icinde?: string;
};
export type AtolyeMetin = {
  dil: "tr" | "en";
  vitrin: VitrinKare[]; birlikte: string;
  alt: string; giris: string;
  byEtiket: string; by: [string, string, string]; islerEtiket: string; isler: Is[];
  soruEtiket: string; soruBaslik: string; sorular: Soru[];
  kapanis: string; ilkeler: string; studio: string; studioHref: string; anaSayfa: string;
  kanal: { etiket: string; baslik: string; video: string; videoBaslik: string; alt: string; link: string; href: string };
};

const CIHAZ_GORSEL: Record<Cihaz["tur"], [string, number, number]> = {
  tv: ["/by/cihaz/tv.jpg", 1600, 900],
  mac: ["/by/cihaz/mac.jpg", 1400, 767],
  ipad: ["/by/cihaz/ipad.jpg", 825, 1100],
  iphone: ["/by/cihaz/iphone.jpg", 557, 1240],
  saat: ["/by/cihaz/saat.jpg", 416, 496],
};

function CihazKarti({ d, dil }: { d: Cihaz; dil: "tr" | "en" }) {
  const [tr, w, h] = CIHAZ_GORSEL[d.tur];
  // İngilizce sayfada ekranlar da İngilizce (aynı boyutta /by/cihaz/<cihaz>-en.jpg).
  const src = dil === "en" ? tr.replace(".jpg", "-en.jpg") : tr;
  return (
    <figure className={`cz-kart cz-${d.tur}`}>
      <div className="cz-sahne">
        <div className="cz-cerceve"><img src={src} alt={d.alt} width={w} height={h} loading="lazy" decoding="async" /></div>
      </div>
      <figcaption>
        <span style={{ ...mono, color: VURGU }}>{d.c}</span>
        <span style={{ ...serif, display: "block", fontSize: "clamp(1.3rem, 2.6vw, 1.6rem)", marginTop: "0.45rem" }}>{d.b}</span>
        <span style={{ display: "block", marginTop: "0.35rem", lineHeight: 1.5, opacity: 0.7, fontSize: "0.95rem" }}>{d.s}</span>
      </figcaption>
    </figure>
  );
}

function Baslik({ i }: { i: Is }) {
  return (
    <div>
      <p style={{ ...mono, color: VURGU }}>{i.soru}</p>
      <h2 style={{ ...appYazi, fontSize: "clamp(3.2rem, 9vw, 5.4rem)", marginTop: "0.5rem" }}>
        {i.ad}<span style={{ color: i.renk }}>.</span>
      </h2>
      <p style={{ ...serif, marginTop: "1.2rem", lineHeight: 1.6, fontSize: "clamp(1.1rem, 2.2vw, 1.3rem)", opacity: 0.88, maxWidth: "560px" }}>{i.m}</p>
      <p style={{ ...serif, fontStyle: "italic", marginTop: "1.2rem", fontSize: "clamp(1.2rem, 2.6vw, 1.5rem)", color: VURGU }}>“{i.ilke}”</p>
    </div>
  );
}

function Adimlar({ i }: { i: Is }) {
  return (
    <ol style={{ listStyle: "none", padding: 0, margin: "2rem 0 0", display: "grid", gap: "0.9rem" }}>
      {i.adimlar!.map((a, n) => (
        <li key={a.b} style={{ ...kart, padding: "1.2rem 1.4rem", display: "flex", gap: "1.1rem", alignItems: "baseline" }}>
          <span style={{ ...appYazi, fontSize: "2rem", color: VURGU, flexShrink: 0 }}>{n + 1}</span>
          <span>
            <span style={{ ...serif, fontSize: "1.3rem", fontWeight: 600 }}>{a.b}</span>
            <span style={{ display: "block", marginTop: "0.3rem", lineHeight: 1.55, opacity: 0.78 }}>{a.s}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function Durum({ i }: { i: Is }) {
  if (!i.durum) return null;
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: "1.8rem 0 0", display: "flex", flexWrap: "wrap", gap: "0.7rem 1.6rem" }}>
      {i.durum.map((d) => {
        const ic = (
          <>
            <span style={{ fontWeight: 600 }}>{d.c}</span>
            <span style={{ ...mono, fontSize: "0.62rem", color: d.href ? VURGU : "inherit", opacity: d.href ? 1 : 0.6 }}>{d.d}</span>
          </>
        );
        /* Gazete teması bağlantılara alt çizgi veriyor; bağlantısız satırlar da aynı çizgide, kesik. */
        const st: React.CSSProperties = { display: "inline-flex", alignItems: "baseline", gap: "0.6rem", padding: "2px 0", color: "inherit", textDecoration: "none", fontSize: "0.95rem" };
        const stDuz: React.CSSProperties = { ...st, borderBottom: "1px dashed var(--glass-border)" };
        return (
          <li key={d.c}>
            {d.href ? <a href={d.href} target={d.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={st}>{ic}</a> : <span style={stDuz}>{ic}</span>}
          </li>
        );
      })}
    </ul>
  );
}

function Linkler({ i }: { i: Is }) {
  return (
    <>
    <Durum i={i} />
    <p style={{ marginTop: "1.8rem", display: "flex", gap: "1.6rem", flexWrap: "wrap" }}>
      <Link href={i.href} style={{ ...mono, color: VURGU, textDecoration: "none" }}>{i.link}</Link>
      {i.ek && <Link href={i.ek.href} style={{ ...mono, color: "inherit", opacity: 0.75, textDecoration: "none" }}>{i.ek.etiket} · {i.ek.link}</Link>}
    </p>
    </>
  );
}

const KIZIL = "#E5382C";
const GECE = "#0B1A2E";   // 5 Ara: lacivert
const KAGIT = "#EAF2F9";  // 5 Ara: sabah mavisi
const bodoni: React.CSSProperties = { fontFamily: "'Bodoni 72', 'Bodoni Moda', Didot, 'Libre Caslon Display', 'Times New Roman', serif", fontWeight: 400, lineHeight: 1 };

/** Dev "by." ve nabız gibi atan tek kızıl nokta. */
function DevBy() {
  return (
    <h1 aria-label="by." style={{ ...bodoni, fontSize: "clamp(7rem, 30vw, 17rem)", letterSpacing: "-0.03em", margin: 0, color: KAGIT }}>
      by<span className="bv-nokta" aria-hidden />
    </h1>
  );
}

function Vitrin({ m }: { m: AtolyeMetin }) {
  return (
    <div className="bv-izgara">
      {m.vitrin.map((k) => (
        <article key={k.id} className="bv-kare" id={`kare-${k.id}`}>
          <a href={k.href} className="bv-ust" aria-label={k.ad + "."}>
            <span className="bv-soru">{k.soru}{k.islev && <> · {k.islev}</>}</span>
            <span style={{ ...bodoni, fontSize: "clamp(2.6rem, 5.2vw, 3.6rem)", color: KAGIT }}>{k.ad}<span style={{ color: KIZIL }}>.</span></span>
            <span className="bv-cumle">{k.cumle}</span>
          </a>
          <a href={k.href} className={`bv-sahne ${k.tur === "kare" ? "bv-foto" : "bv-telefon"}`} tabIndex={-1} aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={k.gorsel} alt="" loading="lazy" decoding="async" />
          </a>
          <div className="bv-alt">
            <span className="bv-platform">{k.platform}</span>
            {k.rozetler
              ? <MagazaRozetleri dil={m.dil} ortala={false} boy={40} rozetler={k.rozetler} />
              : <a href={k.href} className="bv-icinde">{k.icinde}</a>}
          </div>
        </article>
      ))}
    </div>
  );
}

export function AtolyeSayfa({ m }: { m: AtolyeMetin }) {
  return (
    <main lang={m.dil}>
      <style>{`
        .by-telefon{width:clamp(220px,30vw,300px);aspect-ratio:9/19.5;border-radius:clamp(30px,4.5vw,44px);overflow:hidden;
          border:clamp(6px,.9vw,9px) solid #141110;background:#000;box-shadow:0 40px 80px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.06);margin:0 auto}
        .by-bolum{display:grid;gap:clamp(2rem,5vw,4rem);grid-template-columns:minmax(0,1fr);align-items:center}
        @media (min-width:900px){.by-bolum{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr)}.by-bolum.ters>:first-child{order:2}}
        .by-isler{display:flex;flex-wrap:wrap;justify-content:center;gap:.7rem;margin-top:2.2rem}
        .by-isler a{display:inline-flex;align-items:baseline;gap:.55rem;padding:.75rem 1.25rem;border-radius:100px;border:1px solid var(--glass-border);text-decoration:none;color:inherit;background:var(--glass-bg);transition:transform .25s ease,border-color .25s ease}
        .by-isler a:hover{transform:translateY(-2px);border-color:currentColor}
        .by-soru{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width:760px){.by-soru{grid-template-columns:auto minmax(0,1fr) minmax(0,1fr)}}
        .by-ayrac{height:1px;max-width:1180px;margin:0 auto;background:linear-gradient(90deg,transparent,var(--glass-border),transparent)}

        /* nowby: beş cihazlık sahne */
        .cz-izgara{display:grid;gap:clamp(1rem,2.5vw,1.6rem);grid-template-columns:minmax(0,1fr);margin-top:2.4rem}
        @media (min-width:760px){.cz-izgara{grid-template-columns:repeat(6,minmax(0,1fr))}.cz-tv,.cz-mac{grid-column:span 3}.cz-ipad,.cz-iphone,.cz-saat{grid-column:span 2}}
        .cz-kart{margin:0;padding:clamp(1.2rem,3vw,1.8rem);border-radius:24px;border:1px solid var(--glass-border);
          background:radial-gradient(120% 90% at 50% 0%,transparent,transparent),var(--glass-bg);display:flex;flex-direction:column;gap:1.3rem}
        .cz-sahne{flex:1;display:flex;align-items:center;justify-content:center;min-height:clamp(200px,28vw,300px)}
        .cz-cerceve img{display:block;width:100%;height:auto}
        .cz-cerceve{background:#000;box-shadow:0 30px 60px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.06);overflow:hidden}
        .cz-tv .cz-cerceve{width:92%;border:7px solid #111;border-radius:10px;position:relative;overflow:visible}
        .cz-tv .cz-cerceve img{border-radius:3px}
        .cz-tv .cz-cerceve::after{content:"";position:absolute;left:50%;bottom:-22px;transform:translateX(-50%);width:26%;height:14px;border-radius:0 0 8px 8px;background:linear-gradient(#1c1a19,#0b0a0a)}
        .cz-mac .cz-cerceve{width:84%;border:8px solid #111;border-bottom-width:12px;border-radius:14px 14px 4px 4px;position:relative;overflow:visible}
        .cz-mac .cz-cerceve img{border-radius:4px}
        .cz-mac .cz-cerceve::after{content:"";position:absolute;left:-12%;right:-12%;bottom:-24px;height:12px;border-radius:2px 2px 12px 12px;background:linear-gradient(#d7d5d2,#8e8b87)}
        .cz-ipad .cz-cerceve{width:min(78%,250px);border:10px solid #111;border-radius:26px}
        .cz-ipad .cz-cerceve img{border-radius:14px}
        .cz-iphone .cz-cerceve{width:min(58%,170px);border:6px solid #111;border-radius:30px}
        .cz-iphone .cz-cerceve img{border-radius:24px}
        .cz-saat .cz-cerceve{width:min(56%,150px);border:9px solid #1b1a19;border-radius:38px;position:relative;overflow:visible}
        .cz-saat .cz-cerceve img{border-radius:28px}
        .cz-saat .cz-cerceve::before,.cz-saat .cz-cerceve::after{content:"";position:absolute;left:12%;right:12%;height:60%;background:linear-gradient(#7a4127,#4e2817);z-index:-1}
        .cz-saat .cz-cerceve::before{bottom:92%;border-radius:12px 12px 0 0}
        .cz-saat .cz-cerceve::after{top:92%;border-radius:0 0 12px 12px}
        .cz-saat .cz-sahne{overflow:hidden}
        @media (prefers-reduced-motion: reduce){.by-telefon video{display:none}}
      `}</style>

      <style>{`
        .by-gece{background:${GECE};color:${KAGIT};margin-top:calc(-1 * var(--gz-bas-yuk, 0px))}
        .bv-nokta{display:inline-block;width:.115em;height:.115em;border-radius:50%;background:${KIZIL};margin-left:.03em;vertical-align:baseline;position:relative;box-shadow:0 0 0 0 ${KIZIL}88;animation:bv-nabiz 2.4s ease-out infinite}
        @keyframes bv-nabiz{0%{box-shadow:0 0 0 0 rgba(229,56,44,.55)}70%{box-shadow:0 0 0 .1em rgba(229,56,44,0)}100%{box-shadow:0 0 0 0 rgba(229,56,44,0)}}
        @media (prefers-reduced-motion: reduce){.bv-nokta{animation:none}}
        .bv-alt-baslik{font-family:var(--font-etiket, system-ui);font-size:.78rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(234,242,249,.62);margin-top:clamp(1.6rem,4.5vw,3.4rem)}
        .bv-izgara{display:grid;gap:clamp(.9rem,2vw,1.4rem);grid-template-columns:minmax(0,1fr);margin-top:clamp(2.5rem,7vh,4.5rem);text-align:left}
        @media (min-width:820px){.bv-izgara{grid-template-columns:repeat(2,minmax(0,1fr))}}
        .bv-kare{display:flex;flex-direction:column;background:#12243D;border:1px solid rgba(234,242,249,.09);border-radius:22px;overflow:hidden}
        .bv-kare a{text-decoration:none!important;color:inherit;border:0!important}
        .bv-ust{display:flex;flex-direction:column;gap:.55rem;padding:clamp(1.4rem,3vw,2rem) clamp(1.4rem,3vw,2rem) 0}
        .bv-soru{font-family:var(--font-etiket, system-ui);font-size:.72rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#93acc6}
        .bv-cumle{font-family:var(--font-etiket, system-ui);font-size:1rem;line-height:1.55;color:rgba(234,242,249,.78);max-width:34em}
        .bv-sahne{display:block;position:relative;height:clamp(220px,26vw,300px);margin-top:1.4rem;overflow:hidden}
        .bv-telefon{display:flex;justify-content:center;background:radial-gradient(80% 90% at 50% 100%,rgba(229,56,44,.10),transparent 70%)}
        .bv-telefon img{width:min(52%,210px);height:auto;align-self:flex-start;margin-top:.4rem;border:7px solid #050505;border-bottom:0;border-radius:34px 34px 0 0;box-shadow:0 0 0 1px rgba(234,242,249,.10),0 30px 60px rgba(0,0,0,.5);transition:transform .5s ease}
        .bv-kare:hover .bv-telefon img{transform:translateY(-10px)}
        .bv-kare img{display:block}
        .bv-foto img{width:100%;height:100%;object-fit:cover;transition:transform .8s ease}
        .bv-kare:hover .bv-foto img{transform:scale(1.03)}
        .bv-alt{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.9rem 1.2rem;padding:1.1rem clamp(1.4rem,3vw,2rem) 1.4rem;border-top:1px solid rgba(234,242,249,.08)}
        .bv-platform{font-family:var(--font-etiket, system-ui);font-size:.74rem;letter-spacing:.06em;color:rgba(234,242,249,.6)}
        .bv-icinde{font-family:var(--font-etiket, system-ui);font-size:.78rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:${KAGIT}!important;padding:.65rem 1rem;border:1px solid rgba(234,242,249,.25)!important;border-radius:10px}
        .bv-sorular{display:grid;grid-template-columns:minmax(0,1fr);gap:0;border-top:1px solid rgba(234,242,249,.12);border-bottom:1px solid rgba(234,242,249,.12);margin-top:1.6rem;text-align:left}
        @media (min-width:820px){.bv-sorular{grid-template-columns:repeat(4,minmax(0,1fr))}.bv-sorular>li+li{border-left:1px solid rgba(234,242,249,.12)}}
        .bv-sorular>li{padding:1.4rem 1.2rem}
        @media (max-width:819px){.bv-sorular>li+li{border-top:1px solid rgba(234,242,249,.12)}}
        .bv-birlikte{font-family:var(--font-etiket, system-ui);font-size:.8rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:${KAGIT}!important;text-decoration:none!important;border-bottom:1px solid ${KIZIL}!important;padding-bottom:.25rem}
      `}</style>

      <div className="by-gece">
        {/* AÇILIŞ (Yön B): dev by., nabız noktası, dört uygulama */}
        <section style={{ ...bolum, paddingTop: "max(96px, 11vh)", textAlign: "center" }}>
          <DevBy />
          <p className="bv-alt-baslik">{m.alt}</p>
          <p style={{ fontFamily: "var(--font-etiket, system-ui)", fontSize: "clamp(1.05rem, 2.2vw, 1.3rem)", maxWidth: "620px", margin: "1.4rem auto 0", lineHeight: 1.55, color: "rgba(234,242,249,.82)" }}>{m.giris}</p>
          <Vitrin m={m} />

          {/* Dört soru: yatay şerit */}
          <div style={{ marginTop: "clamp(3.5rem, 9vh, 5.5rem)", textAlign: "left" }}>
            <p className="bv-soru">{m.soruEtiket}</p>
            <p style={{ ...bodoni, fontSize: "clamp(1.6rem, 3.6vw, 2.4rem)", lineHeight: 1.2, marginTop: ".8rem", maxWidth: "780px" }}>{m.soruBaslik}</p>
            <ol className="bv-sorular" style={{ listStyle: "none", padding: 0 }}>
              {m.sorular.map((q, n) => (
                <li key={q.b}>
                  <span style={{ ...bodoni, fontSize: "2.4rem", color: VURGU }}>{n + 1}</span>
                  <p style={{ ...bodoni, fontSize: "1.45rem", lineHeight: 1.2, marginTop: ".5rem" }}>{q.b}</p>
                  <p style={{ fontFamily: "var(--font-etiket, system-ui)", fontSize: ".92rem", lineHeight: 1.5, marginTop: ".45rem", color: "rgba(234,242,249,.66)" }}>{q.s}</p>
                </li>
              ))}
            </ol>
          </div>
          <p style={{ marginTop: "2.4rem" }}><Link href={m.studioHref} className="bv-birlikte">{m.birlikte}</Link></p>
        </section>

      {/* BY NE DEMEK */}
      <section style={{ ...bolum, maxWidth: "860px" }}>
        <p style={{ ...mono, opacity: 0.6 }}>{m.byEtiket}</p>
        <div style={{ ...serif, fontSize: "clamp(1.25rem, 2.6vw, 1.6rem)", lineHeight: 1.6, marginTop: "1rem", display: "grid", gap: "1rem" }}>
          {m.by.map((c) => <p key={c} dangerouslySetInnerHTML={{ __html: c }} />)}
        </div>
      </section>

      {/* ATÖLYENİN İŞLERİ — her biri kendi bölümünde */}
      {m.isler.map((i, n) => (
        <div key={i.id}>
          <div className="by-ayrac" />
          <section id={i.id} style={{ ...bolum, scrollMarginTop: "4rem" }}>
            {i.cihazlar ? (
              <>
                <div style={{ maxWidth: "760px" }}>
                  <Baslik i={i} />
                  <Linkler i={i} />
                </div>
                <p style={{ ...serif, fontSize: "clamp(1.5rem, 3.6vw, 2.2rem)", marginTop: "clamp(2.5rem, 6vh, 3.5rem)" }}>{i.cihazBaslik}</p>
                <div className="cz-izgara">
                  {i.cihazlar.map((d) => <CihazKarti key={d.tur} d={d} dil={m.dil} />)}
                </div>
              </>
            ) : (
              <div className={`by-bolum${n % 2 ? "" : " ters"}`}>
                <div>
                  <Baslik i={i} />
                  {i.adimlar && <Adimlar i={i} />}
                  <Linkler i={i} />
                </div>
                {i.video && (
                  <div className="by-telefon" style={{ transform: `rotate(${n % 2 ? 3 : -3}deg)` }}>
                    <video src={i.video} poster={i.poster} autoPlay muted loop playsInline preload="metadata" aria-label={i.telefon}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      ))}

      <div className="by-ayrac" />

      {/* YOUTUBE: by. studio kanalı */}
      <section style={{ ...bolum, maxWidth: "980px" }}>
        <p style={{ ...mono, opacity: 0.6 }}>{m.kanal.etiket}</p>
        <h2 style={{ ...serif, fontSize: "clamp(1.6rem, 4vw, 2.5rem)", lineHeight: 1.25, marginTop: "0.8rem", maxWidth: "760px", fontWeight: 400 }}>{m.kanal.baslik}</h2>
        <div style={{ marginTop: "2rem" }}>
          <DurusmaVideo id={m.kanal.video} baslik={m.kanal.videoBaslik} alt={m.kanal.alt} poster={m.dil === "en" ? "/by/by-studio-fragman-en.jpg" : "/by/by-studio-fragman.jpg"} />
        </div>
        <p style={{ marginTop: "1.2rem" }}><a href={m.kanal.href} target="_blank" rel="noopener noreferrer" style={{ ...mono, color: VURGU, textDecoration: "none" }}>{m.kanal.link}</a></p>
      </section>

      <div className="by-ayrac" />

      <section style={{ ...bolum, textAlign: "center", paddingBottom: "clamp(4rem, 12vh, 7rem)" }}>
        <Isaret boy="3.2rem" />
        <p style={{ ...serif, fontSize: "clamp(1.3rem, 3vw, 1.8rem)", fontStyle: "italic", marginTop: "1.4rem" }}>{m.kapanis}</p>
        <p style={{ ...mono, opacity: 0.6, marginTop: "1rem" }}>{m.ilkeler}</p>
        <p style={{ marginTop: "1.6rem" }}><Link href={m.studioHref} style={{ ...mono, color: VURGU, textDecoration: "none" }}>{m.studio}</Link></p>
      </section>
      </div>
    </main>
  );
}
