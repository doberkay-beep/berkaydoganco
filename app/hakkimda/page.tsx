import type { Metadata } from "next";
import { HakkimdaSayfa } from "@/components/BolumSayfalari";
import { PersonSchema, ProfilePageSchema } from "@/components/Schema";
import { VARSAYILAN_OG } from "@/lib/ogVarsayilan";

export const metadata: Metadata = {
  title: { absolute: "Berkay Doğan — Şair ve yazar" },
  description: "Şair ve yazar Berkay Doğan: Mürekkep ve Köz şiir kitabının ve Tasfiye'nin yazarı; hereby., nowby. ve frameby. uygulamalarını yapıyor. Biyografi ve okur yorumları.",
  alternates: { canonical: "/hakkimda" },
  openGraph: {
    title: "Berkay Doğan — Şair ve yazar",
    description: "Şair ve yazar Berkay Doğan: Mürekkep ve Köz şiir kitabının ve Tasfiye'nin yazarı; hereby., nowby. ve frameby. uygulamalarını yapıyor. Biyografi ve okur yorumları.",
    url: "https://www.berkaydogan.co/hakkimda",
    type: "website",
    images: [VARSAYILAN_OG]
  },
};

export default function Sayfa() {
  return (
    <>
      <PersonSchema />
      <ProfilePageSchema />
      <HakkimdaSayfa />
    </>
  );
}
