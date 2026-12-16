import type { Metadata } from "next";
import { MuzeGeriSayim } from "@/components/MuzeGeriSayim";

// Açılış öncesi geri sayım; 21 Ara 17:39'da müze dalı birleşince asıl sayfa bunun yerine geçer.
export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Dublin · Open-Air Museum of Literature — hereby." },
  description: "The opening of Ulysses waits by the James Joyce Tower. The museum opens on 21 December 2026.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/hereby/dublin" },
  openGraph: { title: "Dublin · Open-Air Museum of Literature — hereby.", description: "The opening of Ulysses waits by the James Joyce Tower. The museum opens on 21 December 2026.", locale: "en_IE" },
};

export default function Page() {
  return <MuzeGeriSayim sayfa="dublin" />;
}
