import type { Metadata } from "next";
import { WritersTracesEn } from "@/components/WritersTracesEn";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Writers’ traces — hereby." },
  description: "Words, back where they belong: lines by Orhan Veli and Sait Faik wait at thirteen places in Istanbul, and open only when you go there. In the original language, placed with writers’ houses and literary museums.",
  alternates: { canonical: "/en/hereby/writers" },
  openGraph: {
    title: "Writers’ traces — hereby.",
    description: "Words, back where they belong. You have to go there to read them.",
    images: [{ url: "/sait-faik-120/og.jpg", width: 1200, height: 630 }],
  },
};

export default function WritersPage() {
  return (
    <>
      <SayfaSema meta={metadata} tur="CollectionPage" ust={{ ad: "hereby.", yol: "/en/hereby" }} />
      <WritersTracesEn />
    </>
  );
}
