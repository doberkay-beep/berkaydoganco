"use client";

import { useSyncExternalStore } from "react";
import { Yonlendir } from "@/components/Yonlendir";

export type YurtDisiSatici = { name: string; url: string; nerede: string };

const NEREDE_TR: Record<string, string> = { Worldwide: "Tüm dünya", Europe: "Avrupa", Canada: "Kanada", Mexico: "Meksika" };

/* "tr-ic": Türkçe cihaz, Türkiye saati · "tr-dis": Türkçe cihaz, başka saat dilimi · "en": öteki diller */
type Okur = "tr-ic" | "tr-dis" | "en";
function okurKim(): Okur {
  if (!/^tr\b/i.test(navigator.language || "tr")) return "en";
  const saat = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return !saat || /istanbul|turkey/i.test(saat) ? "tr-ic" : "tr-dis";
}
const abone = () => () => {};

/* Uygulamalardaki "Kitabı al / Get the book" bağlantısı (/git/hereby-…, nowby-…, frameby-…).
   Türkiye'de ve Türkçe cihazda eskisi gibi doğrudan mağazaya geçer; değilse yurt dışına gönderen
   satıcıları gösterir (Berkay, 23 Ara 2026). Dil ve saat dilimi yalnız tarayıcıda okunur; kaydedilmez,
   gönderilmez. */
export function KitapKoprusu({ hedef, kanal, ad, tur, kapak, saticilar }: {
  hedef: string; kanal: string; ad: string; tur: { tr: string; en: string }; kapak: string; saticilar: YurtDisiSatici[];
}) {
  const okur = useSyncExternalStore<Okur | null>(abone, okurKim, () => null);

  if (okur === null) return <main style={{ minHeight: "100svh", background: "#0B1A2E" }} />;
  if (okur === "tr-ic") return <Yonlendir hedef={hedef} kanal={kanal} />;

  const tr = okur === "tr-dis";
  return (
    <main lang={tr ? "tr" : "en"} style={{ minHeight: "100svh", display: "grid", placeItems: "center", padding: "3rem 1.25rem", color: "#EAF2F9", background: "radial-gradient(ellipse 90% 60% at 85% 0%,rgba(63,184,192,.45),rgba(63,184,192,0) 70%),radial-gradient(ellipse 90% 70% at 5% 0%,rgba(46,111,167,.7),rgba(46,111,167,0) 75%),#0B1A2E" }}>
      <div style={{ width: "100%", maxWidth: 420, textAlign: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={kapak} alt={tr ? `${ad} kitabının kapağı` : `Cover of ${ad} by Berkay Doğan`} width={150} style={{ width: 150, height: "auto", display: "block", margin: "0 auto", boxShadow: "0 24px 50px rgba(0,0,0,.45)" }} />
        <h1 lang="tr" style={{ fontFamily: "var(--font-display, serif)", fontWeight: 400, fontSize: "2.4rem", lineHeight: 1.1, margin: "1.6rem 0 0" }}>{ad}</h1>
        <p style={{ margin: "0.5rem 0 0", opacity: 0.85 }}>Berkay Doğan · {tr ? tur.tr : tur.en}</p>
        <p style={{ margin: "0.9rem 0 1.6rem", opacity: 0.85, lineHeight: 1.5 }}>{tr ? "Bu satıcılar yurt dışına gönderiyor." : "The book is in Turkish. These shops deliver outside Türkiye."}</p>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10 }}>
          {saticilar.map((s) => (
            <li key={s.url}>
              <a href={s.url} rel="noopener" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 58, padding: "0.6rem 1.1rem", borderRadius: 16, textAlign: "left", color: "#EAF2F9", textDecoration: "none", background: "rgba(234,242,249,.1)", border: "1px solid rgba(234,242,249,.22)" }}>
                <span style={{ fontWeight: 600 }}>{s.name}</span>
                <span style={{ fontSize: "0.88rem", opacity: 0.8, textAlign: "right" }}>{tr ? NEREDE_TR[s.nerede] ?? s.nerede : s.nerede}</span>
              </a>
            </li>
          ))}
        </ul>
        <p style={{ margin: "1.5rem 0 0", fontSize: "0.92rem" }}>
          <a href={hedef} rel="noopener" style={{ color: "#EAF2F9", display: "inline-block", padding: "0.7rem 0" }}>{tr ? "Türkiye’deysen: Kitapyurdu" : "In Türkiye? Buy from Kitapyurdu"}</a>
        </p>
      </div>
    </main>
  );
}
