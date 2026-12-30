import type { Metadata } from "next";
import { MuzeSehir } from "@/components/MuzeSehir";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Istanbul literary tour: three self-guided walks — hereby." },
  description: "Orhan Veli, Sait Faik and Tevfik Fikret in the streets they wrote about. Three self-guided walking tours in Istanbul: Galata, the old city and the Bosphorus shore. The app is free.",
  alternates: { canonical: "/en/hereby/istanbul", languages: { tr: "/hereby/istanbul", en: "/en/hereby/istanbul" } },
  openGraph: { title: "Istanbul literary tour: three self-guided walks — hereby.", description: "Orhan Veli, Sait Faik and Tevfik Fikret in the streets they wrote about. Three self-guided walking tours in Istanbul: Galata, the old city and the Bosphorus shore. The app is free.", locale: "en_GB", images: [{ url: "/hereby/muze-og-en.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <SayfaSema meta={metadata} dil="en" ust={{ ad: "Open-Air Museum of Literature", yol: "/en/hereby/museum" }} />
      <MuzeSehir sehir="istanbul" dil="en" />
    </>
  );
}
