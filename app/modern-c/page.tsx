import type { Metadata } from "next";
import { ModernAna } from "@/components/modern/ModernAna";
// Taslak: dizine girmez, menüde yok.
export const metadata: Metadata = { title: "Taslak c", robots: { index: false, follow: false } };
export const revalidate = 86400;
export default function Page() { return <ModernAna yon="c" />; }
