import type { Metadata } from "next";
import { MuzeSehir } from "@/components/MuzeSehir";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Paris · Musée de littérature en plein air — hereby." },
  description: "Sur le parvis de Notre-Dame, une phrase de Victor Hugo attend face à la cathédrale. Elle s’ouvre au coucher du soleil, le 21 décembre 2026. Avec la Maison de Victor Hugo.",
  alternates: { canonical: "/hereby/paris" },
  openGraph: { title: "Paris · Musée de littérature en plein air — hereby.", description: "Sur le parvis de Notre-Dame, une phrase de Victor Hugo attend face à la cathédrale. Elle s’ouvre au coucher du soleil, le 21 décembre 2026. Avec la Maison de Victor Hugo.", locale: "fr_FR", images: [{ url: "/hereby/paris-og.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return <MuzeSehir sehir="paris" />;
}
