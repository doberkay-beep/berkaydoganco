"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* On İki Vuruş · Berkay'ın yeni yıl manifestosu, müzenin duvar yazısı (28 Ara 2026).
   Saat on iki kez vurur: her ekran bir vuruş, kadranda bir çizgi yanar. On ikincisi Galata Köprüsü'nde açılır. */

export type Vurus = { s: string; kaynak: string };

const KIZIL = "#E5382C";
const SAATLER = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

function Kadran({ yanan }: { yanan: number }) {
  return (
    <svg className="oiv-kadran" viewBox="-100 -100 200 200" aria-hidden focusable="false">
      <circle r="98" fill="none" stroke="currentColor" strokeOpacity=".1" strokeWidth=".35" />
      {SAATLER.map((i) => {
        const saat = i + 1;
        const son = saat === 12;
        return (
          <g key={saat} transform={`rotate(${saat * 30})`}>
            {son ? (
              <circle cy="-91" r="2" fill={yanan >= 12 ? KIZIL : "currentColor"} className="oiv-cizgi" opacity={yanan >= 12 ? 1 : 0.22} />
            ) : (
              <line y1="-96" y2="-86" stroke="currentColor" strokeWidth=".7" strokeLinecap="round" className="oiv-cizgi" opacity={yanan >= saat ? 0.95 : 0.18} />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function OnIkiVurus({ vuruslar }: { vuruslar: Vurus[] }) {
  const kok = useRef<HTMLDivElement>(null);
  const [yanan, setYanan] = useState(0);
  const [hazir, setHazir] = useState(false);

  useEffect(() => {
    const k = kok.current;
    if (!k) return;
    setHazir(true);
    const g = new IntersectionObserver(
      (l) => l.forEach((e) => { if (e.isIntersecting) setYanan(Number((e.target as HTMLElement).dataset.v)); }),
      { rootMargin: "-49% 0px -49% 0px" },
    );
    k.querySelectorAll("[data-v]").forEach((x) => g.observe(x));
    return () => g.disconnect();
  }, []);

  const boy = (s: string) => (s.length > 95 ? "oiv-uzun" : s.length > 58 ? "oiv-orta" : "");

  return (
    <main lang="tr" className={hazir ? "oiv oiv-hazir" : "oiv"}>
      <style>{CSS}</style>
      <div ref={kok} className="oiv-sahneler">
        <div className="oiv-kap"><div className={`oiv-sabit${yanan === 0 ? " oiv-once" : ""}`}><Kadran yanan={yanan} /></div></div>

        <section data-v="0" className="oiv-sahne oiv-giris">
          <p className="oiv-etiket">Açık Hava Edebiyat Müzesi · duvar yazısı</p>
          <h1>On İki Vuruş<span style={{ color: KIZIL }}>.</span></h1>
          <div className="oiv-soz">
            <p>2027’ye girerken bana çizilen sınırları reddediyorum.</p>
            <p>Sizin sınırınız kendi köyünüzün bitimine kadar olabilir.</p>
            <p>Benim sınırım uçsuz bucaksız.</p>
          </div>
        </section>

        {vuruslar.map((v, i) => (
          <section key={v.s} data-v={i + 1} className={`oiv-sahne${yanan === i + 1 ? " oiv-simdi" : ""}`}>
            <p className={`oiv-cumle ${boy(v.s)}`}>{v.s}</p>
            <p className="oiv-etiket">{v.kaynak}</p>
          </section>
        ))}

        <section data-v="12" className={`oiv-sahne${yanan === 12 ? " oiv-simdi" : ""}`}>
          <p className="oiv-cumle oiv-orta">On ikinci cümle Galata Köprüsü’nde, Karaköy ucunda bekliyor.</p>
          <p className="oiv-etiket">1 Ocak 2027, 00.00’da açılır. O gece yalnız orada okunur.</p>
        </section>
      </div>

      <section className="oiv-afis" aria-label="On İki Vuruş, tamamı">
        <h2>On İki Vuruş<span style={{ color: KIZIL }}>.</span></h2>
        <ol>
          {vuruslar.map((v) => <li key={v.s}>{v.s}</li>)}
          <li className="oiv-bos"><span>Galata Köprüsü, 00.00</span></li>
        </ol>
        <p className="oiv-imza">Berkay Doğan</p>
        <p className="oiv-etiket">Cümleler <Link href="/kitaplar/murekkep-ve-koz/">Mürekkep ve Köz</Link> ile <Link href="/kitaplar/tasfiye/">Tasfiye</Link>’den.</p>
        <p className="oiv-etiket"><Link href="/hereby/muze/">Müzeye dön</Link></p>
      </section>
    </main>
  );
}

const CSS = `
.oiv{color:#EAF2F9;background:#0B1A2E;position:relative}
.oiv-sahneler{position:relative}
.oiv-kap{position:absolute;inset:0;pointer-events:none}
.oiv-sabit{position:sticky;top:0;height:100svh;overflow:hidden;transition:opacity .7s ease}
.oiv-kadran{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(86vmin,820px);height:auto;max-width:none}
.oiv-cizgi{transition:opacity .5s ease,fill .5s ease}
.oiv-sahne{position:relative;min-height:100svh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:5rem max(24px,7vw)}
.oiv h1,.oiv h2{font-family:var(--font-manset),Georgia,serif;font-weight:400;letter-spacing:-.03em;line-height:1;margin:0}
.oiv h1{font-size:clamp(3rem,9vmin,6rem);margin:1rem 0 2rem}
.oiv-soz{font-family:var(--font-sans),Georgia,serif;font-size:clamp(1.12rem,2.6vmin,1.45rem);line-height:1.55;max-width:30rem;text-wrap:balance}
.oiv-soz p{margin:0 0 .5rem}
.oiv-cumle{font-family:var(--font-manset),Georgia,serif;font-size:clamp(2.1rem,6.2vmin,4.2rem);line-height:1.14;letter-spacing:-.02em;margin:0;max-width:min(64vmin,620px);text-wrap:balance}
.oiv-orta{font-size:clamp(1.8rem,5vmin,3.3rem)}
.oiv-uzun{font-size:clamp(1.55rem,4.1vmin,2.7rem);line-height:1.2}
.oiv-etiket{font-family:var(--font-etiket),system-ui,sans-serif;font-size:.875rem;font-weight:600;color:rgba(234,242,249,.68);margin:1.6rem 0 0}
.oiv-giris .oiv-etiket{margin:0}
.oiv-etiket a{color:#EAF2F9;text-decoration:underline;text-underline-offset:4px}
.oiv-hazir .oiv-sahne:not(.oiv-giris)>*{opacity:0;transition:opacity .7s ease}
.oiv-hazir .oiv-simdi>*{opacity:1!important}
.oiv-afis{position:relative;max-width:760px;margin:0 auto;padding:14vh max(24px,env(safe-area-inset-left,0px)) 7rem}
.oiv-afis h2{font-size:clamp(2.6rem,8vw,4.6rem);margin-bottom:2.4rem}
.oiv-afis ol{list-style:none;margin:0;padding:0;counter-reset:v}
.oiv-afis li{counter-increment:v;display:grid;grid-template-columns:2.6rem 1fr;align-items:baseline;border-top:1px solid rgba(234,242,249,.14);padding:1rem 0;font-family:var(--font-sans),Georgia,serif;font-size:clamp(1.08rem,2.4vw,1.3rem);line-height:1.45}
.oiv-afis li:before{content:counter(v);font-family:var(--font-etiket),system-ui,sans-serif;font-size:.875rem;font-weight:600;color:rgba(234,242,249,.68)}
.oiv-bos span{font-style:italic;color:#E5382C;filter:brightness(1.35)}
.oiv-imza{font-family:var(--font-manset),Georgia,serif;font-size:1.6rem;margin:2.4rem 0 0}
@media (max-width:600px){.oiv-once{opacity:0}.oiv-kadran{width:92vw}.oiv-cumle{max-width:66vw;font-size:clamp(1.6rem,7.4vw,2.1rem)}.oiv-orta{font-size:clamp(1.35rem,6.1vw,1.8rem)}.oiv-uzun{font-size:clamp(1.15rem,4.9vw,1.45rem)}.oiv-sahne .oiv-etiket{max-width:52vw}.oiv-giris .oiv-etiket{max-width:none}.oiv-giris .oiv-soz{max-width:78vw}}
@media (prefers-reduced-motion:reduce){.oiv *{transition:none!important}.oiv-hazir .oiv-sahne:not(.oiv-giris)>*{opacity:1}}
`;
