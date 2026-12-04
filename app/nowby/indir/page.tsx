import type { Metadata } from "next";
import { NOWBY_APP_STORE, NOWBY_MS_STORE } from "@/lib/site";
import { IndirSayfa } from "@/components/IndirSayfa";

/* berkaydogan.co/nowby/indir — iPhone/iPad/Mac → App Store, Windows → Microsoft Store (vercel.json).
   Android Google Play'de herkese açılınca android hedefi eklenecek. */
export const metadata: Metadata = {
  title: { absolute: "nowby. indir · App Store ve Microsoft Store" },
  description: "nowby. uygulamasını App Store'dan ya da Microsoft Store'dan indir.",
  alternates: { canonical: "/nowby" },
  robots: { index: false, follow: true },
};

export default function Indir() {
  return (
    <IndirSayfa ad="nowby" platformlar="iPhone · iPad · Mac · Apple TV · Apple Watch · Windows"
      yonlendir={{ ios: NOWBY_APP_STORE, mac: NOWBY_APP_STORE, windows: NOWBY_MS_STORE }}
      rozetler={[
        { href: NOWBY_APP_STORE, ust: "İndir", ad: "App Store" },
        { href: NOWBY_MS_STORE, ust: "İndir", ad: "Microsoft Store" },
      ]}
      not="Android: yakında Google Play'de." />
  );
}
