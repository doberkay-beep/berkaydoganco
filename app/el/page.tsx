import type { Metadata } from "next";
import { DilTanitim } from "@/components/DilTanitim";
import { DILLER, dilMetadata } from "@/lib/dil/tanitim";

// OTOMATİK: lib/dil/metinler/dizin.py üretir. Metin: lib/dil/metinler/el.json
export const metadata: Metadata = dilMetadata(DILLER["el"]);

export default function Page() {
  return <DilTanitim dil="el" />;
}
