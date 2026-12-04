import type { Metadata } from "next";
import { HEREBY_APP_STORE, HEREBY_PLAY } from "@/lib/site";
import { IndirSayfa } from "@/components/IndirSayfa";

/* berkaydogan.co/hereby/indir — iPhone/iPad → App Store, Android → Google Play (vercel.json). */
export const metadata: Metadata = {
  title: { absolute: "hereby. indir · App Store ve Google Play" },
  description: "hereby. uygulamasını App Store'dan ya da Google Play'den indir.",
  alternates: { canonical: "/hereby" },
  robots: { index: false, follow: true },
};

export default function Indir() {
  return (
    <IndirSayfa ad="hereby" platformlar="iPhone · Apple Watch · Android"
      yonlendir={{ ios: HEREBY_APP_STORE, android: HEREBY_PLAY }}
      rozetler={[
        { href: HEREBY_APP_STORE, ust: "İndir", ad: "App Store" },
        { href: HEREBY_PLAY, ust: "İndir", ad: "Google Play" },
      ]} />
  );
}
