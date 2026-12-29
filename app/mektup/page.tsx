import type { Metadata } from "next";
import { MektupSayfa } from "@/components/BolumSayfalari";
import { VARSAYILAN_OG } from "@/lib/ogVarsayilan";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  title: { absolute: "Okur Mektupları — Berkay Doğan" },
  description: "Okurların siteye bıraktığı kısa mektuplar — bir cümle bırak, onaylanınca burada görünsün.",
  alternates: { canonical: "/mektup" },
  openGraph: {
    title: "Okur Mektupları — Berkay Doğan",
    description: "Bir cümle bırak: kitaptan sana kalan bir iz, bir itiraz, bir merhaba.",
    url: "https://www.berkaydogan.co/mektup",
    type: "website",
    images: [VARSAYILAN_OG]
  },
};

export default function Sayfa() {
  return (
    <>
      <SayfaSema meta={metadata} />
      <MektupSayfa />
    </>
  );
}
