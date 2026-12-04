import { MagazaRozetleri, type Magaza } from "@/components/MagazaRozetleri";
import { CihazaGore } from "@/components/CihazaGore";

/* berkaydogan.co/<uygulama>/indir: tek bağlantı. vercel.json cihaza göre mağazaya yönlendirir;
   bu sayfa yedek (bilgisayar vb.): uygulamanın adı ve mağaza düğmeleri. */
export function IndirSayfa({ ad, platformlar, rozetler, yonlendir, not }: {
  ad: string; platformlar: string;
  rozetler: { magaza: Magaza; href: string }[];
  yonlendir: { ios?: string; mac?: string; android?: string; windows?: string };
  not?: string;
}) {
  return (
    <main style={{ minHeight: "70vh", display: "grid", placeItems: "center", textAlign: "center", padding: "120px 1.25rem 4rem" }}>
      <CihazaGore {...yonlendir} />
      <div>
        <p style={{ fontFamily: "var(--font-display, serif)", fontSize: "clamp(2.4rem, 8vw, 3.6rem)", margin: "0 0 .6rem" }}>
          {ad}<span style={{ color: "var(--accent)" }}>.</span>
        </p>
        <p style={{ color: "var(--muted)", margin: "0 0 2rem" }}>{platformlar}</p>
        <MagazaRozetleri rozetler={rozetler} />
        {not && <p style={{ color: "var(--muted)", margin: "1.6rem 0 0", fontSize: ".9rem" }}>{not}</p>}
      </div>
    </main>
  );
}
