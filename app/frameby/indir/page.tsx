import type { Metadata } from "next";
import { FRAMEBY_APP_STORE } from "@/lib/site";
import { IndirSayfa } from "@/components/IndirSayfa";

/* berkaydogan.co/frameby/indir — iPhone/iPad → App Store (vercel.json). */
export const metadata: Metadata = {
  title: { absolute: "frameby. indir · App Store" },
  description: "frameby. uygulamasını App Store'dan indir.",
  alternates: { canonical: "/frameby" },
  robots: { index: false, follow: true },
};

export default function Indir() {
  return (
    <IndirSayfa ad="frameby" platformlar="iPhone"
      yonlendir={{ ios: FRAMEBY_APP_STORE }}
      rozetler={[{ href: FRAMEBY_APP_STORE, ust: "İndir", ad: "App Store" }]} />
  );
}
