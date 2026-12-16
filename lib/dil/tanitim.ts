/* Dil başına tanıtım sayfası (/pt/, /es/, /fr/) — 16 Ara 2026, 50 dil altyapısının ikinci adımı.
   Kaynak: onaylı İngilizce metinler (lib/basinKiti BIO_ORTA_EN, lib/en EN_BOOKS, /en/ uygulama metinleri).
   Çeviri yapay zekâ ile; sayfada o dilde etiketli. KURAL: dize/söz ÇEVRİLMEZ — kitaptan satır Türkçe aslıyla (lang="tr").
   Kitap adları Türkçe kalır. Yeni dil = DILLER'e bir blok + app/<dil>/page.tsx. */

export type Tanitim = {
  dil: string;
  ogLocale: string;
  baslik: string;          // <title>
  aciklama: string;        // meta description
  rol: string;
  kisa: string;
  yzNotu: string;
  bolum: { sobre: string; livros: string; filme: string; atelie: string; museu: string; contacto: string };
  idler: { sobre: string; livros: string; atelie: string; museu: string; contacto: string };
  bio: string[];
  kitaplar: { slug: "tasfiye" | "murekkep-ve-koz"; gloss: string; tur: string; tarih: string; sayfa: string; blurb: string[] }[];
  aslinda: string;         // "Türkçe aslı" notu
  yayinevi: string;
  film: string;
  filmBag: string;
  uygulamalar: { ad: string; metin: string; href: string }[];
  muze: string;
  muzeSehir: { ad: string; href: string };
  muzeHepsi: string;
  iletisim: string;
  dahaFazla: string;       // "Mais em inglês"
};

const MUZE_EN = "/en/hereby/museum/";

export const DILLER: Record<"pt" | "es" | "fr", Tanitim> = {
  pt: {
    dil: "pt",
    ogLocale: "pt_PT",
    baslik: "Berkay Doğan — poeta e escritor turco",
    aciklama: "Berkay Doğan é um poeta e escritor de Istambul que escreve em turco: autor de Mürekkep ve Köz (poesia, 2025) e Tasfiye (ensaio, 2026); cria as aplicações hereby., nowby. e frameby.",
    rol: "Poeta e escritor · Istambul",
    kisa: "Escreve em turco. Autor de dois livros, de uma curta-metragem e de três aplicações que levam a literatura para os lugares.",
    yzNotu: "Esta página foi traduzida do inglês com inteligência artificial. Os versos ficam sempre no original turco.",
    bolum: { sobre: "Sobre mim", livros: "Livros", filme: "Filme", atelie: "Ateliê (by.)", museu: "Museu de Literatura ao Ar Livre", contacto: "Contacto" },
    idler: { sobre: "sobre", livros: "livros", atelie: "atelie", museu: "museu", contacto: "contacto" },
    bio: [
      "Berkay Doğan é um poeta e escritor de Istambul que escreve em turco. Começou a escrever em 2017, aos dezassete anos; depois de oito anos em silêncio, lançou no espaço de um ano dois livros, uma curta-metragem e três aplicações.",
      "O seu primeiro livro de poesia, Mürekkep ve Köz (literalmente «Tinta e Brasa»; İskenderiye Yayınları, dezembro de 2025), tem uma avaliação de 10/10 dos leitores na plataforma turca de leitura 1000Kitap. O segundo, Tasfiye (em turco, «purga» ou «depuração»; ensaio, agosto de 2026), coloca o próprio escritor no banco dos réus de um tribunal montado num palco; a curta-metragem TASFİYE: Film (8 min, texto do livro, narrado pelo autor) estreou no YouTube em setembro de 2026.",
      "Prolonga a sua obra literária nas experiências digitais que cria: hereby., uma aplicação de frases deixadas num lugar e que só pode ler quem lá chega; nowby. (nowby.co), que mostra as canções que estão a tocar agora nas rádios; e frameby., uma galeria ambiente de fotografias de Istambul com uma rádio a tocar por trás.",
    ],
    kitaplar: [
      { slug: "murekkep-ve-koz", gloss: "Literalmente «Tinta e Brasa» — subtítulo: O Ajuste de Contas de um Poeta", tur: "Poesia", tarih: "dezembro de 2025", sayfa: "183 páginas", blurb: ["O livro de estreia de Berkay Doğan reúne mais de 200 poemas escritos a partir de uma solidão sufocante, do caos de um país e de uma crise existencial.", "Tem uma avaliação de 10/10 dos leitores na plataforma turca 1000Kitap."] },
      { slug: "tasfiye", gloss: "Em turco, «purga» ou «depuração» — subtítulo: O Ajuste de Contas de um Escritor", tur: "Ensaio", tarih: "25 de agosto de 2026", sayfa: "151 páginas", blurb: ["Sobe o pano sobre um tribunal, e no banco dos réus está o próprio escritor. Não uma acusação, mas um ajuste de contas: dos escombros do mundo moderno, um confronto que chega até quem carrega a sua própria guilhotina.", "O subtítulo responde ao do primeiro livro: depois de O Ajuste de Contas de um Poeta, O Ajuste de Contas de um Escritor."] },
    ],
    aslinda: "No original turco",
    yayinevi: "Publicados em turco pela İskenderiye Yayınları (Istambul).",
    film: "TASFİYE: Film — curta-metragem de 8 minutos, com texto do livro e narrada em turco pelo autor (YouTube, setembro de 2026).",
    filmBag: "Ver no YouTube",
    uygulamalar: [
      { ad: "hereby.", metin: "Deixe um pensamento num lugar. A frase que tem na cabeça fica no sítio por onde passa; só quem lá chegar a poderá ler. Sem gostos, sem seguidores. Grátis na App Store e no Google Play.", href: "/en/hereby/" },
      { ad: "nowby.", metin: "Mostra, num só ecrã, as canções que estão a tocar agora em rádios que autorizaram a partilha das suas emissões. No iPhone, iPad, Mac, Apple TV, Apple Watch e Windows.", href: "https://nowby.co" },
      { ad: "frameby.", metin: "O enquadramento de uma cidade, a rádio desse momento: lugares reais de Istambul, horas reais, com uma rádio a tocar ao vivo por trás. No iPhone e iPad.", href: "/en/frameby/" },
    ],
    muze: "Com a hereby., textos em domínio público esperam nos lugares a que pertencem, e só se abrem a quem lá chega. O museu abre a 21 de dezembro de 2026, com salas em Istambul, Lisboa, Paris, Dublin e Buenos Aires.",
    muzeSehir: { ad: "A sala de Lisboa: Eça de Queiroz", href: "/hereby/lisboa/" },
    muzeHepsi: "O museu inteiro (em inglês)",
    iletisim: "Para imprensa, instituições e leitores:",
    dahaFazla: "Mais em inglês",
  },
  es: {
    dil: "es",
    ogLocale: "es_ES",
    baslik: "Berkay Doğan — poeta y escritor turco",
    aciklama: "Berkay Doğan es un poeta y escritor de Estambul que escribe en turco: autor de Mürekkep ve Köz (poesía, 2025) y Tasfiye (ensayo, 2026); crea las aplicaciones hereby., nowby. y frameby.",
    rol: "Poeta y escritor · Estambul",
    kisa: "Escribe en turco. Autor de dos libros, un cortometraje y tres aplicaciones que llevan la literatura a los lugares.",
    yzNotu: "Esta página fue traducida del inglés con inteligencia artificial. Los versos se mantienen siempre en el original turco.",
    bolum: { sobre: "Sobre mí", livros: "Libros", filme: "Película", atelie: "Taller (by.)", museu: "Museo de Literatura al Aire Libre", contacto: "Contacto" },
    idler: { sobre: "sobre-mi", livros: "libros", atelie: "taller", museu: "museo", contacto: "contacto" },
    bio: [
      "Berkay Doğan es un poeta y escritor de Estambul que escribe en turco. Empezó a escribir en 2017, a los diecisiete años; después de ocho años de silencio, publicó en un solo año dos libros, un cortometraje y tres aplicaciones.",
      "Su primer libro de poesía, Mürekkep ve Köz (literalmente «Tinta y Brasa»; İskenderiye Yayınları, diciembre de 2025), tiene una valoración de 10/10 de los lectores en la plataforma turca de lectura 1000Kitap. El segundo, Tasfiye (en turco, «purga» o «depuración»; ensayo, agosto de 2026), sienta al propio escritor en el banquillo de un tribunal montado sobre un escenario; el cortometraje TASFİYE: Film (8 min, texto del libro, narrado por el autor) se estrenó en YouTube en septiembre de 2026.",
      "Extiende su obra literaria en las experiencias digitales que crea: hereby., una aplicación de frases dejadas en un lugar que solo puede leer quien llega hasta allí; nowby. (nowby.co), que muestra las canciones que suenan ahora en las radios; y frameby., una galería ambiental de fotografías de Estambul con una radio sonando de fondo.",
    ],
    kitaplar: [
      { slug: "murekkep-ve-koz", gloss: "Literalmente «Tinta y Brasa» — subtítulo: El Ajuste de Cuentas de un Poeta", tur: "Poesía", tarih: "diciembre de 2025", sayfa: "183 páginas", blurb: ["El libro debut de Berkay Doğan reúne más de 200 poemas escritos desde una soledad asfixiante, el caos de un país y una crisis existencial.", "Tiene una valoración de 10/10 de los lectores en la plataforma turca 1000Kitap."] },
      { slug: "tasfiye", gloss: "En turco, «purga» o «depuración» — subtítulo: El Ajuste de Cuentas de un Escritor", tur: "Ensayo", tarih: "25 de agosto de 2026", sayfa: "151 páginas", blurb: ["Se levanta el telón sobre un tribunal, y en el banquillo está el propio escritor. No una acusación, sino un ajuste de cuentas: desde los escombros del mundo moderno, una confrontación que llega hasta quien carga con su propia guillotina.", "El subtítulo responde al del primer libro: después de El Ajuste de Cuentas de un Poeta, El Ajuste de Cuentas de un Escritor."] },
    ],
    aslinda: "En el original turco",
    yayinevi: "Publicados en turco por İskenderiye Yayınları (Estambul).",
    film: "TASFİYE: Film — cortometraje de 8 minutos, con texto del libro y narrado en turco por el autor (YouTube, septiembre de 2026).",
    filmBag: "Ver en YouTube",
    uygulamalar: [
      { ad: "hereby.", metin: "Deja un pensamiento en un lugar. La frase que tienes en mente queda en el sitio por donde pasas; solo quien llegue hasta allí podrá leerla. Sin likes, sin seguidores. Gratis en App Store y Google Play.", href: "/en/hereby/" },
      { ad: "nowby.", metin: "Muestra, en una sola pantalla, las canciones que suenan ahora en radios que autorizaron compartir sus emisiones. En iPhone, iPad, Mac, Apple TV, Apple Watch y Windows.", href: "https://nowby.co" },
      { ad: "frameby.", metin: "El encuadre de una ciudad, la radio de ese momento: lugares reales de Estambul, horas reales, con una radio sonando en vivo de fondo. En iPhone y iPad.", href: "/en/frameby/" },
    ],
    muze: "Con hereby., textos de dominio público esperan en los lugares a los que pertenecen y solo se abren para quien llega hasta allí. El museo abre el 21 de diciembre de 2026, con salas en Estambul, Buenos Aires, París, Dublín y Lisboa.",
    muzeSehir: { ad: "La sala de Buenos Aires: Carriego y Storni", href: "/hereby/buenos-aires/" },
    muzeHepsi: "Todo el museo (en inglés)",
    iletisim: "Para prensa, instituciones y lectores:",
    dahaFazla: "Más en inglés",
  },
  fr: {
    dil: "fr",
    ogLocale: "fr_FR",
    baslik: "Berkay Doğan — poète et écrivain turc",
    aciklama: "Berkay Doğan est un poète et écrivain d’Istanbul qui écrit en turc : auteur de Mürekkep ve Köz (poésie, 2025) et de Tasfiye (essai, 2026) ; il crée les applications hereby., nowby. et frameby.",
    rol: "Poète et écrivain · Istanbul",
    kisa: "Il écrit en turc. Auteur de deux livres, d’un court métrage et de trois applications qui portent la littérature dans les lieux.",
    yzNotu: "Cette page a été traduite de l’anglais avec l’intelligence artificielle. Les vers restent toujours dans l’original turc.",
    bolum: { sobre: "À propos", livros: "Livres", filme: "Film", atelie: "Atelier (by.)", museu: "Musée de littérature en plein air", contacto: "Contact" },
    idler: { sobre: "a-propos", livros: "livres", atelie: "atelier", museu: "musee", contacto: "contact" },
    bio: [
      "Berkay Doğan est un poète et écrivain d’Istanbul qui écrit en turc. Il a commencé à écrire en 2017, à dix-sept ans ; après huit années de silence, il a publié en une seule année deux livres, un court métrage et trois applications.",
      "Son premier recueil, Mürekkep ve Köz (littéralement « Encre et Braise » ; İskenderiye Yayınları, décembre 2025), obtient la note de 10/10 auprès des lecteurs de la plateforme de lecture turque 1000Kitap. Le second, Tasfiye (en turc, « purge » ou « épuration » ; essai, août 2026), place l’écrivain lui-même au banc des accusés d’un tribunal dressé sur une scène ; le court métrage TASFİYE: Film (8 min, texte du livre, dit par l’auteur) est sorti sur YouTube en septembre 2026.",
      "Il prolonge son œuvre littéraire dans les expériences numériques qu’il crée : hereby., une application de phrases laissées dans un lieu, que seule peut lire la personne qui s’y rend ; nowby. (nowby.co), qui montre les chansons diffusées en ce moment sur les radios ; et frameby., une galerie d’ambiance de photographies d’Istanbul avec une radio en fond.",
    ],
    kitaplar: [
      { slug: "murekkep-ve-koz", gloss: "Littéralement « Encre et Braise » — sous-titre : Les Comptes d’un poète", tur: "Poésie", tarih: "décembre 2025", sayfa: "183 pages", blurb: ["Le premier livre de Berkay Doğan réunit plus de 200 poèmes écrits depuis une solitude étouffante, le chaos d’un pays et une crise existentielle.", "Il obtient la note de 10/10 auprès des lecteurs de la plateforme turque 1000Kitap."] },
      { slug: "tasfiye", gloss: "En turc, « purge » ou « épuration » — sous-titre : Les Comptes d’un écrivain", tur: "Essai", tarih: "25 août 2026", sayfa: "151 pages", blurb: ["Le rideau se lève sur un tribunal, et au banc des accusés se tient l’écrivain lui-même. Non pas une accusation, mais une reddition de comptes : depuis les décombres du monde moderne, une confrontation qui atteint celui qui porte sa propre guillotine.", "Son sous-titre répond à celui du premier livre : après Les Comptes d’un poète, Les Comptes d’un écrivain."] },
    ],
    aslinda: "Dans l’original turc",
    yayinevi: "Publiés en turc par İskenderiye Yayınları (Istanbul).",
    film: "TASFİYE: Film — court métrage de 8 minutes, texte du livre, dit en turc par l’auteur (YouTube, septembre 2026).",
    filmBag: "Voir sur YouTube",
    uygulamalar: [
      { ad: "hereby.", metin: "Laissez une pensée dans un lieu. La phrase que vous avez en tête reste là où vous passez ; seule la personne qui s’y rend pourra la lire. Pas de likes, pas d’abonnés. Gratuite sur l’App Store et Google Play.", href: "/en/hereby/" },
      { ad: "nowby.", metin: "Montre, sur un seul écran, les chansons diffusées en ce moment par des radios qui ont autorisé le partage de leurs émissions. Sur iPhone, iPad, Mac, Apple TV, Apple Watch et Windows.", href: "https://nowby.co" },
      { ad: "frameby.", metin: "Le cadre d’une ville, la radio de ce moment : des lieux réels d’Istanbul, des heures réelles, avec une radio en direct en fond. Sur iPhone et iPad.", href: "/en/frameby/" },
    ],
    muze: "Avec hereby., des textes du domaine public attendent dans les lieux auxquels ils appartiennent et ne s’ouvrent qu’à la personne qui s’y rend. Le musée ouvre le 21 décembre 2026, avec des salles à Istanbul, Paris, Dublin, Buenos Aires et Lisbonne.",
    muzeSehir: { ad: "La salle de Paris : Victor Hugo", href: "/hereby/paris/" },
    muzeHepsi: "Tout le musée",
    iletisim: "Pour la presse, les institutions et les lecteurs :",
    dahaFazla: "Plus en anglais",
  },
};

export const MUZE_HEPSI: Record<string, string> = { pt: MUZE_EN, es: MUZE_EN, fr: "/fr/hereby/musee/" };
