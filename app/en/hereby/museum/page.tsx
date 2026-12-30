import type { Metadata } from "next";
import { AcikHavaMuzesi } from "@/components/AcikHavaMuzesi";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Open-Air Museum of Literature — hereby." },
  description: "A museum without walls: words by Orhan Veli, Sait Faik, Tevfik Fikret, Carriego, Storni, Victor Hugo, James Joyce, Eça de Queiroz and Jan Neruda, where they belong. No ticket, no opening hours; one rule, you have to go to the work.",
  alternates: { canonical: "/en/hereby/museum", languages: { tr: "/hereby/muze", fr: "/fr/hereby/musee" } },
  openGraph: {
    title: "Open-Air Museum of Literature — hereby.",
    description: "The works hang where they belong. You have to go there to read them.",
    images: [{ url: "/hereby/muze-og-en.jpg", width: 1200, height: 630 }],
  },
};

export default function MuseumPage() {
  return (
    <>
      <SayfaSema meta={metadata} tur="CollectionPage" ust={{ ad: "hereby.", yol: "/en/hereby" }} />
      <AcikHavaMuzesi dil="en" />
    </>
  );
}
