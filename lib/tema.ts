/* Tema betiği sunucu bileşeninden (layout) okunabilsin diye "use client" dışında. */
/** layout.tsx <head> içinde: kayıtlı seçim > sistem tercihi > aydınlık. */
/** Yön B, "Gece ekranı" (4 Ara 2026): yazar gündüz, atölye gece.
    by. ve uygulama sayfaları her temada koyu; edebiyat sayfaları okurun seçtiği temada. */
export const GECE_YOLU = "^/((en|fr)/)?(by|hereby|nowby|frameby|writtenby|studio)(/|$)";
export function geceMi(yol: string): boolean { return new RegExp(GECE_YOLU).test(yol); }

/** layout.tsx <head> içinde: gece sayfası > kayıtlı seçim > sistem tercihi > aydınlık. */
export const TEMA_BETIGI =
  '(function(){try{var t=localStorage.getItem("bd-tema");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";if(new RegExp("' + GECE_YOLU + '").test(location.pathname))t="dark";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()';

/** İstemci geçişinde: gece sayfasına girerken koyu, çıkarken okurun kendi teması. */
export function temaUygula(yol: string) {
  let t: string | null = null;
  try { t = localStorage.getItem("bd-tema"); } catch { /* yoksay */ }
  if (t !== "light" && t !== "dark") t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  if (geceMi(yol)) t = "dark";
  document.documentElement.setAttribute("data-theme", t);
}
