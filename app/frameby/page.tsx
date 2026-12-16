import type { Metadata } from "next";
import { FramebySayfa, FRAMEBY_TR } from "@/components/FramebySayfa";

export const metadata: Metadata = {
  title: { absolute: "frameby. — İstanbul fotoğrafları ve canlı radyo" },
  description: "frameby.: ekranında yavaşça akan İstanbul fotoğrafları, arkada o anın canlı radyosu. Günde on iki kare. iPhone, iPad, Mac ve Apple TV için App Store'da.",
  alternates: { canonical: "/frameby", languages: { tr: "/frameby", en: "/en/frameby" } },
  openGraph: { title: "frameby. — İstanbul fotoğrafları ve canlı radyo", description: "frameby.: ekranında yavaşça akan İstanbul fotoğrafları, arkada o anın canlı radyosu. Günde on iki kare. iPhone, iPad, Mac ve Apple TV için App Store'da.", images: ["/frameby/kareler/iph-20240418-051.jpg"] },
};

export default function Sayfa() {
  return <FramebySayfa m={FRAMEBY_TR} />;
}
