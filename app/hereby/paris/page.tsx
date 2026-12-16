import type { Metadata } from "next";
import { MuzeGeriSayim } from "@/components/MuzeGeriSayim";

// Açılış öncesi geri sayım; 21 Ara 17:39'da müze dalı birleşince asıl sayfa bunun yerine geçer.
export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Paris · Musée de littérature en plein air — hereby." },
  description: "Une phrase de Victor Hugo attendra sur le parvis de Notre-Dame. Avec la Maison de Victor Hugo. Le 21 décembre 2026.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/hereby/paris" },
  openGraph: { title: "Paris · Musée de littérature en plein air — hereby.", description: "Une phrase de Victor Hugo attendra sur le parvis de Notre-Dame. Avec la Maison de Victor Hugo. Le 21 décembre 2026.", locale: "fr_FR" },
};

export default function Page() {
  return <MuzeGeriSayim sayfa="paris" />;
}
