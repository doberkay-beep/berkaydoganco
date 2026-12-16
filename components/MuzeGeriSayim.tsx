"use client";

import { useEffect, useState } from "react";
import { HEREBY_APP_STORE, HEREBY_PLAY } from "@/lib/site";

/* Açık Hava Edebiyat Müzesi · açılış öncesi geri sayım (16 Ara 2026, Berkay'ın isteği).
   Ortak kurumlar bağlantıyı şimdiden paylaşabilsin diye: aynı adresler 21 Ara 17:39'da (İstanbul gün batımı)
   müze dalı (muze-sayfasi-yonb) birleşince asıl sayfalara dönüşür. Sözler burada yazmaz; yalnız eser ve yer adı.
   Paris'te iz 16:56 Paris gün batımında açılır; sayaç oraya kurulur. Dublin ve Buenos Aires izleri zaten açık. */

const ACILIS = "2026-12-21T14:39:00Z"; // 17:39 İstanbul
const KIZIL = "#E5382C";

type Tema = { zemin: string; yazi: string; soluk: string; cizgi: string };
const GECE: Tema = { zemin: "radial-gradient(120% 70% at 50% 0%, #16304f 0%, #0B1A2E 60%)", yazi: "#EAF2F9", soluk: "rgba(234,242,249,.72)", cizgi: "rgba(234,242,249,.18)" };
const PARIS: Tema = { zemin: "linear-gradient(180deg, #3b2d49 0%, #1f2747 32%, #0B1A2E 70%)", yazi: "#F4EEF2", soluk: "rgba(244,238,242,.74)", cizgi: "rgba(244,238,242,.18)" };
const SABAH: Tema = { zemin: "linear-gradient(180deg, #F3F7FB 0%, #E3EDF6 55%, #EAF2F9 100%)", yazi: "#0B1A2E", soluk: "rgba(11,26,46,.74)", cizgi: "rgba(11,26,46,.16)" };
const LIZBON: Tema = { zemin: "linear-gradient(180deg, #F7F3EA 0%, #EEF2F6 55%, #EAF2F9 100%)", yazi: "#0B1A2E", soluk: "rgba(11,26,46,.74)", cizgi: "rgba(11,26,46,.16)" };

type Sayfa = {
  dil: string;
  saatDilimi: string;
  hedef: string;
  tema: Tema;
  ust: string;
  baslik: string;
  eser?: string;
  ortak?: string;
  metin: string;
  sayacEtiket: string;
  birim: [string, string, string, string];
  saatNotu: string;
  seninSaatin: string;
  indir: string;
  magaza: string;
  play: string;
  acildi: string;
  yenile: string;
  atolye: string;
};

export const GERI_SAYIM: Record<"tr" | "en" | "fr" | "lisboa" | "paris" | "dublin" | "buenos-aires", Sayfa> = {
  tr: {
    dil: "tr", saatDilimi: "Europe/Istanbul", hedef: ACILIS, tema: GECE,
    ust: "Açık Hava Edebiyat Müzesi · hereby. tarafından",
    baslik: "Duvarı olmayan bir müze",
    metin: "İstanbul, Paris, Dublin, Buenos Aires ve Lizbon'da eserler ait oldukları yerlerde bekliyor. Okumak için oraya gitmek gerekiyor.",
    sayacEtiket: "Açılışa",
    birim: ["gün", "saat", "dakika", "saniye"],
    saatNotu: "İstanbul'da gün batımı, yılın en uzun gecesi",
    seninSaatin: "Senin saatinle",
    indir: "hereby. şimdiden indirilebilir",
    magaza: "App Store", play: "Google Play",
    acildi: "Müze açıldı.", yenile: "Sayfayı yenile",
    atolye: "Berkay Doğan’ın by. atölyesinden",
  },
  en: {
    dil: "en", saatDilimi: "Europe/Istanbul", hedef: ACILIS, tema: GECE,
    ust: "Open-Air Museum of Literature · by hereby.",
    baslik: "A museum without walls",
    metin: "In Istanbul, Paris, Dublin, Buenos Aires and Lisbon, the works wait in the places they belong to. To read them, you have to go there.",
    sayacEtiket: "Opens in",
    birim: ["days", "hours", "minutes", "seconds"],
    saatNotu: "sunset in Istanbul, the longest night of the year",
    seninSaatin: "Your time",
    indir: "hereby. is already available",
    magaza: "App Store", play: "Google Play",
    acildi: "The museum is open.", yenile: "Reload the page",
    atolye: "From by., Berkay Doğan’s workshop",
  },
  fr: {
    dil: "fr", saatDilimi: "Europe/Paris", hedef: ACILIS, tema: GECE,
    ust: "Musée de littérature en plein air · par hereby.",
    baslik: "Un musée sans murs",
    metin: "À Istanbul, Paris, Dublin, Buenos Aires et Lisbonne, les œuvres attendent dans les lieux auxquels elles appartiennent. Pour les lire, il faut y aller.",
    sayacEtiket: "Ouverture dans",
    birim: ["jours", "heures", "minutes", "secondes"],
    saatNotu: "coucher du soleil à Istanbul, la nuit la plus longue de l’année",
    seninSaatin: "Chez vous",
    indir: "hereby. est déjà disponible",
    magaza: "App Store", play: "Google Play",
    acildi: "Le musée est ouvert.", yenile: "Recharger la page",
    atolye: "De by., l’atelier de Berkay Doğan",
  },
  lisboa: {
    dil: "pt", saatDilimi: "Europe/Lisbon", hedef: ACILIS, tema: LIZBON,
    ust: "Museu de Literatura ao Ar Livre · por hereby.",
    baslik: "Lisboa",
    eser: "Eça de Queiroz · Os Maias (1888)",
    ortak: "Juntamente com a Fundação Eça de Queiroz",
    metin: "A primeira frase de Os Maias vai esperar em Santo Amaro, diante do Solar dos Sabugosas. Só quem lá chegar a poderá ler.",
    sayacEtiket: "Abre dentro de",
    birim: ["dias", "horas", "minutos", "segundos"],
    saatNotu: "o pôr do sol em Istambul, a noite mais longa do ano",
    seninSaatin: "Na sua hora",
    indir: "A hereby. já está disponível",
    magaza: "App Store", play: "Google Play",
    acildi: "O museu está aberto.", yenile: "Atualizar a página",
    atolye: "Da by., o ateliê de Berkay Doğan",
  },
  paris: {
    dil: "fr", saatDilimi: "Europe/Paris", hedef: "2026-12-21T15:56:00Z", tema: PARIS,
    ust: "Musée de littérature en plein air · par hereby.",
    baslik: "Paris",
    eser: "Victor Hugo · Notre-Dame de Paris (1831)",
    ortak: "Avec la Maison de Victor Hugo",
    metin: "Une phrase attendra sur le parvis, face à la cathédrale dont elle parle. Seule la personne qui s’y rend pourra la lire.",
    sayacEtiket: "La phrase s’ouvre dans",
    birim: ["jours", "heures", "minutes", "secondes"],
    saatNotu: "coucher du soleil sur le parvis, le jour le plus court de l’année",
    seninSaatin: "Chez vous",
    indir: "hereby. est déjà disponible",
    magaza: "App Store", play: "Google Play",
    acildi: "La phrase est ouverte.", yenile: "Recharger la page",
    atolye: "De by., l’atelier de Berkay Doğan",
  },
  dublin: {
    dil: "en", saatDilimi: "Europe/Dublin", hedef: ACILIS, tema: SABAH,
    ust: "Open-Air Museum of Literature · by hereby.",
    baslik: "Dublin",
    eser: "James Joyce · Ulysses (1922)",
    ortak: "Together with the James Joyce Tower",
    metin: "The opening of Ulysses is already waiting by the tower in Sandycove. On 21 December it becomes one of the rooms of the museum.",
    sayacEtiket: "The museum opens in",
    birim: ["days", "hours", "minutes", "seconds"],
    saatNotu: "sunset in Istanbul, the longest night of the year",
    seninSaatin: "Your time",
    indir: "hereby. is already available",
    magaza: "App Store", play: "Google Play",
    acildi: "The museum is open.", yenile: "Reload the page",
    atolye: "From by., Berkay Doğan’s workshop",
  },
  "buenos-aires": {
    dil: "es", saatDilimi: "America/Argentina/Buenos_Aires", hedef: ACILIS, tema: GECE,
    ust: "Museo de Literatura al Aire Libre · por hereby.",
    baslik: "Buenos Aires",
    eser: "Evaristo Carriego · Alfonsina Storni",
    ortak: "Junto con la Biblioteca Evaristo Carriego",
    metin: "Los dos poemas ya esperan en las calles donde nacieron. El 21 de diciembre se convierten en una sala del museo.",
    sayacEtiket: "El museo abre en",
    birim: ["días", "horas", "minutos", "segundos"],
    saatNotu: "el atardecer en Estambul, la noche más larga del año",
    seninSaatin: "En tu hora",
    indir: "hereby. ya está disponible",
    magaza: "App Store", play: "Google Play",
    acildi: "El museo está abierto.", yenile: "Recargar la página",
    atolye: "De by., el taller de Berkay Doğan",
  },
};

function saatYazisi(iso: string, dil: string, saatDilimi?: string) {
  return new Date(iso).toLocaleString(dil, { timeZone: saatDilimi, day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function MuzeGeriSayim({ sayfa }: { sayfa: keyof typeof GERI_SAYIM }) {
  const c = GERI_SAYIM[sayfa];
  const t = c.tema;
  const hedef = Date.parse(c.hedef);
  const [simdi, setSimdi] = useState<number | null>(null);

  useEffect(() => {
    setSimdi(Date.now());
    const id = setInterval(() => setSimdi(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const kalan = simdi === null ? null : Math.max(0, hedef - simdi);
  const bitti = kalan === 0;
  const parcalar = kalan === null ? null : [
    Math.floor(kalan / 86400000),
    Math.floor(kalan / 3600000) % 24,
    Math.floor(kalan / 60000) % 60,
    Math.floor(kalan / 1000) % 60,
  ];

  const etiket: React.CSSProperties = { fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 600, color: t.soluk, letterSpacing: "0.01em" };
  const dugme: React.CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 44, padding: "0 20px", borderRadius: 999, border: `1px solid ${t.cizgi}`, color: t.yazi, fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: 15, fontWeight: 600, textDecoration: "none" };

  return (
    <main lang={c.dil} style={{ color: t.yazi, background: t.zemin, minHeight: "100svh", display: "flex", flexDirection: "column" }}>
      <style>{`
        .gs-dugme{transition:background-color .15s ease-out, transform .1s ease-out}
        .gs-dugme:hover{background-color:${t.cizgi}}
        .gs-dugme:active{transform:scale(.97)}
        .gs-dugme:focus-visible{outline:2px solid ${t.yazi};outline-offset:3px}
        @media (prefers-reduced-motion: reduce){.gs-dugme{transition:none}.gs-dugme:active{transform:none}}
      `}</style>
      <div style={{ flex: 1, width: "100%", maxWidth: 820, margin: "0 auto", padding: "clamp(2.5rem, 9vh, 6rem) max(20px, env(safe-area-inset-left, 0px)) 2rem" }}>
        <p style={etiket}>
          <span aria-hidden style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: KIZIL, marginRight: 9, verticalAlign: "0.18em" }} />
          {c.ust}
        </p>
        <h1 style={{ fontFamily: "var(--font-manset), Georgia, serif", fontWeight: 400, fontSize: "clamp(2.6rem, 8vw, 5rem)", lineHeight: 1.04, letterSpacing: "-0.02em", margin: "1.4rem 0 0", textWrap: "balance" }}>
          {c.baslik}
        </h1>
        {c.eser && <p style={{ fontFamily: "var(--font-sans), Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.15rem, 2.6vw, 1.45rem)", margin: "0.9rem 0 0" }}>{c.eser}</p>}
        {c.ortak && <p style={{ ...etiket, marginTop: "0.6rem" }}>{c.ortak}</p>}
        <p style={{ fontFamily: "var(--font-sans), Georgia, serif", fontSize: "clamp(1.1rem, 2.4vw, 1.3rem)", lineHeight: 1.55, maxWidth: 620, margin: "1.8rem 0 0", textWrap: "pretty", color: t.yazi }}>
          {c.metin}
        </p>

        <section aria-label={c.sayacEtiket} style={{ marginTop: "clamp(2.5rem, 7vh, 4rem)", paddingTop: "1.6rem", borderTop: `1px solid ${t.cizgi}` }}>
          {bitti ? (
            <div>
              <p style={{ fontFamily: "var(--font-manset), Georgia, serif", fontSize: "clamp(1.8rem, 5vw, 2.6rem)", margin: 0 }}>{c.acildi}</p>
              <button type="button" className="gs-dugme" style={{ ...dugme, marginTop: "1.2rem", background: "transparent", cursor: "pointer" }} onClick={() => window.location.reload()}>{c.yenile}</button>
            </div>
          ) : (
            <>
              <p style={etiket}>{c.sayacEtiket}</p>
              <div role="timer" aria-live="off" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "clamp(8px, 2vw, 20px)", marginTop: "0.8rem", maxWidth: 620 }}>
                {c.birim.map((b, i) => (
                  <div key={b}>
                    <div style={{ fontFamily: "var(--font-manset), Georgia, serif", fontSize: "clamp(2.4rem, 9vw, 4.4rem)", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
                      {parcalar ? String(parcalar[i]).padStart(2, "0") : "––"}
                    </div>
                    <div style={{ ...etiket, marginTop: 6 }}>{b}</div>
                  </div>
                ))}
              </div>
            </>
          )}
          <p style={{ fontFamily: "var(--font-sans), Georgia, serif", fontSize: "1.05rem", margin: "1.6rem 0 0" }}>
            {saatYazisi(c.hedef, c.dil, c.saatDilimi)} · {c.saatNotu}
          </p>
          {simdi !== null && saatYazisi(c.hedef, c.dil) !== saatYazisi(c.hedef, c.dil, c.saatDilimi) && (
            <p style={{ ...etiket, marginTop: 6 }}>{c.seninSaatin}: {saatYazisi(c.hedef, c.dil)}</p>
          )}
        </section>

        <section style={{ marginTop: "2.6rem" }}>
          <p style={etiket}>{c.indir}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: "0.8rem" }}>
            <a className="gs-dugme" style={dugme} href={HEREBY_APP_STORE}>{c.magaza}</a>
            <a className="gs-dugme" style={dugme} href={HEREBY_PLAY}>{c.play}</a>
          </div>
        </section>
      </div>
      <footer style={{ ...etiket, maxWidth: 820, width: "100%", margin: "0 auto", padding: "1.5rem max(20px, env(safe-area-inset-left, 0px)) 2.5rem" }}>
        <a href="/by" style={{ color: t.soluk, textDecoration: "none" }}>{c.atolye}</a>
      </footer>
    </main>
  );
}
