import type { Metadata } from "next";
import { MuzeSehir } from "@/components/MuzeSehir";
import { SayfaSema } from "@/components/SayfaSema";

export const metadata: Metadata = {
  itunes: { appId: "6825787016" },
  title: { absolute: "Dublin · Open-Air Museum of Literature — hereby." },
  description: "The opening of Ulysses waits at Sandycove, by the tower where the novel begins. Together with the James Joyce Tower.",
  alternates: { canonical: "/hereby/dublin" },
  openGraph: { title: "Dublin · Open-Air Museum of Literature — hereby.", description: "The opening of Ulysses waits at Sandycove, by the tower where the novel begins. Together with the James Joyce Tower.", locale: "en_IE", images: [{ url: "/hereby/dublin/og.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <SayfaSema meta={metadata} dil="en" ust={{ ad: "Open-Air Museum of Literature", yol: "/en/hereby/museum" }} />
      <MuzeSehir sehir="dublin" />
    </>
  );
}
