import type { Metadata } from "next";
import { HerebyTanitim, HEREBY_EN } from "@/components/HerebyTanitim";
import { SayfaSema, HEREBY_APP } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "hereby. — Location-based notes: leave a thought in a place" },
  description: "hereby., an app by poet Berkay Doğan: leave the line on your mind in the place you pass; only someone who comes there can read it. Poetry walks, time capsules, notes to self. No likes, no followers.",
  alternates: { canonical: "/en/hereby", languages: { tr: "/hereby", en: "/en/hereby" } },
  openGraph: { title: "hereby. — Leave a thought in a place", description: "Leave the line on your mind in the place you pass. You have to go there to read it.", images: [{ url: "/hereby/paylasim-en.jpg", width: 1200, height: 630, alt: "hereby. Leave a thought in a place." }] },
};

export default function HerebyEnPage() {
  return (
    <>
      <SayfaSema meta={metadata} konu={HEREBY_APP} />
      <HerebyTanitim m={HEREBY_EN} />
    </>
  );
}
