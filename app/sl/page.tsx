import type { Metadata } from "next";
import { DilTanitim } from "@/components/DilTanitim";
import { DILLER, dilMetadata } from "@/lib/dil/tanitim";

// OTOMATİK: lib/dil/metinler/dizin.py üretir. Metin: lib/dil/metinler/sl.json
export const metadata: Metadata = dilMetadata(DILLER["sl"]);

export default function Page() {
  return <DilTanitim dil="sl" />;
}
