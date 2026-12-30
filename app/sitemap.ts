import type { MetadataRoute } from "next";
import { YAYINDA } from "@/lib/yazilar";
import { SOZLER, sozSlug, TEMALAR } from "@/lib/sozler";
import { KAVRAMLAR, kavramSlug } from "@/lib/sozluk";
import { DILLER, dilAlternatifleri } from "@/lib/dil/tanitim";

// Statik export için zorunlu
export const dynamic = "force-static";

const SITE = "https://www.berkaydogan.co";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  // 16 Ara 2026: 48 dil tanıtım sayfası + /diller/ haritada yoktu. Ana sayfalar dahil 50'lik küme karşılıklı hreflang taşır.
  const dilKumesi = Object.fromEntries(Object.entries(dilAlternatifleri()).map(([k, v]) => [k, `${SITE}${v}`]));
  const dilSayfalari: MetadataRoute.Sitemap = [
    ...Object.keys(DILLER).map((k) => ({ url: `${SITE}/${k}/`, changeFrequency: "monthly" as const, priority: 0.5, alternates: { languages: dilKumesi } })),
    { url: `${SITE}/diller/`, changeFrequency: "monthly" as const, priority: 0.4 },
  ];
  const girdiler: MetadataRoute.Sitemap = [
    ...dilSayfalari,
    // 14 Kas 2026: hereby ve İngilizce uygulama sayfaları haritada yoktu; Google /hereby/'yi hiç tanımıyordu.
    {
      url: `${SITE}/hereby/`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: { languages: { tr: `${SITE}/hereby/`, en: `${SITE}/en/hereby/` } },
    },
    {
      url: `${SITE}/en/hereby/`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      alternates: { languages: { tr: `${SITE}/hereby/`, en: `${SITE}/en/hereby/` } },
    },
    { url: `${SITE}/en/nowby/`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${SITE}/en/writtenby/`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${SITE}/en/departures/`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${SITE}/film/`, changeFrequency: "yearly" as const, priority: 0.6 },
    { url: `${SITE}/studio/`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${SITE}/en/studio/`, changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${SITE}/studio/radyo/`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${SITE}/en/studio/radio/`, changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${SITE}/by/`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${SITE}/en/by/`, changeFrequency: "monthly" as const, priority: 0.3 },
    {
      url: `${SITE}/nowby/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    // 25 Kas 2026: frameby. tanıtım sayfası (galeri uygulamada, sitede değil).
    { url: `${SITE}/frameby/`, changeFrequency: "monthly" as const, priority: 0.5, alternates: { languages: { tr: `${SITE}/frameby/`, en: `${SITE}/en/frameby/` } } },
    { url: `${SITE}/en/frameby/`, changeFrequency: "monthly" as const, priority: 0.3, alternates: { languages: { tr: `${SITE}/frameby/`, en: `${SITE}/en/frameby/` } } },
    {
      url: `${SITE}/gidis/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${SITE}/sait-faik-120/`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    // 26 Kas 2026: üç katmanlı yürüyüş (hereby + nowby + frameby).
    { url: `${SITE}/yuruyus/galata-taksim/`, changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: { tr: `${SITE}/yuruyus/galata-taksim/`, en: `${SITE}/en/walk/galata-taksim/` } } },
    { url: `${SITE}/en/walk/galata-taksim/`, changeFrequency: "monthly" as const, priority: 0.4, alternates: { languages: { tr: `${SITE}/yuruyus/galata-taksim/`, en: `${SITE}/en/walk/galata-taksim/` } } },
    { url: `${SITE}/en/hereby/writers/`, changeFrequency: "monthly" as const, priority: 0.5 },
    // 13 Ara 2026: Açık Hava Edebiyat Müzesi (21 Ara açılışı) üç dilde.
    { url: `${SITE}/hereby/muze/`, changeFrequency: "weekly" as const, priority: 0.7, alternates: { languages: { tr: `${SITE}/hereby/muze/`, en: `${SITE}/en/hereby/museum/`, fr: `${SITE}/fr/hereby/musee/` } } },
    { url: `${SITE}/hereby/muze/manifesto/`, changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${SITE}/en/hereby/museum/`, changeFrequency: "weekly" as const, priority: 0.5, alternates: { languages: { tr: `${SITE}/hereby/muze/`, en: `${SITE}/en/hereby/museum/`, fr: `${SITE}/fr/hereby/musee/` } } },
    { url: `${SITE}/fr/hereby/musee/`, changeFrequency: "weekly" as const, priority: 0.4, alternates: { languages: { tr: `${SITE}/hereby/muze/`, en: `${SITE}/en/hereby/museum/`, fr: `${SITE}/fr/hereby/musee/` } } },
    { url: `${SITE}/hereby/buenos-aires/`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${SITE}/hereby/paris/`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${SITE}/hereby/istanbul/`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${SITE}/en/hereby/istanbul/`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${SITE}/hereby/dublin/`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${SITE}/hereby/lisboa/`, changeFrequency: "monthly" as const, priority: 0.4 },
    {
      url: `${SITE}/writtenby/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${SITE}/goruntu/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: { languages: { tr: `${SITE}/goruntu/`, en: `${SITE}/en/photographs/` } },
    },
    {
      url: `${SITE}/en/photographs/`,
      changeFrequency: "monthly" as const,
      priority: 0.4,
      alternates: { languages: { tr: `${SITE}/goruntu/`, en: `${SITE}/en/photographs/` } },
    },
    {
      url: `${SITE}/tek-soz/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${SITE}/writtenby/sanatcilar/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${SITE}/en/writtenby/artists/`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: `${SITE}/takvim/`,
      changeFrequency: "daily" as const,
      priority: 0.7,
    },
    {
      url: `${SITE}/mektup/`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    {
      url: `${SITE}/sahne/`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    {
      url: `${SITE}/video/`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    {
      url: `${SITE}/posterler/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${SITE}/gom/`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: `${SITE}/sozluk/`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...[...new Set(KAVRAMLAR.map((k) => kavramSlug(k.ad)))].map((s) => ({
      url: `${SITE}/sozluk/${s}/`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...TEMALAR.map((tema) => ({
      url: `${SITE}/tema/${tema}/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...SOZLER.map((x) => ({
      url: `${SITE}/soz/${sozSlug(x.s)}/`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...YAYINDA.map((y) => ({
      url: `${SITE}/yazilar/${y.slug}/`,
      lastModified: y.dateISO,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE}/`,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: dilKumesi },
    },
    {
      url: `${SITE}/en/`,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: { languages: dilKumesi },
    },
    {
      url: `${SITE}/yazilar/`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE}/notlar/`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${SITE}/kitaplar/`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/kitaplar/murekkep-ve-koz/`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE}/kitaplar/tasfiye/`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE}/hakkimda/`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/press/`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE}/ogrenciler/`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
  // Tazelik sinyali: her girdiye son değişiklik tarihi.
  return girdiler.map((g) => ({ lastModified, ...g }));
}
