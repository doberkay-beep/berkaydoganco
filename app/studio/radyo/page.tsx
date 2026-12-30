import type { Metadata } from "next";
import { RadyoStudyoSayfa, RADYO_TR } from "@/components/RadyoStudyoSayfa";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  title: { absolute: "Radyonuz için uygulama ve site — Berkay Doğan" },
  description: "nowby'ı yapan Berkay Doğan'dan radyolara: kendi adınızla iPhone uygulaması, canlı yayınlı site ve şu an çalan kutusu. Sabit fiyat, yazılı teklif.",
  alternates: { canonical: "/studio/radyo", languages: { tr: "/studio/radyo", en: "/en/studio/radio" } },
  openGraph: { title: "Radyonuz için uygulama ve site — Berkay Doğan", description: "nowby'ı yapan stüdyodan radyolara uygulama, site ve şu an çalan kutusu.", images: ["/by/cihaz/tv.jpg"] },
};

export default function Sayfa() {
  return (
    <>
      <SayfaSema meta={metadata} ust={{ ad: "by. studio", yol: "/studio" }} />
      <RadyoStudyoSayfa m={RADYO_TR} />
    </>
  );
}
