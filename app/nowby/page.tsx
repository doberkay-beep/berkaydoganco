import type { Metadata } from "next";
import { NowbySayfa, NOWBY_TR } from "@/components/NowbySayfa";
import { SayfaSema, NOWBY_APP } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787056" },
  title: { absolute: "nowby. — Radyoda şu an ne çalıyor?" },
  description: "nowby.: radyolarda şu an çalan şarkılar, canlı. iPhone, iPad, Mac, Apple TV, Apple Watch, Android ve Windows'ta aynı frekans. Berkay Doğan'ın by. atölyesinden.",
  alternates: { canonical: "/nowby", languages: { tr: "/nowby", en: "/en/nowby" } },
  openGraph: { title: "nowby. — Aynı frekans, her ekranda", description: "Radyoda şu an ne çalıyor? iPhone, iPad, Mac, Apple TV, Apple Watch, Android ve Windows.", images: [{ url: "/nowby/paylasim-tr.jpg", width: 1200, height: 630, alt: "nowby. Radyoda şu an ne çalıyor?" }] },
};

export default function Sayfa() {
  return (
    <>
      <SayfaSema meta={metadata} konu={NOWBY_APP} />
      <NowbySayfa m={NOWBY_TR} />
    </>
  );
}
