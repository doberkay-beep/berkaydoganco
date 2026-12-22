import type { Metadata } from "next";
import { FRAMEBY_APP_STORE, FRAMEBY_PLAY } from "@/lib/site";
import { IndirSayfa } from "@/components/IndirSayfa";

/* berkaydogan.co/frameby/indir — iPhone/iPad/Mac → App Store, Android → Google Play (vercel.json). */
export const metadata: Metadata = {
  title: { absolute: "frameby. indir · App Store ve Google Play" },
  description: "frameby. uygulamasını App Store'dan ya da Google Play'den indir.",
  alternates: { canonical: "/frameby" },
  robots: { index: false, follow: true },
};

export default function Indir() {
  return (
    <IndirSayfa ad="frameby" platformlar="iPhone · iPad · Mac · Apple TV · Android · Google TV"
      yonlendir={{ ios: FRAMEBY_APP_STORE, mac: FRAMEBY_APP_STORE, android: FRAMEBY_PLAY }}
      rozetler={[{ magaza: "app-store", href: FRAMEBY_APP_STORE }, { magaza: "google-play", href: FRAMEBY_PLAY }]} />
  );
}
