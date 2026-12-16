import type { Metadata } from "next";
import { METINLER, HTML_LANG } from "./metinler";
import { SITE_URL } from "@/lib/site";

/* Dil başına tanıtım sayfası (/pt/, /de/, /ja/ … 48 dil) — 16 Ara 2026, 50 dil altyapısı.
   Metinler lib/dil/metinler/<kod>.json (kaynak: _kaynak-en.json, onaylı İngilizce). Çeviri yapay zekâ; sayfada o dilde etiketli.
   KURAL: dize/söz ÇEVRİLMEZ — kitap satırı Türkçe aslıyla. Yeni dil: JSON + `python3 lib/dil/metinler/dizin.py`. */

export type Tanitim = {
  dil: string;
  ad: string;
  dir: "ltr" | "rtl";
  ogLocale: string;
  baslik: string;
  aciklama: string;
  rol: string;
  kisa: string;
  yzNotu: string;
  bolum: { sobre: string; livros: string; filme: string; atelie: string; museu: string; contacto: string };
  idler: { sobre: string; livros: string; atelie: string; museu: string; contacto: string };
  bio: string[];
  kitaplar: { slug: string; gloss: string; tur: string; tarih: string; sayfa: string; blurb: string[] }[];
  aslinda: string;
  yayinevi: string;
  film: string;
  filmBag: string;
  uygulamalar: { ad: string; metin: string; href: string }[];
  muze: string;
  muzeSehir: { ad: string; href: string } | null;
  muzeHepsi: string;
  iletisim: string;
  dahaFazla: string;
  arayuz: Record<string, string>;
};

export const DILLER = METINLER;
export { HTML_LANG };

/** Sayfanın dil kodundan (html lang: "pt-BR", "zh-Hans" ya da "de") tanıtım metni. */
export function tanitimBul(lang: string): Tanitim | undefined {
  const k = lang.toLowerCase();
  return DILLER[k];
}

export function muzeHepsi(dil: string): string {
  return dil === "fr" ? "/fr/hereby/musee/" : "/en/hereby/museum/";
}

/** hreflang kümesi: tr, en ve bütün dil sayfaları. */
export function dilAlternatifleri(): Record<string, string> {
  const l: Record<string, string> = { tr: "/", en: "/en/" };
  for (const k of Object.keys(DILLER)) l[HTML_LANG[k]] = `/${k}/`;
  l["x-default"] = "/";
  return l;
}

export function dilMetadata(c: Tanitim): Metadata {
  return {
    title: { absolute: c.baslik },
    description: c.aciklama,
    alternates: { canonical: `/${c.dil}/`, languages: dilAlternatifleri() },
    openGraph: { title: c.baslik, description: c.aciklama, url: `${SITE_URL}/${c.dil}/`, siteName: "berkaydogan.co", locale: c.ogLocale, type: "profile", images: [{ url: "/images/portre.jpg" }] },
  };
}
