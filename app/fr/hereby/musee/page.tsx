import type { Metadata } from "next";
import { AcikHavaMuzesi } from "@/components/AcikHavaMuzesi";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Musée de littérature en plein air — hereby." },
  description: "Un musée sans murs : les mots d’Orhan Veli, Sait Faik, Tevfik Fikret, Carriego, Storni, Victor Hugo, James Joyce, Eça de Queiroz et Jan Neruda, là où ils ont leur place. Pas de billet, pas d’horaires ; une seule règle, aller jusqu’à l’œuvre.",
  alternates: { canonical: "/fr/hereby/musee", languages: { tr: "/hereby/muze", en: "/en/hereby/museum" } },
  openGraph: {
    title: "Musée de littérature en plein air — hereby.",
    description: "Les œuvres sont accrochées là où elles ont leur place. Pour les lire, il faut y aller.",
    images: [{ url: "/hereby/muze-og-fr.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
};

export default function MuseePage() {
  return (
    <>
      <SayfaSema meta={metadata} tur="CollectionPage" dil="fr" ust={{ ad: "hereby.", yol: "/hereby" }} />
      <AcikHavaMuzesi dil="fr" />
    </>
  );
}
