"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/* Şiirli 404 — kaybolan ziyaretçiye markanın diliyle seslenir.
   Dil: bd-lang (site tercihi) → tarayıcı dili → TR. */

type Lang = "tr" | "en";

const COPY: Record<Lang, { etiket: string; satir1: string; satir2: string; geri: string }> = {
  tr: {
    etiket: "404 — kayıp",
    satir1: "Aradığın sayfa tasfiye edilmiş.",
    satir2: "Ama kaybolmak da bir tür bulunmaktır; ne aradığını burada bilen biri var.",
    geri: "eve dön",
  },
  en: {
    etiket: "404 — lost",
    satir1: "The page you seek has been cleared away.",
    satir2: "But getting lost is a way of being found; someone here knows what you were looking for.",
    geri: "back home",
  },
};

// 16 Ara 2026: İngilizce görünümde bağlantılar Türkçe sayfalara değil, İngilizce siteye ve 50 dil listesine gider.
const LINKLER: Record<Lang, { href: string; ad: string }[]> = {
  tr: [
    { href: "/kitaplar", ad: "Kitaplar" },
    { href: "/yazilar", ad: "Yazılar" },
    { href: "/sozluk", ad: "Kavramlar Sözlüğü" },
    { href: "/mektup", ad: "Okur Mektupları" },
  ],
  en: [
    { href: "/en/#books", ad: "Books" },
    { href: "/en/#about", ad: "About" },
    { href: "/en/#hereby", ad: "by. workshop" },
    { href: "/diller/", ad: "50 languages" },
  ],
};
const EV: Record<Lang, string> = { tr: "/", en: "/en/" };

export function Kayip() {
  const [lang, setLang] = useState<Lang>("tr");
  useEffect(() => {
    try {
      const s = localStorage.getItem("bd-lang");
      if (s === "tr" || s === "en") setLang(s);
      else {
        const n = (navigator.language || "").toLowerCase();
        setLang(n.startsWith("tr") ? "tr" : "en");
      }
    } catch { /* yoksay */ }
  }, []);
  const c = COPY[lang];

  return (
    <div lang={lang} style={{ position: "fixed", inset: 0, zIndex: 100, background: "var(--bg)", color: "var(--ink)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "2rem 1.5rem" }}>
      <p style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", fontFamily: "var(--font-grotesk)", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.26em", textTransform: "uppercase", color: "var(--accent-2)", marginBottom: "2.25rem" }}>
        <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--accent)" }} />{c.etiket}
      </p>
      <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(1.7rem, 5vw, 3.2rem)", lineHeight: 1.35, maxWidth: "22ch" }}>
        {c.satir1}
      </p>
      <p style={{ marginTop: "1.1rem", fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(1rem, 2.4vw, 1.35rem)", lineHeight: 1.55, maxWidth: "40ch", color: "var(--muted)" }}>
        {c.satir2}
      </p>
      <Link href={EV[lang]} style={{ marginTop: "2.75rem", fontFamily: "var(--font-grotesk)", fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.1em", padding: "0.9rem 1.6rem", borderRadius: "100px", background: "var(--accent)", color: "var(--accent-ink)" }}>
        {c.geri}
      </Link>
      <nav style={{ marginTop: "1.75rem", display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center" }}>
        {LINKLER[lang].map((l) => (
          <Link key={l.href} href={l.href} style={{ fontFamily: "var(--font-grotesk)", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", borderBottom: "1px solid var(--line)", paddingBottom: "2px" }}>
            {l.ad}
          </Link>
        ))}
      </nav>
    </div>
  );
}
