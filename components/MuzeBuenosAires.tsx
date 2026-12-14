import Link from "next/link";
import { HEREBY_APP_STORE, HEREBY_PLAY } from "@/lib/site";

/* Açık Hava Edebiyat Müzesi · Buenos Aires salonunun İspanyolca sayfası (14 Ara 2026, Berkay'ın isteği).
   Casa de Carriego / Biblioteca Evaristo Carriego müzenin İLK ORTAĞI: 24 Kas 2026 "evet", 25 Kas iki iz açıldı
   (Carriego 87b22328 · Storni df3cb585; koordinatlar canlı izlerle aynı, AcikHavaMuzesi.tsx ile birebir).
   Müze ilkesi: sözler sayfada yazmaz; yalnız oraya gidene açılır. Video görüntüsü yapay zekâ (Gemini/Veo), etiketli. */

const KIZIL = "#E5382C";
const KAGIT = "#EAF2F9";
const MUREKKEP = "#0B1A2E";
const TURKUAZ = "#3FB8C0";
const SOLUK = "rgba(234,242,249,.68)";
const CIZGI = "1px solid rgba(234,242,249,.14)";
const manset: React.CSSProperties = { fontFamily: "var(--font-manset), Georgia, serif", fontWeight: 400 };
const serif: React.CSSProperties = { fontFamily: "var(--font-sans), Georgia, serif" };
const etiket: React.CSSProperties = { fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 600, color: SOLUK };
const dugme: React.CSSProperties = { display: "inline-flex", alignItems: "center", height: 56, padding: "0 24px", borderRadius: 999, border: "1px solid rgba(234,242,249,.3)", color: KAGIT, fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: 15, fontWeight: 600, textDecoration: "none" };

const ESERLER = [
  { yer: "Casa de Carriego · Palermo", yazar: "Evaristo Carriego", eser: "«El camino de nuestra casa» (1913)", not: "Te espera en la puerta de su casa, hoy biblioteca de poesía.", lat: -34.594216, lon: -58.416043 },
  { yer: "Calle Florida", yazar: "Alfonsina Storni", eser: "«Encuentro» (Ocre, 1925)", not: "Te espera en una esquina de la calle Florida.", lat: -34.607571, lon: -58.374453 },
];

function harita(e: (typeof ESERLER)[number]) {
  return `https://maps.apple.com/?ll=${e.lat},${e.lon}&q=${encodeURIComponent(e.yer)}`;
}

export function MuzeBuenosAires() {
  const kenar = "max(16px, env(safe-area-inset-left, 0px))";
  const govde: React.CSSProperties = { ...serif, fontSize: "clamp(1.12rem, 2.5vw, 1.35rem)", lineHeight: 1.55, opacity: 0.88, textWrap: "pretty", maxWidth: 680 };
  return (
    <main lang="es" style={{ color: KAGIT, background: `radial-gradient(120% 70% at 50% 0%, #16304f 0%, ${MUREKKEP} 60%)`, minHeight: "100vh" }}>
      <style>{`
        .mba-ust{display:grid;gap:2.4rem;align-items:center;grid-template-columns:minmax(0,1fr)}
        @media (min-width:820px){.mba-ust{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr)}}
        .mba-eserler{display:grid;gap:0 2rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width:700px){.mba-eserler{grid-template-columns:repeat(2,minmax(0,1fr))}}
      `}</style>

      <section className="mba-ust" style={{ maxWidth: 980, margin: "0 auto", padding: `max(84px, 9vh) ${kenar} 1.2rem` }}>
        <div>
          <p style={etiket}>
            <span aria-hidden style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: KIZIL, marginRight: 10, verticalAlign: "0.08em" }} />
            Museo de Literatura al Aire Libre · por hereby.
          </p>
          <h1 style={{ ...manset, fontSize: "clamp(2.9rem, 9vw, 5.4rem)", lineHeight: 1.0, margin: "0.7rem 0 1.4rem", letterSpacing: "-0.03em" }}>
            Buenos Aires<span style={{ color: KIZIL }}>.</span>
          </h1>
          <p style={{ ...govde, fontStyle: "italic" }}>Dos poemas esperan en las calles donde nacieron. Sin entrada, sin horarios. Una sola regla: hay que ir hasta la obra.</p>
          <p style={{ ...govde, marginTop: "0.8rem" }}>hereby. es una pequeña aplicación del poeta Berkay Doğan, de Estambul. Una frase se deja en un lugar, y solo quien llega hasta allí puede leerla. Las palabras no están en esta página; hay que ir.</p>
          <p style={{ ...serif, fontStyle: "italic", color: TURKUAZ, marginTop: "1.2rem" }}>Junto con la Biblioteca Evaristo Carriego</p>
        </div>
        <figure style={{ margin: 0, justifySelf: "center", width: "min(100%, 340px)" }}>
          <video src="/hereby/buenos-aires.mp4" poster="/hereby/buenos-aires-kapak.jpg" controls playsInline preload="none" muted
            style={{ width: "100%", aspectRatio: "9 / 16", borderRadius: 22, display: "block", background: "#000", boxShadow: "0 30px 90px rgba(0,0,0,.45)" }} />
          <figcaption style={{ ...etiket, fontSize: "0.78rem", fontWeight: 500, marginTop: "0.6rem", textAlign: "center" }}>Imagen generada por IA (Gemini)</figcaption>
        </figure>
      </section>

      <section style={{ maxWidth: 980, margin: "0 auto", padding: `2.4rem ${kenar} 0` }}>
        <p style={{ ...etiket, marginBottom: "0.8rem" }}>En el lugar · 2 obras</p>
        <ol className="mba-eserler" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {ESERLER.map((e) => (
            <li key={e.yer} style={{ borderTop: CIZGI, padding: "1.1rem 0 0.6rem", display: "grid", gap: "0.3rem" }}>
              <span style={{ ...manset, fontSize: "1.65rem", lineHeight: 1.15, letterSpacing: "-0.01em" }}>
                <span aria-hidden style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: KIZIL, marginRight: 9, verticalAlign: "0.22em" }} />{e.yer}
              </span>
              <span style={{ fontWeight: 600 }}>{e.yazar} <span style={{ ...serif, fontStyle: "italic", fontWeight: 400, opacity: 0.8 }}>{e.eser}</span></span>
              <span style={{ opacity: 0.75, lineHeight: 1.5 }}>{e.not}</span>
              <span style={{ fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.82rem", color: SOLUK, display: "flex", justifyContent: "space-between", gap: "0.6rem", flexWrap: "wrap", marginTop: "0.3rem" }}>
                <span>Solo se abre en el lugar</span>
                <a href={harita(e)} target="_blank" rel="noopener noreferrer" style={{ color: KAGIT, textDecoration: "underline", textUnderlineOffset: 3 }}>Abrir en Mapas</a>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section style={{ maxWidth: 980, margin: "0 auto", padding: `3rem ${kenar} 0` }}>
        <p style={{ ...etiket, marginBottom: "0.8rem" }}>El primer socio</p>
        <p style={govde}>El 24 de noviembre de 2026, la Casa de Carriego fue la primera institución en decir que sí al museo. Al día siguiente abrimos juntos estas dos huellas, las primeras dejadas con una institución. Después llegaron París y Dublín.</p>
      </section>

      <section style={{ maxWidth: 980, margin: "0 auto", padding: `3rem ${kenar} 0` }}>
        <p style={{ ...etiket, marginBottom: "1rem" }}>Cómo visitar</p>
        <ol style={{ ...govde, paddingLeft: "1.3rem", margin: 0, display: "grid", gap: "0.5rem" }}>
          <li>Descargá hereby. y buscá Buenos Aires en el mapa; vas a ver la distancia hasta cada obra.</li>
          <li>Si la señal es débil, descargá el paseo antes; las obras también se abren sin conexión.</li>
          <li>Al llegar frente a la obra, las palabras se abren con su referencia.</li>
          <li>Si querés, dejá tu propia frase al lado.</li>
        </ol>
      </section>

      <section style={{ maxWidth: 980, margin: "0 auto", padding: `3rem ${kenar} 0` }}>
        <p style={{ ...etiket, marginBottom: "0.8rem" }}>El museo</p>
        <p style={govde}>El Museo de Literatura al Aire Libre abre el 21 de diciembre de 2026: la noche más larga del año en Estambul, el día más largo en Buenos Aires. Sus otras salas están en Estambul (Orhan Veli, Sait Faik, Tevfik Fikret), en París (Victor Hugo) y en Dublín (James Joyce).</p>
        <p style={{ marginTop: "1.6rem", display: "flex", gap: "0.8rem", flexWrap: "wrap", alignItems: "center" }}>
          <a href={HEREBY_APP_STORE} target="_blank" rel="noopener noreferrer" style={{ ...dugme, border: "none", background: KAGIT, color: MUREKKEP }}>hereby. en el App Store</a>
          <a href={HEREBY_PLAY} target="_blank" rel="noopener noreferrer" style={dugme}>hereby. en Google Play</a>
          <Link href="/en/hereby/museum" style={dugme}>Todo el museo (en inglés)</Link>
        </p>
      </section>

      <footer style={{ maxWidth: 760, margin: "0 auto", padding: `3.5rem ${kenar} 4rem`, textAlign: "center", opacity: 0.6, fontSize: "0.9rem", lineHeight: 1.6 }}>
        <p>Textos: copiados letra por letra de ediciones de dominio público. Selección y ubicación: Berkay Doğan.</p>
        <p style={{ marginTop: "0.4rem" }}>Sin publicidad · Sin likes · Sin rankings</p>
        <p style={{ marginTop: "0.4rem" }}><Link href="/by" style={{ color: "inherit" }}>De by., el taller de Berkay Doğan</Link></p>
        <p style={{ marginTop: "0.5rem" }}>
          <Link href="/hereby/muze" lang="tr" style={{ color: "inherit" }}>Türkçe</Link> · <Link href="/en/hereby/museum" lang="en" style={{ color: "inherit" }}>English</Link> · <Link href="/fr/hereby/musee" lang="fr" style={{ color: "inherit" }}>Français</Link>
        </p>
      </footer>
    </main>
  );
}
