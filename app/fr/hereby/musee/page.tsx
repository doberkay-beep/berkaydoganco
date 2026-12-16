import type { Metadata } from "next";
import { MuzeGeriSayim } from "@/components/MuzeGeriSayim";

// Açılış öncesi geri sayım; 21 Ara 17:39'da müze dalı birleşince asıl sayfa bunun yerine geçer.
export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Musée de littérature en plein air — hereby." },
  description: "Un musée sans murs. Ouverture le 21 décembre 2026, au coucher du soleil à Istanbul.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/fr/hereby/musee" },
  openGraph: { title: "Musée de littérature en plein air — hereby.", description: "Un musée sans murs. Ouverture le 21 décembre 2026, au coucher du soleil à Istanbul.", locale: "fr_FR" },
};

export default function Page() {
  return <MuzeGeriSayim sayfa="fr" />;
}
