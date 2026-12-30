import Image from "next/image";
import Link from "next/link";
import { HEREBY_APP_STORE, HEREBY_PLAY } from "@/lib/site";
import { fotoSetVarsa } from "@/lib/fotoSet";

/* Açık Hava Edebiyat Müzesi · ortak kurumların şehir sayfaları, her biri kendi dilinde ve kendi saatinde (14 Ara 2026, Berkay'ın isteği):
   Buenos Aires (İspanyolca, mavi saat) · Paris (Fransızca, gün batımı) · Dublin (İngilizce, sabah) · Lisboa (Portekizce, ikindi ışığı; 15 Ara, Fundação Eça de Queiroz onayı, iz 21 Ara açılır) · İstanbul (Türkçe, akşamüstü; 30 Ara).
   Kurum tarihleri hafızadaki kayıtlardan: Casa de Carriego 24 Kas evet / 25 Kas izler açıldı; Maison de Victor Hugo 8 Ara evet,
   iz 21 Ara 16:56 Paris gün batımında açılır; James Joyce Tower 9 Ara evet, iz 10 Ara'dan beri açık. Kişi adı yazılmaz, yalnız kurum.
   Müze ilkesi: sözler sayfada yazmaz; yalnız oraya gidene açılır. Görseller gerçek fotoğraf (24 Ara 2026'dan beri yapay zekâ videosu yok). Koordinatlar canlı izlerle aynı. */

type Foto = { src: string; w: number; h: number; alt: string; not: string; odak?: string; kaynak?: { ad: string; href: string; lisans: string; lisansHref: string; ek: string } };

type Sehir = {
  dil: "tr" | "es" | "fr" | "en" | "pt";
  ad: string;
  video?: string;
  kapak?: string;
  foto?: Foto;
  casa?: { baslik: string; cift: Foto[]; genis?: Foto; gece?: { baslik: string; metin: string; kaynak: string; href: string; foto?: Foto & { emek: string } }; diger: Foto[]; kunye: string };
  tema: { zemin: string; yazi: string; soluk: string; cizgi: string; vurgu: string; golge: string };
  ust: string;
  giris1: string;
  giris2: string;
  ortak?: string;
  yzEtiket: string;
  eserBaslik: string;
  /* kimlik: sayfa içi bağlantı adresi. devam: bu durağın ardından merak edilecek öteki durak (30 Ara 2026). */
  eserler: { yer: string; yazar: string; eser: string; not: string; lat: number; lon: number; kimlik?: string; devam?: { metin: string; ad: string; hedef: string } }[];
  // hereby'de açık olan yürüyüş; ad, metin, durak ve koordinatlar canlı kayıtla aynı (30 Ara 2026).
  eserSonda?: boolean;
  yuruyusler?: { etiket: string; ad: string; metin: string; foto?: Foto; duraklar: Sehir["eserler"] }[];
  sair?: { baslik: string; metin: string; liste: { ad: string; sure: string; metin: string; duraklar: string }[]; kitap: { href: string; ad: string } };
  kilit: string;
  harita: string;
  ortakBaslik: string;
  ortakMetin: string;
  ziyaretBaslik: string;
  ziyaret: string[];
  muzeBaslik: string;
  muzeMetin: string;
  magaza: string;
  play: string;
  butun: { href: string; ad: string };
  alt1: string;
  alt2: string;
  atolye: string;
};

export const SEHIRLER: Record<"istanbul" | "buenos-aires" | "paris" | "dublin" | "lisboa", Sehir> = {
  istanbul: {
    dil: "tr",
    ad: "İstanbul",
    // 30 Ara 2026: duraklar, süreler ve koordinatlar hereby'deki canlı üç yürüyüşle (9, 8, 7) aynı. Notlarda şiirden alıntı YOK (müze ilkesi). Fotoğraflar Berkay Doğan; eski köprü Guillaume Berggren.
    foto: { src: "/hereby/istanbul/galata-kulesi.jpg", w: 1080, h: 1350, odak: "60% 30%", alt: "Akşamüstü güneşinde Galata Kulesi, arkasında mavi gökyüzü", not: "Galata Kulesi. Fotoğraf: Berkay Doğan" },
    tema: { zemin: "linear-gradient(180deg, #1D4A75 0%, #14365A 30%, #0B1A2E 72%)", yazi: "#EAF2F9", soluk: "rgba(234,242,249,.78)", cizgi: "rgba(234,242,249,.18)", vurgu: "#7FD3D8", golge: "0 30px 90px rgba(4,12,24,.5)" },
    ust: "Açık Hava Edebiyat Müzesi · hereby.",
    giris1: "Orhan Veli köprüde, Sait Faik rıhtımda, Tevfik Fikret evinin önünde bekliyor. Bilet yok, saat yok. Tek kural: esere gitmen gerek.",
    giris2: "hereby., İstanbullu şair Berkay Doğan’ın küçük bir uygulaması. Bir yere bir satır bırakılır; yalnız oraya giden okuyabilir. Sözler bu sayfada yazmıyor, gitmen gerek.",
    yzEtiket: "Yapay zekâ görseli",
    eserBaslik: "Yürüyüşlerin dışında",
    eserSonda: true,
    eserler: [
      { yer: "Burgazada · Sait Faik Müzesi", yazar: "Sait Faik Abasıyanık", eser: "Haritada Bir Nokta", not: "Sait Faik’in yaşadığı evin, bugünkü müzenin kapısında.", lat: 40.8815, lon: 29.066 },
      { yer: "Burgazada · Kalpazankaya yolu", yazar: "Sait Faik Abasıyanık", eser: "Hişt Hişt!..", not: "Yaşadığı adada, denize inen yolda.", lat: 40.878179, lon: 29.052923 },
      { yer: "Anadoluhisarı · yalılar", yazar: "Orhan Veli", eser: "İstanbul’u Dinliyorum · 4", not: "Eski yalıların hâlâ suya eğildiği kıyıda.", lat: 41.08209, lon: 29.06705 },
      { yer: "Alemdağı", yazar: "Sait Faik Abasıyanık", eser: "Alemdağ’da Var Bir Yılan", not: "Kitaba adını veren öykü, adını bu yerden alıyor.", lat: 41.044712, lon: 29.220063 },
      { yer: "Kumkapı sahili", yazar: "Sait Faik Abasıyanık", eser: "Bir Karpuz Sergisi", not: "Ağustosun yaprak kımıldamayan bir günü, denize açılan bu kıyıda.", lat: 41.003365, lon: 28.9629 },
      { yer: "Bakırköy · istasyon", yazar: "Lee Keun Ho", eser: "첫차는 젖은 사람부터 태운다", not: "Koreli konuk şairin dizesi, Korece aslı ve Türkçesiyle, kendi izniyle.", lat: 40.98036, lon: 28.87243 },
    ],
    yuruyusler: [
      {
        etiket: "Yürüyüş · 3,1 km · 40 dakika",
        ad: "Galata’dan Tünel’e",
        metin: "Köprüden Asmalımescit’e: Orhan Veli ile Sait Faik Karaköy’ün yokuşlarında. Sonunda İstiklal başlar.",
        foto: { src: "/hereby/istanbul/galata-koprusu-eski.jpg", w: 1300, h: 975, alt: "Galata Köprüsü’nün eski bir fotoğrafı: at arabaları, yayalar, arkada Galata Kulesi", not: "Galata Köprüsü, eski hâliyle. Fotoğraf: Guillaume Berggren" },
        duraklar: [
          { yer: "Galata Köprüsü", yazar: "Orhan Veli", eser: "Galata Köprüsü", not: "Şair köprüye dikilir ve gelip geçeni, denizde çalışanı seyreder. Sen de tam onun durduğu yerdesin.", lat: 41.02, lon: 28.9733, kimlik: "galata-koprusu" },
          { yer: "Galata Rıhtımı", yazar: "Sait Faik Abasıyanık", eser: "Bir Vapur", not: "Öykü bu rıhtımda açılıyor: anlatıcı vapuru burada görüyor ve onu bir sporcuya benzetiyor.", lat: 41.025776, lon: 28.982866 },
          { yer: "Tünel · Karaköy", yazar: "Sait Faik Abasıyanık", eser: "Tüneldeki Çocuk", not: "Öykü Tünel’de geçiyor. Vagon öbür uca vardığında bir çocuğun yüzü aydınlanıyor.", lat: 41.022865, lon: 28.974039 },
          { yer: "Yüksekkaldırım", yazar: "Orhan Veli", eser: "Dedikodu", not: "Bir öpücüğün dedikodusu, tam bu yokuşta.", lat: 41.024585, lon: 28.974917, kimlik: "yuksekkaldirim", devam: { metin: "Burada onu gördüklerini söylüyorlar. Köprüde ise o, gelip geçeni seyrediyor.", ad: "Devamı Galata Köprüsü’nde", hedef: "galata-koprusu" } },
          { yer: "Tünel · Asmalımescit", yazar: "Orhan Veli", eser: "İstanbul’u Dinliyorum · 5", not: "Beyoğlu’nun en kalabalık kaldırımlarından birinde.", lat: 41.02834, lon: 28.97399 },
        ],
      },
      {
        etiket: "Yürüyüş · 3 km · 50 dakika",
        ad: "Tarihî yarımada",
        metin: "Sarayburnu’ndan Süleymaniye’ye: Tevfik Fikret, Orhan Veli ve Sait Faik aynı yokuşlarda.",
        foto: { src: "/hereby/istanbul/tarihi-yarimada.jpg", w: 1300, h: 867, alt: "Gün batarken köprüden Haliç’e bakış, ufukta Süleymaniye’nin silueti", not: "Köprüden Süleymaniye’ye doğru. Fotoğraf: Berkay Doğan" },
        duraklar: [
          { yer: "Sarayburnu", yazar: "Tevfik Fikret", eser: "Sis", not: "Şehre en sert seslenen şiirlerden biri, şehrin denize uzanan ucunda.", lat: 41.015542, lon: 28.986768 },
          { yer: "Gülhane Parkı", yazar: "Orhan Veli", eser: "İstanbul’u Dinliyorum · 1", not: "Şiir bir rüzgârla, yapraklarla açılıyor. İlk kıta burada, ağaçların altında.", lat: 41.01303, lon: 28.9809 },
          { yer: "Mahmutpaşa", yazar: "Orhan Veli", eser: "İstanbul’u Dinliyorum · 3", not: "Kıta Kapalıçarşı’yı ve Mahmutpaşa’yı adıyla anıyor. Yokuşun başında duruyor.", lat: 41.0112, lon: 28.97138 },
          { yer: "Kapalıçarşı", yazar: "Orhan Veli", eser: "Kapalı Çarşı", not: "Çarşının kokusunu anlatan bir şiir. O kokuyu burada sen de duyabilirsin.", lat: 41.0106, lon: 28.968 },
          { yer: "Süleymaniye", yazar: "Sait Faik Abasıyanık", eser: "Bir Karpuz Sergisi", not: "Kumruların gezindiği avludan İstanbul’a bakan bir anlatıcı.", lat: 41.016229, lon: 28.963955 },
        ],
      },
      {
        etiket: "Yürüyüş · 1,4 km · 20 dakika",
        ad: "Boğaz kıyısında",
        metin: "Rumelihisarı’ndan Aşiyan’a kıyı boyunca: Orhan Veli’nin ve Tevfik Fikret’in dizeleri, anlattıkları suyun kenarında.",
        foto: { src: "/hereby/istanbul/bogaz.jpg", w: 1300, h: 867, alt: "Bulutlu bir günde Boğaz: bir vapur, arkasında köprü", not: "Boğaz’da kapalı bir gün. Fotoğraf: Berkay Doğan" },
        duraklar: [
          { yer: "Rumelihisarı", yazar: "Orhan Veli", eser: "İstanbul Türküsü", not: "Şair kendini burada, Boğaz’da, kederler içinde anlatıyor.", lat: 41.084917, lon: 29.056713 },
          { yer: "Rumelihisarı İskelesi", yazar: "Orhan Veli", eser: "İstanbul’u Dinliyorum · 2", not: "Kuşlar, ağlar, suya değen ayaklar: Boğaz’ın kıyısında okunsun diye.", lat: 41.08812, lon: 29.05692 },
          { yer: "Aşiyan Mezarlığı", yazar: "Orhan Veli", eser: "İstanbul’u Dinliyorum · 6", not: "Şiirin son kıtası, Orhan Veli’nin yattığı mezarlıkta.", lat: 41.08279, lon: 29.05545 },
          { yer: "Aşiyan · Tevfik Fikret’in evi", yazar: "Tevfik Fikret", eser: "Sis", not: "Fikret’in Rumelihisarı’ndaki evi, bugün müze. Bu kıta şehrin güzelliğine, ev de Boğaz’a bakıyor.", lat: 41.082658, lon: 29.053452 },
        ],
      },
    ],
    // Ad, süre, uzaklık ve duraklar hereby'deki canlı yürüyüşlerle (1, 2, 3, 6) aynı (30 Ara 2026).
    sair: {
      baslik: "Berkay Doğan’ın yürüyüşleri",
      metin: "Müzeyi kuran şairin kendi dizeleri de sokakta: Kadıköy’de, Beşiktaş’ta, Boğaziçi’nde, İstiklal’de. Dizeler yayımlanmış kitaplarından, her biri yerinde okunuyor.",
      liste: [
        { ad: "Kadıköy şiir yürüyüşü", sure: "6,6 km · 90 dakika", metin: "Haydarpaşa’dan Moda’ya.", duraklar: "Haydarpaşa Garı · Kadıköy iskelesi · Yeldeğirmeni · Altıyol · Moda sahili" },
        { ad: "İstiklal, yalnız", sure: "1,4 km · 17 dakika", metin: "Tünel’den Taksim’e, caddeyi yalnız yürüyenler için. Son durakta söz sende.", duraklar: "Tünel · Asmalımescit · Çiçek Pasajı · Taksim" },
        { ad: "Beşiktaş yürüyüşü", sure: "3 km · 40 dakika", metin: "Abbasağa’dan Ortaköy’e, kıyı boyunca.", duraklar: "Abbasağa Parkı · Beşiktaş Çarşı · Beşiktaş iskelesi · Ortaköy" },
        { ad: "Boğaziçi kampüs yürüyüşü", sure: "2 km · 30 dakika", metin: "Bebek’ten Rumelihisarı’na, okulun kapısından geçerek.", duraklar: "Bebek Parkı · Boğaziçi Güney Kampüs · Albert Long Hall · Rumelihisarı" },
      ],
      kitap: { href: "/kitaplar", ad: "Dizelerin geldiği kitaplar" },
    },
    kilit: "Yalnız orada açılır",
    harita: "Haritada aç",
    ortakBaslik: "Sait Faik Müzesi ve Aşiyan",
    ortakMetin: "Sait Faik Müzesi Burgazada’da, yazarın yaşadığı evde. Aşiyan Müzesi Rumelihisarı’nda, Tevfik Fikret’in evinde. Satırlar kapının önünde, sokakta okunur; içeriyi de gezmek istersen gün ve saatlerine müzelerin kendi duyurularından bak.",
    ziyaretBaslik: "Nasıl gezilir",
    ziyaret: [
      "hereby.’yi indir, haritada İstanbul’u bul; her esere ne kadar uzak olduğun yazar.",
      "Sinyal zayıfsa yürüyüşü önceden indir; eserler çevrimdışı da açılır.",
      "Esere yaklaşınca söz, künyesiyle birlikte açılır.",
      "İstersen yanına kendi satırını bırak.",
    ],
    muzeBaslik: "Müze",
    muzeMetin: "Açık Hava Edebiyat Müzesi 21 Aralık 2026’da, yılın en uzun gecesinde açıldı. Öteki salonları Buenos Aires’te (Evaristo Carriego, Alfonsina Storni), Paris’te (Victor Hugo, George Sand, Baudelaire, Diderot, Zola), Dublin’de (James Joyce), Lizbon’da (Eça de Queiroz, Cesário Verde, Fernando Pessoa) ve Prag’da (Jan Neruda).",
    magaza: "App Store’da hereby.",
    play: "Google Play’de hereby.",
    butun: { href: "/hereby/muze/", ad: "Bütün müze" },
    alt1: "Metinler: yayımlanmış baskılardan harfi harfine. Seçki ve yerleştirme: Berkay Doğan.",
    alt2: "Reklam yok · Beğeni yok · Sıralama yok",
    atolye: "Berkay Doğan’ın by. atölyesinden",
  },
  "buenos-aires": {
    dil: "es",
    ad: "Buenos Aires",
    // 23 Ara: gerçek fotoğraflar Biblioteca Evaristo Carriego'dan geldi (izin: "usálas, son para eso"); yapay zekâ kapısı 21 Ara'da kaldırılmıştı.
    foto: { src: "/hereby/carriego/zaguan.jpg", w: 960, h: 640, alt: "Zaguán de la Casa de Carriego con azulejos verdes, turquesas y bordó, y la puerta de reja que da a la calle", not: "El zaguán de la Casa de Carriego" },
    casa: {
      baslik: "La casa, entonces y hoy",
      cift: [
        { src: "/hereby/carriego/fachada-anos-70.jpg", w: 960, h: 612, alt: "Fachada de la Casa de Carriego en blanco y negro, con la sombra de los árboles sobre la pared", not: "Años 70" },
        { src: "/hereby/carriego/fachada-hoy.jpg", w: 960, h: 640, alt: "Fachada blanca de la Casa de Carriego, con la puerta de madera y dos ventanas con rejas", not: "Hoy" },
      ],
      // 24 Ara: 20 Aralık 1975 gecesi; tarih, avlu, keten örtülü masa ve doğaçlama konuşma iki kaynakta (L. Alposta'nın blogu + La Nación 2015); Julio Carriego ve kadeh yalnız blogda. Fotoğraf: Luis Alposta 25 Ara 2026 mailiyle sayfa ve video için izin verdi, çekeni de o doğruladı; adlar kendi blogundaki alt yazıdan.
      gece: {
        baslik: "Una Navidad en el patio",
        metin: "El 20 de diciembre de 1975, en el patio de la casa, una mesa navideña con mantel de lino esperaba a Borges. Cuarenta y cinco años antes había escrito un libro sobre el poeta de este barrio. Llegó con Luis Alposta, poeta y médico; entre los amigos estaba Julio, el hermano de Carriego. Borges improvisó unas palabras sobre Evaristo, y después todos brindaron.",
        kaynak: "Lo cuenta Luis Alposta en su blog",
        href: "https://mosaicosportenos.blogspot.com/2016/12/acerca-del-dia-en-que-compartimos-una.html",
        foto: { src: "/hereby/carriego/borges-1975.jpg", w: 613, h: 960, alt: "Foto en blanco y negro: Borges, con bastón, sale por la puerta de la casa entre Luis Alposta y José María Mieravilla", not: "José María Mieravilla, Jorge Luis Borges y Luis Alposta, de derecha a izquierda. 20 de diciembre de 1975.", emek: "Foto: Marcela Ciruzzi, gentileza de Luis Alposta" },
      },
      diger: [
        { src: "/hereby/carriego/patio.jpg", w: 960, h: 640, alt: "Patio blanco de la biblioteca con una planta alta y piso de mosaicos", not: "El patio" },
        { src: "/hereby/carriego/biblioteca.jpg", w: 960, h: 640, alt: "Sala con estantes llenos de libros y una ventana con sol", not: "La biblioteca" },
      ],
      kunye: "Las demás fotos: Biblioteca Evaristo Carriego",
    },
    tema: { zemin: "radial-gradient(120% 70% at 50% 0%, #16304f 0%, #0B1A2E 60%)", yazi: "#EAF2F9", soluk: "rgba(234,242,249,.72)", cizgi: "rgba(234,242,249,.16)", vurgu: "#3FB8C0", golge: "0 30px 90px rgba(0,0,0,.45)" },
    ust: "Museo de Literatura al Aire Libre · por hereby.",
    giris1: "Dos poemas esperan en las calles donde nacieron. Sin entrada, sin horarios. Una sola regla: hay que ir hasta la obra.",
    giris2: "hereby. es una pequeña aplicación del poeta Berkay Doğan, de Estambul. Una frase se deja en un lugar, y solo quien llega hasta allí puede leerla. Las palabras no están en esta página; hay que ir.",
    ortak: "Junto con la Biblioteca Evaristo Carriego",
    yzEtiket: "Imagen generada por IA (Gemini)",
    eserBaslik: "En el lugar · 2 obras",
    eserler: [
      { yer: "Casa de Carriego · Palermo", yazar: "Evaristo Carriego", eser: "«El camino de nuestra casa» (1913)", not: "Te espera en la puerta de su casa, hoy biblioteca de poesía.", lat: -34.594216, lon: -58.416043 },
      { yer: "Calle Florida", yazar: "Alfonsina Storni", eser: "«Encuentro» (Ocre, 1925)", not: "Te espera en una esquina de la calle Florida.", lat: -34.607571, lon: -58.374453 },
    ],
    kilit: "Solo se abre en el lugar",
    harita: "Abrir en Mapas",
    ortakBaslik: "Con la Casa de Carriego",
    ortakMetin: "El 24 de noviembre de 2026, la Casa de Carriego fue la primera institución en decir que sí al museo. Al día siguiente abrimos juntos estas dos huellas, las primeras dejadas con una institución. Después llegaron París, Dublín y Lisboa.",
    ziyaretBaslik: "Cómo visitar",
    ziyaret: [
      "Descargá hereby. y buscá Buenos Aires en el mapa; vas a ver la distancia hasta cada obra.",
      "Si la señal es débil, descargá el paseo antes; las obras también se abren sin conexión.",
      "Al llegar frente a la obra, las palabras se abren con su referencia.",
      "Si querés, dejá tu propia frase al lado.",
    ],
    muzeBaslik: "El museo",
    muzeMetin: "El Museo de Literatura al Aire Libre abrió el 21 de diciembre de 2026: la noche más larga del año en Estambul, el día más largo en Buenos Aires. Sus otras salas están en Estambul (Orhan Veli, Sait Faik, Tevfik Fikret), en París (Victor Hugo), en Dublín (James Joyce), en Lisboa (Eça de Queiroz) y en Praga (Jan Neruda).",
    magaza: "hereby. en el App Store",
    play: "hereby. en Google Play",
    butun: { href: "/en/hereby/museum/", ad: "Todo el museo (en inglés)" },
    alt1: "Textos: copiados letra por letra de ediciones de dominio público. Selección y ubicación: Berkay Doğan.",
    alt2: "Sin publicidad · Sin likes · Sin rankings",
    atolye: "De by., el taller de Berkay Doğan",
  },
  paris: {
    dil: "fr",
    ad: "Paris",
    // 24 Ara: yapay zekâ videosu kaldırıldı; gerçek Notre-Dame fotoğrafı (CC BY 4.0, Wyslijp16, 30 Eyl 2025, Wikimedia Commons). Ad + lisans satırı kaldırılmaz.
    foto: { src: "/hereby/paris/notre-dame.jpg", w: 1080, h: 1350, odak: "50% 50%", alt: "La façade ouest de Notre-Dame de Paris au soleil, sous un ciel bleu profond, vue depuis le parvis", not: "Notre-Dame, vue du parvis.", kaynak: { ad: "Photo : Wyslijp16", href: "https://commons.wikimedia.org/wiki/File:West_facade_of_Notre-Dame_de_Paris_in_2025_-_001.jpg", lisans: "CC BY 4.0", lisansHref: "https://creativecommons.org/licenses/by/4.0/deed.fr", ek: "recadrée" } },
    tema: { zemin: "linear-gradient(180deg, #3b2d49 0%, #1f2747 32%, #0B1A2E 70%)", yazi: "#F4EEF2", soluk: "rgba(244,238,242,.74)", cizgi: "rgba(244,238,242,.16)", vurgu: "#F2B8A8", golge: "0 30px 90px rgba(10,6,20,.5)" },
    ust: "Musée de littérature en plein air · par hereby.",
    giris1: "Une phrase de Victor Hugo attend sur le parvis, face à la cathédrale dont elle parle. De là, une promenade littéraire mène jusqu’à la rue Montmartre. Pas de billet, pas d’horaires. Une seule règle : il faut aller jusqu’à l’œuvre.",
    giris2: "hereby. est une petite application du poète Berkay Doğan, d’Istanbul. Une phrase est laissée dans un lieu, et seule la personne qui s’y rend peut la lire. Les mots ne sont pas sur cette page ; il faut y aller.",
    ortak: "La phrase de Hugo, avec la Maison de Victor Hugo",
    yzEtiket: "Image générée par IA (Gemini)",
    eserBaslik: "Sur place",
    eserler: [],
    yuruyusler: [{
      etiket: "Promenade · 3,3 km",
      ad: "De Notre-Dame à la rue Montmartre",
      metin: "La cathédrale de Hugo, les bottes de Sand, la ville changeante de Baudelaire, le banc de Diderot, le dernier mot de Zola. Une heure environ.",
      duraklar: [
        { yer: "Parvis de Notre-Dame", yazar: "Victor Hugo", eser: "« Notre-Dame de Paris » (1831)", not: "Hugo consacre le livre III à la cathédrale elle-même. Ouverte au coucher du soleil, le 21 décembre 2026 à 16 h 56, avec la Maison de Victor Hugo.", lat: 48.85345, lon: 2.3485 },
        { yer: "Quai Saint-Michel", yazar: "George Sand", eser: "« Histoire de ma vie » (1855)", not: "Pour marcher plus librement dans Paris, Sand portait des habits d’homme et des bottes à talons ferrés. Elle habitait alors sur ce quai, dans une mansarde au bout du pont.", lat: 48.8535, lon: 2.3444 },
        { yer: "Place du Carrousel", yazar: "Charles Baudelaire", eser: "« Le Cygne » (Les Fleurs du mal, 1861)", not: "En traversant le nouveau Carrousel, le poème pense à la ville qui a changé. Baudelaire l’a dédié à Victor Hugo.", lat: 48.86172, lon: 2.333 },
        { yer: "Palais-Royal", yazar: "Denis Diderot", eser: "« Le Neveu de Rameau »", not: "Le livre s’ouvre dans ce jardin, à cinq heures du soir. Quel que soit le temps, prenez un banc, vous aussi.", lat: 48.865006, lon: 2.337818 },
        { yer: "144 rue Montmartre", yazar: "Émile Zola", eser: "« J’accuse… ! » (L’Aurore, 1898)", not: "Zola a publié sa lettre dans L’Aurore, dont les bureaux se trouvaient dans cet immeuble. Elle se termine sur ces mots.", lat: 48.868932, lon: 2.343375 },
      ],
    }],
    kilit: "Ne s’ouvre que sur place",
    harita: "Ouvrir dans Plans",
    ortakBaslik: "Avec la Maison de Victor Hugo",
    ortakMetin: "Le 8 décembre 2026, la Maison de Victor Hugo a dit oui au musée. La phrase de Hugo s’est ouverte le jour le plus court de l’année, au moment où le soleil se couchait sur le parvis.",
    ziyaretBaslik: "Comment visiter",
    ziyaret: [
      "Téléchargez hereby. et cherchez Paris sur la carte ; la distance jusqu’à chaque œuvre s’affiche.",
      "Si le réseau est faible, téléchargez la promenade à l’avance ; les œuvres s’ouvrent aussi hors ligne.",
      "En arrivant à chaque étape, les mots s’ouvrent avec leur référence.",
      "Si vous le souhaitez, laissez votre propre phrase à côté.",
    ],
    muzeBaslik: "Le musée",
    muzeMetin: "Le Musée de littérature en plein air a ouvert le 21 décembre 2026, la nuit la plus longue de l’année. Ses autres salles se trouvent à Istanbul (Orhan Veli, Sait Faik, Tevfik Fikret), à Buenos Aires (Evaristo Carriego, Alfonsina Storni), à Dublin (James Joyce), à Lisbonne (Eça de Queiroz, Cesário Verde, Fernando Pessoa) et à Prague (Jan Neruda).",
    magaza: "hereby. sur l’App Store",
    play: "hereby. sur Google Play",
    butun: { href: "/fr/hereby/musee/", ad: "Tout le musée" },
    alt1: "Textes : recopiés lettre pour lettre d’éditions du domaine public. Sélection et mise en place : Berkay Doğan.",
    alt2: "Pas de publicité · Pas de likes · Pas de classement",
    atolye: "De by., l’atelier de Berkay Doğan",
  },
  dublin: {
    dil: "en",
    ad: "Dublin",
    // 24 Ara: yapay zekâ kulesi kaldırıldı; gerçek Sandycove fotoğrafı (CC0, Conor Luddy, 2015, Wikimedia Commons).
    foto: { src: "/hereby/dublin/sandycove.jpg", w: 1080, h: 1350, alt: "Granite rocks on the shore at Sandycove under a pale blue sky, with the round James Joyce Tower across the water", not: "Sandycove, with the tower across the water. Photo: Conor Luddy" },
    tema: { zemin: "linear-gradient(180deg, #F3F7FB 0%, #E3EDF6 55%, #EAF2F9 100%)", yazi: "#0B1A2E", soluk: "rgba(11,26,46,.74)", cizgi: "rgba(11,26,46,.16)", vurgu: "#245C8F", golge: "0 30px 80px rgba(11,26,46,.22)" },
    ust: "Open-Air Museum of Literature · by hereby.",
    giris1: "The opening of Ulysses waits by the tower where the novel begins, on its first morning. No ticket, no opening hours. One rule: you have to go to the work.",
    giris2: "hereby. is a small app by Berkay Doğan, a poet from Istanbul. A line is left in a place, and only someone who goes there can read it. The words are not on this page; you have to go.",
    ortak: "Together with the James Joyce Tower",
    yzEtiket: "Image generated by AI (Gemini)",
    eserBaslik: "On site · 1 work",
    eserler: [
      { yer: "Sandycove · the James Joyce Tower", yazar: "James Joyce", eser: "Ulysses (1922)", not: "The first lines of the novel, by the tower on the rocks above the sea. Open now.", lat: 53.2886714, lon: -6.1136084 },
    ],
    kilit: "Opens only there",
    harita: "Open in Maps",
    ortakBaslik: "With the James Joyce Tower",
    ortakMetin: "On 9 December 2026 the James Joyce Tower said yes to the museum, and the trace has been open since the next day, at the place where the novel begins. On Bloomsday, 16 June, it will be waiting there too.",
    ziyaretBaslik: "How to visit",
    ziyaret: [
      "Get hereby. and find Dublin on the map; it shows the distance to the work.",
      "If the signal is weak, download the walk first; the work opens offline too.",
      "When you reach the tower, the words open with their credit line.",
      "If you like, leave a line of your own beside it.",
    ],
    muzeBaslik: "The museum",
    muzeMetin: "The Open-Air Museum of Literature opened on 21 December 2026, the longest night of the year. Its other rooms are in Istanbul (Orhan Veli, Sait Faik, Tevfik Fikret), Buenos Aires (Evaristo Carriego, Alfonsina Storni), Paris (Victor Hugo, George Sand, Baudelaire, Diderot, Zola), Lisbon (Eça de Queiroz, Cesário Verde, Fernando Pessoa) and Prague (Jan Neruda).",
    magaza: "hereby. on the App Store",
    play: "hereby. on Google Play",
    butun: { href: "/en/hereby/museum/", ad: "The whole museum" },
    alt1: "Texts: copied letter for letter from printed editions. Selection and placement: Berkay Doğan.",
    alt2: "No ads · No likes · No rankings",
    atolye: "From by., Berkay Doğan’s workshop",
  },
  lisboa: {
    dil: "pt",
    ad: "Lisboa",
    // 24 Ara: yapay zekâ videosu kaldırıldı (binası gerçeğine benzemiyordu); gerçek Solar dos Sabugosas (CC BY 2.0, Sergei Gussev, 21 Ara 2019, Wikimedia Commons). Ad + lisans satırı kaldırılmaz.
    foto: { src: "/hereby/lisboa/solar-dos-sabugosas.jpg", w: 1080, h: 1350, odak: "50% 50%", alt: "O Solar dos Sabugosas, em Santo Amaro: parede vermelha e azulejos azuis, com um elétrico antigo a passar em frente e a ponte por cima", not: "O Solar dos Sabugosas, em Santo Amaro.", kaynak: { ad: "Fotografia: Sergei Gussev", href: "https://commons.wikimedia.org/wiki/File:Lisbon_(49424120642).jpg", lisans: "CC BY 2.0", lisansHref: "https://creativecommons.org/licenses/by/2.0/deed.pt", ek: "recortada" } },
    tema: { zemin: "linear-gradient(180deg, #F7F3EA 0%, #EEF2F6 55%, #EAF2F9 100%)", yazi: "#0B1A2E", soluk: "rgba(11,26,46,.74)", cizgi: "rgba(11,26,46,.16)", vurgu: "#1F4E8C", golge: "0 30px 80px rgba(11,26,46,.22)" },
    ust: "Museu de Literatura ao Ar Livre · por hereby.",
    giris1: "A primeira frase de Os Maias espera em Santo Amaro, diante da casa que terá inspirado o Ramalhete; a última, em Santos, onde começa um passeio até ao Aljube. Sem bilhete, sem horário. Uma só regra: é preciso ir até à obra.",
    giris2: "hereby. é uma pequena aplicação do poeta Berkay Doğan, de Istambul. Uma frase é deixada num lugar, e só quem lá chega a pode ler. As palavras não estão nesta página; é preciso ir.",
    ortak: "As frases de Eça, juntamente com a Fundação Eça de Queiroz",
    yzEtiket: "Imagem gerada por IA (Gemini)",
    eserBaslik: "No local",
    eserler: [
      { yer: "Santo Amaro · Solar dos Sabugosas", yazar: "Eça de Queiroz", eser: "Os Maias (1888)", not: "A primeira frase do romance, na grafia da edição de 1888, diante do solar da Rua 1.º de Maio. Aberta desde 21 de dezembro de 2026.", lat: 38.7029211, lon: -9.1802652 },
    ],
    yuruyusler: [{
      etiket: "Passeio · 3 km",
      ad: "De Santos ao Aljube",
      metin: "A última corrida d’Os Maias, as ruas melancólicas de Cesário Verde, o Tejo de Álvaro de Campos, a rua de Bernardo Soares e as grades do Aljube. Termina a subir. Cerca de uma hora.",
      duraklar: [
        { yer: "Largo de Santos", yazar: "Eça de Queiroz", eser: "Os Maias (1888)", not: "Os Maias acabam com esta frase. O «americano» era um carro sobre carris puxado por cavalos; dois amigos descem esta rampa a correr para o apanhar. Deixada juntamente com a Fundação Eça de Queiroz.", lat: 38.706875, lon: -9.155421 },
        { yer: "Cais do Sodré", yazar: "Cesário Verde", eser: "O Sentimento dum Ocidental, I", not: "O poema começa nas ruas de Lisboa, ao anoitecer. O rio está aqui, a poucos passos.", lat: 38.705452, lon: -9.143901 },
        { yer: "Cais das Colunas", yazar: "Álvaro de Campos (Fernando Pessoa)", eser: "Lisbon Revisited (1923)", not: "Pessoa escreveu estes versos como Álvaro de Campos, um dos poetas que inventou. Os degraus descem até ao Tejo.", lat: 38.706613, lon: -9.136166 },
        { yer: "Rua dos Douradores", yazar: "Bernardo Soares (Fernando Pessoa)", eser: "Livro do Desassossego", not: "Soares, que escreve o livro, trabalha nesta rua e mora nela. Foi publicado depois da morte de Pessoa.", lat: 38.71097, lon: -9.136478 },
        { yer: "Museu do Aljube", yazar: "Cesário Verde", eser: "O Sentimento dum Ocidental, II", not: "O mesmo poema, já de noite, passa pela cadeia do Aljube. Hoje o edifício é um museu da resistência e da liberdade.", lat: 38.71018, lon: -9.132553 },
      ],
    }],
    kilit: "Só se abre no local",
    harita: "Abrir em Mapas",
    ortakBaslik: "Com a Fundação Eça de Queiroz",
    ortakMetin: "Em dezembro de 2026, a Fundação Eça de Queiroz disse sim ao museu e escolheu connosco o lugar. No romance, o Ramalhete fica às Janelas Verdes; mas crê-se que a casa que o inspirou é o Solar dos Sabugosas, em Santo Amaro. É aí que a frase espera.",
    ziyaretBaslik: "Como visitar",
    ziyaret: [
      "Descarregue a hereby. e procure Lisboa no mapa; verá a distância até cada obra.",
      "Se o sinal for fraco, descarregue o passeio antes; as obras também se abrem sem ligação.",
      "Ao chegar a cada lugar, as palavras abrem-se com a sua referência.",
      "Se quiser, deixe ao lado uma frase sua.",
    ],
    muzeBaslik: "O museu",
    muzeMetin: "O Museu de Literatura ao Ar Livre abriu a 21 de dezembro de 2026, a noite mais longa do ano. As suas outras salas ficam em Istambul (Orhan Veli, Sait Faik, Tevfik Fikret), em Buenos Aires (Evaristo Carriego, Alfonsina Storni), em Paris (Victor Hugo, George Sand, Baudelaire, Diderot, Zola), em Dublin (James Joyce) e em Praga (Jan Neruda).",
    magaza: "hereby. na App Store",
    play: "hereby. no Google Play",
    butun: { href: "/en/hereby/museum/", ad: "O museu inteiro (em inglês)" },
    alt1: "Textos: copiados letra a letra de edições publicadas. Seleção e colocação: Berkay Doğan.",
    alt2: "Sem publicidade · Sem gostos · Sem classificações",
    atolye: "Da by., o ateliê de Berkay Doğan",
  },
};

/** İstanbul sayfasının İngilizcesi (/en/hereby/istanbul/). Duraklar Türkçesiyle aynı; notlar uygulamadaki İngilizce küratör notlarından kısaltıldı, dizelerin çevirisi burada YOK. */
const ISTANBUL_EN: Sehir = {
  ...SEHIRLER.istanbul,
  dil: "en",
  ad: "Istanbul",
  foto: { ...SEHIRLER.istanbul.foto!, alt: "The Galata Tower in late afternoon sun, with blue sky behind it", not: "The Galata Tower. Photograph: Berkay Doğan" },
  ust: "Open-Air Museum of Literature · hereby.",
  giris1: "Orhan Veli is on the bridge, Sait Faik on the quay, Tevfik Fikret outside his own front door. No ticket, no opening hours. One rule: you have to go to the work.",
  giris2: "hereby. is a small free app by Berkay Doğan, a poet from Istanbul. A line is left in a place, and only someone who goes there can read it. Here it opens in Turkish, as it was written, with Berkay Doğan’s English translation underneath.",
  yzEtiket: "AI-generated image",
  eserBaslik: "Beyond the walks",
  eserler: [
    { yer: "Burgazada · Sait Faik Museum", yazar: "Sait Faik", eser: "Haritada Bir Nokta", not: "At the door of the house where he lived, now his museum.", lat: 40.8815, lon: 29.066 },
    { yer: "Burgazada · road to Kalpazankaya", yazar: "Sait Faik", eser: "Hişt Hişt!..", not: "On the island where he lived, on the road down to the sea.", lat: 40.878179, lon: 29.052923 },
    { yer: "Anadoluhisarı · waterside houses", yazar: "Orhan Veli", eser: "İstanbul’u Dinliyorum · 4", not: "On the shore where old wooden houses still lean towards the water.", lat: 41.08209, lon: 29.06705 },
    { yer: "Alemdağı", yazar: "Sait Faik", eser: "Alemdağ’da Var Bir Yılan", not: "The story that gave the book its title takes its name from this place.", lat: 41.044712, lon: 29.220063 },
    { yer: "Kumkapı shore", yazar: "Sait Faik", eser: "Bir Karpuz Sergisi", not: "An August day when not a leaf moves, on this shore open to the sea.", lat: 41.003365, lon: 28.9629 },
    { yer: "Bakırköy · station", yazar: "Lee Keun Ho", eser: "첫차는 젖은 사람부터 태운다", not: "A line by a guest poet from Korea. It opens in Korean, and is here with his permission.", lat: 40.98036, lon: 28.87243 },
  ],
  yuruyusler: [
    {
      etiket: "Walk · 3.1 km · 40 minutes",
      ad: "From Galata to Tünel",
      metin: "From the bridge to Asmalımescit, with Orhan Veli and Sait Faik on the slopes of Karaköy. İstiklal begins where it ends.",
      foto: { ...SEHIRLER.istanbul.yuruyusler![0].foto!, alt: "An old photograph of the Galata Bridge: horse carriages, people on foot, the Galata Tower behind", not: "The Galata Bridge as it once was. Photograph: Guillaume Berggren" },
      duraklar: [
        { yer: "Galata Bridge", yazar: "Orhan Veli", eser: "Galata Köprüsü", not: "The poet stands on the bridge and watches the people go by and the men at work on the water. You are standing where he stood.", lat: 41.02, lon: 28.9733, kimlik: "galata-koprusu" },
        { yer: "Galata Quay", yazar: "Sait Faik", eser: "Bir Vapur", not: "The story opens on this quay: here the narrator sees the steamer and likens it to an athlete.", lat: 41.025776, lon: 28.982866 },
        { yer: "Tünel · Karaköy", yazar: "Sait Faik", eser: "Tüneldeki Çocuk", not: "The story takes place on the Tünel, the old funicular. When the car reaches the other end, a child’s face lights up.", lat: 41.022865, lon: 28.974039 },
        { yer: "Yüksekkaldırım", yazar: "Orhan Veli", eser: "Dedikodu", not: "The gossip of a kiss, on this very slope.", lat: 41.024585, lon: 28.974917, kimlik: "yuksekkaldirim", devam: { metin: "Here, people say they saw him. On the bridge, he is the one watching.", ad: "Continue at the Galata Bridge", hedef: "galata-koprusu" } },
        { yer: "Tünel · Asmalımescit", yazar: "Orhan Veli", eser: "İstanbul’u Dinliyorum · 5", not: "On one of Beyoğlu’s busiest pavements.", lat: 41.02834, lon: 28.97399 },
      ],
    },
    {
      etiket: "Walk · 3 km · 50 minutes",
      ad: "The old city",
      metin: "From Sarayburnu to Süleymaniye: Tevfik Fikret, Orhan Veli and Sait Faik on the same hills.",
      foto: { ...SEHIRLER.istanbul.yuruyusler![1].foto!, alt: "Sunset from the bridge over the Golden Horn, with the outline of Süleymaniye on the horizon", not: "Looking towards Süleymaniye from the bridge. Photograph: Berkay Doğan" },
      duraklar: [
        { yer: "Sarayburnu", yazar: "Tevfik Fikret", eser: "Sis", not: "One of the harshest poems ever addressed to the city, at the point where the city meets the sea.", lat: 41.015542, lon: 28.986768 },
        { yer: "Gülhane Park", yazar: "Orhan Veli", eser: "İstanbul’u Dinliyorum · 1", not: "The poem opens with wind and leaves. Its first stanza is here, under the trees.", lat: 41.01303, lon: 28.9809 },
        { yer: "Mahmutpaşa", yazar: "Orhan Veli", eser: "İstanbul’u Dinliyorum · 3", not: "This stanza names the Grand Bazaar and Mahmutpaşa. It waits at the top of the hill.", lat: 41.0112, lon: 28.97138 },
        { yer: "Grand Bazaar", yazar: "Orhan Veli", eser: "Kapalı Çarşı", not: "A poem about the smell of the bazaar. Here you can smell it too.", lat: 41.0106, lon: 28.968 },
        { yer: "Süleymaniye", yazar: "Sait Faik", eser: "Bir Karpuz Sergisi", not: "A narrator looks out at Istanbul from the courtyard where turtle doves stroll.", lat: 41.016229, lon: 28.963955 },
      ],
    },
    {
      etiket: "Walk · 1.4 km · 20 minutes",
      ad: "Along the Bosphorus",
      metin: "Along the shore from Rumelihisarı to Aşiyan: lines by Orhan Veli and Tevfik Fikret, beside the water they describe.",
      foto: { ...SEHIRLER.istanbul.yuruyusler![2].foto!, alt: "The Bosphorus on a cloudy day: a ferry, with the bridge behind it", not: "A grey day on the Bosphorus. Photograph: Berkay Doğan" },
      duraklar: [
        { yer: "Rumelihisarı", yazar: "Orhan Veli", eser: "İstanbul Türküsü", not: "Here, on the Bosphorus, the poet describes himself among his sorrows.", lat: 41.084917, lon: 29.056713 },
        { yer: "Rumelihisarı Pier", yazar: "Orhan Veli", eser: "İstanbul’u Dinliyorum · 2", not: "Birds, nets, feet touching the water: meant to be read at the shore.", lat: 41.08812, lon: 29.05692 },
        { yer: "Aşiyan Cemetery", yazar: "Orhan Veli", eser: "İstanbul’u Dinliyorum · 6", not: "The last stanza of the poem, in the cemetery where Orhan Veli lies.", lat: 41.08279, lon: 29.05545 },
        { yer: "Aşiyan · Tevfik Fikret’s house", yazar: "Tevfik Fikret", eser: "Sis", not: "His house in Rumelihisarı is now a museum. This stanza speaks of the city’s beauty, and the house looks out on the Bosphorus.", lat: 41.082658, lon: 29.053452 },
      ],
    },
  ],
  kilit: "Opens only there",
  harita: "Open in Maps",
  ortakBaslik: "Who you will meet",
  ortakMetin: "Orhan Veli (1914–1950) wrote poems about ordinary people, in everyday Turkish. Sait Faik Abasıyanık (1906–1954) wrote short stories about fishermen, islands and the city’s streets; his house on Burgazada is a museum today. Tevfik Fikret (1867–1915) wrote “Sis” (“Fog”) in 1902; his house, Aşiyan, is a museum too. The lines are read outside, on the street. If you want to go in, check the museums’ own announcements for days and hours.",
  ziyaretBaslik: "How to visit",
  ziyaret: [
    "Download hereby. and find Istanbul on the map; it shows how far you are from each work.",
    "If the signal is weak, download the walk beforehand; the works open offline too.",
    "When you get close, the line opens, with its source.",
    "If you like, leave a line of your own beside it.",
  ],
  muzeBaslik: "The museum",
  muzeMetin: "The Open-Air Museum of Literature opened on 21 December 2026, the longest night of the year. Its other rooms are in Buenos Aires (Evaristo Carriego, Alfonsina Storni), Paris (Victor Hugo, George Sand, Baudelaire, Diderot, Zola), Dublin (James Joyce), Lisbon (Eça de Queiroz, Cesário Verde, Fernando Pessoa) and Prague (Jan Neruda).",
  magaza: "hereby. on the App Store",
  play: "hereby. on Google Play",
  butun: { href: "/en/hereby/museum/", ad: "The whole museum" },
  alt1: "Texts: copied letter for letter from printed editions. Selection and placement: Berkay Doğan.",
  alt2: "No ads · No likes · No rankings",
  atolye: "From by., Berkay Doğan’s workshop",
};

const KIZIL = "#E5382C";
const manset: React.CSSProperties = { fontFamily: "var(--font-manset), Georgia, serif", fontWeight: 400 };
const serif: React.CSSProperties = { fontFamily: "var(--font-sans), Georgia, serif" };
const SEHIR_DIL: Record<string, string> = { istanbul: "Türkçe", "buenos-aires": "Español", paris: "Français", dublin: "English", lisboa: "Português" };

export function MuzeSehir({ sehir, dil }: { sehir: keyof typeof SEHIRLER; dil?: "en" }) {
  const c = sehir === "istanbul" && dil === "en" ? ISTANBUL_EN : SEHIRLER[sehir];
  const t = c.tema;
  const kenar = "max(16px, env(safe-area-inset-left, 0px))";
  const etiket: React.CSSProperties = { fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 600, color: t.soluk };
  const govde: React.CSSProperties = { ...serif, fontSize: "clamp(1.12rem, 2.5vw, 1.35rem)", lineHeight: 1.55, textWrap: "pretty", maxWidth: 680 };
  const bolum = (ust = "3rem"): React.CSSProperties => ({ maxWidth: 980, margin: "0 auto", padding: `${ust} ${kenar} 0` });
  const bag: React.CSSProperties = { display: "inline-flex", alignItems: "center", minHeight: 44, color: t.yazi, fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: 15, fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 4 };
  const nokta = <span aria-hidden style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: KIZIL, marginRight: 9, verticalAlign: "0.22em" }} />;
  const altyazi: React.CSSProperties = { ...etiket, fontWeight: 500, margin: "0.6rem 0 0" };
  const fotograf = (f: Foto, oran: string) => (
    <figure key={f.src} style={{ margin: 0 }}>
      <img src={f.src} srcSet={fotoSetVarsa(f.src, f.w)} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" sizes="(min-width: 700px) 470px, 100vw" style={{ width: "100%", height: "auto", aspectRatio: oran, objectFit: "cover", display: "block" }} />
      <figcaption style={altyazi}>{f.not}</figcaption>
    </figure>
  );
  const eser = (e: Sehir["eserler"][number], sira?: number) => (
    <li key={e.yer + e.eser} id={e.kimlik} style={{ borderTop: `1px solid ${t.cizgi}`, padding: "1.1rem 0 0.6rem", display: "grid", alignContent: "start", gap: "0.3rem" }}>
        <h3 style={{ ...manset, fontSize: "1.65rem", lineHeight: 1.15, letterSpacing: "-0.01em", margin: 0 }}>{sira ? <span aria-hidden style={{ color: KIZIL, marginRight: 10 }}>{sira}</span> : nokta}{e.yer}</h3>
        <p style={{ margin: 0, fontWeight: 600 }}>{e.yazar} <span style={{ ...serif, fontStyle: "italic", fontWeight: 400, color: t.soluk }}>{e.eser}</span></p>
        <p style={{ margin: 0, color: t.soluk, lineHeight: 1.5, maxWidth: 680 }}>{e.not}</p>
        {e.devam && <p style={{ margin: "0.3rem 0 0", lineHeight: 1.5, maxWidth: 680 }}>{e.devam.metin} <a href={`#${e.devam.hedef}`} style={{ ...bag, whiteSpace: "nowrap" }}>{e.devam.ad}</a></p>}
        <p style={{ margin: "0.2rem 0 0", fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.875rem", color: t.soluk, display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.6rem", flexWrap: "wrap", maxWidth: 680 }}>
          <span>{c.kilit}</span>
          <a href={`https://maps.apple.com/?ll=${e.lat},${e.lon}&q=${encodeURIComponent(e.yer)}`} target="_blank" rel="noopener noreferrer" style={{ ...bag, fontSize: "0.875rem" }}>{c.harita}<span className="sr-only">: {e.yer}</span></a>
        </p>
      </li>
  );
  const eserBolumu = c.eserler.length > 0 && (
        <section style={bolum("2.4rem")} aria-labelledby="ms-eserler">
          <h2 id="ms-eserler" className="ms-etiket" style={{ ...etiket, margin: "0 0 0.8rem" }}>{c.eserBaslik}</h2>
          <ol className={`ms-eserler${c.eserler.length > 1 ? " iki" : ""}`} style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {c.eserler.map((e) => eser(e))}
          </ol>
        </section>
        );
  return (
    <main lang={c.dil} style={{ color: t.yazi, background: t.zemin, minHeight: "100vh" }}>
      <style>{`
        .ms-ust{display:grid;gap:2.4rem;align-items:center;grid-template-columns:minmax(0,1fr)}
        @media (min-width:820px){.ms-ust{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr)}}
        .ms-eserler li[id]{scroll-margin-top:1rem}
        .ms-eserler li:target{border-top:2px solid ${KIZIL} !important}
        .ms-eserler{display:grid;gap:0 2rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width:700px){.ms-eserler.iki{grid-template-columns:repeat(2,minmax(0,1fr))}}
        .ms-cift + .ms-cift{margin-top:2.4rem}
        .ms-yuruyus{display:grid;gap:1.4rem 2rem;align-items:end;margin-bottom:1.8rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width:700px){.ms-yuruyus{grid-template-columns:repeat(2,minmax(0,1fr))}}
        .ms-cift{display:grid;gap:1.4rem;grid-template-columns:minmax(0,1fr)}
        .ms-borges{display:grid;gap:1.2rem 2.4rem;align-items:end;margin:2.4rem 0;grid-template-columns:minmax(0,1fr)}
        @media (min-width:700px){.ms-cift{grid-template-columns:repeat(2,minmax(0,1fr))}.ms-borges{grid-template-columns:minmax(0,340px) minmax(0,1fr)}}
        .ms a:focus-visible{outline:2px solid ${t.vurgu};outline-offset:3px}
        .ms .ms-etiket{font-family:var(--font-etiket),system-ui,sans-serif!important;font-size:.875rem!important;font-weight:600!important;letter-spacing:0!important;color:${t.soluk}!important}
      `}</style>
      <div className="ms">
        <section className="ms-ust" style={bolum("max(84px, 9vh)")}>
          <div>
            <p style={etiket}>
              <span aria-hidden style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: KIZIL, marginRight: 10, verticalAlign: "0.08em" }} />
              {c.ust}
            </p>
            <h1 style={{ ...manset, fontSize: "clamp(2.9rem, 9vw, 5.4rem)", lineHeight: 1.0, margin: "0.7rem 0 1.4rem", letterSpacing: "-0.03em" }}>
              {c.ad}<span style={{ color: KIZIL }}>.</span>
            </h1>
            <p style={{ ...govde, fontStyle: "italic" }}>{c.giris1}</p>
            <p style={{ ...govde, marginTop: "0.8rem", color: t.soluk }}>{c.giris2}</p>
            {c.ortak && <p style={{ ...serif, fontStyle: "italic", color: t.vurgu, marginTop: "1.2rem", fontSize: "1.1rem" }}>{c.ortak}</p>}
          </div>
{c.video && (
                    <figure style={{ margin: 0, justifySelf: "center", width: "min(100%, 340px)" }}>
            <video src={c.video} poster={c.kapak} controls playsInline preload="none" muted aria-label={`${c.ad} · ${c.yzEtiket}`}
              style={{ width: "100%", aspectRatio: "9 / 16", display: "block", background: "#000", boxShadow: t.golge }} />
            <figcaption style={{ ...etiket, fontSize: "0.875rem", fontWeight: 500, marginTop: "0.6rem", textAlign: "center" }}>{c.yzEtiket}</figcaption>
          </figure>
          )}
          {c.foto && (
            <figure style={{ margin: 0 }}>
              <img src={c.foto.src} srcSet={fotoSetVarsa(c.foto.src, c.foto.w)} alt={c.foto.alt} width={c.foto.w} height={c.foto.h} fetchPriority="high" decoding="sync" sizes="(min-width: 820px) 420px, 100vw" style={{ width: "100%", height: "auto", aspectRatio: "4 / 5", objectFit: "cover", objectPosition: c.foto.odak ?? "38% 50%", display: "block", boxShadow: t.golge }} />
              <figcaption style={altyazi}>
                {c.foto.not}
                {c.foto.kaynak && (<>{" "}<a href={c.foto.kaynak.href} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textUnderlineOffset: 3 }}>{c.foto.kaynak.ad}</a>, <a href={c.foto.kaynak.lisansHref} target="_blank" rel="noopener noreferrer license" style={{ color: "inherit", textUnderlineOffset: 3 }}>{c.foto.kaynak.lisans}</a>, {c.foto.kaynak.ek}</>)}
              </figcaption>
            </figure>
          )}
        </section>

        {!c.eserSonda && eserBolumu}

        {c.yuruyusler?.map((y, n) => (
          <section key={y.ad} style={bolum(n === 0 && (c.eserler.length === 0 || c.eserSonda) ? "2.4rem" : "3rem")} aria-labelledby={`ms-yuruyus-${n}`}>
            <div className={y.foto ? "ms-yuruyus" : undefined}>
              <div>
                <p className="ms-etiket" style={{ ...etiket, margin: "0 0 0.6rem" }}>{y.etiket}</p>
                <h2 id={`ms-yuruyus-${n}`} style={{ ...manset, fontSize: "clamp(1.9rem, 4.5vw, 2.8rem)", lineHeight: 1.1, letterSpacing: "-0.02em", margin: "0 0 0.8rem" }}>{y.ad}</h2>
                <p style={{ ...govde, color: t.soluk, margin: y.foto ? 0 : "0 0 1.6rem" }}>{y.metin}</p>
              </div>
              {y.foto && fotograf(y.foto, "3 / 2")}
            </div>
            <ol className="ms-eserler iki" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {y.duraklar.map((e, i) => eser(e, i + 1))}
            </ol>
          </section>
        ))}

        {c.eserSonda && eserBolumu}

        {c.sair && (
          <section style={bolum()} aria-labelledby="ms-sair">
            <h2 id="ms-sair" style={{ ...manset, fontSize: "clamp(1.9rem, 4.5vw, 2.8rem)", lineHeight: 1.1, letterSpacing: "-0.02em", margin: "0 0 0.8rem" }}>{c.sair.baslik}</h2>
            <p style={{ ...govde, color: t.soluk, margin: "0 0 1.6rem" }}>{c.sair.metin}</p>
            <ul className="ms-eserler iki" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {c.sair.liste.map((y) => (
                <li key={y.ad} style={{ borderTop: `1px solid ${t.cizgi}`, padding: "1.1rem 0 1.5rem", display: "grid", alignContent: "start", gap: "0.35rem" }}>
                  <h3 style={{ ...manset, fontSize: "1.65rem", lineHeight: 1.15, letterSpacing: "-0.01em", margin: 0 }}>{nokta}{y.ad}</h3>
                  <p style={{ ...serif, margin: 0, fontStyle: "italic" }}>{y.metin}</p>
                  <p style={{ margin: 0, color: t.soluk, lineHeight: 1.5 }}>{y.duraklar}</p>
                  <p style={{ ...etiket, fontWeight: 500, margin: "0.2rem 0 0" }}>{y.sure}</p>
                </li>
              ))}
            </ul>
            <Link href={c.sair.kitap.href} style={bag}>{c.sair.kitap.ad}</Link>
          </section>
        )}

        <section style={bolum()} aria-labelledby="ms-ortak">
          <h2 id="ms-ortak" className="ms-etiket" style={{ ...etiket, margin: "0 0 0.8rem" }}>{c.ortakBaslik}</h2>
          <p style={govde}>{c.ortakMetin}</p>
        </section>

        {c.casa && (
          <section style={bolum()} aria-labelledby="ms-casa">
            <h2 id="ms-casa" className="ms-etiket" style={{ ...etiket, margin: "0 0 1rem" }}>{c.casa.baslik}</h2>
            <div className="ms-cift">{c.casa.cift.map((f) => fotograf(f, "3 / 2"))}</div>
            {c.casa.genis && (
            <div className="ms-borges">
              <Image src={c.casa.genis.src} alt={c.casa.genis.alt} width={c.casa.genis.w} height={c.casa.genis.h} sizes="(min-width: 700px) 340px, 100vw" style={{ width: "100%", height: "auto", display: "block" }} />
              <p style={{ ...govde, fontStyle: "italic", margin: 0 }}>{c.casa.genis.not}</p>
            </div>
            )}
            {c.casa.gece && (
            <div style={{ margin: "2.8rem 0" }}>
              <h3 style={{ ...manset, fontSize: "clamp(1.9rem, 4.5vw, 2.6rem)", lineHeight: 1.1, letterSpacing: "-0.02em", margin: "0 0 1rem" }}>{c.casa.gece.baslik}</h3>
              <p style={{ ...govde, margin: 0 }}>{c.casa.gece.metin}</p>
              <a href={c.casa.gece.href} target="_blank" rel="noopener noreferrer" style={{ ...bag, marginTop: "0.6rem" }}>{c.casa.gece.kaynak}</a>
              {c.casa.gece.foto && (
                <figure style={{ margin: "1.8rem 0 0", maxWidth: 440 }}>
                  <Image src={c.casa.gece.foto.src} alt={c.casa.gece.foto.alt} width={c.casa.gece.foto.w} height={c.casa.gece.foto.h} sizes="(min-width: 700px) 440px, 100vw" style={{ width: "100%", height: "auto", display: "block" }} />
                  <figcaption style={{ ...altyazi, marginTop: "0.7rem" }}>{c.casa.gece.foto.not}<br />{c.casa.gece.foto.emek}</figcaption>
                </figure>
              )}
            </div>
            )}
            <div className="ms-cift">{c.casa.diger.map((f) => fotograf(f, "3 / 2"))}</div>
            <p style={{ ...altyazi, marginTop: "1.2rem" }}>{c.casa.kunye}</p>
          </section>
        )}

        <section style={bolum()} aria-labelledby="ms-ziyaret">
          <h2 id="ms-ziyaret" className="ms-etiket" style={{ ...etiket, margin: "0 0 1rem" }}>{c.ziyaretBaslik}</h2>
          <ol style={{ ...govde, paddingLeft: "1.3rem", margin: 0, display: "grid", gap: "0.5rem" }}>
            {c.ziyaret.map((z) => <li key={z}>{z}</li>)}
          </ol>
        </section>

        <section style={bolum()} aria-labelledby="ms-muze">
          <h2 id="ms-muze" className="ms-etiket" style={{ ...etiket, margin: "0 0 0.8rem" }}>{c.muzeBaslik}</h2>
          <p style={govde}>{c.muzeMetin}</p>
          <p style={{ marginTop: "1.2rem", display: "flex", gap: "0.4rem 1.6rem", flexWrap: "wrap", alignItems: "center" }}>
            <a href={HEREBY_APP_STORE} target="_blank" rel="noopener noreferrer" style={bag}>{c.magaza}</a>
            <a href={HEREBY_PLAY} target="_blank" rel="noopener noreferrer" style={bag}>{c.play}</a>
            <Link href={c.butun.href} style={bag}>{c.butun.ad}</Link>
          </p>
        </section>

        <footer style={{ maxWidth: 760, margin: "0 auto", padding: `3.5rem ${kenar} 4rem`, textAlign: "center", color: t.soluk, fontSize: "0.9rem", lineHeight: 1.6 }}>
          <p>{c.alt1}</p>
          <p style={{ marginTop: "0.4rem" }}>{c.alt2}</p>
          <p style={{ marginTop: "0.4rem" }}><Link href="/by" style={{ color: "inherit" }}>{c.atolye}</Link></p>
          <nav aria-label="Museo · Musée · Museum · Museu" style={{ marginTop: "0.6rem" }}>
            {(Object.keys(SEHIRLER) as (keyof typeof SEHIRLER)[]).filter((k) => k !== sehir).map((k, i) => (
              <span key={k}>{i ? " · " : ""}{k === "istanbul" ? <Link href="/en/hereby/istanbul/" lang="en" style={{ color: "inherit" }}>Istanbul (English)</Link> : <Link href={`/hereby/${k}/`} lang={SEHIRLER[k].dil} style={{ color: "inherit" }}>{SEHIRLER[k].ad} ({SEHIR_DIL[k]})</Link>}</span>
            ))}
            {sehir !== "istanbul" && (<>{" · "}<Link href="/hereby/muze/" lang="tr" style={{ color: "inherit" }}>Açık Hava Edebiyat Müzesi</Link></>)}
          </nav>
        </footer>
      </div>
    </main>
  );
}
