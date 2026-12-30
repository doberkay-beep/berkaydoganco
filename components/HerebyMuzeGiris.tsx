import Link from "next/link";
import type { ReactNode } from "react";
import { fotoSet } from "@/lib/fotoSet";
import ilk from "./muze-ilk-ekran.module.css";
import s from "./hereby-muze-giris.module.css";

/* hereby sayfasının müzeyle açılan girişi (30 Ara 2026, taslak; şimdilik yalnız Türkçe sayfada).
   Dizenin kendisi burada yazmaz, yalnız yerinde açılır. Fotoğraf gerçek yerdir: Yüksekkaldırım'daki iz kuleye
   yaklaşık 130 metre. Sokak yürüyüşü (yapay zekâ sahnesi, gerçek bir yer değil) bunun altında sürer. */
export function HerebyMuzeGiris({ rozetler, not }: { rozetler: ReactNode; not: string }) {
  return (
    <section className={`${ilk.giris} ${s.giris}`}>
      <div className={`${ilk.foto} ${s.foto}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hereby/istanbul/galata-kulesi.jpg" srcSet={fotoSet("/hereby/istanbul/galata-kulesi.jpg", 1080)} sizes="(min-width: 900px) 50vw, 100vw"
          width={1080} height={1350} alt="Akşamüstü güneşinde Galata Kulesi, arkasında mavi gökyüzü" fetchPriority="high" />
        <small className={s.emek}>Galata Kulesi. Fotoğraf: Berkay Doğan</small>
      </div>
      <div className={ilk.soz}>
        <p className={`${ilk.etiket} ${s.ad}`}><b>hereby<i>.</i></b> Açık Hava Edebiyat Müzesi</p>
        <h1 className={`${ilk.baslik} ${s.baslik}`}>Orhan Veli’yi <br />Yüksekkaldırım’da oku<span className={ilk.nokta}>.</span></h1>
        <p className={ilk.metin}>Galata Kulesi’nin yanındaki yokuşta bir dizesi seni bekliyor. Yaklaşınca telefonunda açılır. İstersen yanına kendi satırını bırakırsın.</p>
        <div className={s.rozet}>{rozetler}</div>
        <p className={s.alt}><span>{not}</span><Link href="/hereby/muze/" className={ilk.yan}>Müzedeki durakları gör</Link></p>
      </div>
    </section>
  );
}
