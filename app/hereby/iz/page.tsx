import type { Metadata } from "next";
import { HediyeIzi } from "@/components/HediyeIzi";

export const metadata: Metadata = {
  title: { absolute: "Sana bir satır bırakıldı — hereby." },
  description: "Biri sana bir yerde bir satır bıraktı. Okumak için oraya gitmen gerek.",
  robots: { index: false, follow: false },
  itunes: { appId: "6825787016" },
  openGraph: { title: "Sana bir satır bırakıldı", description: "Okumak için oraya gitmen gerek.", images: [{ url: "/hereby/birine-birak-tr.jpg", width: 1200, height: 630 }] },
};

export default function HediyeIziPage() {
  return <HediyeIzi dil="tr" />;
}
