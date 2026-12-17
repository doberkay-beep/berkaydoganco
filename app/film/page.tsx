import type { Metadata } from "next";
import FilmFragman from "@/components/FilmFragman";

export const metadata: Metadata = {
  title: { absolute: "TASFİYE: Film — 8 dakikalık kısa film izle | Berkay Doğan" },
  description: "TASFİYE: Film — 8 dakikalık kısa film (metinler kitaptan, ses yazarın) + 50 saniyelik sinematik fragman ve kampanya kısaları.",
  alternates: { canonical: "/film" },
  openGraph: {
    title: "Tasfiye — Film",
    description: "8 dakikalık kısa film + sinematik fragman.",
    url: "https://www.berkaydogan.co/film",
    type: "website",
    images: [{ url: "https://www.berkaydogan.co/film/fragman-poster.jpg" }],
  },
};

// 17 Ara 2026: Search Console "Video, izleme sayfasında yer almıyor" dedi; /film'in asıl içeriği
// bu kısa film olduğu için Google'a VideoObject ile söylenir. Bilgiler YouTube oEmbed + lib/youtube.ts.
const filmLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "@id": "https://www.berkaydogan.co/film/#film",
  name: "TASFİYE: Film — Bir Yazarın Hesabı",
  description: "Perde açılıyor. Sahne boş. Gitmeye hazır mısınız? Tasfiye — Bir Yazarın Hesabı'nın dünyasından 8 dakikalık bir kısa film.",
  thumbnailUrl: ["https://i.ytimg.com/vi/YmMk8NG5QO4/hqdefault.jpg"],
  uploadDate: "2026-09-29T12:00:00Z",
  embedUrl: "https://www.youtube.com/embed/YmMk8NG5QO4",
  url: "https://www.berkaydogan.co/film/",
  inLanguage: "tr",
  author: { "@type": "Person", "@id": "https://www.berkaydogan.co/#person", name: "Berkay Doğan" },
  isBasedOn: { "@id": "https://www.berkaydogan.co/kitaplar/tasfiye/#book" },
};

export default function FilmPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(filmLd) }} />
      <FilmFragman />
    </>
  );
}
