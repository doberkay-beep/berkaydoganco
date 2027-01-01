import type { Metadata } from "next";
import { OnIkiVurus, type Vurus } from "@/components/OnIkiVurus";
import { SOZLER } from "@/lib/sozler";

export const metadata: Metadata = {
  title: { absolute: "On İki Vuruş: bir manifesto — Berkay Doğan" },
  description: "Gece yarısı saat on iki kez vurur. Her vuruşa bir cümle: Mürekkep ve Köz ile Tasfiye'den on iki cümle. On ikincisi Galata Köprüsü'nde de okunur.",
  alternates: { canonical: "/hereby/muze/manifesto" },
  openGraph: { title: "On İki Vuruş", description: "Her vuruşa bir cümle. On ikincisi Galata Köprüsü'nde de okunur.", type: "article", images: [{ url: "/hereby/manifesto-og.jpg", width: 1200, height: 630 }] },
};

/* Yalnız yayımlanmış cümleler: metin lib/sozler.ts'ten birebir okunur, bulunamazsa derleme durur.
   Seçim ve sıra 28 Ara 2026, Berkay onayıyla. On ikinci cümle 1 Ocak 2027 00.00'da önce Galata Köprüsü'nde açıldı, sabah buraya eklendi. */
const SIRA = [
  "Sahne boşaltılmadan, hakikat sahneye çıkamaz.",
  "Prangalarımız demirden değil, kadifeden yapılmıştır.",
  "Gürültünün ve hızın kesilmediği bir yerde tohum çatlayamaz.",
  "Düşünmek, zihnin kendisine karşı bir devrim yapmasıdır.",
  "Kendin olmak için, önce herkesin senden beklediği kişi olmayı reddetmen gerekir.",
  "Siz zincir yaparken, ben o zincirlerden taç ördüm!",
  "İnsanlığı seçtim, saçmalıkları değil.",
  "Kendi hayatını yazmak, başkasının kurgusuna figüran olmaktan çok daha sancılı, çok daha zor ama çok daha onurludur.",
  "Sanat için varım, sanat uğruna öleceğim.",
  "Benim ölmek için zamanım yok.",
  "Ve ben yeniden doğdum; şimdi sıra sende.",
  "Geri dönmüyorum, geleceğime âşığım.",
];

/* sozler.ts'te sayfası yazılı olmayan satır; kitabın PDF'inden doğrulandı. */
const SAYFA: Record<string, number> = { "Geri dönmüyorum, geleceğime âşığım.": 77 };

const vuruslar: Vurus[] = SIRA.map((s) => {
  const x = SOZLER.find((y) => y.s === s);
  if (!x) throw new Error(`On İki Vuruş: sozler.ts'te yok: ${s}`);
  const p = x.p ?? SAYFA[s];
  return { s: x.s, kaynak: `${x.k === "tas" ? "Tasfiye" : "Mürekkep ve Köz"}${p ? `, s. ${p}` : ""}` };
});

export default function ManifestoPage() {
  return <OnIkiVurus vuruslar={vuruslar} />;
}
