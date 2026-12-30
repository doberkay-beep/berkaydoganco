import type { Metadata } from "next";
import { MuzeSehir } from "@/components/MuzeSehir";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "İstanbul edebiyat haritası · Açık Hava Edebiyat Müzesi — hereby." },
  description: "Orhan Veli, Sait Faik ve Tevfik Fikret, anlattıkları sokaklarda. İstanbul’da üç yürüyüş rotası: Galata, tarihî yarımada ve Boğaz kıyısı.",
  alternates: { canonical: "/hereby/istanbul", languages: { tr: "/hereby/istanbul", en: "/en/hereby/istanbul" } },
  openGraph: { title: "İstanbul edebiyat haritası · Açık Hava Edebiyat Müzesi — hereby.", description: "Orhan Veli, Sait Faik ve Tevfik Fikret, anlattıkları sokaklarda. İstanbul’da üç yürüyüş rotası: Galata, tarihî yarımada ve Boğaz kıyısı.", locale: "tr_TR", images: [{ url: "/hereby/muze-og-tr.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <SayfaSema meta={metadata} dil="tr" ust={{ ad: "Açık Hava Edebiyat Müzesi", yol: "/hereby/muze" }} />
      <MuzeSehir sehir="istanbul" />
    </>
  );
}
