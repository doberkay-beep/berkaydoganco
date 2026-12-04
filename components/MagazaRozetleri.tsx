/* Resmî mağaza rozetleri (Apple, Google, Microsoft'un kendi rozet sayfalarından, 4 Ara 2026).
   Kurallar: rozet rengi/biçimi değiştirilmez, yalnız boyutlandırılır; çevresinde boşluk bırakılır.
   public/rozet/*: app-store-{tr,en}.svg, google-play-{tr,en}.png, microsoft-store-{tr,en}.svg */

export type Magaza = "app-store" | "google-play" | "microsoft-store";

const DOSYA: Record<Magaza, { tr: string; en: string; altTr: string; altEn: string }> = {
  "app-store": { tr: "/rozet/app-store-tr.svg", en: "/rozet/app-store-en.svg", altTr: "App Store'dan indirin", altEn: "Download on the App Store" },
  "google-play": { tr: "/rozet/google-play-tr.png", en: "/rozet/google-play-en.png", altTr: "Google Play'den indirin", altEn: "Get it on Google Play" },
  "microsoft-store": { tr: "/rozet/microsoft-store-tr.svg", en: "/rozet/microsoft-store-en.svg", altTr: "Microsoft Store'dan edinin", altEn: "Get it from Microsoft" },
};

export function MagazaRozetleri({ rozetler, dil = "tr", ortala = true, boy = 48 }: {
  rozetler: { magaza: Magaza; href: string }[];
  dil?: "tr" | "en"; ortala?: boolean; boy?: number;
}) {
  return (
    <div className="mz-rozetler" style={{ justifyContent: ortala ? "center" : "flex-start" }}>
      <style>{`
        .mz-rozetler { display:flex; flex-wrap:wrap; gap:.75rem; align-items:center; position:relative }
        .mz-rozet { display:inline-block; line-height:0; border:0 !important; padding:0 !important; background:none !important; transition:transform .2s ease }
        .mz-rozet:hover { transform:translateY(-2px) }
        .mz-rozet img { display:block; width:auto; filter:none !important; mix-blend-mode:normal !important; opacity:1 !important }  /* resmî rozetler renklendirilmez (yazar-noir/gazete fotoğraf süzgecinden muaf) */
      `}</style>
      {rozetler.map((r) => {
        const d = DOSYA[r.magaza];
        return (
          <a key={r.magaza} href={r.href} className="mz-rozet" target="_blank" rel="noopener noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dil === "en" ? d.en : d.tr} alt={dil === "en" ? d.altEn : d.altTr} style={{ height: boy }} />
          </a>
        );
      })}
    </div>
  );
}
