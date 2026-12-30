"use client";

import Image from "next/image";
import { useState } from "react";
import { BOGAZ } from "@/lib/muze-bogaz-harita";
import { HEREBY_APP_STORE, HEREBY_PLAY } from "@/lib/site";
import s from "./muze-ilk-ekran.module.css";

/* Müze sayfasının ilk ekranı (30 Ara 2026 taslak; TR, EN, FR).
   Haber mesafedir: "İstanbul'u Dinliyorum"un altı kıtası altı ayrı yerde. Uzaklıklar kuş uçuşudur,
   canlı izlerin koordinatlarından hesaplandı. Şiirin metni burada yazmaz; yalnız yerinde açılır. */

type Dil = "tr" | "en" | "fr";
type Ad = Record<Dil, string>;
const ayni = (x: string): Ad => ({ tr: x, en: x, fr: x });

const DURAKLAR: { yer: Ad; kisa: string; lat: number; lon: number }[] = [
  { yer: { tr: "Gülhane Parkı", en: "Gülhane Park", fr: "Parc de Gülhane" }, kisa: "Gülhane", lat: 41.01303, lon: 28.9809 },
  { yer: { tr: "Rumelihisarı İskelesi", en: "Rumelihisarı pier", fr: "Embarcadère de Rumelihisarı" }, kisa: "Rumelihisarı", lat: 41.08812, lon: 29.05692 },
  { yer: ayni("Mahmutpaşa"), kisa: "Mahmutpaşa", lat: 41.0112, lon: 28.97138 },
  { yer: ayni("Anadoluhisarı"), kisa: "Anadoluhisarı", lat: 41.08209, lon: 29.06705 },
  { yer: ayni("Tünel · Asmalımescit"), kisa: "Tünel", lat: 41.02834, lon: 28.97399 },
  { yer: { tr: "Aşiyan Mezarlığı", en: "Aşiyan Cemetery", fr: "Cimetière d’Aşiyan" }, kisa: "Aşiyan", lat: 41.08279, lon: 29.05545 },
];

const METIN = {
  tr: {
    ust: "Açık Hava Edebiyat Müzesi",
    baslik: "İki kıtanın arası on kilometre",
    foto: "Boğaz: önde açık su, uzakta Kız Kulesi, bir vapur ve köprü",
    giris: "Orhan Veli’nin “İstanbul’u Dinliyorum” şiiri Gülhane’de başlıyor, ikinci kıtası Rumelihisarı’nda. Her kıta telefonunda yalnız kendi yerinde açılıyor.",
    sec: "İlk durağını seç",
    haritaAd: "Boğaz haritasında şiirin altı durağı",
    kaynak: "Kıyı çizgisi © OpenStreetMap katkıda bulunanlar",
    toplam: (k: string) => `Şiiri sırayla okumak ${k} kilometre`,
    kus: "Kuş uçuşu. Kimse hepsini bir günde bitirmek zorunda değil; en yakın kıtadan başla.",
    sira: ["Birinci kıta", "İkinci kıta", "Üçüncü kıta", "Dördüncü kıta", "Beşinci kıta", "Altıncı kıta"],
    sonraki: (k: string) => `Sonraki kıta ${k} km ötede.`,
    bitti: "Şiir burada bitiyor.",
    harita: "Haritada aç",
    nasil: "Nasıl gezilir",
  },
  en: {
    ust: "Open-Air Museum of Literature",
    baslik: "Ten kilometres between two stanzas",
    foto: "The Bosphorus: open water in front, the Maiden’s Tower, a ferry and the bridge in the distance",
    giris: "Orhan Veli’s poem “I Am Listening to Istanbul” begins in Gülhane Park; its second stanza is at Rumelihisarı. Each one opens on your phone only where it belongs, in Turkish with an English translation.",
    sec: "Pick a stop",
    haritaAd: "The poem’s six stops on a map of the Bosphorus",
    kaynak: "Shoreline © OpenStreetMap contributors",
    toplam: (k: string) => `Reading the poem in order takes ${k} kilometres`,
    kus: "As the crow flies. Nobody has to finish it in a day; start with the nearest stanza.",
    sira: ["First stanza", "Second stanza", "Third stanza", "Fourth stanza", "Fifth stanza", "Sixth stanza"],
    sonraki: (k: string) => `The next one is ${k} km away.`,
    bitti: "The poem ends here.",
    harita: "Open in Maps",
    nasil: "How to visit",
  },
  fr: {
    ust: "Musée de littérature en plein air",
    baslik: "Dix kilomètres entre deux strophes",
    foto: "Le Bosphore : l’eau au premier plan, la tour de Léandre, un ferry et le pont au loin",
    giris: "Le poème « J’écoute Istanbul » d’Orhan Veli commence au parc de Gülhane ; sa deuxième strophe est à Rumelihisarı. Chacune s’ouvre sur votre téléphone, en turc, seulement à sa place.",
    sec: "Choisir un arrêt",
    haritaAd: "Les six arrêts du poème sur une carte du Bosphore",
    kaynak: "Rivage © les contributeurs d’OpenStreetMap",
    toplam: (k: string) => `Lire le poème dans l’ordre : ${k} kilomètres`,
    kus: "À vol d’oiseau. Personne n’est obligé de tout faire en un jour ; commencez par la strophe la plus proche.",
    sira: ["Première strophe", "Deuxième strophe", "Troisième strophe", "Quatrième strophe", "Cinquième strophe", "Sixième strophe"],
    sonraki: (k: string) => `La suivante est à ${k} km.`,
    bitti: "Le poème se termine ici.",
    harita: "Ouvrir dans Plans",
    nasil: "Comment visiter",
  },
} as const;
const YEREL: Record<Dil, string> = { tr: "tr-TR", en: "en-GB", fr: "fr-FR" };

// Haritadaki yer adlarının noktaya göre yeri (kıyı çizgisine ve öteki noktalara binmesin diye elle).
const ETIKET: [number, number, "start" | "end"][] = [[-24, 60, "start"], [-30, -6, "end"], [-10, 62, "start"], [24, 62, "end"], [-20, -34, "start"], [-30, 26, "end"]];

export function MuzeIlkEkran({ dil, adimlar }: { dil: Dil; adimlar: readonly string[] }) {
  const m = METIN[dil];
  const km = (n: number) => n.toLocaleString(YEREL[dil], { maximumFractionDigits: 1 });
  const [secili, setSecili] = useState(0);
  const p = BOGAZ.duraklar;
  const sonraki = secili < 5 ? secili + 1 : null;
  const d = DURAKLAR[secili];

  return (
    <>
      <section className={s.giris}>
        <div className={s.foto}>
          <Image src="/hereby/muze-bogaz.jpg" alt={m.foto} fill priority sizes="(min-width: 900px) 50vw, 100vw" style={{ objectFit: "cover", objectPosition: "60% 62%" }} />
        </div>
        <div className={s.soz}>
          <p className={s.etiket}>{m.ust}</p>
          <h1 className={s.baslik}>{m.baslik}<span className={s.nokta}>.</span></h1>
          <p className={s.metin}>{m.giris}</p>
          <p className={s.dugmeler}>
            <a href="#duraklar" className={s.ana}>{m.sec}</a>
            <a href={HEREBY_APP_STORE} target="_blank" rel="noopener noreferrer" className={s.yan}>App Store</a>
            <a href={HEREBY_PLAY} target="_blank" rel="noopener noreferrer" className={s.yan}>Google Play</a>
          </p>
        </div>
      </section>

      <section id="duraklar" className={s.harita}>
        <div className={s.cizim}>
          <svg viewBox={`-20 -20 ${BOGAZ.w + 40} ${BOGAZ.h + 40}`} role="img" aria-label={m.haritaAd}>
            <path d={BOGAZ.kiyi} className={s.kiyi} />
            {p.slice(0, 5).map((a, i) => (
              <line key={i} x1={a[0]} y1={a[1]} x2={p[i + 1][0]} y2={p[i + 1][1]} className={i === secili ? s.yolSecili : s.yol} />
            ))}
            {p.map(([x, y], i) => (
              <g key={i} onClick={() => setSecili(i)} className={s.durak}>
                <circle cx={x} cy={y} r={34} fill="transparent" />
                <circle cx={x} cy={y} r={i === secili ? 17 : 10} className={i === secili ? s.dolu : s.bos} />
              </g>
            ))}
            {[secili, sonraki].map((i) => i !== null && (
              <text key={i} x={p[i][0] + ETIKET[i][0]} y={p[i][1] + ETIKET[i][1]} textAnchor={ETIKET[i][2]} className={s.ad}>{DURAKLAR[i].kisa}</text>
            ))}
          </svg>
          <p className={s.kaynak}>{m.kaynak}</p>
        </div>

        <div>
          <h2 className={s.altBaslik}>{m.toplam(km(Math.round(BOGAZ.toplam)))}</h2>
          <p className={s.metin}>{m.kus}</p>
          <ol className={s.liste}>
            {DURAKLAR.map((x, i) => (
              <li key={x.kisa}>
                <button type="button" aria-pressed={i === secili} onClick={() => setSecili(i)} className={i === secili ? s.satirSecili : s.satir}>
                  <span className={s.no}>{i + 1}</span>
                  <span className={s.yer}>{x.yer[dil]}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className={s.secim} aria-live="polite">
            <p>
              {m.sira[secili]}{dil === "fr" ? "\u00a0:" : ":"} {d.yer[dil]}. {sonraki !== null ? m.sonraki(km(BOGAZ.ayak[secili])) : m.bitti}
            </p>
            <a href={`https://maps.apple.com/?ll=${d.lat},${d.lon}&q=${encodeURIComponent(d.yer[dil])}`} target="_blank" rel="noopener noreferrer">{m.harita}</a>
          </div>
        </div>
      </section>

      <section className={s.nasil}>
        <h2 className={s.altBaslik}>{m.nasil}</h2>
        <ol className={s.adimlar}>{adimlar.map((a) => <li key={a}>{a}</li>)}</ol>
      </section>
    </>
  );
}
