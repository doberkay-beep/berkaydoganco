"use client";

import { useEffect, useState } from "react";

/* En Uzun Gece · müzenin gece katmanı (3 Ara 2026 taslak, yayında değil).
   21 Aralık 2026 gün batımı 17:39 → 22 Aralık gün doğumu 08:26 (İstanbul, UTC+3). Gün dönümü 23:50.
   Yalnız bu gece görünür; önizleme için ?gece=1 (saati taklit etmek için ?saat=23:50 de eklenebilir).
   Dizeler: Berkay 3 Ara'da seçti (3-Basin-Tanitim/en-uzun-gece/DIZE-ADAYLARI.md); yalnız lib/sozler.ts'teki
   doğrulanmış satırlar. Her dize kendi anında açılır; EN sayfada da Türkçe aslıyla durur. */

const BATIM = Date.UTC(2026, 11, 21, 14, 39); // 17:39 İstanbul
const DONUM = Date.UTC(2026, 11, 21, 20, 50); // 23:50 İstanbul
const DOGUM = Date.UTC(2026, 11, 22, 5, 26); //  08:26 İstanbul

const GECE_YARISI = Date.UTC(2026, 11, 21, 21, 0); // 00:00 İstanbul, 22 Aralık
const GUN_SONU = Date.UTC(2026, 11, 22, 21, 0); // 22 Aralık bitişi

type Dize = { an: number; saat: string; s: string; kitap: string; sayfa: number };
const DIZELER: Dize[] = [
  { an: BATIM, saat: "17:39", s: "Üç mevsim yaşıyordum içimde: Aydınlık, karanlık ve rengarenk.", kitap: "Mürekkep ve Köz", sayfa: 49 },
  { an: DONUM, saat: "23:50", s: "Zamanı kuran insan, artık zamanın kölesi değil, efendisidir.", kitap: "Tasfiye", sayfa: 144 },
  { an: GECE_YARISI, saat: "00:00", s: "Benim hikâyem yeni başladı.", kitap: "Mürekkep ve Köz", sayfa: 38 },
  { an: DOGUM, saat: "08:26", s: "Bembeyaz bir gelecekte, rengarenk kalbimle büyüyordum.", kitap: "Mürekkep ve Köz", sayfa: 49 },
];

const KIZIL = "#E5382C";
const KAGIT = "#EAF2F9";

type Dil = "tr" | "en" | "fr";

const METIN = {
  tr: {
    ust: "En uzun gece · 21–22 Aralık",
    baslik: "Müze şu an karanlıkta açık",
    alt: "Yılın en uzun gecesi. Eserler yerinde; sokaklar sessiz. Gün doğana kadar müze karanlıkta gezilir.",
    batim: "Gün batımı",
    donum: "Gün dönümü",
    dogum: "Gün doğumu",
    kalan: (s: number, d: number) => `Gün doğumuna ${s ? `${s} sa ` : ""}${d} dk`,
    gecti: "Gün döndü. Bundan sonra her gece biraz daha kısa.",
    once: "Gün dönümüne",
    sureYaz: (s: number, d: number) => (s ? `${s} sa ${d} dk` : `${d} dk`),
    sure: "14 saat 47 dakikalık gece",
    yer: "İstanbul saatiyle",
    dizeBaslik: "Bu gece açılan dizeler",
    acilir: (saat: string) => `${saat}'${saat === "23:50" ? "de" : "da"} açılır`,
    sayfa: "s.",
    sabahUst: "En uzun gece bitti · 22 Aralık",
    sabahAlt: "Gün doğdu. Gecenin son dizesi müzede kalıyor.",
  },
  en: {
    ust: "The longest night · 21–22 December",
    baslik: "The museum is open in the dark",
    alt: "The longest night of the year. The works are in place; the streets are quiet. Until sunrise, the museum is visited in the dark.",
    batim: "Sunset",
    donum: "Solstice",
    dogum: "Sunrise",
    kalan: (s: number, d: number) => `${s ? `${s} h ` : ""}${d} min until sunrise`,
    gecti: "The year has turned. From now on, every night a little shorter.",
    once: "Solstice in",
    sureYaz: (s: number, d: number) => (s ? `${s} h ${d} min` : `${d} min`),
    sure: "a night of 14 hours 47 minutes",
    yer: "Istanbul time",
    dizeBaslik: "Lines opened tonight (in the original Turkish)",
    acilir: (saat: string) => `opens at ${saat}`,
    sayfa: "p.",
    sabahUst: "The longest night is over · 22 December",
    sabahAlt: "The sun is up. The night's last line stays in the museum.",
  },
  fr: {
    ust: "La nuit la plus longue · 21–22 décembre",
    baslik: "Le musée est ouvert dans le noir",
    alt: "La nuit la plus longue de l’année. Les œuvres sont en place ; les rues sont calmes. Jusqu’au lever du soleil, le musée se visite dans le noir.",
    batim: "Coucher du soleil",
    donum: "Solstice",
    dogum: "Lever du soleil",
    kalan: (s: number, d: number) => `${s ? `${s} h ` : ""}${d} min avant le lever du soleil`,
    gecti: "L’année a tourné. Désormais, chaque nuit un peu plus courte.",
    once: "Solstice dans",
    sureYaz: (s: number, d: number) => (s ? `${s} h ${d} min` : `${d} min`),
    sure: "une nuit de 14 heures 47 minutes",
    yer: "heure d’Istanbul",
    dizeBaslik: "Vers ouverts cette nuit (en turc original)",
    acilir: (saat: string) => `s’ouvre à ${saat}`,
    sayfa: "p.",
    sabahUst: "La nuit la plus longue est finie · 22 décembre",
    sabahAlt: "Le soleil est levé. Le dernier vers de la nuit reste au musée.",
  },
} as const;

// Deterministik yıldızlar (her yüklemede aynı gökyüzü).
const YILDIZLAR = Array.from({ length: 90 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return { x: r(1) * 100, y: r(2) * 100, b: 0.6 + r(3) * 1.6, o: 0.25 + r(4) * 0.6, g: r(5) * 6 };
});

function simdiyiBul(): { goster: boolean; sabah: boolean; an: number } {
  const q = new URLSearchParams(window.location.search);
  let an = Date.now();
  const saat = q.get("saat");
  if (saat && /^\d{1,2}:\d{2}$/.test(saat)) {
    const [h, m] = saat.split(":").map(Number);
    // 17:39'dan sonrası 21 Aralık, öncesi 22 Aralık sayılır.
    const gun = h * 60 + m >= 17 * 60 + 39 ? 21 : 22;
    an = Date.UTC(2026, 11, gun, h - 3, m);
  }
  if (saat && q.get("sabah") === "1") an = Date.UTC(2026, 11, 22, Number(saat.split(":")[0]) - 3, Number(saat.split(":")[1]));
  const gecede = an >= BATIM && an < DOGUM;
  const sabah = an >= DOGUM && an < GUN_SONU;
  const zorla = q.get("gece");
  if (zorla === "0") return { goster: false, sabah: false, an };
  if (q.get("sabah") === "1") return { goster: false, sabah: true, an: sabah ? an : DOGUM + 3600_000 };
  if (zorla === "1") return { goster: true, sabah: false, an: gecede ? an : DONUM - 2 * 3600_000 };
  return { goster: gecede, sabah, an };
}

export function MuzeGece({ dil }: { dil: Dil }) {
  const [durum, setDurum] = useState<{ goster: boolean; sabah: boolean; an: number } | null>(null);

  useEffect(() => {
    const guncelle = () => setDurum(simdiyiBul());
    guncelle();
    const t = setInterval(guncelle, 30_000);
    return () => clearInterval(t);
  }, []);

  const m = METIN[dil];
  if (durum?.sabah) {
    const d = DIZELER[3];
    return (
      <section aria-label={m.sabahUst} style={{ background: KAGIT, color: "#0B1F3A", borderBottom: "1px solid rgba(11,31,58,.12)" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "max(72px, 7vh) max(16px, env(safe-area-inset-left, 0px)) 2.2rem" }}>
          <p style={{ fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 600, opacity: 0.68 }}>{m.sabahUst}</p>
          <blockquote lang="tr" style={{ fontFamily: "var(--font-manset), Georgia, serif", fontSize: "clamp(1.6rem, 4.6vw, 2.4rem)", lineHeight: 1.25, margin: "0.9rem 0 0.6rem" }}>{d.s}</blockquote>
          <p style={{ fontSize: "0.85rem", opacity: 0.65 }}>{d.kitap}, {m.sayfa} {d.sayfa} · {d.saat}</p>
          <p style={{ marginTop: "0.9rem", fontStyle: "italic", fontFamily: "var(--font-sans), Georgia, serif", opacity: 0.75 }}>{m.sabahAlt}</p>
        </div>
      </section>
    );
  }
  if (!durum?.goster) return null;
  const ilerleme = Math.min(1, Math.max(0, (durum.an - BATIM) / (DOGUM - BATIM)));
  const donumIlerleme = (DONUM - BATIM) / (DOGUM - BATIM);
  const kalanDk = Math.max(0, Math.round((DOGUM - durum.an) / 60_000));
  const donumeDk = Math.round((DONUM - durum.an) / 60_000);

  // Ay, ufuk yayının üzerinde batımdan doğuma yürür.
  const t = ilerleme, u = 1 - t;
  const ayX = u * u * 6 + 2 * t * u * 50 + t * t * 94;
  const ayY = u * u * 86 + 2 * t * u * -38 + t * t * 86;

  return (
    <section
      aria-label={m.baslik}
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "min(92vh, 760px)",
        background: "radial-gradient(ellipse at 50% 120%, #1C4E80 0%, #12243D 38%, #0B1A2E 78%, #0B1A2E 100%)",
        color: KAGIT,
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      <style>{`
        @keyframes ahm-pirilti{0%,100%{opacity:var(--o)}50%{opacity:calc(var(--o) * .35)}}
        @media (prefers-reduced-motion: reduce){.ahm-yildiz{animation:none!important}}
      `}</style>
      {/* Boğaz film greni (DESIGN.md: gradyan yüzeyin üstünde hep gren) */}
      <div aria-hidden style={{ position: "absolute", inset: 0, opacity: 0.22, mixBlendMode: "overlay", pointerEvents: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
      <div aria-hidden style={{ position: "absolute", inset: 0 }}>
        {YILDIZLAR.map((y, i) => (
          <span
            key={i}
            className="ahm-yildiz"
            style={{
              position: "absolute",
              left: `${y.x}%`,
              top: `${y.y * 0.78}%`,
              width: y.b,
              height: y.b,
              borderRadius: "50%",
              background: KAGIT,
              opacity: y.o,
              ["--o" as string]: y.o,
              animation: `ahm-pirilti ${4 + y.g}s ease-in-out ${y.g}s infinite`,
            }}
          />
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <path d="M6 86 Q50 -38 94 86" fill="none" stroke="rgba(234,242,249,.12)" strokeWidth="0.25" strokeDasharray="0.8 1.2" vectorEffect="non-scaling-stroke" />
        </svg>
        <span
          style={{
            position: "absolute",
            left: `${ayX}%`,
            top: `${ayY}%`,
            width: 22,
            height: 22,
            marginLeft: -11,
            marginTop: -11,
            borderRadius: "50%",
            background: KAGIT,
            boxShadow: "0 0 28px 6px rgba(234,242,249,.25)",
          }}
        />
      </div>

      <div style={{ position: "relative", width: "100%", maxWidth: 760, margin: "0 auto", padding: "max(84px, 9vh) max(16px, env(safe-area-inset-left, 0px)) 2.6rem" }}>
        <p style={{ fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 600, opacity: 0.68 }}>{m.ust}</p>
        <h2 style={{ fontFamily: "var(--font-manset), Georgia, serif", fontSize: "clamp(2.6rem, 7.5vw, 4.6rem)", fontWeight: 400, lineHeight: 1.02, margin: "0.7rem 0 1rem", letterSpacing: "-0.03em" }}>
          {m.baslik}<span style={{ color: KIZIL }}>.</span>
        </h2>
        <p style={{ fontFamily: "var(--font-sans), Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.08rem, 2.4vw, 1.3rem)", lineHeight: 1.55, opacity: 0.85, maxWidth: 600 }}>{m.alt}</p>

        <div style={{ marginTop: "1.8rem", position: "relative", height: 2, background: "rgba(234,242,249,.15)", borderRadius: 2 }}>
          <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${ilerleme * 100}%`, background: KAGIT, borderRadius: 2 }} />
          <span title={m.donum} style={{ position: "absolute", left: `${donumIlerleme * 100}%`, top: -4, width: 2, height: 10, background: "#3FB8C0" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: "0.6rem", marginTop: "0.6rem", fontSize: "0.8rem", lineHeight: 1.3, opacity: 0.8 }}>
          <span>{m.batim}<br />17:39</span>
          <span style={{ color: "#3FB8C0", textAlign: "center" }}>{m.donum}<br />23:50</span>
          <span style={{ textAlign: "right" }}>{m.dogum}<br />08:26</span>
        </div>
        <p style={{ marginTop: "1.1rem", fontSize: "0.95rem", opacity: 0.85 }}>
          {donumeDk > 0
            ? `${m.once} ${m.sureYaz(Math.floor(donumeDk / 60), donumeDk % 60)} · ${m.kalan(Math.floor(kalanDk / 60), kalanDk % 60)}`
            : `${m.gecti} ${m.kalan(Math.floor(kalanDk / 60), kalanDk % 60)}`}
        </p>
        <p style={{ marginTop: "0.3rem", fontSize: "0.78rem", opacity: 0.5 }}>{m.sure} · {m.yer}</p>

        <div style={{ marginTop: "2.2rem", borderTop: "1px solid rgba(234,242,249,.15)", paddingTop: "1.2rem" }}>
          <p style={{ fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 600, opacity: 0.68 }}>{m.dizeBaslik}</p>
          <ol style={{ listStyle: "none", padding: 0, margin: "0.8rem 0 0", display: "grid", gap: "1rem" }}>
            {DIZELER.slice(0, 3).map((d) => {
              const acik = durum.an >= d.an;
              return (
                <li key={d.saat} style={{ display: "grid", gridTemplateColumns: "3.4rem 1fr", gap: "0.8rem", alignItems: "baseline", opacity: acik ? 1 : 0.4 }}>
                  <span style={{ fontSize: "0.8rem", color: d.an === DONUM ? "#3FB8C0" : KAGIT, opacity: 0.85 }}>{d.saat}</span>
                  {acik ? (
                    <span>
                      <span lang="tr" style={{ fontFamily: "var(--font-sans), Georgia, serif", fontSize: "clamp(1.1rem, 2.6vw, 1.35rem)", lineHeight: 1.4 }}>{d.s}</span>
                      <span style={{ display: "block", fontSize: "0.75rem", opacity: 0.55, marginTop: "0.2rem" }}>{d.kitap}, {m.sayfa} {d.sayfa}</span>
                    </span>
                  ) : (
                    <span style={{ fontSize: "0.85rem", fontStyle: "italic" }}>{m.acilir(d.saat)}</span>
                  )}
                </li>
              );
            })}
            <li style={{ display: "grid", gridTemplateColumns: "3.4rem 1fr", gap: "0.8rem", alignItems: "baseline", opacity: 0.4 }}>
              <span style={{ fontSize: "0.8rem" }}>08:26</span>
              <span style={{ fontSize: "0.85rem", fontStyle: "italic" }}>{m.acilir("08:26")}</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
