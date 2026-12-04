/* Uygulama sayfaları için mağaza düğmeleri: App Store + Google Play.
   Resmî rozet görselleri yerine sitenin kendi dilinde, rozet biçiminde iki düğme
   (Apple/Google logosu kullanılmaz). yeni-dil.css'in düğmeleri çizgiye çeviren
   kuralı .hb-dugme'ye uygulanır; bunlar ayrı sınıf (.mz-rozet) olduğu için etkilenmez. */

type Rozet = { href: string; ust: string; ad: string };

export function MagazaRozetleri({ rozetler, ortala = true }: { rozetler: Rozet[]; ortala?: boolean }) {
  return (
    <div className="mz-rozetler" style={{ justifyContent: ortala ? "center" : "flex-start" }}>
      <style>{`
        .mz-rozetler { display:flex; flex-wrap:wrap; gap:.8rem; position:relative }
        .mz-rozet { display:inline-flex; flex-direction:column; justify-content:center; min-width:150px; height:56px;
          padding:0 1.1rem; border-radius:14px; background:var(--ink); color:var(--bg) !important; text-decoration:none !important;
          text-align:left; line-height:1.05; transition:transform .2s ease, opacity .2s ease }
        .mz-rozet:hover { transform:translateY(-2px); opacity:.92; text-decoration:none !important; color:var(--bg) !important }
        .mz-rozet small { font:500 .68rem/1 var(--font-grotesk, system-ui); letter-spacing:.02em; opacity:.75 }
        .mz-rozet b { font:600 1.28rem/1.1 var(--font-grotesk, system-ui); letter-spacing:-.01em; margin-top:.22rem }
      `}</style>
      {rozetler.map((r) => (
        <a key={r.ad} href={r.href} className="mz-rozet" target="_blank" rel="noopener noreferrer">
          <small>{r.ust}</small>
          <b>{r.ad}</b>
        </a>
      ))}
    </div>
  );
}
