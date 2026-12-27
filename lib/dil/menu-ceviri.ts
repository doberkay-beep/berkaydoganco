/* Menünün Türkçe ve İngilizce dışındaki dilleri (16 Ara 2026, 50 dil altyapısının ilk adımı).
   Anahtar menünün İngilizce etiketi; eksik çeviri İngilizce kalır. Bağlantılar şimdilik İngilizce sayfalara gider
   (o dilde sayfa yoksa). Yeni dil → buraya bir blok + DIL_ADLARI. Edebi metin yok, yalnız arayüz kelimeleri. */

import { tanitimBul } from "./tanitim";

/** Dil adları (kendi dilinde): tanıtım sayfası olan her dil + tr/en. */
export function dilAdi(lang: string): string {
  if (lang === "tr") return "Türkçe";
  if (lang === "en") return "English";
  return tanitimBul(lang)?.ad ?? lang;
}

export const MENU_CEVIRI: Record<string, Record<string, string>> = {
  fr: {
    "Start here": "Commencer ici", Books: "Livres", Writing: "Écrits", "Studio (by.)": "Atelier (by.)", About: "À propos",
    Press: "Presse", "On Stage": "Sur scène", Contact: "Contact",
    "Reading archive": "Archives de lecture", "Night Notes": "Notes de nuit", Lexicon: "Lexique", "Ember Calendar": "Calendrier des braises",
    Image: "Image", "Tasfiye: the film": "Tasfiye : le film", "Watch & Listen": "Regarder et écouter", Posters: "Affiches", "Image and Line": "Image et vers",
    Apps: "Applications", "Departure chain": "Chaîne des départs", "Galata to Taksim": "De Galata à Taksim", Artists: "Artistes", "Work together": "Travailler ensemble",
    Menu: "Menu", Close: "Fermer", "Close menu": "Fermer le menu", "Site menu": "Menu du site", "Main menu": "Menu principal",
  },
  es: {
    "Start here": "Empezar aquí", Books: "Libros", Writing: "Escritos", "Studio (by.)": "Taller (by.)", About: "Sobre mí",
    Press: "Prensa", "On Stage": "En escena", Contact: "Contacto",
    "Reading archive": "Archivo de lectura", "Night Notes": "Notas nocturnas", Lexicon: "Léxico", "Ember Calendar": "Calendario de brasas",
    Image: "Imagen", "Tasfiye: the film": "Tasfiye: la película", "Watch & Listen": "Ver y escuchar", Posters: "Carteles", "Image and Line": "Imagen y verso",
    Apps: "Aplicaciones", "Departure chain": "Cadena de partidas", "Galata to Taksim": "De Gálata a Taksim", Artists: "Artistas", "Work together": "Trabajar juntos",
    Menu: "Menú", Close: "Cerrar", "Close menu": "Cerrar el menú", "Site menu": "Menú del sitio", "Main menu": "Menú principal",
  },
  pt: {
    "Start here": "Começar aqui", Books: "Livros", Writing: "Escritos", "Studio (by.)": "Ateliê (by.)", About: "Sobre mim",
    Press: "Imprensa", "On Stage": "Em palco", Contact: "Contacto",
    "Reading archive": "Arquivo de leitura", "Night Notes": "Notas da noite", Lexicon: "Léxico", "Ember Calendar": "Calendário das brasas",
    Image: "Imagem", "Tasfiye: the film": "Tasfiye: o filme", "Watch & Listen": "Ver e ouvir", Posters: "Cartazes", "Image and Line": "Imagem e verso",
    Apps: "Aplicações", "Departure chain": "Cadeia de partidas", "Galata to Taksim": "De Gálata a Taksim", Artists: "Artistas", "Work together": "Trabalhar juntos",
    Menu: "Menu", Close: "Fechar", "Close menu": "Fechar o menu", "Site menu": "Menu do site", "Main menu": "Menu principal",
  },
};

/** Arayüz kelimesi: Türkçe ve İngilizce kendi metnini verir; öteki diller İngilizce anahtardan çevrilir. */
export function cevir(lang: string, en: string): string {
  return MENU_CEVIRI[lang]?.[en] ?? tanitimBul(lang)?.arayuz?.[en] ?? en;
}

/** Tek dilli sayfaların (müze şehir sayfaları, /fr/) Türkçe ve İngilizce karşılıkları. */
const KARSILIK: [onEk: string, tr: string, en: string][] = [
  ["/hereby/muze/manifesto", "/hereby/muze/manifesto/", "/en/hereby/museum/"],
  ["/hereby/lisboa", "/hereby/muze/", "/en/hereby/museum/"],
  ["/hereby/paris", "/hereby/muze/", "/en/hereby/museum/"],
  ["/hereby/buenos-aires", "/hereby/muze/", "/en/hereby/museum/"],
  ["/hereby/dublin", "/hereby/muze/", "/en/hereby/museum/"],
  ["/fr/hereby/musee", "/hereby/muze/", "/en/hereby/museum/"],
];
export function karsilik(yol: string): { tr: string; en: string } {
  const k = KARSILIK.find(([o]) => yol.startsWith(o));
  return k ? { tr: k[1], en: k[2] } : { tr: "/", en: "/en/" };
}

/** Marka bağlantısı (sol üstteki ad): kendi tanıtım sayfası olan dilde o sayfa, yoksa İngilizce. */
export function anaSayfa(lang: string): string {
  const t = tanitimBul(lang);
  return lang === "tr" ? "/" : t ? `/${t.dil}/` : "/en/";
}
