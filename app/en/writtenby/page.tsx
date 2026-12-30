import type { Metadata } from "next";
import { WrittenbySayfa, WRITTENBY_EN } from "@/components/WrittenbySayfa";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  title: { absolute: "writtenby. — A book written by the world" },
  description: "writtenby.: the same question for everyone each day, one line from where you stand. Once the year is over, Berkay Doğan builds a printed book from these lines. World 2027 has begun, inside the hereby. app.",
  alternates: { canonical: "/en/writtenby", languages: { tr: "/writtenby", en: "/en/writtenby" } },
  openGraph: { title: "writtenby. — A book written by the world", description: "One question a day, one line from where you stand, a printed book once the year is over. World 2027.", images: [{ url: "/writtenby/paylasim-en.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <SayfaSema meta={metadata} tur="CollectionPage" />
      <WrittenbySayfa m={WRITTENBY_EN} />
    </>
  );
}
