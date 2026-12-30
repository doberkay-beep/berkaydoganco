import type { Metadata } from "next";
import { FramebySayfa, FRAMEBY_EN } from "@/components/FramebySayfa";
import { SayfaSema, FRAMEBY_APP } from "@/components/SayfaSema";

export const metadata: Metadata = {
  title: { absolute: "frameby. — Istanbul photos and live radio" },
  description: "frameby.: Istanbul photos drifting slowly across your screen, with that moment's live radio. Twelve frames a day. On the App Store for iPhone, iPad, Mac and Apple TV, on Google Play for Android.",
  alternates: { canonical: "/en/frameby", languages: { tr: "/frameby", en: "/en/frameby" } },
  openGraph: { title: "frameby. — Istanbul photos and live radio", description: "frameby.: Istanbul photos drifting slowly across your screen, with that moment's live radio. Twelve frames a day. On the App Store for iPhone, iPad, Mac and Apple TV, on Google Play for Android.", images: [{ url: "/frameby/paylasim-en.jpg", width: 1200, height: 630, alt: "frameby. card: a red boat on the Bosphorus shore" }] },
};

export default function Page() {
  return (
    <>
      <SayfaSema meta={metadata} konu={FRAMEBY_APP} />
      <FramebySayfa m={FRAMEBY_EN} />
    </>
  );
}
