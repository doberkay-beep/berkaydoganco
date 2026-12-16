import type { Metadata } from "next";
import { DilTanitim } from "@/components/DilTanitim";
import { DILLER, dilMetadata } from "@/lib/dil/tanitim";

// OTOMATİK: lib/dil/metinler/dizin.py üretir. Metin: lib/dil/metinler/ja.json
export const metadata: Metadata = dilMetadata(DILLER["ja"]);

export default function Page() {
  return <DilTanitim dil="ja" />;
}
