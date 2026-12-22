import type { Metadata } from "next";
import { GIT_HEDEFLER } from "@/lib/kitaplar";
import { YURT_DISI_SATICI } from "@/lib/site";
import { Yonlendir } from "@/components/Yonlendir";
import { KitapKoprusu } from "@/components/KitapKoprusu";

export const dynamic = "force-static";

export function generateStaticParams() {
  return Object.keys(GIT_HEDEFLER).map((kanal) => ({ kanal }));
}

export async function generateMetadata({ params }: { params: Promise<{ kanal: string }> }): Promise<Metadata> {
  const { kanal } = await params;
  return {
    title: { absolute: `Yönlendirme — ${kanal}` },
    robots: { index: false, follow: false },
  };
}

export default async function GitPage({ params }: { params: Promise<{ kanal: string }> }) {
  const { kanal } = await params;
  // Statik export'ta bilinmeyen kanal zaten 404'a düşer; güvence olarak ana sayfa
  const hedef = GIT_HEDEFLER[kanal] ?? "/";
  // Uygulama köprüleri: dili Türkçe olmayan okura yurt dışına gönderen satıcılar.
  if (/^(hereby|nowby|frameby)-(mvk-)?kitapyurdu$/.test(kanal)) {
    const mvk = kanal.includes("-mvk-");
    return (
      <KitapKoprusu hedef={hedef} kanal={kanal}
        ad={mvk ? "Mürekkep ve Köz" : "Tasfiye"} tur={mvk ? { tr: "Şiir", en: "Poetry" } : { tr: "Deneme", en: "Essays" }}
        kapak={mvk ? "/murekkep-kapak-400.jpg" : "/tasfiye-kapak-400.jpg"}
        saticilar={YURT_DISI_SATICI[mvk ? "murekkep-ve-koz" : "tasfiye"]} />
    );
  }
  return <Yonlendir hedef={hedef} kanal={kanal} />;
}
