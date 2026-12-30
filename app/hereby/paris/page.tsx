import type { Metadata } from "next";
import { MuzeSehir } from "@/components/MuzeSehir";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Paris · Musée de littérature en plein air — hereby." },
  description: "Une promenade littéraire à Paris, de Notre-Dame à la rue Montmartre : Hugo, Sand, Baudelaire, Diderot et Zola attendent dans les rues dont ils ont parlé.",
  alternates: { canonical: "/hereby/paris" },
  openGraph: { title: "Paris · Musée de littérature en plein air — hereby.", description: "Une promenade littéraire à Paris, de Notre-Dame à la rue Montmartre : Hugo, Sand, Baudelaire, Diderot et Zola attendent dans les rues dont ils ont parlé.", locale: "fr_FR", images: [{ url: "/hereby/paris/og.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <SayfaSema meta={metadata} dil="fr" ust={{ ad: "Musée de littérature en plein air", yol: "/fr/hereby/musee" }} />
      <MuzeSehir sehir="paris" />
    </>
  );
}
