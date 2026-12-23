import type { Metadata } from "next";
import { NowbyYasal, h2 } from "@/components/NowbyYasal";

export const metadata: Metadata = {
  title: { absolute: "Gizlilik Politikası — nowby." },
  description: "nowby. uygulamasının hangi bilgileri neden kullandığı: hesap yok, konum yok, reklam ve takip yok.",
  alternates: { canonical: "/nowby/gizlilik", languages: { tr: "/nowby/gizlilik", en: "/en/nowby/privacy" } },
};

export default function GizlilikPage() {
  return (
    <NowbyYasal baslik="Gizlilik politikası" guncelleme="23 Aralık 2026">
      <p>nowby'ı Berkay Doğan geliştirir. Bu sayfa; iPhone, iPad, Mac, Apple TV, Apple Watch, Android ve Windows'taki nowby. uygulamalarının ve Alexa becerisinin hangi bilgileri neden kullandığını açıklar.</p>
      <h2 style={h2}>Hesap yok</h2>
      <p>nowby. kayıt istemez. Adın, e-postan, telefon numaran ya da kesin konumun alınmaz. (Radyo sahiplerinin başvuru formu bunun tek istisnasıdır; aşağıda "Radyo başvurusu" bölümüne bak.)</p>
      <h2 style={h2}>Radyo yayınları</h2>
      <p>Bir radyoyu dinlediğinde yayın doğrudan o radyonun kendi sunucusundan çalınır; radyo, her internet bağlantısında olduğu gibi IP adresini görür. Bazı radyolarda nowby.co seni yalnızca radyonun resmî yayın adresine yönlendirir; yayın sunucumuzdan geçmez. Yayının kendisi hiçbir yerde kaydedilmez; dinlemelerin nasıl sayıldığı aşağıdaki "Dinleme sayımı" bölümünde.</p>
      <h2 style={h2}>Dinleme sayımı</h2>
      <p>nowby., radyolara "nowby üzerinden ne sıklıkta dinleniyorsunuz" sorusunun cevabını verebilmek için dinlemeleri sayar.</p>
      <p>iPhone, iPad, Mac, Apple TV, Apple Watch ve Android uygulamalarında bir radyo çalmaya başladığında sunucuya yalnızca hangi radyonun, hangi platformda dinlenmeye başladığı gider. Cihaz kimliği, rastgele bir sayı ya da seni tanımlayabilecek hiçbir bilgi gönderilmez.</p>
      <p>nowby.co'da ve nowby.co'yu açan Windows uygulamasında bir radyoyu çaldığında, aynı tarayıcıdan gelen tekrarları elemek için tarayıcında rastgele bir sayı tutulur; bu sayı radyo ve zamanla birlikte saklanır. Adınla, e-postanla ya da başka bir bilgiyle ilişkilendirilmez.</p>
      <p>Bu kayıtlar yalnızca radyo başına toplam olarak kullanılır; izin veren radyolarla yalnızca toplam rakam (ör. "geçen ay 120 dinleme") paylaşılabilir.</p>
      <h2 style={h2}>nowby.co'da ziyaret sayımı</h2>
      <p>nowby.co, hangi sayfaların açıldığını ve mağaza düğmelerine kaç kez basıldığını Vercel'in ziyaret sayacıyla sayar. Sayaç; açılan sayfayı, hangi siteden gelindiğini, ülke, bölge ve şehri, cihaz türünü, işletim sistemini ve tarayıcıyı kaydeder. Mağaza düğmelerinde ayrıca hangi mağaza olduğu ve düğmenin sayfanın neresinde durduğu kaydedilir.</p>
      <p>Bu sayım için üçüncü taraf çerezi kullanılmaz; adın ya da e-postan istenmez. Aynı ziyaretçiyi iki kez saymamak için bağlantı bilgisinden üretilen geçici bir kod kullanılır, bu kod 24 saat sonra silinir. Uygulamaların kendisinde bu sayaç yoktur; yalnızca nowby.co sayfaları açıldığında çalışır (Windows uygulaması ve iPhone uygulamasının nowby.co'dan açtığı sayfalar dahil).</p>
      <h2 style={h2}>Şarkı bilgileri ve arama</h2>
      <p>Radyolarda çalan şarkılar nowby.co'dan alınır. Uygulamada yaptığın aramalar sonuçları getirmek için sunucuya gönderilir, saklanmaz. Çalan şarkının kapağını göstermek için uygulama yalnızca şarkı ve sanatçı adını Apple'ın iTunes arama hizmetine gönderir; bu istekte seni tanımlayan hiçbir bilgi yoktur, Apple her internet bağlantısında olduğu gibi IP adresini görür.</p>
      <h2 style={h2}>Alexa</h2>
      <p>nowby. Alexa becerisinde ("Alexa, open now by") sesin Amazon'a gider ve Amazon'un kendi gizlilik kurallarına göre işlenir; ses kaydı bize gelmez. Amazon bize yalnızca isteğin metne dönüşmüş hâlini (ör. "FM4'ü çal" ya da "ne çalıyor"), dili ve o an çalan radyonun adını iletir. Bu bilgiler yalnızca istenen radyoyu açmak ve çalan şarkıyı söylemek için kullanılır, saklanmaz. Amazon'un her istekle birlikte gönderdiği anonim kullanıcı ve cihaz kimlikleri okunmaz, kaydedilmez. Alexa üzerinden yapılan dinlemeler sayılmaz. Hesap bağlama, konum, kişi listesi ya da başka bir izin istenmez.</p>
      <h2 style={h2}>Radyo notları (Kalp defteri)</h2>
      <p>Bir radyonun altına bıraktığın kısa notlar herkese açıktır ve adsız olarak saklanır; kimin yazdığı kaydedilmez. Kurallara aykırı notlar kaldırılır. Bıraktığın kalpler anlık olarak dinleyenlere gösterilir, saklanmaz.</p>
      <h2 style={h2}>"Şu an seninle dinleyenler" ve Birlikte dinle</h2>
      <p>Aynı radyoyu dinleyenlerin sayısını gösterebilmek için uygulama, telefonuna özel rastgele bir sayı kullanır. Bu sayı yalnızca dinlediğin süre boyunca anlık olarak paylaşılır, hiçbir yerde saklanmaz ve seninle ilişkilendirilmez. Birlikte dinle odaları da rastgele bir kodla, yalnızca oda açıkken çalışır.</p>
      <h2 style={h2}>Hafıza kodu (isteğe bağlı)</h2>
      <p>İstersen favorilerini, Av Defteri'ni ve takip ettiğin sanatçıları rastgele bir hafıza koduyla yedekleyebilirsin. Yedek, yalnızca bu koda bağlı olarak sunucuda saklanır; kodu bilen herkes yedeği geri yükleyebilir, o yüzden kodunu kimseyle paylaşma. Yedeğinin silinmesini istersen kodunu hello@berkaydogan.co adresine gönderman yeterli.</p>
      <h2 style={h2}>Şarkı bildirimleri (isteğe bağlı)</h2>
      <p>"Sevdiğin şarkı çalınca haber ver" ya da "Bekliyorum" bildirimlerini açarsan (yalnızca iPhone uygulamasında) uygulama sunucuya şunları gönderir: Apple'ın bu cihaz için verdiği bildirim jetonu, dilin, saat dilimin, Av Defteri'ndeki şarkıların ve takip ettiğin sanatçıların adları, bir şarkı bekliyorsan onun adı. Hesap, ad, e-posta ya da konum gönderilmez. Saat dilimin, gece 23.00 ile 09.00 arasında bildirim göndermemek için kullanılır. Bildirimler Apple'ın bildirim hizmeti üzerinden iletilir. Bu liste yalnızca bir radyoda o şarkı ya da sanatçı çalmaya başlayınca sana bildirim göndermek için kullanılır. Bir şarkıyı bekleme 30 gün sonra kendiliğinden biter. Bildirimleri kapattığında ve bekleyen şarkın yoksa listen sunucudan hemen silinir; uygulamayı 90 gün açmazsan da kendiliğinden silinir. Aynı bildirimi iki kez göndermemek için gönderilen bildirimlerin kaydı 3 gün tutulur.</p>
      <h2 style={h2}>İstasyon önerisi ve yanlış şarkı bildirimi</h2>
      <p>Gönderdiğin öneri ya da bildirim metni, incelenmek üzere adsız olarak saklanır.</p>
      <h2 style={h2}>Radyo başvurusu (radyo sahipleri için)</h2>
      <p>Bir radyonun sahibi ya da yetkilisi nowby.co/radyonu-ekle sayfasındaki formu doldurursa şunlar saklanır: radyonun adı, web sitesi ve yayın adresi, iletişim e-postası, isteğe bağlı olarak ad ve görev, şehir ve ülke, not, verilen izin ve başvurunun tarihi. Bu bilgiler yalnızca başvuruyu incelemek, başvurana e-postayla cevap vermek ve iznin kaydını tutmak için kullanılır; kamuya gösterilmez ve kimseyle paylaşılmaz. Radyo nowby'a eklenirse bilgiler, radyo listede kaldığı sürece ve izni kanıtlamak için saklanır; eklenmezse başvurudan 6 ay sonra silinir. İzni geri almak ya da bilgilerin silinmesini istemek için hello@nowby.co adresine yazman yeterli.</p>
      <h2 style={h2}>Yalnızca cihazında kalanlar</h2>
      <p>Favorilerin, Av Defteri'n, dinleme sürelerin, radyo alarmın ve ayarların yalnızca cihazında saklanır. Cihazların arasında eşitlemek için Apple'ın iCloud hizmeti kullanılır; bu veriler senin iCloud hesabında kalır, bize gelmez. Apple Watch ile iPhone arasındaki bağlantı ve ana ekran bileşeni de yalnızca cihazların arasında çalışır. Radyo alarmı bildirimleri telefonunda oluşturulur. Android'de bu veriler eşitlenmez ve telefonun yedeğine de alınmaz; yalnızca telefonunda kalır. Şarkı bildirimlerini açarsan yalnızca yukarıda yazan şarkı ve sanatçı adları sunucuya gider.</p>
      <h2 style={h2}>Reklam ve takip yok</h2>
      <p>nowby. reklam göstermez, reklam aracı kullanmaz; uygulamaların kendisinde üçüncü taraf ölçüm aracı yoktur (nowby.co'daki ziyaret sayımı yukarıda anlatılıyor). Seni başka uygulamalar ya da siteler arasında takip etmez ve verini satmaz. nowby. şarkıları ve dinlemeleri sayar, insanları değil.</p>
      <h2 style={h2}>"Kitabı al" bağlantısı</h2>
      <p>Menüdeki Kitaplar sayfasında ve Frekans Falı'nda bulunan "Kitabı al" bağlantısı, kitabın Kitapyurdu sayfasını berkaydogan.co üzerinden açar. berkaydogan.co, bu bağlantıya kaç kez dokunulduğunu yalnız uygulama ve kitap adıyla sayar; seni, cihazını ya da hangi dizeyi okuduğunu bilmez. nowby. bunun için hiçbir şey göndermez; sayım, bağlantı tarayıcında açılınca sitede yapılır. Kitapyurdu'nda olanlar Kitapyurdu'nun kendi gizlilik politikasına tabidir.</p>
      <h2 style={h2}>Verilerin nerede?</h2>
      <p>Radyo notları, dinleme kayıtları, hafıza kodu yedekleri, bildirimler ve radyo başvuruları Supabase altyapısıyla Japonya'da (Tokyo) bulunan sunucularda; şarkı bildirimleri listesi ve bildirim jetonu Almanya'da (Falkenstein) bulunan Hetzner sunucusunda; nowby.co sitesi Vercel altyapısında saklanır.</p>
      <h2 style={h2}>KVKK kapsamında aydınlatma</h2>
      <p><strong>Veri sorumlusu:</strong> Berkay Doğan (iletişim: hello@berkaydogan.co).</p>
      <p><strong>İşlenen veriler:</strong> radyo notlarının, önerilerin ve bildirimlerin metni ile tarihi; isteğe bağlı hafıza kodu yedeği (favoriler, Av Defteri, takip edilen sanatçılar); isteğe bağlı şarkı bildirimleri için bildirim jetonu, dil, saat dilimi, şarkı ve sanatçı adları; dinleme kayıtları (radyo, platform ve zaman; nowby.co'da ayrıca tarayıcıdaki rastgele sayı); nowby.co'daki ziyaret sayımının yukarıda sayılan bilgileri (m.5/2-f, meşru menfaat). Dinleyicilerin ad, e-posta, telefon numarası, kesin konum gibi kimlik bilgileri işlenmez; yalnızca radyo başvuru formunu dolduran radyo sahiplerinin ya da yetkililerinin iletişim bilgileri (e-posta, isteğe bağlı ad ve görev) ile radyo bilgileri işlenir. Alexa becerisinde isteğin metni ve çalan radyonun adı yalnızca isteği yanıtlamak için anlık olarak işlenir, saklanmaz.</p>
      <p><strong>Amaç ve hukuki sebep:</strong> veriler, nowby. hizmetinin sunulması (6698 sayılı Kanun m.5/2-c) ile kurallara aykırı içeriğin incelenmesi ve hizmetin kötüye kullanılmasının önlenmesi (m.5/2-f, meşru menfaat) amacıyla işlenir. Radyo başvurularında veriler, radyonun nowby'a eklenmesi için izin ilişkisinin kurulması ve bu iznin kaydının tutulması amacıyla (m.5/2-c ve m.5/2-f) işlenir. Reklam, profilleme ya da pazarlama amacıyla işlenmez.</p>
      <p><strong>Aktarım:</strong> veriler barındırma hizmeti için Japonya'daki (Supabase), Almanya'daki (Hetzner) ve Vercel'in sunucularında saklanır; bu nedenle yurt dışına aktarılmış olur. Başka hiçbir üçüncü kişiyle paylaşılmaz; yasal bir zorunluluk olursa yetkili mercilerle paylaşılabilir. Alexa isteklerinde ses ve kimlik bilgileri Amazon tarafında kalır.</p>
      <p><strong>Saklama süresi:</strong> radyo notları kaldırılana kadar, öneri ve bildirimler incelendikten sonra makul bir süre, hafıza kodu yedekleri sen silinmesini isteyene kadar, şarkı bildirimi listesi bildirimleri kapatana ya da uygulamayı 90 gün açmayana kadar, dinleme kayıtları en fazla 24 ay saklanır. Radyo başvuruları, radyo eklenirse radyo listede kaldığı sürece, eklenmezse başvurudan 6 ay sonrasına kadar saklanır.</p>
      <p><strong>Hakların (m.11):</strong> verilerinin işlenip işlenmediğini öğrenme, bilgi isteme, işlenme amacını öğrenme, aktarıldığı kişileri bilme, eksik ya da yanlışsa düzeltilmesini, silinmesini isteme, itiraz etme ve zarara uğradıysan giderilmesini talep etme haklarına sahipsin. Başvurularını hello@berkaydogan.co adresine gönderebilirsin.</p>
    </NowbyYasal>
  );
}
