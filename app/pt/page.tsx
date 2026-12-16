import type { Metadata } from "next";
import { DilTanitim } from "@/components/DilTanitim";
import { DILLER } from "@/lib/dil/tanitim";
import { SITE_URL } from "@/lib/site";

const c = DILLER["pt"];

export const metadata: Metadata = {
  title: { absolute: c.baslik },
  description: c.aciklama,
  alternates: { canonical: "/pt/", languages: { tr: "/", en: "/en/", pt: "/pt/", es: "/es/", fr: "/fr/", "x-default": "/" } },
  openGraph: { title: c.baslik, description: c.aciklama, url: `${SITE_URL}/pt/`, siteName: "berkaydogan.co", locale: c.ogLocale, type: "profile", images: [{ url: "/images/portre.jpg" }] },
};

export default function Page() {
  return <DilTanitim dil="pt" />;
}
