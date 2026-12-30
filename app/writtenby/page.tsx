import type { Metadata } from "next";
import { WrittenbySayfa, WRITTENBY_TR } from "@/components/WrittenbySayfa";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  title: { absolute: "writtenby. — Dünyanın yazdığı kitap" },
  description: "writtenby.: her gün herkese aynı soru, bulunduğun yerden tek satır. Yıl bitince Berkay Doğan bu satırlardan basılı bir kitap kuruyor. Dünya 2027 başladı; hereby. uygulamasının içinde.",
  alternates: { canonical: "/writtenby", languages: { tr: "/writtenby", en: "/en/writtenby" } },
  openGraph: { title: "writtenby. — Dünyanın yazdığı kitap", description: "Günde tek soru, bulunduğun yerden tek satır, yıl bitince basılı kitap. Dünya 2027.", images: [{ url: "/writtenby/paylasim-tr.jpg", width: 1200, height: 630 }] },
};

export default function Sayfa() {
  return (
    <>
      <SayfaSema meta={metadata} tur="CollectionPage" />
      <WrittenbySayfa m={WRITTENBY_TR} />
    </>
  );
}
