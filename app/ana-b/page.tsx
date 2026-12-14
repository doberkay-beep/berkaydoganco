import type { Metadata } from "next";
import AnaSayfa from "@/components/modern/AnaSayfa";

// Ana sayfa denemesi B (14 Ara 2026): koyu lacivert + Inter. Yalnız önizleme; dizine girmez.
export const metadata: Metadata = { robots: { index: false, follow: false } };
export const revalidate = 3600;

export default function Page() {
  return <AnaSayfa koyu />;
}
