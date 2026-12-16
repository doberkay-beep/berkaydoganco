import type { Metadata } from "next";
import { MuzeGeriSayim } from "@/components/MuzeGeriSayim";

// Açılış öncesi geri sayım; 21 Ara 17:39'da müze dalı birleşince asıl sayfa bunun yerine geçer.
export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Open-Air Museum of Literature — hereby." },
  description: "A museum without walls. Opens on 21 December 2026 at sunset in Istanbul.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/en/hereby/museum" },
  openGraph: { title: "Open-Air Museum of Literature — hereby.", description: "A museum without walls. Opens on 21 December 2026 at sunset in Istanbul.", locale: "en_GB" },
};

export default function Page() {
  return <MuzeGeriSayim sayfa="en" />;
}
