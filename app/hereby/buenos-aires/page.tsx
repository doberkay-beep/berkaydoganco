import type { Metadata } from "next";
import { MuzeSehir } from "@/components/MuzeSehir";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Buenos Aires · Museo de Literatura al Aire Libre — hereby." },
  description: "Carriego en la puerta de su casa en Palermo, Storni en la calle Florida: dos poemas esperan en el lugar donde nacieron. Junto con la Biblioteca Evaristo Carriego.",
  alternates: { canonical: "/hereby/buenos-aires" },
  openGraph: { title: "Buenos Aires · Museo de Literatura al Aire Libre — hereby.", description: "Carriego en la puerta de su casa en Palermo, Storni en la calle Florida: dos poemas esperan en el lugar donde nacieron. Junto con la Biblioteca Evaristo Carriego.", locale: "es_AR", images: [{ url: "/hereby/carriego/og.jpg", width: 1200, height: 630, alt: "La fachada de la Casa de Carriego en Palermo, Buenos Aires" }] },
};

export default function Page() {
  return (
    <>
      <SayfaSema meta={metadata} dil="es" ust={{ ad: "Museo de Literatura al Aire Libre", yol: "/hereby/muze" }} />
      <MuzeSehir sehir="buenos-aires" />
    </>
  );
}
