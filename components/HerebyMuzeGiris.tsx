import type { ReactNode } from "react";
import { fotoSet } from "@/lib/fotoSet";
import ilk from "./muze-ilk-ekran.module.css";
import s from "./hereby-muze-giris.module.css";

/* hereby sayfasının müzeyle açılan girişi (30 Ara 2026; TR, EN). İngilizce başlık çeviri değil: yokuşun adı yabancı okura bir şey söylemez.
   Dizenin kendisi burada yazmaz, yalnız yerinde açılır. Fotoğraf gerçek yerdir: Yüksekkaldırım'daki iz kuleye
   yaklaşık 130 metre. Sokak yürüyüşü (yapay zekâ sahnesi, gerçek bir yer değil) bunun altında sürer. */
const METIN = {
  tr: {
    foto: "Akşamüstü güneşinde Galata Kulesi, arkasında mavi gökyüzü", emek: "Galata Kulesi. Fotoğraf: Berkay Doğan",
    muze: "Açık Hava Edebiyat Müzesi", baslik: ["Orhan Veli’yi", "Yüksekkaldırım’da oku"],
    metin: "Galata Kulesi’nin yanındaki yokuşta bir dizesi seni bekliyor. Yaklaşınca telefonunda açılır. İstersen yanına kendi satırını bırakırsın.",
    duraklar: "Yüksekkaldırım durağını gör", yol: "/hereby/istanbul/#yuksekkaldirim",
  },
  en: {
    foto: "The Galata Tower in late afternoon sun, blue sky behind it", emek: "Galata Tower, Istanbul. Photo: Berkay Doğan",
    muze: "Open-Air Museum of Literature", baslik: ["Read a poem", "on the street it names"],
    metin: "On a steep street beside the Galata Tower in Istanbul, a line by Orhan Veli is waiting. It opens on your phone when you get close, with an English translation. Leave a line of your own beside it if you like.",
    duraklar: "See this stop", yol: "/en/hereby/istanbul/#yuksekkaldirim",
  },
} as const;

/* Durak bağlantısı bilerek düz <a>: tam sayfa geçişinde :target çalışır, seçilen durağın üst çizgisi kırmızı olur. */
export function HerebyMuzeGiris({ dil, rozetler, not }: { dil: "tr" | "en"; rozetler: ReactNode; not: string }) {
  const m = METIN[dil];
  return (
    <section className={`${ilk.giris} ${s.giris}`}>
      <div className={`${ilk.foto} ${s.foto}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hereby/istanbul/galata-kulesi.jpg" srcSet={fotoSet("/hereby/istanbul/galata-kulesi.jpg", 1080)} sizes="(min-width: 900px) 50vw, 100vw"
          width={1080} height={1350} alt={m.foto} fetchPriority="high" />
        <small className={s.emek}>{m.emek}</small>
      </div>
      <div className={ilk.soz}>
        <p className={`${ilk.etiket} ${s.ad}`}><b>hereby<i>.</i></b> {m.muze}</p>
        <h1 className={`${ilk.baslik} ${s.baslik}`}>{m.baslik[0]} <br />{m.baslik[1]}<span className={ilk.nokta}>.</span></h1>
        <p className={ilk.metin}>{m.metin}</p>
        <div className={s.rozet}>{rozetler}</div>
        <p className={s.alt}><span>{not}</span><a href={m.yol} className={ilk.yan}>{m.duraklar}</a></p>
      </div>
    </section>
  );
}
