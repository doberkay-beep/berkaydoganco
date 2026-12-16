import type { Metadata } from "next";
import { MuzeGeriSayim } from "@/components/MuzeGeriSayim";

// Açılış öncesi geri sayım; 21 Ara 17:39'da müze dalı birleşince asıl sayfa bunun yerine geçer.
export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Lisboa · Museu de Literatura ao Ar Livre — hereby." },
  description: "A primeira frase de Os Maias vai esperar em Santo Amaro. Juntamente com a Fundação Eça de Queiroz. Abre a 21 de dezembro de 2026.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/hereby/lisboa" },
  openGraph: { title: "Lisboa · Museu de Literatura ao Ar Livre — hereby.", description: "A primeira frase de Os Maias vai esperar em Santo Amaro. Juntamente com a Fundação Eça de Queiroz. Abre a 21 de dezembro de 2026.", locale: "pt_PT" },
};

export default function Page() {
  return <MuzeGeriSayim sayfa="lisboa" />;
}
