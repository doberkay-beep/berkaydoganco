import type { Metadata } from "next";
import { AcikHavaMuzesi } from "@/components/AcikHavaMuzesi";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Açık Hava Edebiyat Müzesi — hereby." },
  description: "Duvarı olmayan bir müze: Orhan Veli, Sait Faik, Tevfik Fikret, Carriego, Storni, Victor Hugo, James Joyce, Eça de Queiroz ve Jan Neruda'nın sözleri, ait oldukları yerde. Bilet yok, saat yok; tek kural esere gitmek.",
  alternates: { canonical: "/hereby/muze", languages: { en: "/en/hereby/museum", fr: "/fr/hereby/musee" } },
  openGraph: {
    title: "Açık Hava Edebiyat Müzesi — hereby.",
    description: "Eserler, ait oldukları yerde asılı. Okumak için oraya gitmen gerek.",
    images: [{ url: "/hereby/muze-og-tr.jpg", width: 1200, height: 630 }],
  },
};

export default function MuzePage() {
  return (
    <>
      <SayfaSema meta={metadata} tur="CollectionPage" ust={{ ad: "hereby.", yol: "/hereby" }} />
      <AcikHavaMuzesi dil="tr" />
    </>
  );
}
