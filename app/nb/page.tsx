import type { Metadata } from "next";
import { DilTanitim } from "@/components/DilTanitim";
import { DILLER, dilMetadata } from "@/lib/dil/tanitim";

// OTOMATİK: lib/dil/metinler/dizin.py üretir. Metin: lib/dil/metinler/nb.json
export const metadata: Metadata = dilMetadata(DILLER["nb"]);

export default function Page() {
  return <DilTanitim dil="nb" />;
}
