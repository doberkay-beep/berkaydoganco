import Link from "next/link";

/* Yön B (4 Ara 2026): film, video, poster ve fotoğraflar tek "Görüntü" başlığı altında.
   Adresler aynı kalır; bu şerit sayfaları birbirine bağlar. Adlar menüdekilerle aynı (lib/menu). */
const SEKMELER: [href: string, ad: string][] = [
  ["/film/", "Tasfiye: film"],
  ["/video/", "İzle & Dinle"],
  ["/tek-soz/", "Tek Söz"],
  ["/posterler/", "Posterler"],
  ["/goruntu/", "Görüntü ve Dize"],
];

export function GoruntuSekmeleri({ aktif, ayri = false }: { aktif: string; ayri?: boolean }) {
  return (
    <nav aria-label="Görüntü" className="gs-serit" style={ayri ? { maxWidth: "1180px", margin: "0 auto", padding: "clamp(4.5rem, 10vh, 6rem) clamp(1.25rem, 5vw, 3rem) 0" } : { marginBottom: "clamp(2rem, 5vh, 3rem)" }}>
      <style>{`
        .gs-serit ul{list-style:none;margin:0;padding:0 0 .9rem;display:flex;flex-wrap:wrap;gap:.4rem 1.4rem;border-bottom:1px solid var(--line);font-family:var(--font-etiket, var(--font-grotesk)), system-ui, sans-serif;font-size:.82rem}
        .gs-serit b{font-weight:600;margin-right:.4rem}
        .gs-serit b::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:#E5382C;margin-right:8px;vertical-align:.12em}
        .gs-serit a{color:var(--muted)!important;text-decoration:none!important;border:0!important}
        .gs-serit a:hover{color:var(--ink)!important}
        .gs-serit a[aria-current]{color:var(--ink)!important;box-shadow:0 1px 0 currentColor}
      `}</style>
      <ul>
        <li><b>Görüntü</b></li>
        {SEKMELER.map(([href, ad]) => (
          <li key={href}><Link href={href} aria-current={href === aktif ? "page" : undefined}>{ad}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
