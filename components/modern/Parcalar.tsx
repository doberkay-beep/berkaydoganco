/* Modern ana sayfaların ortak parçaları: çizili ok ve betiksiz mobil menü (<details>). */
import Link from "next/link";
import { TemaDugmesi } from "@/components/TemaDugmesi";
import s from "./modern.module.css";

export function Ok({ dis = false }: { dis?: boolean }) {
  return (
    <svg className={s.okSvg} viewBox="0 0 16 16" aria-hidden width="16" height="16">
      {dis
        ? <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

export function MobilMenu({ menu, lang }: { menu: [string, string][]; lang: "tr" | "en" }) {
  const tr = lang === "tr";
  return (
    <details className={s.mobilMenu}>
      <summary aria-label={tr ? "Menüyü aç" : "Open menu"}>{tr ? "Menü" : "Menu"}<span className={s.cizgiler} aria-hidden><i /><i /></span></summary>
      <div className={s.perde}>
        <div className={s.gren} aria-hidden />
        <nav aria-label={tr ? "Mobil menü" : "Mobile menu"}>
          {menu.map(([href, ad], i) => <a key={href} href={href} style={{ "--i": i } as React.CSSProperties}>{ad}</a>)}
        </nav>
        <div className={s.perdeAlt}>
          {tr ? <a href="/en/" lang="en" hrefLang="en">English</a> : <Link href="/" lang="tr" hrefLang="tr">Türkçe</Link>}
          <TemaDugmesi lang={lang} className={s.temaDugmePerde} />
        </div>
      </div>
    </details>
  );
}
