import type { Metadata } from "next";
import { WrittenbySanatci, SANATCI_TR } from "@/components/WrittenbySanatci";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  title: { absolute: "writtenby. — Sanatçılar" },
  description: "writtenby.'nin sanatçı katmanı: bir şehrin satırları arasında, seçilmiş sanatçıların imzalı sayfaları. Başvuru ya da davetle; konu ve biçim serbest. İstanbul 2027 kitabında buluşur.",
  alternates: { canonical: "/writtenby/sanatcilar", languages: { tr: "/writtenby/sanatcilar", en: "/en/writtenby/artists" } },
  openGraph: { title: "writtenby. — Sanatçılar", description: "Bir şehrin satırları arasında, imzalı sayfalar.", images: [{ url: "/writtenby/paylasim-tr.jpg", width: 1200, height: 630 }] },
};

export default function Sayfa() {
  return (
    <>
      <SayfaSema meta={metadata} tur="CollectionPage" ust={{ ad: "writtenby.", yol: "/writtenby" }} />
      <WrittenbySanatci m={SANATCI_TR} />
    </>
  );
}
