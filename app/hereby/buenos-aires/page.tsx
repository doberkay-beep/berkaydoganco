import type { Metadata } from "next";
import { MuzeGeriSayim } from "@/components/MuzeGeriSayim";

// Açılış öncesi geri sayım; 21 Ara 17:39'da müze dalı birleşince asıl sayfa bunun yerine geçer.
export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Buenos Aires · Museo de Literatura al Aire Libre — hereby." },
  description: "Dos poemas esperan en las calles donde nacieron. El museo abre el 21 de diciembre de 2026.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/hereby/buenos-aires" },
  openGraph: { title: "Buenos Aires · Museo de Literatura al Aire Libre — hereby.", description: "Dos poemas esperan en las calles donde nacieron. El museo abre el 21 de diciembre de 2026.", locale: "es_AR" },
};

export default function Page() {
  return <MuzeGeriSayim sayfa="buenos-aires" />;
}
