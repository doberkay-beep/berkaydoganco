"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Muhur } from "./Muhur";
import { menuGruplari, digerDil, ustMenu, sayfaDili } from "@/lib/menu";
import { cevir, karsilik, anaSayfa, dilAdi } from "@/lib/dil/menu-ceviri";
import { TemaDugmesi } from "./TemaDugmesi";
import { geceMi, temaUygula } from "@/lib/tema";

/* Sitenin tek menüsü. Önce okura en çok gereken beş bağlantı, sonra okuma arşivi, sonra diğer çalışmalar.
   Gizlilik ve koşullar burada değil; ilgili uygulama sayfalarının altında duruyor.
   Kabuk'lu sayfalarda (ana sayfa, Hakkımda, İzle & Dinle…) Kabuk'un kendi üst çubuğu bu menüyü açar;
   diğer bütün sayfalarda layout'taki SiteMenu ince bir üst çubuk gösterir. İkisi aynı anda görünmez
   (globals.css: body:has(.cg-nav) .sm-bar). */

/** Tam ekran gruplu menü. Esc ile kapanır, açıkken sayfa kaymaz. */
export function GrupluMenu({ lang, kapat }: { lang: string; kapat: () => void }) {
  const kapatDugme = useRef<HTMLButtonElement | null>(null);
  // Klavye: açılınca odak Kapat'a, kapanınca menüyü açan düğmeye döner.
  useEffect(() => {
    const onceki = document.activeElement as HTMLElement | null;
    kapatDugme.current?.focus();
    return () => onceki?.focus?.();
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") kapat(); };
    document.addEventListener("keydown", onKey);
    const eski = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = eski; };
  }, [kapat]);

  return (
    <div className="sm-menu" role="dialog" aria-modal="true" aria-label={lang === "tr" ? "Menü" : cevir(lang, "Menu")}>
      <div className="sm-menu-ust">
        <Link href={anaSayfa(lang)} onClick={kapat} className="sm-marka"><Muhur size={22} />Berkay Doğan</Link>
        <button ref={kapatDugme} className="sm-kapat" onClick={kapat} aria-label={lang === "tr" ? "Menüyü kapat" : cevir(lang, "Close menu")}>{lang === "tr" ? "Kapat" : cevir(lang, "Close")}</button>
      </div>
      <nav className="sm-gruplar" aria-label={lang === "tr" ? "Site menüsü" : cevir(lang, "Site menu")}>
        {menuGruplari(lang).map((g, gi) => (
          <div key={g.baslik} className={g.ana ? "sm-grup sm-ana" : "sm-grup"}>
            <p className="sm-grup-baslik">[{String(gi + 1).padStart(2, "0")}] {g.baslik}</p>
            {g.linkler.map(([href, ad, tur]) =>
              tur === "ara" ? (
                <p key={ad} className="sm-ara">{ad}</p>
              ) : (
                <a key={href} href={href} onClick={kapat} className={tur ? "sm-alt" : undefined}>{tur && <span aria-hidden>↳ </span>}{ad}</a>
              ),
            )}
          </div>
        ))}
      </nav>
      <p className="sm-dil">
        {lang === "tr" ? <a href="/en/" lang="en" onClick={kapat}>In English</a>
          : lang === "en" ? <a href="/" lang="tr" onClick={kapat}>Türkçe</a>
          : <><a href="/en/" lang="en" onClick={kapat}>English</a> · <a href="/" lang="tr" onClick={kapat}>Türkçe</a></>}
        {" · "}<a href="/diller/" onClick={kapat} aria-label="50 languages"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ marginInlineEnd: 6 }}><circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5s-1.3 6.7-3.9 9.5M12 2.5C9.4 5.3 8.1 8.5 8.1 12s1.3 6.7 3.9 9.5" /></svg>50</a>
      </p>
    </div>
  );
}

const GIZLI = ["/embed", "/git", "/writtenby/masa"];

/** Gazete üst başlığı (ana sayfa dışında her sayfa): solda ad, ortada altı bağlantı,
    sağda dil ve tema. Dil bağlantısı sayfanın öteki dildeki karşılığına gider (lib/menu digerDil).
    Telefonda bağlantılar tam menüye taşınır. Ana sayfanın kendi büyük manşeti var (gz-ana). */
export function SiteMenu() {
  const yol = usePathname() ?? "/";
  const [acik, setAcik] = useState(false);
  // İstemci geçişlerinde <html lang> da sayfayla birlikte değişsin (ilk yüklemeyi layout'taki betik yapar).
  useEffect(() => {
    document.documentElement.lang = sayfaDili(yol);
    temaUygula(yol);
  }, [yol]);
  if (GIZLI.some((g) => yol.startsWith(g))) return null;
  const lang = sayfaDili(yol);
  const tr = lang === "tr";
  const ucuncu = lang !== "tr" && !yol.startsWith("/en"); // müze şehir sayfaları gibi tek dilli sayfalar (Dublin İngilizce dahil)
  const ana = ustMenu(lang);
  const k = karsilik(yol);
  return (
    <>
      <header className="gz-bas">
        <Link href={ucuncu ? anaSayfa(lang) : tr ? "/" : "/en/"} className="gz-bas-ad">Berkay Doğan</Link>
        <nav className="gz-bas-menu" aria-label={tr ? "Ana menü" : cevir(lang, "Main menu")}>
          {ana.map(([href, ad]) => <a key={href} href={href}>{ad}</a>)}
        </nav>
        <div className="gz-bas-sag">
          <span className="gz-dil">
            {ucuncu ? <><b>{dilAdi(lang)}</b>{lang !== "en" && <a href={k.en} lang="en" hrefLang="en">English</a>}<a href={k.tr} lang="tr" hrefLang="tr">Türkçe</a></>
              : tr ? <><b>Türkçe</b><a href={digerDil(yol)} lang="en" hrefLang="en">English</a></>
                : <><a href={digerDil(yol)} lang="tr" hrefLang="tr">Türkçe</a><b>English</b></>}
          </span>
          {!geceMi(yol) && !ucuncu && <TemaDugmesi lang={tr ? "tr" : "en"} className="tema-dugme gz-tema" />}
          <button className="gz-menu-ac" onClick={() => setAcik(true)} aria-expanded={acik} aria-haspopup="dialog">{tr ? "Menü" : cevir(lang, "Menu")}</button>
        </div>
      </header>
      {acik && <GrupluMenu lang={lang} kapat={() => setAcik(false)} />}
    </>
  );
}
