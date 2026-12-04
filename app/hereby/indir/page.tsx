import type { Metadata } from "next";
import { HEREBY_APP_STORE, HEREBY_PLAY } from "@/lib/site";
import { MagazaRozetleri } from "@/components/MagazaRozetleri";
import { CihazaGore } from "./CihazaGore";

/* Tek indirme bağlantısı (Instagram biyografisi, afiş, karekod için): berkaydogan.co/hereby/indir
   Asıl yönlendirme vercel.json'da user-agent'a göre (iPhone/iPad → App Store, Android → Google Play).
   Bu sayfa yedek: başka cihazlarda iki mağazayı gösterir; tarayıcıda da cihaza göre yönlendirir. */

export const metadata: Metadata = {
  title: { absolute: "hereby. indir · App Store ve Google Play" },
  description: "hereby. uygulamasını App Store'dan ya da Google Play'den indir.",
  alternates: { canonical: "/hereby" },
  robots: { index: false, follow: true },
};

export default function Indir() {
  return (
    <main style={{ minHeight: "70vh", display: "grid", placeItems: "center", textAlign: "center", padding: "120px 1.25rem 4rem" }}>
      <CihazaGore ios={HEREBY_APP_STORE} android={HEREBY_PLAY} />
      <div>
        <p style={{ fontFamily: "var(--font-display, serif)", fontSize: "clamp(2.4rem, 8vw, 3.6rem)", margin: "0 0 .6rem" }}>
          hereby<span style={{ color: "var(--accent)" }}>.</span>
        </p>
        <p style={{ color: "var(--muted)", margin: "0 0 2rem" }}>iPhone · Apple Watch · Android</p>
        <MagazaRozetleri rozetler={[
          { href: HEREBY_APP_STORE, ust: "İndir", ad: "App Store" },
          { href: HEREBY_PLAY, ust: "İndir", ad: "Google Play" },
        ]} />
      </div>
    </main>
  );
}
