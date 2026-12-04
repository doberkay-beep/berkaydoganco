import type { Metadata } from "next";
import { NOWBY_APP_STORE, NOWBY_MS_STORE, NOWBY_PLAY } from "@/lib/site";
import { IndirSayfa } from "@/components/IndirSayfa";

/* berkaydogan.co/nowby/indir — iPhone/iPad/Mac → App Store, Android → Google Play, Windows → Microsoft Store (vercel.json). */
export const metadata: Metadata = {
  title: { absolute: "nowby. indir · App Store, Google Play ve Microsoft Store" },
  description: "nowby. uygulamasını App Store'dan, Google Play'den ya da Microsoft Store'dan indir.",
  alternates: { canonical: "/nowby" },
  robots: { index: false, follow: true },
};

export default function Indir() {
  return (
    <IndirSayfa ad="nowby" platformlar="iPhone · iPad · Mac · Apple TV · Apple Watch · Android · Windows"
      yonlendir={{ ios: NOWBY_APP_STORE, mac: NOWBY_APP_STORE, android: NOWBY_PLAY, windows: NOWBY_MS_STORE }}
      rozetler={[
        { magaza: "app-store", href: NOWBY_APP_STORE },
        { magaza: "google-play", href: NOWBY_PLAY },
        { magaza: "microsoft-store", href: NOWBY_MS_STORE },
      ]} />
  );
}
