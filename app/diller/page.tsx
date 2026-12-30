import type { Metadata } from "next";
import { DILLER, HTML_LANG } from "@/lib/dil/tanitim";
import { SayfaSema } from "@/components/SayfaSema";

/* 50 dil dizini: her dil kendi adıyla (endonim), kendi yönünde. Türkçe ve İngilizce başta. */
export const metadata: Metadata = {
  title: { absolute: "Berkay Doğan · 50 dil · 50 languages" },
  description: "Berkay Doğan'ı kendi dilinde tanı: Türkçe, English ve 48 dil daha. Meet the poet in your language.",
  alternates: { canonical: "/diller/" },
};

export default function Page() {
  const diller = [
    { href: "/", ad: "Türkçe", lang: "tr", dir: "ltr" },
    { href: "/en/", ad: "English", lang: "en", dir: "ltr" },
    ...Object.values(DILLER)
      .map((d) => ({ href: `/${d.dil}/`, ad: d.ad, lang: HTML_LANG[d.dil], dir: d.dir }))
      .sort((a, b) => a.ad.localeCompare(b.ad, "en")),
  ];
  return (
    <main style={{ background: "linear-gradient(180deg, #F3F7FB 0%, #EAF2F9 100%)", color: "#0B1A2E", minHeight: "100vh" }}>
      <SayfaSema meta={metadata} />
     <div style={{ maxWidth: 980, margin: "0 auto", padding: "clamp(2.5rem, 8vh, 5rem) max(20px, env(safe-area-inset-left, 0px)) 4rem" }}>
      <p style={{ fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 600, color: "rgba(11,26,46,.66)" }}>
        <span aria-hidden style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: "#E5382C", marginRight: 9, verticalAlign: "0.2em" }} />
        Berkay Doğan
      </p>
      <h1 style={{ fontFamily: "var(--font-manset), Georgia, serif", fontWeight: 400, fontSize: "clamp(2.4rem, 7vw, 4.2rem)", lineHeight: 1.05, margin: "1rem 0 0.6rem" }}>50 dil · 50 languages</h1>
      <p style={{ fontFamily: "var(--font-sans), Georgia, serif", fontSize: "1.15rem", maxWidth: 620, margin: 0 }}>Kendi dilinde tanı. Meet the poet in your language.</p>
      <ul style={{ listStyle: "none", padding: 0, margin: "2.4rem 0 0", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "0.2rem 1.2rem" }}>
        {diller.map((d) => (
          <li key={d.href}>
            <a href={d.href} lang={d.lang} dir={d.dir} hrefLang={d.lang} style={{ display: "flex", alignItems: "center", minHeight: 44, color: "#0B1A2E", textDecoration: "none", fontFamily: "var(--font-sans), Georgia, serif", fontSize: "1.15rem", borderBottom: "1px solid rgba(11,26,46,.12)" }}>{d.ad}</a>
          </li>
        ))}
      </ul>
     </div>
    </main>
  );
}
