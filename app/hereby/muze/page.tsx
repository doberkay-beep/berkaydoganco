import type { Metadata } from "next";
import { MuzeGeriSayim } from "@/components/MuzeGeriSayim";

// Açılış öncesi geri sayım; 21 Ara 17:39'da müze dalı birleşince asıl sayfa bunun yerine geçer.
export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Açık Hava Edebiyat Müzesi — hereby." },
  description: "Duvarı olmayan bir müze. 21 Aralık 2026, 17.39'da İstanbul'da gün batımında açılıyor.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/hereby/muze" },
  openGraph: { title: "Açık Hava Edebiyat Müzesi — hereby.", description: "Duvarı olmayan bir müze. 21 Aralık 2026, 17.39'da İstanbul'da gün batımında açılıyor.", locale: "tr_TR" },
};

export default function Page() {
  return <MuzeGeriSayim sayfa="tr" />;
}
