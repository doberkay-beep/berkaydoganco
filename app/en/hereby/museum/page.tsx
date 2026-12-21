import type { Metadata } from "next";
import { AcikHavaMuzesi } from "@/components/AcikHavaMuzesi";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Open-Air Museum of Literature — hereby." },
  description: "A museum without walls: words by Orhan Veli, Sait Faik, Tevfik Fikret, Carriego, Storni, Victor Hugo and James Joyce, where they were written. No ticket, no opening hours; one rule, you have to go to the work.",
  alternates: { canonical: "/en/hereby/museum", languages: { tr: "/hereby/muze", fr: "/fr/hereby/musee" } },
  openGraph: {
    title: "Open-Air Museum of Literature — hereby.",
    description: "The works hang where they were written. You have to go there to read them.",
    images: [{ url: "/hereby/muze-og-en.jpg", width: 1200, height: 630 }],
  },
};

export default function MuseumPage() {
  return <AcikHavaMuzesi dil="en" />;
}
