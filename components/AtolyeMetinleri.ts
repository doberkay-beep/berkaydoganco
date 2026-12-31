import type { AtolyeMetin } from "./AtolyeSayfa";
import { HEREBY_APP_STORE, HEREBY_PLAY, NOWBY_APP_STORE, NOWBY_MS_STORE, NOWBY_PLAY, FRAMEBY_APP_STORE, FRAMEBY_PLAY } from "@/lib/site";

/* by. sayfasının metinleri. Uygulama metinleri onaylı kaynaklardan:
   adımlar HerebyTanitim / WrittenbySayfa'dan, cihaz satırları NowbySayfa'dan, ilkeler "Dört soru"dan ve writtenby sayfasından. */

const MOR = "#E5382C";
const TURUNCU = "#E5382C";

export const ATOLYE_TR: AtolyeMetin = {
  dil: "tr",
  vitrin: [
    { id: "hereby", ad: "hereby", islev: "konuma bırakılan satırlar", soru: "Nerede?", href: "/hereby/", tur: "telefon", gorsel: "/by/hereby-koyu.jpg", gorselAlt: "hereby. ekranı",
      cumle: "Aklından geçen satırı geçtiğin yere bırak. Onu yalnızca oraya gelen biri okuyabilir.",
      platform: "iPhone · Apple Watch · Android",
      rozetler: [{ magaza: "app-store", href: HEREBY_APP_STORE }, { magaza: "google-play", href: HEREBY_PLAY }] },
    { id: "nowby", ad: "nowby", islev: "radyolarda şu an çalan şarkılar", soru: "Ne zaman?", href: "/nowby/", tur: "telefon", gorsel: "/by/cihaz/iphone.jpg", gorselAlt: "nowby. ekranı",
      cumle: "Radyolarda şu an ne çalıyor? Yayınlarını paylaşmamıza izin veren radyolar tek ekranda, canlı.",
      platform: "iPhone · iPad · Mac · Apple TV · Apple Watch · CarPlay · Android · Windows",
      rozetler: [{ magaza: "app-store", href: NOWBY_APP_STORE }, { magaza: "google-play", href: NOWBY_PLAY }, { magaza: "microsoft-store", href: NOWBY_MS_STORE }] },
    { id: "frameby", ad: "frameby", islev: "şehir kareleri, canlı radyo", soru: "Hangi kare?", href: "/frameby/", tur: "kare", gorsel: "/frameby/kareler/iph-20240418-051.jpg", gorselAlt: "frameby. karesi: Arnavutköy",
      cumle: "Bir şehrin karesi, o anın radyosu. İstanbul'dan gerçek yerler, gerçek saatler; arkada bir radyo canlı çalar.",
      platform: "iPhone · iPad · Mac · Apple TV · Android · Google TV",
      rozetler: [{ magaza: "app-store", href: FRAMEBY_APP_STORE }, { magaza: "google-play", href: FRAMEBY_PLAY }] },
    { id: "writtenby", ad: "writtenby", islev: "dünyanın yazdığı kitap", soru: "Kim?", href: "/writtenby/", tur: "telefon", gorsel: "/writtenby/poster-2027.jpg", gorselAlt: "writtenby. ekranı",
      cumle: "Dünyanın yazdığı kitap. Her gün herkese aynı soru; bulunduğun yerden tek bir satır.",
      platform: "iPhone · Android", icinde: "hereby.'nin içinde" },
  ],
  birlikte: "Birlikte çalışmak",
  alt: "Şair ve yazar Berkay Doğan'ın atölyesi",
  giris: "Beğenisiz, takipçisiz, sonsuz akışsız. Seni telefondan alıp bir yere, bir âna götüren uygulamalar.",
  byEtiket: "by ne demek",
  by: [
    "<em>by</em>, bir şeyin yanında durmak demek: bir yerin, bir ânın.",
    "<em>by</em>, bir şeyin aracılığıyla yaşamak demek: bir satırla, bir frekansla.",
    "Ve <em>by</em>, bir imza: <em>written by</em>. Bu atölyeden çıkan her iş, bir yazarın imzasını taşır.",
  ],
  islerEtiket: "Atölyenin işleri",
  isler: [
    {
      id: "hereby", ad: "hereby", renk: MOR, soru: "Nerede?", href: "/hereby", link: "hereby.'yi tanı",
      m: "Aklından geçen satırı geçtiğin yere bırak. Onu yalnızca oraya gelen biri okuyabilir. Kitaplardan satırlarla şiir yürüyüşleri, zaman kapsülleri, kendine notlar.",
      ilke: "Hiçbir iz sayılmaz, sıralanmaz.",
      durum: [
        { c: "iPhone · Apple Watch", d: "App Store'da", href: "https://apps.apple.com/app/id6825787016" },
        { c: "Android", d: "Google Play'de", href: "https://play.google.com/store/apps/details?id=co.berkaydogan.hereby" },
        { c: "Web", d: "Işık haritası", href: "/hereby" },
      ],
      video: "/by/hereby-koyu.mp4", poster: "/by/hereby-koyu.jpg", telefon: "hereby. uygulamasının ekranı",
      adimlar: [
        { b: "Bırak.", s: "Bir vapur iskelesinde, bir merdivende, bir sahilde aklından geçeni yaz. En fazla 280 karakter." },
        { b: "Yürü.", s: "İzler haritada kilitli durur. Uzaktan okumak yok: yaklaşık 300 metreye gelince açılır." },
        { b: "Oku, yanına bırak.", s: "Aynı köşede, farklı yıllarda yaşamış insanların sessiz sohbeti: \"Ben de burada…\"" },
      ],
    },
    {
      id: "nowby", ad: "nowby", renk: TURUNCU, soru: "Ne zaman?", href: "/nowby", link: "nowby'ı tanı",
      m: "Radyolarda şu an ne çalıyor? Yayınlarını paylaşmamıza izin veren radyolar tek ekranda, canlı. Gerçek sayıma dayanan listeler, dünyanın radyoları, kitaplardan dizelerle Frekans Falı.",
      ilke: "Şarkıları sayar, insanları değil.",
      durum: [
        { c: "iPhone · iPad · Mac · Apple TV · Apple Watch · CarPlay", d: "App Store'da", href: "https://apps.apple.com/app/id6825787056" },
        { c: "Windows", d: "Microsoft Store'da", href: "https://apps.microsoft.com/detail/9PFGNB14G620" },
        { c: "Android", d: "Google Play'de", href: "https://play.google.com/store/apps/details?id=co.nowby.app" },
        { c: "Web", d: "nowby.co", href: "https://nowby.co" },
      ],
      cihazBaslik: "Her ekranda aynı radyo, aynı şarkı.",
      cihazlar: [
        { tur: "tv", c: "Apple TV", b: "Salonda, kocaman.", s: "Kanepeden okunan şarkı adları.", alt: "nowby. Apple TV'de: şu an çalan şarkı büyük ekranda" },
        { tur: "mac", c: "Mac", b: "Masanda, yan panelde.", s: "Kenar çubuğu, şarkı kartları, altta boydan boya çalar.", alt: "nowby. Mac'te: kenar çubuğu ve radyo kartları" },
        { tur: "ipad", c: "iPad", b: "Kucağında, üç sütun.", s: "Kenar çubuğu, şarkı kartları ve büyük çalar aynı ekranda.", alt: "nowby. iPad'de: üç sütunlu ekran" },
        { tur: "iphone", c: "iPhone", b: "Cebinde, canlı.", s: "İzin veren radyolar, şu an çalan şarkılarıyla.", alt: "nowby. iPhone'da: canlı radyo listesi" },
        { tur: "saat", c: "Apple Watch", b: "Bileğinde, tek dokunuş.", s: "Telefondaki çaların kumandası; şarkıyı oradan yakala.", alt: "nowby. Apple Watch'ta: çalan şarkı ve Yakala düğmesi" },
      ],
    },
    {
      id: "frameby", ad: "frameby", renk: MOR, soru: "Hangi kare?", href: "/frameby", link: "frameby.'yi tanı",
      m: "Ekranında yavaşça akan zaman kareleri: İstanbul'dan gerçek yerler, gerçek saatler. Her kare dört dakika kalır; arkada bir radyo canlı çalar. Günde on iki kare, sonra gün baştan.",
      ilke: "Bak, dinle, geç.",
      durum: [
        { c: "iPhone · iPad · Mac · Apple TV", d: "App Store'da", href: "https://apps.apple.com/app/frameby/id6839284183" },
        { c: "Android · Google TV", d: "Google Play'de", href: "https://play.google.com/store/apps/details?id=co.berkaydogan.frameby" },
      ],
      adimlar: [
        { b: "Dört dakikada bir kare.", s: "Kare gelir, durur, yavaşça bir sonrakine çözülür. Kaydırmak yok, beğenmek yok; pencereden bakar gibi." },
        { b: "Köşede yalnız yer ve saat.", s: "Karenin nerede ve saat kaçta çekildiği. Başka hiçbir şey." },
        { b: "Arkada canlı radyo.", s: "Her karenin bir radyosu var; o an ne çalıyorsa o. Kayıt yok, tekrar yok; şarkının adı köşede görünür." },
      ],
    },
    {
      id: "writtenby", ad: "writtenby", renk: MOR, soru: "Kim?", href: "/writtenby", link: "writtenby.'yi tanı",
      m: "Dünyanın yazdığı kitap. Her gün herkese aynı soru; bulunduğun yerden tek bir satır. Satırını yalnızca oraya gelenler okur. Yıl bitince bu satırlardan basılı bir kitap kurulur; izin vermediğin hiçbir satır basılmaz. İlk kitap: Dünya 2027.",
      ilke: "Kitaba girmek bir ödül değil, bir derleme kararı.",
      durum: [
        { c: "iPhone", d: "hereby.'nin içinde", href: "https://apps.apple.com/app/id6825787016" },
        { c: "Dünya 2027", d: "Kitap başladı" },
        { c: "Android", d: "hereby.'nin içinde", href: "https://play.google.com/store/apps/details?id=co.berkaydogan.hereby" },
      ],
      video: "/writtenby/ekran-2027.mp4", poster: "/writtenby/poster-2027.jpg", telefon: "writtenby. ekranı: günün sorusu, tek satır ve basım izni",
      adimlar: [
        { b: "Günün sorusu.", s: "Her sabah herkese aynı soru gelir. İstersen soruyu bırakıp özgür bir satır da yazabilirsin." },
        { b: "Tek satır.", s: "Bulunduğun yerden, en fazla 140 karakter. Günde yalnız bir satır; yazdıktan sonra değişmez." },
        { b: "Yıl bitince kitap.", s: "Satırlar Berkay Doğan tarafından derlenir ve basılı bir kitap olur. Satırın kitaba girerse bunu uygulamada, Satırlarım'da görürsün." },
      ],
      ek: { etiket: "İkinci katman", link: "Sanatçılar", href: "/writtenby/sanatcilar" },
    },
  ],
  soruEtiket: "Dört soru",
  soruBaslik: "Bu atölyeden bir uygulama çıkacaksa, dört soruya da \"evet\" demek zorunda.",
  sorular: [
    { b: "Gerçek bir soru.", s: "İnsanın kendine sorduğu bir soruya cevap veriyor mu?", h: "“Burada ne düşünmüştüm?”", n: "“Şu an radyoda ne çalıyor?”" },
    { b: "Seni dışarı çağırır.", s: "Telefonu bırakıp bir yere, bir âna, bir insana götürüyor mu?", h: "Bir iz yalnızca oraya yürüyünce açılır.", n: "Gözünü ekrandan alır, kulağını şehre verir." },
    { b: "Kimseyi sayıya çevirmez.", s: "Beğeni, takipçi, sonsuz akış olmadan yaşayabiliyor mu?", h: "Hiçbir iz sayılmaz, sıralanmaz.", n: "Şarkıları sayar, insanları değil." },
    { b: "İçinde bir söz taşır.", s: "İçinde bir yazarın sözü var mı?", h: "Her durakta kitaplardan bir satır.", n: "Frekans Falı'nda kitaplardan bir dize." },
  ],
  kapanis: "Önce sözler, sonra frekanslar.",
  ilkeler: "Reklam yok · Beğeni yok · Takipçi yok",
  studio: "Stüdyoyla çalış: uygulama ve web siteleri", studioHref: "/studio",
  anaSayfa: "/",
  kanal: {
    etiket: "by. studio · YouTube",
    baslik: "Atölyeden videolar: her cuma nowby. Dünya Listesi, hereby. rotaları ve uygulamaların tanıtımları.",
    video: "Ah0DjSb5ihw", videoBaslik: "by. studio — seni dışarı çağıran küçük uygulamalar",
    alt: "Kanal fragmanı, 45 saniye.",
    link: "Kanalı aç: @made.by.berkay", href: "https://www.youtube.com/@made.by.berkay",
  },
};

export const ATOLYE_EN: AtolyeMetin = {
  dil: "en",
  vitrin: [
    { id: "hereby", ad: "hereby", islev: "lines left at places", soru: "Where?", href: "/en/hereby/", tur: "telefon", gorsel: "/by/hereby-koyu-en.jpg", gorselAlt: "hereby. screen",
      cumle: "Leave the line on your mind at the place you pass. Only someone who comes to that place can read it.",
      platform: "iPhone · Apple Watch · Android",
      rozetler: [{ magaza: "app-store", href: HEREBY_APP_STORE }, { magaza: "google-play", href: HEREBY_PLAY }] },
    { id: "nowby", ad: "nowby", islev: "what radios are playing now", soru: "When?", href: "/en/nowby/", tur: "telefon", gorsel: "/by/cihaz/iphone-en.jpg", gorselAlt: "nowby. screen",
      cumle: "What is playing on the radio right now? Stations that gave us permission to share their broadcasts, on one screen, live.",
      platform: "iPhone · iPad · Mac · Apple TV · Apple Watch · CarPlay · Android · Windows",
      rozetler: [{ magaza: "app-store", href: NOWBY_APP_STORE }, { magaza: "google-play", href: NOWBY_PLAY }, { magaza: "microsoft-store", href: NOWBY_MS_STORE }] },
    { id: "frameby", ad: "frameby", islev: "city frames, live radio", soru: "Which frame?", href: "/en/frameby/", tur: "kare", gorsel: "/frameby/kareler/iph-20240418-051.jpg", gorselAlt: "A frameby. frame: Arnavutköy",
      cumle: "A frame of a city, the radio of that moment. Real places in Istanbul, real hours, with a radio station playing live behind it.",
      platform: "iPhone · iPad · Mac · Apple TV · Android · Google TV",
      rozetler: [{ magaza: "app-store", href: FRAMEBY_APP_STORE }, { magaza: "google-play", href: FRAMEBY_PLAY }] },
    { id: "writtenby", ad: "writtenby", islev: "a book written by the world", soru: "Who?", href: "/en/writtenby/", tur: "telefon", gorsel: "/writtenby/poster-2027-en.jpg", gorselAlt: "writtenby. screen",
      cumle: "A book written by the world. Every day, the same question for everyone; one line from where you stand.",
      platform: "iPhone · Android", icinde: "Inside hereby." },
  ],
  birlikte: "Work together",
  alt: "The workshop of poet and writer Berkay Doğan",
  giris: "No likes, no followers, no endless feed. Apps that take you off your phone and into a place, a moment.",
  byEtiket: "What by means",
  by: [
    "<em>by</em> means standing beside something: a place, a moment.",
    "<em>by</em> means living through something: a line, a frequency.",
    "And <em>by</em> is a signature: <em>written by</em>. Everything that leaves this workshop carries a writer's signature.",
  ],
  islerEtiket: "From the workshop",
  isler: [
    {
      id: "hereby", ad: "hereby", renk: MOR, soru: "Where?", href: "/en/hereby", link: "Meet hereby.",
      m: "Leave the line on your mind at the place you pass. Only someone who comes to that place can read it. Poetry walks with lines from the books, time capsules, notes to self.",
      ilke: "No trace is counted or ranked.",
      durum: [
        { c: "iPhone · Apple Watch", d: "On the App Store", href: "https://apps.apple.com/app/id6825787016" },
        { c: "Android", d: "On Google Play", href: "https://play.google.com/store/apps/details?id=co.berkaydogan.hereby" },
        { c: "Web", d: "Map of lights", href: "/en/hereby" },
      ],
      video: "/by/hereby-koyu-en.mp4", poster: "/by/hereby-koyu-en.jpg", telefon: "The hereby. app screen",
      adimlar: [
        { b: "Leave.", s: "On a ferry pier, on a staircase, by the sea: write what is on your mind. 280 characters at most." },
        { b: "Walk.", s: "Traces stay locked on the map. No reading from afar: they open when you are about 300 metres away." },
        { b: "Read, and leave one beside it.", s: "The quiet conversation of people who lived on the same corner in different years: \"I was here too…\"" },
      ],
    },
    {
      id: "nowby", ad: "nowby", renk: TURUNCU, soru: "When?", href: "/en/nowby", link: "Meet nowby.",
      m: "What is playing on the radio right now? Stations that gave us permission to share their broadcasts, on one screen, live. Charts built on real airplay counts, the world's radio, and a Frequency Fortune with lines from the books.",
      ilke: "It counts songs, not people.",
      durum: [
        { c: "iPhone · iPad · Mac · Apple TV · Apple Watch · CarPlay", d: "On the App Store", href: "https://apps.apple.com/app/id6825787056" },
        { c: "Windows", d: "On the Microsoft Store", href: "https://apps.microsoft.com/detail/9PFGNB14G620" },
        { c: "Android", d: "On Google Play", href: "https://play.google.com/store/apps/details?id=co.nowby.app" },
        { c: "Web", d: "nowby.co", href: "https://nowby.co" },
      ],
      cihazBaslik: "The same station, the same song on every screen.",
      cihazlar: [
        { tur: "tv", c: "Apple TV", b: "In the living room, huge.", s: "Song titles you can read from the couch.", alt: "nowby. on Apple TV: the song playing now on the big screen" },
        { tur: "mac", c: "Mac", b: "On your desk, in a side panel.", s: "A sidebar, song cards and a full-width player along the bottom.", alt: "nowby. on Mac: sidebar and station cards" },
        { tur: "ipad", c: "iPad", b: "On your lap, three columns.", s: "Sidebar, song cards and the big player on one screen.", alt: "nowby. on iPad: three-column layout" },
        { tur: "iphone", c: "iPhone", b: "In your pocket, live.", s: "Stations that gave permission, with the song playing right now.", alt: "nowby. on iPhone: the live station list" },
        { tur: "saat", c: "Apple Watch", b: "On your wrist, one tap.", s: "A remote for the player on your phone; catch the song from there.", alt: "nowby. on Apple Watch: the song playing and the Catch button" },
      ],
    },
    {
      id: "frameby", ad: "frameby", renk: MOR, soru: "Which frame?", href: "/en/frameby", link: "Meet frameby.",
      m: "Time frames that drift slowly across your screen: real places in Istanbul, real hours. Each frame stays four minutes while a radio station plays live behind it. Twelve frames a day, then the day begins again.",
      ilke: "Look, listen, let it pass.",
      durum: [
        { c: "iPhone · iPad · Mac · Apple TV", d: "On the App Store", href: "https://apps.apple.com/app/frameby/id6839284183" },
        { c: "Android · Google TV", d: "On Google Play", href: "https://play.google.com/store/apps/details?id=co.berkaydogan.frameby" },
      ],
      adimlar: [
        { b: "One frame every four minutes.", s: "A frame arrives, stays, and slowly dissolves into the next. No scrolling, no liking; like looking out of a window." },
        { b: "Only place and time in the corner.", s: "Where the frame was taken, and at what hour. Nothing else." },
        { b: "Live radio behind it.", s: "Every frame has a station, playing whatever is on right now. No recordings, no loops; the song title shows in the corner." },
      ],
    },
    {
      id: "writtenby", ad: "writtenby", renk: MOR, soru: "Who?", href: "/en/writtenby", link: "Meet writtenby.",
      m: "A book written by the world. Every day, the same question for everyone; one line from where you stand. Only those who come to that place can read it. Once the year is over, the lines become a printed book, and no line is printed without permission. First book: World 2027.",
      ilke: "Getting into the book isn't a prize, it's an editorial choice.",
      durum: [
        { c: "iPhone", d: "Inside hereby.", href: "https://apps.apple.com/app/id6825787016" },
        { c: "World 2027", d: "The book has begun" },
        { c: "Android", d: "Inside hereby.", href: "https://play.google.com/store/apps/details?id=co.berkaydogan.hereby" },
      ],
      video: "/writtenby/ekran-2027-en.mp4", poster: "/writtenby/poster-2027-en.jpg", telefon: "The writtenby. screen: the question of the day, one line and print permission",
      adimlar: [
        { b: "The question of the day.", s: "Every morning everyone gets the same question. You can also skip it and write a free line." },
        { b: "One line.", s: "From where you are, up to 140 characters. Only one line a day; it can't be changed once written." },
        { b: "A book once the year is over.", s: "Berkay Doğan compiles the lines into a printed book. If your line is in it, you'll see that in the app, under My lines." },
      ],
      ek: { etiket: "The second layer", link: "Artists", href: "/en/writtenby/artists" },
    },
  ],
  soruEtiket: "Four questions",
  soruBaslik: "For an app to leave this workshop, it has to answer \"yes\" to all four.",
  sorular: [
    { b: "A real question.", s: "Does it answer a question people actually ask themselves?", h: "“What was I thinking here?”", n: "“What's on the radio right now?”" },
    { b: "It calls you outside.", s: "Does it take you off your phone, to a place, a moment, a person?", h: "A trace only opens when you walk there.", n: "It takes your eyes off the screen and gives your ears to the city." },
    { b: "It turns no one into a number.", s: "Can it live without likes, followers or an endless feed?", h: "No trace is counted or ranked.", n: "It counts songs, not people." },
    { b: "It carries words.", s: "Is there a writer's voice inside it?", h: "A line from the books at every stop.", n: "A line from the books in the Frequency Fortune." },
  ],
  kapanis: "First words, then frequencies.",
  ilkeler: "No ads · No likes · No followers",
  studio: "Work with the studio: apps and websites", studioHref: "/en/studio",
  anaSayfa: "/en",
  kanal: {
    etiket: "by. studio · YouTube",
    baslik: "Videos from the workshop: the nowby. World Chart every Friday, hereby. routes and app introductions.",
    video: "Ah0DjSb5ihw", videoBaslik: "by. studio — small apps that call you outside",
    alt: "Channel trailer, 45 seconds (in Turkish).",
    link: "Open the channel: @made.by.berkay", href: "https://www.youtube.com/@made.by.berkay",
  },
};
