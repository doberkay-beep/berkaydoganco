"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import s from "./ilkSayfa.module.css";

import { gununKaresi, type GunKaresi } from "@/lib/gununKaresi";
export type { GunKaresi };

/* Ana sayfanın açılışı: Berkay'ın kendi fotoğrafı ve yanında kitaplarından bir dize (lib/goruntu).
   Her gün bir başka kare (yılın günü → sıra, İstanbul saati).
   Dize uydurulmaz: lib/goruntu'daki eşleşmeler lib/sozler'den, baskıya karşı doğrulanmış satırlar. */
export function GununKaresi({ kareler, ilk, ozel = {}, imza }: {
  kareler: GunKaresi[]; ilk: GunKaresi; ozel?: Record<string, GunKaresi>; imza: React.ReactNode;
}) {
  const [k, setK] = useState<GunKaresi>(ilk);
  useEffect(() => {
    const id = window.setTimeout(() => {
      const bugun = gununKaresi(kareler, ozel);
      setK((onceki) => (onceki.no === bugun.no ? onceki : bugun));
    }, 0);
    return () => window.clearTimeout(id);
  }, [kareler, ozel]);
  const dikey = k.h > k.w;

  return (
    <div className={`${s.kare} ${dikey ? s.dikey : s.yatay}`}>
      <figure className={s.kareFoto}>
        <img src={`/goruntu/${k.no}.jpg`} alt="Berkay Doğan'ın fotoğrafı" width={k.w} height={k.h} fetchPriority="high" suppressHydrationWarning />
        <figcaption>Fotoğraf: Berkay Doğan</figcaption>
      </figure>
      <div className={s.kareYazi}>
        <figure className={s.dize}>
          <blockquote suppressHydrationWarning>{k.s}</blockquote>
          <figcaption suppressHydrationWarning>{k.git ? <a href={`/git/${k.git}/`}>{k.kaynak}</a> : k.kaynak}</figcaption>
        </figure>
        {imza}
      </div>
    </div>
  );
}
