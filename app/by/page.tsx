import type { Metadata } from "next";
import { AtolyeSayfa } from "@/components/AtolyeSayfa";
import { ATOLYE_TR } from "@/components/AtolyeMetinleri";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  title: { absolute: "by. — Berkay Doğan'ın atölyesi" },
  description: "by., yazar Berkay Doğan'ın uygulama atölyesi. Beğenisiz, takipçisiz, sonsuz akışsız; seni telefondan alıp bir yere, bir âna, bir insana götüren uygulamalar: hereby., nowby. ve frameby.",
  alternates: { canonical: "/by", languages: { tr: "/by", en: "/en/by" } },
  openGraph: { title: "by. — Berkay Doğan'ın atölyesi", description: "Bir yazarın uygulama atölyesi: hereby., nowby. ve frameby.", images: [{ url: "/by/paylasim-tr.jpg", width: 1200, height: 630 }] },
};

export default function Sayfa() {
  return (
    <>
      <SayfaSema meta={metadata} tur="CollectionPage" />
      <AtolyeSayfa m={ATOLYE_TR} />
    </>
  );
}
