import type { Metadata } from "next";
import { WrittenbySayfa, WRITTENBY_TR } from "@/components/WrittenbySayfa";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  title: { absolute: "writtenby. — Bir şehrin yazdığı kitap" },
  description: "writtenby.: her gün herkese aynı soru, bulunduğun yerden tek satır. Yıl sonunda Berkay Doğan bu satırlardan basılı bir kitap kuruyor. İstanbul 2027, 1 Ocak'ta başlıyor; hereby. uygulamasının içinde.",
  alternates: { canonical: "/writtenby", languages: { tr: "/writtenby", en: "/en/writtenby" } },
  openGraph: { title: "writtenby. — Bir şehrin yazdığı kitap", description: "Günde tek soru, bulunduğun yerden tek satır, yıl sonunda basılı kitap. İstanbul 2027.", images: [{ url: "/writtenby/paylasim-tr.jpg", width: 1200, height: 630 }] },
};

export default function Sayfa() {
  return (
    <>
      <SayfaSema meta={metadata} tur="CollectionPage" />
      <WrittenbySayfa m={WRITTENBY_TR} />
    </>
  );
}
