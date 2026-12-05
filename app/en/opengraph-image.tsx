import { ImageResponse } from "next/og";
import { OG_BOYUT, gorsel } from "@/lib/og/kart";

// Görsel scripts/og/bogaz-og.py ile sitenin yazı tipleriyle çizilir (Boğaz tasarımı).
export const size = OG_BOYUT;
export const contentType = "image/png";
export const alt = "Berkay Doğan — Turkish poet & writer";
export const dynamic = "force-static";

export default async function OG() {
  // eslint-disable-next-line @next/next/no-img-element
  return new ImageResponse(<img src={await gorsel("og/bogaz-en.png")} width={size.width} height={size.height} alt="" />, size);
}
