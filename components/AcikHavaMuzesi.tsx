import Image from "next/image";
import Link from "next/link";
import { MuzeGece } from "@/components/MuzeGece";
import { MuzeIlkEkran } from "@/components/MuzeIlkEkran";
import { HEREBY_APP_STORE, HEREBY_PLAY } from "@/lib/site";

/* hereby. · Açık Hava Edebiyat Müzesi / Open-Air Museum of Literature (21 Aralık 2026 açılışı için, 2 Ara 2026 taslak).
   Koleksiyon hereby'deki CANLI yazar izlerinden (2 Ara'da veritabanından okundu): Orhan Veli 10, Sait Faik 7, Tevfik Fikret 2
   (İstanbul), Evaristo Carriego 1 + Alfonsina Storni 1 (Buenos Aires, Biblioteca Evaristo Carriego ile), Victor Hugo 1 (Paris, Maison de Victor Hugo ile; 9 Ara eklendi, iz 21 Ara 16:56 Paris'te açılır), James Joyce 1 (Dublin, James Joyce Tower ile; Alice Ryan 10 Ara onayladı, iz açık), Eça de Queiroz 1 (Lizbon, Fundação Eça de Queiroz ile; 15 Ara onaylı, iz 21 Ara açılır), Jan Neruda 1 (Prag, kamu malı, ortaksız; 23 Ara eklendi), 30 Ara: Paris yürüyüşü (Sand, Baudelaire, Diderot, Zola) ve Lizbon yürüyüşü (Eça, Cesário Verde, Pessoa) canlı kayıttan eklendi, Lee Keun Ho 1 (konuk,
   kendi izniyle). Gizli izler (Montréal/Nelligan vb.) ve mektup gönderilip cevap bekleyen kurumlar anılmaz.
   Sözler sayfada yazmaz: yalnız oraya gidene açılır. Koordinatlar canlı izlerle aynı. */

const KIZIL = "#E5382C";
const KAGIT = "#EAF2F9";
const MUREKKEP = "#0B1A2E";

const TURKUAZ = "#3FB8C0";
const SOLUK = "rgba(234,242,249,.68)";
const CIZGI = "1px solid rgba(234,242,249,.14)";
// Boğaz dili (DESIGN.md): başlık Libre Caslon Display, gövde Libre Caslon Text, etiket Libre Franklin; kızıl yalnız başlık noktası.
const manset: React.CSSProperties = { fontFamily: "var(--font-manset), Georgia, serif", fontWeight: 400 };
const serif: React.CSSProperties = { fontFamily: "var(--font-sans), Georgia, serif" };
const etiket: React.CSSProperties = { fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.875rem", fontWeight: 600, color: SOLUK };

type Dil = "tr" | "en" | "fr";
type Eser = { yer: string; yerEn?: string; yerFr?: string; eser: string; lat: number; lon: number };
type Salon = { yazar: string; yillar: string; yillarDil?: Partial<Record<Dil, string>>; aciklama: Record<Dil, string>; eserler: Eser[]; ortak?: Record<Dil, string>; sayfa?: { href: string; ad: Record<Dil, string> }; cift?: { src: string; w: number; h: number; alt: Record<Dil, string>; not: Record<Dil, string> }[]; kunye?: Record<Dil, string> };
type Kanat = { ad: Record<Dil, string>; alt: Record<Dil, string>; sayfa?: { href: string; hrefEn: string; ad: Record<Dil, string> }; salonlar: Salon[] };

const KANATLAR: Kanat[] = [
  {
    ad: { tr: "İstanbul Kanadı", en: "Istanbul Wing", fr: "Aile d’Istanbul" },
    alt: { tr: "Şehrin yazarları, anlattıkları sokaklarda.", en: "The city’s writers, in the streets they wrote about.", fr: "Les écrivains de la ville, dans les rues qu’ils ont racontées." },
    sayfa: { href: "/hereby/istanbul", hrefEn: "/en/hereby/istanbul", ad: { tr: "İstanbul sayfası · üç yürüyüş", en: "The Istanbul page · three walks", fr: "La page d’Istanbul, en anglais" } },
    salonlar: [
      {
        yazar: "Orhan Veli",
        yillar: "1914–1950",
        aciklama: {
          tr: "“İstanbul’u Dinliyorum”un altı kıtası, şiire göre seçtiğimiz altı yerde, Gülhane’den Aşiyan’a. Yanında Galata Köprüsü, Kapalıçarşı, Yüksekkaldırım ve Rumelihisarı’nda dört şiir daha.",
          en: "The six stanzas of “I Am Listening to Istanbul” at six places we chose for them, from Gülhane to Aşiyan. Beside them, four more poems at the Galata Bridge, the Grand Bazaar, Yüksekkaldırım and Rumelihisarı.",
          fr: "Les six strophes de « J’écoute Istanbul » en six lieux que nous avons choisis pour elles, de Gülhane à Aşiyan. À côté, quatre autres poèmes : au pont de Galata, au Grand Bazar, à Yüksekkaldırım et à Rumelihisarı.",
        },
        eserler: [
          { yer: "Gülhane Parkı", yerEn: "Gülhane Park", yerFr: "Parc de Gülhane", eser: "İstanbul’u Dinliyorum · 1", lat: 41.01303, lon: 28.9809 },
          { yer: "Rumelihisarı İskelesi", yerEn: "Rumelihisarı pier", yerFr: "Embarcadère de Rumelihisarı", eser: "İstanbul’u Dinliyorum · 2", lat: 41.08812, lon: 29.05692 },
          { yer: "Mahmutpaşa", eser: "İstanbul’u Dinliyorum · 3", lat: 41.0112, lon: 28.97138 },
          { yer: "Anadoluhisarı · yalılar", yerEn: "Anadoluhisarı waterside houses", yerFr: "Yalı d’Anadoluhisarı", eser: "İstanbul’u Dinliyorum · 4", lat: 41.08209, lon: 29.06705 },
          { yer: "Tünel · Asmalımescit", eser: "İstanbul’u Dinliyorum · 5", lat: 41.02834, lon: 28.97399 },
          { yer: "Aşiyan Mezarlığı", yerEn: "Aşiyan Cemetery", yerFr: "Cimetière d’Aşiyan", eser: "İstanbul’u Dinliyorum · 6", lat: 41.08279, lon: 29.05545 },
          { yer: "Galata Köprüsü", yerEn: "Galata Bridge", yerFr: "Pont de Galata", eser: "Galata Köprüsü", lat: 41.02, lon: 28.9733 },
          { yer: "Kapalıçarşı", yerEn: "Grand Bazaar", yerFr: "Grand Bazar", eser: "Kapalı Çarşı", lat: 41.0106, lon: 28.968 },
          { yer: "Yüksekkaldırım", eser: "Dedikodu", lat: 41.024585, lon: 28.974917 },
          { yer: "Rumelihisarı", eser: "İstanbul Türküsü", lat: 41.084917, lon: 29.056713 },
        ],
      },
      {
        yazar: "Sait Faik Abasıyanık",
        yillar: "1906–1954",
        aciklama: {
          tr: "120. doğum gününde öykülerinden altı cümle, öykülerin geçtiği yerlerde. Yedincisi Burgazada’da, Sait Faik Müzesi’nin kapısında.",
          en: "For his 120th birthday, six sentences from his stories, where the stories happen. A seventh waits at the door of the Sait Faik Museum on Burgazada.",
          fr: "Pour son 120e anniversaire, six phrases de ses nouvelles, là où elles se passent. Une septième attend à la porte du musée Sait Faik, à Burgazada.",
        },
        eserler: [
          { yer: "Galata Rıhtımı", yerEn: "Galata quay", yerFr: "Quai de Galata", eser: "Bir Vapur", lat: 41.025776, lon: 28.982866 },
          { yer: "Süleymaniye", eser: "Bir Karpuz Sergisi", lat: 41.016229, lon: 28.963955 },
          { yer: "Tünel · Karaköy", eser: "Tüneldeki Çocuk", lat: 41.022865, lon: 28.974039 },
          { yer: "Burgazada · Kalpazankaya yolu", yerEn: "Burgazada, Kalpazankaya road", yerFr: "Burgazada, chemin de Kalpazankaya", eser: "Hişt Hişt!..", lat: 40.878179, lon: 29.052923 },
          { yer: "Alemdağı", eser: "Alemdağ’da Var Bir Yılan", lat: 41.044712, lon: 29.220063 },
          { yer: "Kumkapı sahili", yerEn: "Kumkapı shore", yerFr: "Rivage de Kumkapı", eser: "Bir Karpuz Sergisi", lat: 41.003365, lon: 28.9629 },
          { yer: "Sait Faik Müzesi · Burgazada", yerEn: "Sait Faik Museum, Burgazada", yerFr: "Musée Sait Faik, Burgazada", eser: "Haritada Bir Nokta", lat: 40.8815, lon: 29.066 },
        ],
      },
      {
        yazar: "Tevfik Fikret",
        yillar: "1867–1915",
        aciklama: {
          tr: "“Sis”, şehre en sert bakan şiirlerden biri: bir kıtası Sarayburnu’nda, bir kıtası Aşiyan’da, şairin kendi evinin önünde.",
          en: "“Sis” (Fog), one of the harshest poems ever written about the city: one passage at Sarayburnu, one at Aşiyan, in front of the poet’s own house.",
          fr: "« Sis » (Brouillard), l’un des poèmes les plus durs jamais écrits sur la ville : un passage à Sarayburnu, un autre à Aşiyan, devant la maison du poète.",
        },
        eserler: [
          { yer: "Sarayburnu", eser: "Sis", lat: 41.015542, lon: 28.986768 },
          { yer: "Aşiyan · Tevfik Fikret’in evi", yerEn: "Aşiyan, Tevfik Fikret’s house", yerFr: "Aşiyan, maison de Tevfik Fikret", eser: "Sis", lat: 41.082658, lon: 29.053452 },
        ],
      },
    ],
  },
  {
    ad: { tr: "Dünya Kanadı", en: "World Wing", fr: "Aile du monde" },
    alt: { tr: "Başka şehirlerin yazarları, kendi dillerinde, kendi sokaklarında.", en: "Other cities’ writers, in their own language, in their own streets.", fr: "Les écrivains d’autres villes, dans leur langue, dans leurs rues." },
    salonlar: [
      {
        yazar: "Evaristo Carriego · Alfonsina Storni",
        yillar: "Buenos Aires",
        aciklama: {
          tr: "Carriego’nun evinin, bugün onun adını taşıyan şiir kütüphanesinin kapısında kendi dizeleri; Calle Florida’da Storni’nin bir köşede başlayan şiiri. İspanyolca aslıyla.",
          en: "At the door of Carriego’s house, today a poetry library bearing his name, his own lines; on Calle Florida, Storni’s poem that begins on a street corner. In the original Spanish.",
          fr: "À la porte de la maison de Carriego, aujourd’hui une bibliothèque de poésie qui porte son nom, ses propres vers ; dans la Calle Florida, le poème de Storni qui commence à un coin de rue. En espagnol original.",
        },
        ortak: { tr: "Biblioteca Evaristo Carriego ile birlikte", en: "Together with the Biblioteca Evaristo Carriego", fr: "Avec la Biblioteca Evaristo Carriego" },
        sayfa: { href: "/hereby/buenos-aires", ad: { tr: "İspanyolca salon sayfası · Casa de Carriego ile birlikte", en: "Spanish page of the room · together with Casa de Carriego", fr: "Page de la salle en espagnol · avec la Casa de Carriego" } },
        cift: [
          { src: "/hereby/carriego/fachada-anos-70.jpg", w: 960, h: 612, alt: { tr: "Casa de Carriego’nun cephesi, siyah beyaz: kapı, demirli iki pencere, duvarda plaketler", en: "The front of the Casa de Carriego in black and white: the door, two barred windows, plaques on the wall", fr: "La façade de la Casa de Carriego en noir et blanc : la porte, deux fenêtres à barreaux, des plaques au mur" }, not: { tr: "1970’ler", en: "The 1970s", fr: "Les années 1970" } },
          { src: "/hereby/carriego/fachada-hoy.jpg", w: 960, h: 640, alt: { tr: "Aynı cephe bugün: beyaz duvar, ahşap kapı, pencerelerin ardında kitap rafları", en: "The same front today: white wall, wooden door, bookshelves behind the windows", fr: "La même façade aujourd’hui : mur blanc, porte en bois, étagères de livres derrière les fenêtres" }, not: { tr: "Bugün", en: "Today", fr: "Aujourd’hui" } },
        ],
        kunye: { tr: "Aynı kapı. Fotoğraflar: Biblioteca Evaristo Carriego", en: "The same door. Photos: Biblioteca Evaristo Carriego", fr: "La même porte. Photos : Biblioteca Evaristo Carriego" },
        eserler: [
          { yer: "Casa de Carriego · Palermo", eser: "El camino de nuestra casa (1913)", lat: -34.594216, lon: -58.416043 },
          { yer: "Calle Florida", eser: "Encuentro (1925)", lat: -34.607571, lon: -58.374453 },
        ],
      },
      {
        yazar: "Victor Hugo",
        yillar: "Paris",
        aciklama: {
          tr: "Notre-Dame de Paris’in katedrale ayrılmış bölümünden bir cümle, tam karşısında, ön meydanda. Fransızca aslıyla; 21 Aralık’ta gün batarken açıldı.",
          en: "A sentence from the part of Notre-Dame de Paris devoted to the cathedral itself, right in front of it, on the parvis. In the original French; it opened at sunset on 21 December.",
          fr: "Une phrase de la partie de Notre-Dame de Paris consacrée à la cathédrale elle-même, juste en face, sur le parvis. En français original ; elle s’est ouverte au coucher du soleil, le 21 décembre.",
        },
        ortak: { tr: "Maison de Victor Hugo ile birlikte", en: "Together with the Maison de Victor Hugo", fr: "Avec la Maison de Victor Hugo" },
        sayfa: { href: "/hereby/paris", ad: { tr: "Fransızca salon sayfası", en: "Page of the room in French", fr: "La page de la salle" } },
        eserler: [
          { yer: "Notre-Dame · ön meydan", yerEn: "Notre-Dame, the parvis", yerFr: "Parvis de Notre-Dame", eser: "Notre-Dame de Paris (1831)", lat: 48.85345, lon: 2.3485 },
        ],
      },
      {
        yazar: "Sand · Baudelaire · Diderot · Zola",
        yillar: "Paris",
        aciklama: {
          tr: "Notre-Dame’dan rue Montmartre’a bir yürüyüş. Hugo’nun katedralinden sonra Sand’ın çizmeleri, Baudelaire’in değişen şehri, Diderot’nun bankı ve Zola’nın son sözü. Fransızca aslıyla; yaklaşık bir saat.",
          en: "A walk from Notre-Dame to rue Montmartre. After Hugo’s cathedral come Sand’s boots, Baudelaire’s changing city, Diderot’s bench and Zola’s closing words. In the original French; about an hour.",
          fr: "Une promenade de Notre-Dame à la rue Montmartre. Après la cathédrale de Hugo, les bottes de Sand, la ville changeante de Baudelaire, le banc de Diderot et le dernier mot de Zola. En français original ; une heure environ.",
        },
        eserler: [
          { yer: "Quai Saint-Michel", eser: "George Sand · Histoire de ma vie (1855)", lat: 48.8535, lon: 2.3444 },
          { yer: "Place du Carrousel", eser: "Charles Baudelaire · Le Cygne (1861)", lat: 48.86172, lon: 2.333 },
          { yer: "Palais-Royal", eser: "Denis Diderot · Le Neveu de Rameau", lat: 48.865006, lon: 2.337818 },
          { yer: "144 rue Montmartre", eser: "Émile Zola · J’accuse… ! (1898)", lat: 48.868932, lon: 2.343375 },
        ],
      },
      {
        yazar: "James Joyce",
        yillar: "Dublin",
        aciklama: {
          tr: "Ulysses’in ilk satırları, romanın açıldığı kulenin önünde, Sandycove’da. İngilizce aslıyla; Buck Mulligan merdivenin başından çıkıp gelir.",
          en: "The opening lines of Ulysses, in front of the tower where the novel begins, at Sandycove. In the original English; Buck Mulligan comes from the stairhead.",
          fr: "Les premières lignes d’Ulysse, devant la tour où le roman commence, à Sandycove. En anglais original ; Buck Mulligan surgit en haut de l’escalier.",
        },
        ortak: { tr: "James Joyce Kulesi ile birlikte", en: "Together with the James Joyce Tower", fr: "Avec la James Joyce Tower" },
        sayfa: { href: "/hereby/dublin", ad: { tr: "İngilizce salon sayfası", en: "Page of the room", fr: "Page de la salle en anglais" } },
        eserler: [
          { yer: "Sandycove · James Joyce Kulesi", yerEn: "Sandycove, the James Joyce Tower", yerFr: "Sandycove, la tour James Joyce", eser: "Ulysses (1922)", lat: 53.2886714, lon: -6.1136084 },
        ],
      },
      {
        yazar: "Eça de Queiroz",
        yillar: "Lizbon", yillarDil: { en: "Lisbon", fr: "Lisbonne" },
        aciklama: {
          tr: "Os Maias’ın ilk cümlesi, Ramalhete’ye ilham verdiği düşünülen evin, Solar dos Sabugosas’ın önünde; son cümlesi Santos’ta, iki arkadaşın koşarak indiği yokuşta. Portekizce aslıyla.",
          en: "The first sentence of Os Maias, in front of the Solar dos Sabugosas, the house believed to have inspired the Ramalhete; the last one in Santos, on the slope two friends run down. In the original Portuguese.",
          fr: "La première phrase d’Os Maias, devant le Solar dos Sabugosas, la maison qui aurait inspiré le Ramalhete ; la dernière à Santos, sur la pente que deux amis dévalent en courant. En portugais original.",
        },
        ortak: { tr: "Eça de Queiroz Vakfı ile birlikte", en: "Together with the Fundação Eça de Queiroz", fr: "Avec la Fundação Eça de Queiroz" },
        sayfa: { href: "/hereby/lisboa", ad: { tr: "Portekizce salon sayfası", en: "Page of the room in Portuguese", fr: "Page de la salle en portugais" } },
        eserler: [
          { yer: "Santo Amaro · Solar dos Sabugosas", yerEn: "Santo Amaro, the Solar dos Sabugosas", yerFr: "Santo Amaro, le Solar dos Sabugosas", eser: "Os Maias (1888)", lat: 38.7029211, lon: -9.1802652 },
          { yer: "Largo de Santos", eser: "Os Maias (1888)", lat: 38.706875, lon: -9.155421 },
        ],
      },
      {
        yazar: "Cesário Verde · Fernando Pessoa",
        yillar: "Lizbon", yillarDil: { en: "Lisbon", fr: "Lisbonne" },
        aciklama: {
          tr: "Santos’tan Aljube’ye bir yürüyüş. Os Maias’ın son koşusundan sonra Cesário Verde’nin hüzünlü sokakları, Álvaro de Campos’un Tejo’su, Bernardo Soares’in sokağı ve Aljube’nin parmaklıkları. Portekizce aslıyla; sonu yokuş, yaklaşık bir saat.",
          en: "A walk from Santos to the Aljube. After the last run of Os Maias come Cesário Verde’s melancholy streets, Álvaro de Campos’s Tagus, Bernardo Soares’s street and the bars of the Aljube. In the original Portuguese; it ends uphill, about an hour.",
          fr: "Une promenade de Santos à l’Aljube. Après la dernière course d’Os Maias, les rues mélancoliques de Cesário Verde, le Tage d’Álvaro de Campos, la rue de Bernardo Soares et les barreaux de l’Aljube. En portugais original ; la fin monte, une heure environ.",
        },
        eserler: [
          { yer: "Cais do Sodré", eser: "Cesário Verde · O Sentimento dum Ocidental, I", lat: 38.705452, lon: -9.143901 },
          { yer: "Cais das Colunas", eser: "Álvaro de Campos · Lisbon Revisited (1923)", lat: 38.706613, lon: -9.136166 },
          { yer: "Rua dos Douradores", eser: "Bernardo Soares · Livro do Desassossego", lat: 38.71097, lon: -9.136478 },
          { yer: "Museu do Aljube", eser: "Cesário Verde · O Sentimento dum Ocidental, II", lat: 38.71018, lon: -9.132553 },
        ],
      },
      {
        yazar: "Jan Neruda",
        yillar: "Prag", yillarDil: { en: "Prague", fr: "Prague" },
        aciklama: {
          tr: "Malá Strana Öyküleri’nden bir cümle, geçtiği sokakta: bir yaz günü biri yokuştan iner, herkes durup ona bakar. O zamanki adı Ostruhová olan sokak bugün Neruda’nın adını taşıyor. Çekçe aslıyla.",
          en: "A sentence from the Malá Strana tales, in the street where it happens: on a summer day a man walks down the hill and everyone stops to look. The street, then called Ostruhová, now bears Neruda’s name. In the original Czech.",
          fr: "Une phrase des Contes de Malá Strana, dans la rue où elle se passe : un jour d’été, un homme descend la pente et tout le monde s’arrête pour le regarder. La rue, alors appelée Ostruhová, porte aujourd’hui le nom de Neruda. En tchèque original.",
        },
        eserler: [
          { yer: "Nerudova · Malá Strana", eser: "Povídky malostranské (1878)", lat: 50.08852, lon: 14.397224 },
        ],
      },
    ],
  },
  {
    ad: { tr: "Konuk Kanadı", en: "Guest Wing", fr: "Aile des invités" },
    alt: { tr: "Yaşayan şairler, kendi izinleriyle.", en: "Living poets, with their own permission.", fr: "Des poètes vivants, avec leur propre accord." },
    salonlar: [
      {
        yazar: "Lee Keun Ho",
        yillar: "Seul · İstanbul", yillarDil: { en: "Seoul · Istanbul", fr: "Séoul · Istanbul" },
        aciklama: {
          tr: "Koreli şair Lee Keun Ho’nun bir dizesi Bakırköy’de bir peronda, Korece aslı ve Türkçesiyle. Karşılığında İstanbul’dan bir dize Seul’de, Dosan Parkı’nda bekliyor.",
          en: "A line by the Korean poet Lee Keun Ho waits on a platform in Bakırköy, in Korean and Turkish. In return, a line from Istanbul waits in Seoul, in Dosan Park.",
          fr: "Un vers du poète coréen Lee Keun Ho attend sur un quai de Bakırköy, en coréen et en turc. En retour, un vers d’Istanbul attend à Séoul, au parc Dosan.",
        },
        eserler: [{ yer: "Bakırköy · istasyon", yerEn: "Bakırköy station", yerFr: "Gare de Bakırköy", eser: "첫차는 젖은 사람부터 태운다", lat: 40.98036, lon: 28.87243 }],
      },
    ],
  },
];

const METIN = {
  tr: {
    baslik: "Duvarı olmayan bir müze",
    giris1: "Eserler, ait oldukları yerde asılı. Bilet yok, saat yok, sıra yok. Tek kural: esere gitmen gerek.",
    giris2: "hereby., İstanbullu şair Berkay Doğan’ın küçük bir uygulaması. Bir yere bir satır bırakılır; yalnız oraya yürüyen okuyabilir. Açık Hava Edebiyat Müzesi bu uygulamanın içinde: yazarların sözleri, anlattıkları sokaklarda, kıyılarda ve evlerde bekliyor. Sözler bu sayfada yazmıyor; oraya gitmen gerek.",
    acilis: "21 Aralık 2026’da açıldı.",
    canli: "canlı",
    kilit: "Yalnız orada açılır",
    harita: "Haritada aç",
    ilkeBaslik: "Koleksiyon ilkeleri",
    ziyaret: [
      "hereby.’yi indir, haritada bir salon seç; süresi ve mesafesi yazar.",
      "Sinyal zayıfsa yürüyüşü önceden indir; eserler çevrimdışı da açılır.",
      "Esere yaklaşınca söz, künyesiyle birlikte açılır.",
      "İstersen yanına kendi satırını bırak: müzenin ziyaretçi defteri.",
    ],
    kurumBaslik: "Yazar evleri, arşivler ve edebiyat müzeleri için",
    kurum: "Her şehrin yazarlarının kendi sokaklarında beklemesini istiyoruz; bunu da onların hatırasını yaşatanlarla birlikte yapmak istiyoruz. Sözleri ve yerleri siz seçersiniz, her eser sizin adınızı taşır; gerisini biz ücretsiz yaparız.",
    magaza: "App Store’da hereby.",
    play: "Google Play’de hereby.",
    nedir: "hereby. nedir?",
    alt1: "Metinler: kamu malı baskılardan harfi harfine; konuk şairin dizesi kendi izniyle. Seçki ve yerleştirme: Berkay Doğan.",
    alt2: "Reklam yok · Beğeni yok · Sıralama yok",
    atolye: "Berkay Doğan’ın by. atölyesinden",
  },
  en: {
    baslik: "A museum without walls",
    giris1: "The works hang where they belong. No ticket, no opening hours, no queue. One rule: you have to go to the work.",
    giris2: "hereby. is a small app by the Istanbul poet Berkay Doğan. A line is left at a place, and only someone who walks there can read it. The Open-Air Museum of Literature lives inside the app: writers’ words wait in the streets, on the shores and at the houses they wrote about. The words are not on this page; you have to go there.",
    acilis: "Opened on 21 December 2026.",
    canli: "live",
    kilit: "Opens only there",
    harita: "Open in Maps",
    ilkeBaslik: "Collection principles",
    ziyaret: [
      "Get hereby. and pick a room on the map; it shows the distance and time.",
      "If the signal is weak, download the walk first; the works open offline too.",
      "When you reach a work, the words open with their credit line.",
      "If you like, leave a line of your own beside it: the museum’s visitors’ book.",
    ],
    kurumBaslik: "For writers’ houses, archives and literary museums",
    kurum: "We would like every city’s writers to wait in their own streets, and we would like to do it with the people who keep their memory. You choose the words and the places, and each work carries your name; we do the rest, free of charge.",
    magaza: "hereby. on the App Store",
    play: "hereby. on Google Play",
    nedir: "What is hereby.?",
    alt1: "Texts: copied letter for letter from printed editions; the guest poet’s line with his own permission. Selection and placement: Berkay Doğan.",
    alt2: "No ads · No likes · No rankings",
    atolye: "From by., Berkay Doğan’s studio",
  },
  fr: {
    baslik: "Un musée sans murs",
    giris1: "Les œuvres sont accrochées là où elles ont leur place. Pas de billet, pas d’horaires, pas de file d’attente. Une seule règle : il faut aller jusqu’à l’œuvre.",
    giris2: "hereby. est une petite application du poète stambouliote Berkay Doğan. Une phrase est laissée dans un lieu, et seule la personne qui s’y rend peut la lire. Le Musée de littérature en plein air vit dans l’application : les mots des écrivains attendent dans les rues, sur les rivages et devant les maisons dont ils ont parlé. Les mots ne sont pas sur cette page ; il faut y aller.",
    acilis: "Ouvert le 21 décembre 2026.",
    canli: "en place",
    kilit: "Ne s’ouvre que sur place",
    harita: "Ouvrir dans Plans",
    ilkeBaslik: "Principes de la collection",
    ziyaret: [
      "Téléchargez hereby. et choisissez une salle sur la carte ; la distance et la durée s’affichent.",
      "Si le réseau est faible, téléchargez la promenade à l’avance ; les œuvres s’ouvrent aussi hors ligne.",
      "En arrivant devant une œuvre, les mots s’ouvrent avec leur référence.",
      "Si vous le souhaitez, laissez votre propre phrase à côté : le livre d’or du musée.",
    ],
    kurumBaslik: "Pour les maisons d’écrivains, les archives et les musées littéraires",
    kurum: "Nous aimerions que les écrivains de chaque ville attendent dans leurs propres rues, et le faire avec celles et ceux qui gardent leur mémoire. Vous choisissez les mots et les lieux, chaque œuvre porte votre nom ; nous faisons le reste, gratuitement.",
    magaza: "hereby. sur l’App Store",
    play: "hereby. sur Google Play",
    nedir: "Qu’est-ce que hereby. ?",
    alt1: "Textes : recopiés lettre pour lettre d’éditions du domaine public ; le vers du poète invité avec son accord. Sélection et mise en place : Berkay Doğan.",
    alt2: "Pas de publicité · Pas de likes · Pas de classement",
    atolye: "De by., l’atelier de Berkay Doğan",
  },
} as const;

/* Gece yarısı köprüsü (Berkay 17 Ara kararı: geçmiş zaman "opened", FR "la nuit du Nouvel An"; iki dil de nowby.co/en/midnight'e gider; TR'de yok). */
const GECE_YARISI = "https://nowby.co/en/midnight";
const KOPRU: Partial<Record<Dil, string>> = {
  en: "The museum opened on the longest night of the year, December 21; see what plays at midnight in every time zone on New Year’s Eve",
  fr: "Le musée a ouvert la nuit la plus longue de l’année, le 21 décembre ; découvrez ce qui passe à minuit dans chaque fuseau horaire la nuit du Nouvel An",
};

const ILKELER: Record<Dil, { b: string; a: string }[]> = {
  tr: [
    { b: "Yalnız yayımlanmış söz", a: "Her eser yayımlanmış bir baskıdan harfi harfine alınır ve ikinci bir kaynakla karşılaştırılır. Atfedilen ya da uydurma söz yok." },
    { b: "Kendi dilinde", a: "Carriego İspanyolca, Orhan Veli Türkçe. Çeviri ancak bizimse ya da izinliyse, çevirmenin adıyla." },
    { b: "Doğru yer", a: "Söz, andığı sokağa, kıyıya ya da yazıldığı eve gider. Yer bağı bizim yorumumuzsa bunu açıkça söyleriz." },
    { b: "Telif", a: "Kamu malı metinler; yaşayan ya da telifli yazar yalnız kendi ya da mirasçısının izniyle." },
    { b: "Kurum karar verir", a: "Bir yazar eviyle ya da müzeyle çalıştığımızda her metni ve her yeri onlar onaylar; eser onların adını taşır." },
    { b: "Satılık değil", a: "Okumak ücretsiz; reklam, beğeni, sıralama yok. Ortak istediği gün eser kaldırılır." },
  ],
  en: [
    { b: "Only published words", a: "Every work is copied letter for letter from a published edition and checked against a second source. No paraphrases, no “attributed” quotes." },
    { b: "In the original language", a: "Carriego stays in Spanish, Orhan Veli in Turkish. A translation only if it is ours or permitted, with the translator’s name." },
    { b: "Where the words belong", a: "A line goes to the street, shore or house it speaks of, or where it was written. If the link is our reading, we say so." },
    { b: "Copyright", a: "Works whose copyright has expired where we place them; living or protected writers only with their own or their heirs’ permission." },
    { b: "The partner decides", a: "When we work with a writer’s house or a museum, they approve every text and place, and the work carries their name." },
    { b: "Nothing to sell", a: "Free to read; no ads, likes or rankings. Any work is removed the day a partner asks." },
  ],
  fr: [
    { b: "Seulement des mots publiés", a: "Chaque œuvre est recopiée lettre pour lettre d’une édition publiée et vérifiée avec une seconde source. Pas de paraphrase, pas de citation « attribuée »." },
    { b: "Dans la langue d’origine", a: "Carriego reste en espagnol, Hugo en français, Orhan Veli en turc. Une traduction seulement si elle est la nôtre ou autorisée, avec le nom du traducteur." },
    { b: "Là où les mots ont leur place", a: "Une phrase va à la rue, au rivage ou à la maison dont elle parle, ou là où elle a été écrite. Si le lien relève de notre lecture, nous le disons." },
    { b: "Droits d’auteur", a: "Des textes du domaine public ; les auteurs vivants ou protégés seulement avec leur accord ou celui de leurs ayants droit." },
    { b: "Le partenaire décide", a: "Quand nous travaillons avec une maison d’écrivain ou un musée, il approuve chaque texte et chaque lieu, et l’œuvre porte son nom." },
    { b: "Rien à vendre", a: "Lecture gratuite ; ni publicité, ni likes, ni classement. Une œuvre est retirée le jour où un partenaire le demande." },
  ],
};

const DIL_YOL: Record<Dil, string> = { tr: "/hereby/muze", en: "/en/hereby/museum", fr: "/fr/hereby/musee" };
const DIL_AD: Record<Dil, string> = { tr: "Türkçe", en: "English", fr: "Français" };

function haritaLink(e: Eser) {
  return `https://maps.apple.com/?ll=${e.lat},${e.lon}&q=${encodeURIComponent(e.yer)}`;
}

export function AcikHavaMuzesi({ dil }: { dil: Dil }) {
  const m = METIN[dil];
  const kenar = "max(16px, env(safe-area-inset-left, 0px))";
  const govde: React.CSSProperties = { ...serif, fontSize: "clamp(1.12rem, 2.5vw, 1.35rem)", lineHeight: 1.55, opacity: 0.88, textWrap: "pretty" };
  return (
    <main lang={dil} style={{ color: KAGIT, position: "relative" }}>
      <style>{`
        .ahm-eserler{display:grid;gap:0 2rem;grid-template-columns:minmax(0,1fr)}
        .ahm-cift{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr)}
        @media (min-width:700px){.ahm-eserler{grid-template-columns:repeat(3,minmax(0,1fr))}.ahm-cift{grid-template-columns:repeat(2,minmax(0,1fr))}}
      `}</style>

      <MuzeGece dil={dil} />
      <MuzeIlkEkran dil={dil} adimlar={m.ziyaret} />

      <section style={{ maxWidth: 760, margin: "0 auto", padding: `max(84px, 9vh) ${kenar} 1.2rem` }}>
        <h2 style={{ ...manset, fontSize: "clamp(2.2rem, 5.5vw, 3.4rem)", lineHeight: 1.02, margin: "0 0 1.2rem", letterSpacing: "-0.03em" }}>{m.baslik}.</h2>
        <p style={{ ...govde, fontStyle: "italic" }}>{m.giris1}</p>
        <p style={{ ...govde, marginTop: "0.8rem" }}>{m.giris2}</p>
        <p style={{ ...etiket, marginTop: "1.2rem" }}>{m.acilis}</p>
        {/* Duvar yazısı: Berkay'ın manifestosu. Yalnız Türkçe sayfada; dizeler çevrilmez, kurumları bağlamaz. */}
        {dil === "tr" && (
          <Link href="/hereby/muze/manifesto/" style={{ display: "block", marginTop: "2.4rem", padding: "1.5rem 0", borderTop: CIZGI, borderBottom: CIZGI, color: KAGIT, textDecoration: "none" }}>
            <span style={{ ...manset, display: "block", fontSize: "clamp(1.7rem, 4.4vw, 2.4rem)", lineHeight: 1.15, letterSpacing: "-0.02em" }}>“Benim sınırım uçsuz bucaksız.”</span>
            <span style={{ ...etiket, display: "block", marginTop: "0.7rem" }}>Duvar yazısı: On İki Vuruş, Berkay Doğan · <span style={{ color: KAGIT, textDecoration: "underline", textUnderlineOffset: 4 }}>Oku</span></span>
          </Link>
        )}
      </section>

      {KANATLAR.map((k) => (
        <section key={k.ad.tr} style={{ maxWidth: 980, margin: "0 auto", padding: `2.6rem ${kenar} 0` }}>
          <h2 style={{ ...manset, fontSize: "clamp(2.2rem, 5.5vw, 3.4rem)", lineHeight: 1.02, margin: 0, letterSpacing: "-0.03em" }}>{k.ad[dil]}</h2>
          <p style={{ ...serif, fontStyle: "italic", opacity: 0.7, margin: "0.35rem 0 0" }}>{k.alt[dil]}</p>
          {k.sayfa && <p style={{ margin: "0.7rem 0 0" }}><Link href={dil === "tr" ? k.sayfa.href : k.sayfa.hrefEn} hrefLang={dil === "tr" ? "tr" : "en"} style={{ fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.88rem", fontWeight: 600, color: KAGIT, textDecoration: "underline", textUnderlineOffset: 3 }}>{k.sayfa.ad[dil]} →</Link></p>}
          {k.salonlar.map((s) => (
            <div key={s.yazar} style={{ marginTop: "1.8rem" }}>
              <p style={{ ...etiket, marginBottom: "0.4rem" }}>{s.yillarDil?.[dil] ?? s.yillar} · {m.canli}</p>
              <h3 style={{ ...manset, fontSize: "clamp(1.6rem, 4vw, 2.2rem)", lineHeight: 1.1, margin: 0, letterSpacing: "-0.02em" }}>{s.yazar}</h3>
              <p style={{ maxWidth: 680, opacity: 0.75, lineHeight: 1.55, margin: "0.5rem 0 0.4rem" }}>{s.aciklama[dil]}</p>
              {s.ortak ? <p style={{ ...serif, fontStyle: "italic", color: TURKUAZ, margin: "0 0 0.9rem" }}>{s.ortak[dil]}</p> : <div style={{ height: "0.5rem" }} />}
              {s.sayfa && <p style={{ margin: "-0.4rem 0 0.9rem" }}><Link href={s.sayfa.href} lang={s.sayfa.href.includes("paris") ? "fr" : s.sayfa.href.includes("dublin") ? "en" : s.sayfa.href.includes("lisboa") ? "pt" : "es"} style={{ fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.88rem", fontWeight: 600, color: KAGIT, textDecoration: "underline", textUnderlineOffset: 3 }}>{s.sayfa.ad[dil]} →</Link></p>}
              {s.cift && (
                <figure style={{ margin: "0.4rem 0 1.4rem" }}>
                  <div className="ahm-cift">
                    {s.cift.map((c) => (
                      <div key={c.src}>
                        <Image src={c.src} alt={c.alt[dil]} width={c.w} height={c.h} sizes="(min-width:700px) 474px, 92vw" style={{ display: "block", width: "100%", height: "auto", aspectRatio: "3 / 2", objectFit: "cover" }} />
                        <p style={{ ...etiket, margin: "0.5rem 0 0" }}>{c.not[dil]}</p>
                      </div>
                    ))}
                  </div>
                  <figcaption style={{ ...serif, fontStyle: "italic", opacity: 0.7, marginTop: "0.6rem" }}>{s.kunye?.[dil]}</figcaption>
                </figure>
              )}
              <ol className="ahm-eserler" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {s.eserler.map((e) => (
                  <li key={e.yer + e.eser} style={{ borderTop: CIZGI, padding: "1rem 0 0.4rem", display: "grid", gap: "0.25rem" }}>
                    <span style={{ ...manset, fontSize: "1.45rem", lineHeight: 1.15, letterSpacing: "-0.01em" }}><span aria-hidden style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: KIZIL, marginRight: 9, verticalAlign: "0.22em" }} />{(dil === "fr" && e.yerFr) || (dil !== "tr" && e.yerEn) || e.yer}</span>
                    <span style={{ ...serif, fontStyle: "italic", fontSize: "0.92rem", opacity: 0.75 }}>{e.eser}</span>
                    <span style={{ fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: "0.82rem", color: SOLUK, display: "flex", justifyContent: "space-between", gap: "0.6rem", flexWrap: "wrap", marginTop: "0.2rem" }}>
                      <span>{m.kilit}</span>
                      <a href={haritaLink(e)} target="_blank" rel="noopener noreferrer" style={{ color: KAGIT, textDecoration: "underline", textUnderlineOffset: 3 }}>{m.harita}</a>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>
      ))}

      <section style={{ maxWidth: 760, margin: "0 auto", padding: `3rem ${kenar} 0` }}>
        <p style={{ ...etiket, marginBottom: "1rem" }}>{m.ilkeBaslik}</p>
        <div style={{ borderBottom: CIZGI }}>
          {ILKELER[dil].map((y) => (
            <div key={y.b} style={{ padding: "1.1rem 0", borderTop: CIZGI, display: "grid", gap: "0.25rem" }}>
              <span style={{ fontWeight: 600 }}>{y.b}</span>
              <span style={{ opacity: 0.7, fontSize: "0.95rem", lineHeight: 1.5 }}>{y.a}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 760, margin: "0 auto", padding: `3rem ${kenar} 0` }}>
        <p style={{ ...etiket, marginBottom: "0.8rem" }}>{m.kurumBaslik}</p>
        <p style={govde}>{m.kurum}</p>
        <p style={{ marginTop: "1.6rem", display: "flex", gap: "0.8rem", flexWrap: "wrap", alignItems: "center" }}>
          <a href={HEREBY_APP_STORE} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 14, height: 56, padding: "0 8px 0 28px", borderRadius: 999, background: KAGIT, color: MUREKKEP, fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: 15, fontWeight: 600, textDecoration: "none" }}>
            {m.magaza}
            <span aria-hidden style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, #2E6FA7, ${TURKUAZ})`, color: "#fff" }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </a>
          <a href={HEREBY_PLAY} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", height: 56, padding: "0 24px", borderRadius: 999, border: "1px solid rgba(234,242,249,.3)", color: KAGIT, fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: 15, fontWeight: 600, textDecoration: "none" }}>{m.play}</a>
          <a href="mailto:hello@berkaydogan.co" style={{ display: "inline-flex", alignItems: "center", height: 56, padding: "0 24px", borderRadius: 999, border: "1px solid rgba(234,242,249,.3)", color: KAGIT, fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: 15, fontWeight: 600, textDecoration: "none" }}>hello@berkaydogan.co</a>
          <Link href={dil === "tr" ? "/hereby" : "/en/hereby"} style={{ display: "inline-flex", alignItems: "center", height: 56, padding: "0 24px", borderRadius: 999, border: "1px solid rgba(234,242,249,.3)", color: KAGIT, fontFamily: "var(--font-etiket), system-ui, sans-serif", fontSize: 15, fontWeight: 600, textDecoration: "none" }}>{m.nedir}</Link>
        </p>
      </section>

      {KOPRU[dil] && (
        <section style={{ maxWidth: 760, margin: "0 auto", padding: `3rem ${kenar} 0` }}>
          <p style={govde}>
            {KOPRU[dil]} → <a href={GECE_YARISI} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 4 }}>nowby.co/en/midnight</a>
          </p>
        </section>
      )}

      <footer style={{ maxWidth: 760, margin: "0 auto", padding: `3.5rem ${kenar} 4rem`, textAlign: "center", opacity: 0.6, fontSize: "0.9rem", lineHeight: 1.6 }}>
        <p>{m.alt1}</p>
        <p style={{ marginTop: "0.4rem" }}>{m.alt2}</p>
        <p style={{ marginTop: "0.4rem" }}><Link href="/by" style={{ color: "inherit" }}>{m.atolye}</Link></p>
        <p style={{ marginTop: "0.5rem" }}>
          {(["tr", "en", "fr"] as const).filter((d) => d !== dil).map((d, i) => (
            <span key={d}>{i ? " · " : ""}<Link href={DIL_YOL[d]} lang={d} style={{ color: "inherit" }}>{DIL_AD[d]}</Link></span>
          ))}
        </p>
      </footer>
    </main>
  );
}
