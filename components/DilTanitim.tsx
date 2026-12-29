/* eslint-disable @next/next/no-img-element */
import { SayfaSema } from "@/components/SayfaSema";
import { DILLER, dilMetadata, muzeHepsi, HTML_LANG } from "@/lib/dil/tanitim";
import { EN_BOOKS } from "@/lib/en";
import { KITAPLAR } from "@/lib/kitaplar";
import { AUTHOR_REF, SITE_URL, EMAIL, INSTAGRAM_URL, YOUTUBE_URL, HEREBY_APP_STORE, HEREBY_PLAY, KITAP_MAGAZA } from "@/lib/site";

/* Dil başına tek sayfalık tanıtım (/pt/, /es/, /fr/). Menü bu sayfanın bölümlerine bağlanır (lib/dil/menu-ceviri).
   Mavi ton: lacivert yazı, sabah mavisi zemin, tek kızıl nokta. Dize ÇEVRİLMEZ: kitap satırı Türkçe aslıyla. */

const LACIVERT = "#0B1A2E";
const BOGAZ = "#2E6FA7";
const KIZIL = "#E5382C";

export function DilTanitim({ dil }: { dil: string }) {
  const c = DILLER[dil];
  const kitap = (slug: string) => KITAPLAR.find((k) => k.slug === slug)!;
  const asil = (slug: string) => EN_BOOKS.find((b) => b.slug === slug)!;
  const kenar = "max(20px, env(safe-area-inset-left, 0px))";
  const etiket: React.CSSProperties = { fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 600, color: "rgba(11,26,46,.66)" };
  const manset: React.CSSProperties = { fontFamily: "var(--font-manset), Georgia, serif", fontWeight: 400, letterSpacing: "-0.015em", lineHeight: 1.08 };
  const govde: React.CSSProperties = { fontFamily: "var(--font-sans), Georgia, serif", fontSize: "clamp(1.08rem, 2.2vw, 1.25rem)", lineHeight: 1.6, textWrap: "pretty", maxWidth: 680 };
  const bolum: React.CSSProperties = { maxWidth: 980, margin: "0 auto", padding: `clamp(3rem, 8vh, 5rem) ${kenar} 0`, scrollMarginTop: 64 };
  const h2: React.CSSProperties = { ...manset, fontSize: "clamp(1.9rem, 4.5vw, 2.8rem)", margin: "0 0 1.4rem" };
  const bag: React.CSSProperties = { color: BOGAZ, fontFamily: "var(--font-etiket), system-ui, sans-serif", fontWeight: 600, fontSize: 15, textUnderlineOffset: 4, display: "inline-flex", alignItems: "center", minHeight: 44 };
  const nokta = <span aria-hidden style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: KIZIL, marginRight: 9, verticalAlign: "0.2em" }} />;

  return (
    <main lang={HTML_LANG[c.dil]} dir={c.dir} style={{ background: "linear-gradient(180deg, #F3F7FB 0%, #EAF2F9 100%)", color: LACIVERT, minHeight: "100vh", paddingBottom: "4rem" }}>
      <SayfaSema meta={dilMetadata(c)} tur="ProfilePage" dil={HTML_LANG[c.dil]} konu={{ ...AUTHOR_REF, image: `${SITE_URL}/images/portre.jpg` }} />
      <style>{`
        .dt-ust{display:grid;gap:2rem;align-items:center;grid-template-columns:minmax(0,1fr)}
        @media (min-width: 760px){.dt-ust{grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)}}
        .dt-kitaplar{display:grid;gap:2.2rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width: 760px){.dt-kitaplar{grid-template-columns:repeat(2,minmax(0,1fr))}}
        .dt-uyg{display:grid;gap:1.6rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width: 760px){.dt-uyg{grid-template-columns:repeat(3,minmax(0,1fr))}}
      `}</style>

      <section style={{ ...bolum, paddingTop: "clamp(2.5rem, 8vh, 5rem)" }} className="dt-ust">
        <div>
          <p style={etiket}>{nokta}{c.rol}</p>
          <h1 style={{ ...manset, fontSize: "clamp(3rem, 9vw, 5.6rem)", margin: "1.2rem 0 0" }}>Berkay Doğan</h1>
          <p style={{ ...govde, marginTop: "1.4rem" }}>{c.kisa}</p>
        </div>
        <img src="/images/portre-dikey-600.jpg" alt="Berkay Doğan" width={600} height={750} style={{ width: "100%", maxWidth: 360, height: "auto", borderRadius: 4, justifySelf: "center" }} />
      </section>

      <section id={c.idler.sobre} style={bolum}>
        <h2 style={h2}>{c.bolum.sobre}</h2>
        {c.bio.map((p) => <p key={p.slice(0, 24)} style={{ ...govde, margin: "0 0 1.1rem" }}>{p}</p>)}
      </section>

      <section id={c.idler.livros} style={bolum}>
        <h2 style={h2}>{c.bolum.livros}</h2>
        <div className="dt-kitaplar">
          {c.kitaplar.map((b) => {
            const k = kitap(b.slug);
            const a = asil(b.slug);
            return (
              <article key={b.slug} style={{ display: "grid", gridTemplateColumns: "120px minmax(0,1fr)", gap: "1.2rem", alignItems: "start" }}>
                <img src={k.kapak400} alt={a.title} width={120} style={{ width: 120, height: "auto", boxShadow: "0 14px 34px rgba(11,26,46,.22)" }} />
                <div>
                  <h3 lang="tr" dir="ltr" style={{ ...manset, fontSize: "1.7rem", margin: 0, textAlign: "start" }}>{a.title}</h3>
                  <p lang="tr" style={{ ...etiket, marginTop: 4 }}>{a.subtitle}</p>
                  <p style={{ ...etiket, marginTop: 6, fontWeight: 400 }}>{b.gloss}</p>
                  <p style={{ ...etiket, marginTop: 6 }}>{b.tur} · {b.tarih} · {b.sayfa}</p>
                  {b.blurb.map((p) => <p key={p.slice(0, 24)} style={{ ...govde, fontSize: "1.05rem", margin: "0.8rem 0 0" }}>{p}</p>)}
                  {a.original && (
                    <figure style={{ margin: "1rem 0 0", paddingLeft: 14, borderLeft: `2px solid ${KIZIL}` }}>
                      <blockquote lang="tr" dir="ltr" style={{ ...govde, fontStyle: "italic", fontSize: "1.05rem", margin: 0 }}>{a.original}</blockquote>
                      <figcaption style={{ ...etiket, marginTop: 4, fontWeight: 400 }}>{c.aslinda}</figcaption>
                    </figure>
                  )}
                  {KITAP_MAGAZA[b.slug] && (
                    <p style={{ margin: "0.6rem 0 0", display: "flex", flexWrap: "wrap", columnGap: "1.2rem" }}>
                      {KITAP_MAGAZA[b.slug].map((m) => <a key={m.url} href={m.url} lang="tr" dir="ltr" rel="noopener" style={bag}>{m.name} ↗</a>)}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <p style={{ ...etiket, marginTop: "1.8rem", fontWeight: 400 }}>{c.yayinevi}</p>
        <h3 style={{ ...manset, fontSize: "1.5rem", margin: "2.4rem 0 0.6rem" }}>{c.bolum.filme}</h3>
        <p style={govde}>{c.film}</p>
        <a href="https://youtu.be/b3ZIt9z3IkI" style={bag}>{c.filmBag}</a>
      </section>

      <section id={c.idler.atelie} style={bolum}>
        <h2 style={h2}>{c.bolum.atelie}</h2>
        <div className="dt-uyg">
          {c.uygulamalar.map((u) => (
            <div key={u.ad} style={{ borderTop: "1px solid rgba(11,26,46,.16)", paddingTop: "1rem" }}>
              <h3 style={{ ...manset, fontSize: "1.6rem", margin: 0 }}>{u.ad}</h3>
              <p style={{ ...govde, fontSize: "1.02rem", margin: "0.6rem 0 0" }}>{u.metin}</p>
              <a href={u.href} style={bag}>{u.href.replace(/^https?:\/\//, "").replace(/^\/en\//, "berkaydogan.co/en/")}</a>
            </div>
          ))}
        </div>
        <p style={{ display: "flex", gap: 18, flexWrap: "wrap", marginTop: "1rem" }}>
          <a href={HEREBY_APP_STORE} style={bag}>hereby. · App Store</a>
          <a href={HEREBY_PLAY} style={bag}>hereby. · Google Play</a>
        </p>
      </section>

      <section id={c.idler.museu} style={bolum}>
        <h2 style={h2}>{c.bolum.museu}</h2>
        <p style={govde}>{c.muze}</p>
        <p style={{ display: "flex", gap: 18, flexWrap: "wrap", marginTop: "0.6rem" }}>
          {c.muzeSehir && <a href={c.muzeSehir.href} style={bag}>{c.muzeSehir.ad}</a>}
          <a href={muzeHepsi(c.dil)} style={bag}>{c.muzeHepsi}</a>
        </p>
      </section>

      <section id={c.idler.contacto} style={bolum}>
        <h2 style={h2}>{c.bolum.contacto}</h2>
        <p style={govde}>{c.iletisim}</p>
        <p style={{ display: "flex", gap: 18, flexWrap: "wrap", marginTop: "0.4rem" }}>
          <a href={`mailto:${EMAIL}`} style={bag}>{EMAIL}</a>
          <a href={INSTAGRAM_URL} style={bag}>Instagram</a>
          <a href={YOUTUBE_URL} style={bag}>YouTube</a>
          <a href="/en/" style={bag}>{c.dahaFazla}</a>
          <a href="/diller/" style={bag}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ marginInlineEnd: 6 }}><circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5s-1.3 6.7-3.9 9.5M12 2.5C9.4 5.3 8.1 8.5 8.1 12s1.3 6.7 3.9 9.5" /></svg>50</a>
        </p>
        <p style={{ ...etiket, fontWeight: 400, marginTop: "2.4rem", maxWidth: 620 }}>{c.yzNotu}</p>
      </section>
    </main>
  );
}
