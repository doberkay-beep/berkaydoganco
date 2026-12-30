"use client";

import Image from "next/image";
import { useState } from "react";
import { BOGAZ } from "@/lib/muze-bogaz-harita";
import { HEREBY_APP_STORE, HEREBY_PLAY } from "@/lib/site";
import s from "./muze-ilk-ekran.module.css";

/* Müze sayfasının ilk ekranı (30 Ara 2026 taslak, yalnız Türkçe).
   Haber mesafedir: "İstanbul'u Dinliyorum"un altı kıtası altı ayrı yerde. Uzaklıklar kuş uçuşudur,
   canlı izlerin koordinatlarından hesaplandı. Şiirin metni burada yazmaz; yalnız yerinde açılır. */

const DURAKLAR = [
  { yer: "Gülhane Parkı", lat: 41.01303, lon: 28.9809 },
  { yer: "Rumelihisarı İskelesi", lat: 41.08812, lon: 29.05692 },
  { yer: "Mahmutpaşa", lat: 41.0112, lon: 28.97138 },
  { yer: "Anadoluhisarı", lat: 41.08209, lon: 29.06705 },
  { yer: "Tünel · Asmalımescit", lat: 41.02834, lon: 28.97399 },
  { yer: "Aşiyan Mezarlığı", lat: 41.08279, lon: 29.05545 },
];
const SIRA = ["Birinci", "İkinci", "Üçüncü", "Dördüncü", "Beşinci", "Altıncı"];
// Haritadaki yer adlarının noktaya göre yeri (kıyı çizgisine ve öteki noktalara binmesin diye elle).
const ETIKET: [number, number, "start" | "end"][] = [[-24, 60, "start"], [-30, -6, "end"], [-10, 62, "start"], [24, 62, "end"], [-20, -34, "start"], [-30, 26, "end"]];
const km = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 1 });

export function MuzeIlkEkran({ adimlar }: { adimlar: readonly string[] }) {
  const [secili, setSecili] = useState(0);
  const p = BOGAZ.duraklar;
  const sonraki = secili < 5 ? secili + 1 : null;
  const d = DURAKLAR[secili];

  return (
    <>
      <section className={s.giris}>
        <div className={s.foto}>
          <Image src="/hereby/muze-bogaz.jpg" alt="Boğaz: önde açık su, uzakta Kız Kulesi, bir vapur ve köprü" fill priority sizes="(min-width: 900px) 50vw, 100vw" style={{ objectFit: "cover", objectPosition: "60% 62%" }} />
        </div>
        <div className={s.soz}>
          <p className={s.etiket}>Açık Hava Edebiyat Müzesi</p>
          <h1 className={s.baslik}>İki kıtanın arası on kilometre<span className={s.nokta}>.</span></h1>
          <p className={s.metin}>
            Orhan Veli’nin “İstanbul’u Dinliyorum” şiiri Gülhane’de başlıyor, ikinci kıtası Rumelihisarı’nda. Her kıta telefonunda yalnız kendi yerinde açılıyor.
          </p>
          <p className={s.dugmeler}>
            <a href="#duraklar" className={s.ana}>İlk durağını seç</a>
            <a href={HEREBY_APP_STORE} target="_blank" rel="noopener noreferrer" className={s.yan}>App Store</a>
            <a href={HEREBY_PLAY} target="_blank" rel="noopener noreferrer" className={s.yan}>Google Play</a>
          </p>
        </div>
      </section>

      <section id="duraklar" className={s.harita}>
        <div className={s.cizim}>
          <svg viewBox={`-20 -20 ${BOGAZ.w + 40} ${BOGAZ.h + 40}`} role="img" aria-label="Boğaz haritasında şiirin altı durağı">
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
              <text key={i} x={p[i][0] + ETIKET[i][0]} y={p[i][1] + ETIKET[i][1]} textAnchor={ETIKET[i][2]} className={s.ad}>{DURAKLAR[i].yer.split(" ")[0]}</text>
            ))}
          </svg>
          <p className={s.kaynak}>Kıyı çizgisi © OpenStreetMap katkıda bulunanlar</p>
        </div>

        <div>
          <h2 className={s.altBaslik}>Şiiri sırayla okumak {km(Math.round(BOGAZ.toplam))} kilometre</h2>
          <p className={s.metin}>Kuş uçuşu. Kimse hepsini bir günde bitirmek zorunda değil; en yakın kıtadan başla.</p>
          <ol className={s.liste}>
            {DURAKLAR.map((x, i) => (
              <li key={x.yer}>
                <button type="button" aria-pressed={i === secili} onClick={() => setSecili(i)} className={i === secili ? s.satirSecili : s.satir}>
                  <span className={s.no}>{i + 1}</span>
                  <span className={s.yer}>{x.yer}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className={s.secim} aria-live="polite">
            <p>
              {SIRA[secili]} kıta {d.yer.split(" · ")[0]} durağında.{" "}
              {sonraki !== null ? <>Sonraki kıta {km(BOGAZ.ayak[secili])} km ötede.</> : <>Şiir burada bitiyor.</>}
            </p>
            <a href={`https://maps.apple.com/?ll=${d.lat},${d.lon}&q=${encodeURIComponent(d.yer)}`} target="_blank" rel="noopener noreferrer">Haritada aç</a>
          </div>
        </div>
      </section>

      <section className={s.nasil}>
        <h2 className={s.altBaslik}>Nasıl gezilir</h2>
        <ol className={s.adimlar}>{adimlar.map((a) => <li key={a}>{a}</li>)}</ol>
      </section>
    </>
  );
}
