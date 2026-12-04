"use client";

import { useEffect, useState } from "react";

/* Android'de Safari'nin "Smart App Banner"ının karşılığı: altta küçük bir indirme şeridi.
   Yalnız Android tarayıcılarında görünür; kapatılınca bu cihazda bir daha çıkmaz.
   iPhone'da Safari kendi şeridini <meta name="apple-itunes-app"> ile gösterir. */

const ANAHTAR = "hereby.android-bandi";

export function AndroidBandi({ href, ikon, ad, alt, dugme, kapat }: {
  href: string; ikon: string; ad: string; alt: string; dugme: string; kapat: string;
}) {
  const [goster, setGoster] = useState(false);
  useEffect(() => {
    try {
      if (/android/i.test(navigator.userAgent) && !localStorage.getItem(ANAHTAR)) setGoster(true);
    } catch { /* gizli sekme: gösterme */ }
  }, []);
  if (!goster) return null;
  const kapa = () => { try { localStorage.setItem(ANAHTAR, "1"); } catch {} setGoster(false); };
  return (
    <div role="region" aria-label={ad} style={{
      position: "fixed", left: 12, right: 12, bottom: "calc(12px + env(safe-area-inset-bottom))", zIndex: 60,
      display: "flex", alignItems: "center", gap: 12, padding: "10px 10px 10px 12px", borderRadius: 18,
      background: "var(--bg-2)", color: "var(--ink)", border: "1px solid var(--line)", boxShadow: "0 18px 50px rgba(0,0,0,.45)",
      fontFamily: "var(--font-grotesk, system-ui)",
    }}>
      <button onClick={kapa} aria-label={kapat} style={{ background: "none", border: 0, color: "var(--muted)", fontSize: 20, lineHeight: 1, padding: "0 2px", cursor: "pointer" }}>×</button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={ikon} alt="" width={44} height={44} style={{ borderRadius: 11, flex: "none" }} />
      <div style={{ flex: 1, minWidth: 0, lineHeight: 1.25 }}>
        <div style={{ fontWeight: 600, fontSize: 15 }}>{ad}</div>
        <div style={{ fontSize: 12.5, color: "var(--muted)" }}>{alt}</div>
      </div>
      {/* Satır içi border-radius, yeni-dil.css'in düğmeleri çizgiye çeviren kuralına takılır; stil sınıfta. */}
      <style>{`.ab-dugme{flex:none;padding:9px 18px;border-radius:999px;background:var(--ink);color:var(--bg)!important;font-weight:600;font-size:14px;text-decoration:none!important}`}</style>
      <a href={href} className="ab-dugme">{dugme}</a>
    </div>
  );
}
