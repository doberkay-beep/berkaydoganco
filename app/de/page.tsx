import type { Metadata } from "next";
import { DilTanitim } from "@/components/DilTanitim";
import { DILLER, dilMetadata } from "@/lib/dil/tanitim";

// OTOMATİK: lib/dil/metinler/dizin.py üretir. Metin: lib/dil/metinler/de.json
export const metadata: Metadata = dilMetadata(DILLER["de"]);

export default function Page() {
  return <DilTanitim dil="de" />;
}
