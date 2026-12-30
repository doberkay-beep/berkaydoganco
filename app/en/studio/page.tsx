import type { Metadata } from "next";
import { StudioSayfa, STUDIO_EN } from "@/components/StudioSayfa";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  title: { absolute: "Work together — Apps and websites, made with a writer's care" },
  description: "Berkay Doğan, writer and developer, designs and builds iOS apps, websites and live data products. Selected work: nowby., hereby., frameby., writtenby. Available for remote projects in the Netherlands, the UK and Europe.",
  alternates: { canonical: "/en/studio", languages: { en: "/en/studio", tr: "/studio" } },
  openGraph: { title: "Work together — Apps and websites, made with a writer's care", description: "iOS apps, websites and live data products by writer and developer Berkay Doğan.", images: [{ url: "/by/paylasim-en.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <SayfaSema meta={metadata} tur="CollectionPage" />
      <StudioSayfa m={STUDIO_EN} />
    </>
  );
}
