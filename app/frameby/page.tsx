import type { Metadata } from "next";
import { FramebySayfa, FRAMEBY_TR } from "@/components/FramebySayfa";
import { SayfaSema, FRAMEBY_APP } from "@/components/SayfaSema";

export const metadata: Metadata = {
  title: { absolute: "frameby. — İstanbul fotoğrafları ve canlı radyo" },
  description: "frameby.: ekranında yavaşça akan İstanbul fotoğrafları, arkada o anın canlı radyosu. Günde on iki kare. iPhone, iPad, Mac ve Apple TV için App Store'da, Android için Google Play'de.",
  alternates: { canonical: "/frameby", languages: { tr: "/frameby", en: "/en/frameby" } },
  openGraph: { title: "frameby. — İstanbul fotoğrafları ve canlı radyo", description: "frameby.: ekranında yavaşça akan İstanbul fotoğrafları, arkada o anın canlı radyosu. Günde on iki kare. iPhone, iPad, Mac ve Apple TV için App Store'da, Android için Google Play'de.", images: [{ url: "/frameby/paylasim-tr.jpg", width: 1200, height: 630, alt: "frameby. paylaşım kartı: Boğaz kıyısında kızıl bir tekne" }] },
};

export default function Sayfa() {
  return (
    <>
      <SayfaSema meta={metadata} konu={FRAMEBY_APP} />
      <FramebySayfa m={FRAMEBY_TR} />
    </>
  );
}
