import type { Metadata } from "next";
import { MuzeSehir } from "@/components/MuzeSehir";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Lisboa · Museu de Literatura ao Ar Livre — hereby." },
  description: "Um passeio literário em Lisboa: Eça de Queiroz, Cesário Verde e Fernando Pessoa esperam nas ruas de que escreveram, de Santos ao Aljube.",
  alternates: { canonical: "/hereby/lisboa" },
  openGraph: { title: "Lisboa · Museu de Literatura ao Ar Livre — hereby.", description: "Um passeio literário em Lisboa: Eça de Queiroz, Cesário Verde e Fernando Pessoa esperam nas ruas de que escreveram, de Santos ao Aljube.", locale: "pt_PT", images: [{ url: "/hereby/lisboa/og.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <SayfaSema meta={metadata} dil="pt" ust={{ ad: "Museu de Literatura ao Ar Livre", yol: "/hereby/muze" }} />
      <MuzeSehir sehir="lisboa" />
    </>
  );
}
