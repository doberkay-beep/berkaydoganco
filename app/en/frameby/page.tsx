import type { Metadata } from "next";
import { FramebySayfa, FRAMEBY_EN } from "@/components/FramebySayfa";

export const metadata: Metadata = {
  title: { absolute: "frameby. — Istanbul photos and live radio" },
  description: "frameby.: Istanbul photos drifting slowly across your screen, with that moment's live radio. Twelve frames a day. On the App Store for iPhone, iPad, Mac and Apple TV.",
  alternates: { canonical: "/en/frameby", languages: { tr: "/frameby", en: "/en/frameby" } },
  openGraph: { title: "frameby. — Istanbul photos and live radio", description: "frameby.: Istanbul photos drifting slowly across your screen, with that moment's live radio. Twelve frames a day. On the App Store for iPhone, iPad, Mac and Apple TV.", images: ["/frameby/kareler/iph-20240418-051.jpg"] },
};

export default function Page() {
  return <FramebySayfa m={FRAMEBY_EN} />;
}
