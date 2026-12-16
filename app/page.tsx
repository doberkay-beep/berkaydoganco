import type { Metadata } from "next";
import { dilAlternatifleri } from "@/lib/dil/tanitim";
import AnaSayfa from "@/components/modern/AnaSayfa";

// hreflang çifti: Türkçe ana sayfa ↔ İngilizce sayfa (/en/).
// alternates sığ birleşir — layout'taki RSS bağlantısı burada yeniden verilir.
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: dilAlternatifleri(), // 16 Ara 2026: 50 dille karşılıklı hreflang (dil sayfaları da bu kümeyi veriyor)
    types: { "application/rss+xml": [{ url: "/feed.xml", title: "Berkay Doğan — Yazılar" }] },
  },
};

/* Ana sayfa, 5 Ara 2026 "Boğaz" tasarımı (impeccable ile): açılış ve kapanış gradyanlı bir gök (aydınlık temada sabah,
   karanlıkta alacakaranlık), arası ince çizgili sade bir yaprak. Önce günün dizesi, sonra kitaplar.
   Bütün metinler sitenin mevcut kaynaklarından: lib/sozler (yayımlanmış, doğrulanmış dizeler),
   lib/kitaplar, lib/site (Hakkımda), lib/yazilar, lib/basinda. Yeni metin yazılmaz. */

// "Yakında" listesi tarihe bağlı: sayfa günde bir yenilensin, geçen etkinlik kendiliğinden düşsün.
// Günün dizesi sunucuda seçilir (İstanbul saati); saatte bir yenilenir ki gün dönünce en geç bir saatte değişsin.
export const revalidate = 3600;

export default function Page() {
  return <AnaSayfa />;
}
