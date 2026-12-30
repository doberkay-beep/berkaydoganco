"use client";

/* HEREBY · yürüyen açılış (24 Ara 2026, taslak)
   Sayfayı kaydırdıkça gece bir sokakta yürünür, kırmızı noktaya yaklaşılır; satır yalnız varınca açılır.
   Sokak yapay zekâyla (Gemini, "Alley at Dusk") hazırlanmış 10 saniyelik bir kliptir, gerçek bir yer değildir; sayfada yazıyla belirtilir.
   Klip karelere ayrıldı: /hereby/sokak-1/g (yatay, 120 kare) ve /d (dik telefon, 61 kare). Kareler değişirse klasör adı da değişmeli (sokak-2),
   çünkü tarayıcıda kalıcı saklanır. Nokta ve halkalar karelerin üstüne burada çizilir.
   Hareketi azalt açıksa yürüyüş yok, aynı metinler alt alta durur. */

import { useEffect, useRef, type ReactNode } from "react";

const KARE = 120;
const EN = 1280, BOY = 720;
/* Klipte ölçülen yerler (0–1): duvarın yere değdiği çizgi ve duvarın genişliği; nokta bunlarla birlikte büyür. */
const TABAN: [number, number][] = [[0, 0.597], [60, 0.622], [90, 0.642], [119, 0.668]];
const DUVAR: [number, number][] = [[0, 0.197], [60, 0.243], [90, 0.287], [119, 0.343]];
const ORTA = 0.505;

const yumusak = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const ara = (t: [number, number][], x: number) => {
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) { const [a, u] = t[i - 1], [b, v] = t[i]; return u + ((v - u) * (x - a)) / (b - a); }
  return t[t.length - 1][1];
};

function sahne(cv: HTMLCanvasElement, hazir: () => void) {
  const c = cv.getContext("2d", { alpha: false })!;
  const dik = innerWidth / innerHeight < 0.62;
  const adim = dik ? 2 : 1;
  const tasarruf = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  const kareler: (HTMLImageElement | undefined)[] = [];
  let durdu = false;

  // Önce uçlar, sonra araları gittikçe sıklaşarak: hızlı kaydıran da boş sahne görmez.
  const sira: number[] = [0, KARE - 1];
  for (let s = 16; s >= (tasarruf ? 8 : adim); s /= 2) for (let i = 0; i < KARE; i += s) if (!sira.includes(i)) sira.push(i);
  const yukle = async () => {
    while (sira.length && !durdu) {
      const i = sira.shift()!; const g = new Image();
      g.src = `/hereby/sokak-1/${dik ? "d" : "g"}/${i}.webp`;
      try { await g.decode(); kareler[i] = g; hazir(); } catch { /* gelmeyen karenin yerine en yakını çizilir */ }
    }
  };
  let basladi = false;
  const basla = () => { if (basladi) return; basladi = true; for (let i = 0; i < 6; i++) yukle(); };

  const ciz = (yol: number, acik: number, yakin: number, belir: number) => {
    const f = yol * (KARE - 1);
    let alt = Math.floor(f), ust = Math.ceil(f);
    while (alt > 0 && !kareler[alt]) alt--;
    while (ust < KARE - 1 && !kareler[ust]) ust++;
    const A = kareler[alt], B = kareler[ust];
    if (!A && !B) return;
    const W = cv.width, H = cv.height;
    const z = 1 + yakin * 0.27, k = Math.max(W / EN, H / BOY) * z;
    // yakınlaşma duvara doğru; kenar açılmasın diye sınırlanır
    const ox = Math.min(0, Math.max(W - EN * k, W / 2 - ORTA * EN * k));
    const oy = Math.min(0, Math.max(H - BOY * k, (H - BOY * k) * (0.5 + 0.02 * yakin + (dik ? 0.16 * yakin : 0))));
    const resim = (g: HTMLImageElement, a: number) => { c.globalAlpha = a; if (dik) c.drawImage(g, ox + 406 * k, oy, 480 * k, BOY * k); else c.drawImage(g, ox, oy, EN * k, BOY * k); };
    c.globalCompositeOperation = "source-over";
    if (A) resim(A, 1);
    if (B && B !== A) resim(B, A ? (f - alt) / (ust - alt) : 1);
    c.globalAlpha = 1;

    const s = ara(DUVAR, f) * EN * k, x = ox + ORTA * EN * k, taban = oy + ara(TABAN, f) * BOY * k;
    const isik = (gx: number, gy: number, rx: number, ry: number, renk: string, a: number, kip: GlobalCompositeOperation) => {
      c.save(); c.globalCompositeOperation = kip; c.translate(gx, gy); c.scale(1, ry / rx);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, rx);
      for (const [d, v] of [[0, 1], [0.25, 0.52], [0.55, 0.17], [1, 0]]) g.addColorStop(d, `rgba(${renk},${a * v})`);
      c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore();
    };
    // satır açılırken yalnız yazının arkası kararır, lamba ise parlar
    if (acik > 0) {
      const g = dik ? W * 1.5 : Math.min(W * 0.62, H * 0.62);
      isik(W / 2, H * (dik ? 0.31 : 0.4), g, H * (dik ? 0.34 : 0.42), "5,16,30", 0.86 * acik, "source-over");
      const ly = oy + 0.186 * BOY * k;
      isik(x, ly, s * 0.62, s * 0.5, "170,205,225", 0.5 * acik, "screen");
      isik(x, ly, s * 0.13, s * 0.13, "235,245,255", 0.9 * acik, "screen");
    }
    const ny = taban - s * 0.035;
    isik(x, taban + s * 0.16, s * 0.2, s * 0.42, "229,56,44", 0.85 * belir, "overlay");
    isik(x, taban + s * 0.1, s * 0.12, s * 0.2, "229,56,44", 0.3 * belir, "screen");
    isik(x, ny, s * 0.3, s * 0.3, "229,56,44", 0.5 * belir, "screen");
    // halkalar: yaklaştıkça noktanın çevresinde daralır, taşların dokusu üstünden görünür
    const R = s * (0.95 - 0.62 * yol);
    for (let i = 1; i <= 3; i++) {
      const rx = (R * i) / 3, ry = rx * 0.15;
      c.save(); c.beginPath(); c.ellipse(x, taban + s * 0.012 + R * 0.075, rx, ry, 0, 0, Math.PI * 2);
      c.lineWidth = Math.max(1, s * 0.0055);
      c.globalCompositeOperation = "color-dodge"; c.strokeStyle = `rgba(63,184,192,${(0.62 - i * 0.09) * belir})`; c.stroke();
      c.globalCompositeOperation = "screen"; c.strokeStyle = `rgba(63,184,192,${(0.5 - i * 0.09) * belir})`; c.stroke(); c.restore();
    }
    c.globalCompositeOperation = "source-over"; c.fillStyle = "#e5382c"; c.globalAlpha = belir;
    c.beginPath(); c.arc(x, ny, Math.max(2.2 * (H / cv.clientHeight), s * 0.0125), 0, Math.PI * 2); c.fill(); c.globalAlpha = 1;
  };
  return { ciz, basla, dur: () => { durdu = true; } };
}

export type YuruyusMetni = {
  baslik: [string, string, string]; alt: string; not: string;
  adimlar: [string, string]; satir: string; kaynak: string; burada: string; ondalik: string; yz: string;
};

/* ikinci: sayfada bu sahneden önce başka bir giriş var; başlık h2 olur, kareler sahneye yaklaşınca yüklenir. */
export function HerebyYuruyus({ m, rozetler, ikinci = false, children }: { m: YuruyusMetni; rozetler: ReactNode; ikinci?: boolean; children?: ReactNode }) {
  const Baslik = ikinci ? "h2" : "h1";
  const kok = useRef<HTMLElement>(null);
  const tuval = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = kok.current!, cv = tuval.current!;
    const sakin = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sakin) el.dataset.duz = "1";
    const katlar = [...el.querySelectorAll<HTMLElement>("[data-kat]")];
    const uzak = el.querySelector<HTMLElement>("[data-uzak]")!;
    const golge = el.querySelector<HTMLElement>(".hy-golge")!;
    let simdi = -1, hedef = 0, kare = 0, son = 0;

    const boyut = () => {
      const w = cv.clientWidth, h = cv.clientHeight, k = Math.min(devicePixelRatio, 2, Math.sqrt(3_200_000 / (w * h)));
      const W = Math.round(w * k), H = Math.round(h * k);
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    };
    const olc = () => { const r = el.getBoundingClientRect(); hedef = sakin ? 1 : Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); };
    const sokak = sahne(cv, () => { if (!kare) kare = requestAnimationFrame(don); });
    const yaz = (p: number) => {
      const yol = Math.min(1, p / 0.8), acik = yumusak(0.79, 0.88, p);
      sokak.ciz(yol, acik, yumusak(0.62, 0.95, p), sakin ? 1 : yumusak(0.09, 0.2, p));
      if (sakin) return;
      golge.style.opacity = String(1 - 0.72 * acik);
      const g = [1 - yumusak(0.07, 0.14, p), yumusak(0.2, 0.26, p) * (1 - yumusak(0.38, 0.44, p)), yumusak(0.5, 0.56, p) * (1 - yumusak(0.68, 0.74, p)), yumusak(0.84, 0.92, p)];
      katlar.forEach((k, i) => { k.style.opacity = String(g[i]); k.style.visibility = g[i] < 0.02 ? "hidden" : "visible"; if (i === 3) k.style.filter = `blur(${((1 - g[3]) * 14).toFixed(1)}px)`; });
      const mt = 1200 - 900 * yol;
      uzak.textContent = mt <= 301 ? m.burada : mt >= 1000 ? `${(mt / 1000).toFixed(1).replace(".", m.ondalik)} km` : `${Math.round(mt / 10) * 10} m`;
    };
    function don(zaman: number) {
      kare = 0;
      const dt = son ? zaman - son : 16; son = zaman;
      if (simdi < 0) simdi = hedef;
      const fark = hedef - simdi;
      simdi = Math.abs(fark) < 0.0002 ? hedef : simdi + fark * (1 - Math.exp(-Math.min(dt, 50) / 110));
      yaz(simdi);
      if (simdi !== hedef) kare = requestAnimationFrame(don); else son = 0;
    }
    const iste = () => {
      olc();
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight) sokak.basla();
      document.documentElement.toggleAttribute("data-hereby-gece", r.bottom > 70);
      if (r.bottom > 0 && !kare) kare = requestAnimationFrame(don);
    };
    const yeni = () => { boyut(); simdi = -1; iste(); };
    boyut(); iste();
    addEventListener("scroll", iste, { passive: true }); addEventListener("resize", yeni);
    return () => { sokak.dur(); removeEventListener("scroll", iste); removeEventListener("resize", yeni); cancelAnimationFrame(kare); document.documentElement.removeAttribute("data-hereby-gece"); };
  }, [m]);

  return (
    <section ref={kok} className="hy">
      <div className="hy-ekran">
        <canvas ref={tuval} className="hy-tuval" aria-hidden />
        <div className="hy-golge" aria-hidden />
        <div className="hy-kat hy-bas" data-kat>
          <Baslik>{m.baslik[0]} {m.baslik[1]} {m.baslik[2]}</Baslik>
          <p>{m.alt}</p>
          {rozetler}
          {!ikinci && <small>{m.not}</small>}
        </div>
        <p className="hy-kat hy-adim" data-kat>{m.adimlar[0]}</p>
        <p className="hy-kat hy-adim" data-kat>{m.adimlar[1]}</p>
        <figure className="hy-kat hy-satir" data-kat>
          <blockquote lang="tr">{m.satir}</blockquote>
          <figcaption>{m.kaynak}</figcaption>
          <div className="hy-indir">{children}</div>
        </figure>
        <p className="hy-ad">hereby<b>.</b></p>
        <small className="hy-yz">{m.yz}</small>
        <p className="hy-uzak" aria-hidden><i /><span data-uzak>1{m.ondalik}2 km</span></p>
      </div>
      <style>{`
        .hy { --hy-k:max(1.25rem,calc((100vw - 1100px)/2)); position:relative; height:520vh; background:#0b1a2e; color:#eaf2f9; }
        .hy-ekran { position:sticky; top:0; height:100vh; height:100lvh; overflow:hidden; background:#0b1a2e url(/hereby/sokak-1/g/0.webp) 50.5% 50%/cover; }
        .hy-tuval { position:absolute; inset:0; width:100%; height:100%; display:block; }
        .hy-golge { position:absolute; inset:0; pointer-events:none; background:linear-gradient(0deg,rgba(5,13,24,.84) 0%,rgba(5,13,24,.50) 32%,rgba(5,13,24,.12) 62%,rgba(5,13,24,.30) 100%); }
        .hy-kat { position:absolute; margin:0; left:var(--hy-k); right:var(--hy-k); bottom:clamp(6.5rem,15vh,8.5rem); }
        .hy-kat + .hy-kat { opacity:0; visibility:hidden; }
        .hy :is(h1,h2), .hy-adim, .hy blockquote { font-family:var(--font-manset),Georgia,serif; font-weight:400; text-wrap:balance; color:#fff; }
        .hy :is(h1,h2) { font-size:clamp(2.9rem,7.4vw,6rem); line-height:1; letter-spacing:-.02em; max-width:11ch; margin:0 0 1.3rem; }
        .hy-bas p { font-size:clamp(1rem,1.5vw,1.2rem); line-height:1.6; max-width:34rem; margin:0 0 1.7rem; color:#d3e2f0; }
        .hy-bas small { display:block; margin-top:1rem; font-size:.88rem; color:#b4c9dd; }
        .hy-adim { font-size:clamp(1.9rem,4.2vw,3.5rem); line-height:1.14; letter-spacing:-.012em; max-width:20ch; }
        .hy-satir { top:0; bottom:0; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:21vh 0 0; justify-content:flex-start; }
        .hy-indir { position:absolute; left:0; right:0; bottom:clamp(6rem,12.5vh,7.5rem); }
        .hy blockquote { margin:0; font-size:clamp(1.9rem,4.4vw,3.9rem); line-height:1.16; letter-spacing:-.012em; max-width:19ch; text-shadow:0 2px 30px rgba(4,12,22,.55); }
        .hy figcaption { margin:1.1rem 0 0; font-size:1rem; color:#d3e2f0; }
        .hy-bas > div { justify-content:flex-start !important; margin-inline:0 !important; }
        .hy-ad { position:absolute; margin:0; left:var(--hy-k); bottom:clamp(2rem,4.7vh,3rem); font-family:var(--font-manset),Georgia,serif; font-size:1.7rem; line-height:1; color:#fff; }
        .hy-yz { position:absolute; left:var(--hy-k); bottom:.75rem; font-size:.75rem; line-height:1; color:#b4c9dd; }
        .hy-ad b { color:#e5382c; font-weight:400; }
        .hy-uzak { position:absolute; margin:0; right:var(--hy-k); bottom:clamp(2.2rem,5vh,3.2rem); display:flex; align-items:center; gap:.65rem; font-family:var(--font-etiket),system-ui,sans-serif; font-weight:600; font-size:1.05rem; font-variant-numeric:tabular-nums; }
        .hy-uzak i { width:.62rem; height:.62rem; border-radius:50%; background:#e5382c; }
        .hy a:focus-visible { outline:2px solid #3fb8c0; outline-offset:4px; border-radius:12px; }
        @media (max-aspect-ratio:62/100) { .hy-ekran { background-image:url(/hereby/sokak-1/d/0.webp); background-position:50% 50%; } }
        @media (max-width:640px) { .hy { height:440vh } .hy-kat { bottom:6.5rem } .hy-satir { bottom:0; padding-top:21vh } .hy-indir { bottom:5.6rem } }
        /* yürüyüşsüz hâl */
        .hy[data-duz="1"] { height:auto; }
        .hy[data-duz="1"] .hy-ekran { position:relative; height:auto; min-height:100vh; padding:7rem clamp(1.25rem,5vw,4.5rem) 4rem; display:grid; gap:4rem; }
        .hy[data-duz="1"] .hy-golge { background:rgba(5,13,24,.58); }
        .hy[data-duz="1"] .hy-kat { position:relative; inset:auto; opacity:1; visibility:visible; padding:0; }
        .hy[data-duz="1"] .hy-indir { position:static; margin-top:2rem; }
        .hy[data-duz="1"] :is(.hy-uzak,.hy-ad) { display:none; }
        /* üst çubuk sahnenin üstünde durur; Android şeridi sahnede (düğmeler zaten ekranda) çıkmaz */
        body:has(.hy) .gz-bas.gz-bas { position:absolute; top:0; left:0; right:0; margin-inline:auto; z-index:5; border-bottom-color:rgba(234,242,249,.16) !important; }
        body:has(.hy) .gz-bas.gz-bas :is(a,button,span) { color:#eaf2f9 !important; }
        html[data-hereby-gece] main > [role="region"][aria-label^="hereby"] { display:none !important; }
      `}</style>
    </section>
  );
}
