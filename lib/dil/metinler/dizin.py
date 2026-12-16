"""Dil sayfalarını üretir: lib/dil/metinler/<kod>.json → index.ts + app/<kod>/page.tsx.
   Çalıştır: python3 lib/dil/metinler/dizin.py (yeni dil JSON'u ekledikten sonra)."""
import json, os, glob, re
K = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.abspath(os.path.join(K, "..", "..", ".."))
kodlar = sorted(os.path.basename(p)[:-5] for p in glob.glob(os.path.join(K, "*.json")) if not os.path.basename(p).startswith("_"))
def html_lang(k):
    return {"pt-br": "pt-BR", "zh-hans": "zh-Hans", "zh-hant": "zh-Hant"}.get(k, k)
def ident(k): return "d_" + re.sub(r"[^a-z0-9]", "_", k)
satirlar = ["// OTOMATİK: lib/dil/metinler/dizin.py üretir, elle düzenleme.", 'import type { Tanitim } from "../tanitim";']
for k in kodlar: satirlar.append(f'import {ident(k)} from "./{k}.json";')
satirlar.append("export const METINLER: Record<string, Tanitim> = {")
for k in kodlar: satirlar.append(f'  "{k}": {ident(k)} as Tanitim,')
satirlar.append("};")
satirlar.append("export const HTML_LANG: Record<string, string> = " + json.dumps({k: html_lang(k) for k in kodlar}) + ";")
open(os.path.join(K, "index.ts"), "w").write("\n".join(satirlar) + "\n")
for k in kodlar:
    d = os.path.join(KOK, "app", k); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "page.tsx"), "w").write(f'''import type {{ Metadata }} from "next";
import {{ DilTanitim }} from "@/components/DilTanitim";
import {{ DILLER, dilMetadata }} from "@/lib/dil/tanitim";

// OTOMATİK: lib/dil/metinler/dizin.py üretir. Metin: lib/dil/metinler/{k}.json
export const metadata: Metadata = dilMetadata(DILLER["{k}"]);

export default function Page() {{
  return <DilTanitim dil="{k}" />;
}}
''')
print(len(kodlar), "dil:", " ".join(kodlar))
