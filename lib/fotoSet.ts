/* Telefona uygun fotoğraf boyları (scripts/foto-boylari.py üretir): 828, 1200 ve özgün genişlik, webp.
   Özgün .jpg src olarak kalır; paylaşım kartları onu kullanır. Yeni fotoğraf eklenince betik yeniden çalıştırılır. */
export function fotoSet(src: string, w: number): string {
  const kok = src.replace(/\.jpg$/, "");
  return [...new Set([828, 1200, w].filter((g) => g <= w))].map((g) => `${kok}-${g}.webp ${g}w`).join(", ");
}
const HAZIR = /^\/(goruntu\/\d+|hereby\/istanbul\/[a-z-]+|hereby\/paris\/notre-dame|hereby\/dublin\/sandycove|hereby\/lisboa\/solar-dos-sabugosas)\.jpg$/;
/** Boyları hazır fotoğraflarda srcSet, ötekilerde undefined (Casa de Carriego'nun fotoğrafları olduğu gibi kalır). */
export const fotoSetVarsa = (src: string, w: number) => (HAZIR.test(src) ? fotoSet(src, w) : undefined);
