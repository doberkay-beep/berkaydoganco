import type { Metadata } from "next";
import { WrittenbySanatci, SANATCI_EN } from "@/components/WrittenbySanatci";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  title: { absolute: "writtenby. — Artists" },
  description: "The artists' layer of writtenby.: among the world's lines, signed pages by selected artists. By application or invitation; any subject, any form. They meet in the World 2027 book.",
  alternates: { canonical: "/en/writtenby/artists", languages: { tr: "/writtenby/sanatcilar", en: "/en/writtenby/artists" } },
  openGraph: { title: "writtenby. — Artists", description: "Among the world's lines, signed pages.", images: [{ url: "/writtenby/paylasim-en.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <SayfaSema meta={metadata} tur="CollectionPage" ust={{ ad: "writtenby.", yol: "/en/writtenby" }} />
      <WrittenbySanatci m={SANATCI_EN} />
    </>
  );
}
