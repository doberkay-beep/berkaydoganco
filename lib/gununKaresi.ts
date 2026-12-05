export type GunKaresi = { no: string; w: number; h: number; s: string; kaynak: string; git?: string };

/* Günün karesi İstanbul saatine göre: sunucu da tarayıcı da aynı kareyi seçer, açılışta göz kırpma olmaz.
   Tarayıcı yalnız sayfa önbellekte bayatladıysa (gün döndüyse) kareyi değiştirir. */
export function gununKaresi(kareler: GunKaresi[], ozel: Record<string, GunKaresi> = {}, simdi = new Date()): GunKaresi {
  const [y, a, g] = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" })
    .format(simdi).split("-").map(Number);
  const gun = Math.round((Date.UTC(y, a - 1, g) - Date.UTC(y, 0, 0)) / 86400000);
  const aaGg = `${String(a).padStart(2, "0")}-${String(g).padStart(2, "0")}`;
  return ozel[aaGg] ?? kareler[gun % kareler.length];
}

