import type { Metadata } from "next";
import { MuzeSehir } from "@/components/MuzeSehir";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Lisboa · Museu de Literatura ao Ar Livre — hereby." },
  description: "A primeira frase de Os Maias espera em Santo Amaro, diante do Solar dos Sabugosas. Juntamente com a Fundação Eça de Queiroz.",
  alternates: { canonical: "/hereby/lisboa" },
  openGraph: { title: "Lisboa · Museu de Literatura ao Ar Livre — hereby.", description: "A primeira frase de Os Maias espera em Santo Amaro, diante do Solar dos Sabugosas. Juntamente com a Fundação Eça de Queiroz.", locale: "pt_PT", images: [{ url: "/hereby/lisboa/og.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <SayfaSema meta={metadata} dil="pt" ust={{ ad: "Museu de Literatura ao Ar Livre", yol: "/hereby/muze" }} />
      <MuzeSehir sehir="lisboa" />
    </>
  );
}
