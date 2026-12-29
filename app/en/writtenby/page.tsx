import type { Metadata } from "next";
import { WrittenbySayfa, WRITTENBY_EN } from "@/components/WrittenbySayfa";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  title: { absolute: "writtenby. — A book written by a city" },
  description: "writtenby.: the same question for everyone each day, one line from where you stand. At year's end Berkay Doğan builds a printed book from these lines. Istanbul 2027 begins on 1 January, inside the hereby. app.",
  alternates: { canonical: "/en/writtenby", languages: { tr: "/writtenby", en: "/en/writtenby" } },
  openGraph: { title: "writtenby. — A book written by a city", description: "One question a day, one line from where you stand, a printed book at year's end. Istanbul 2027.", images: [{ url: "/writtenby/paylasim-en.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <SayfaSema meta={metadata} tur="CollectionPage" />
      <WrittenbySayfa m={WRITTENBY_EN} />
    </>
  );
}
