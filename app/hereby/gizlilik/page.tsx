import type { Metadata } from "next";
import { HerebySayfa, h2 } from "@/components/HerebySayfa";

export const metadata: Metadata = {
  title: { absolute: "Gizlilik Politikası — hereby." },
  description: "Hereby uygulamasının hangi bilgileri neden kullandığı: yaklaşık konum, bıraktığın izler, reklam ve takip yok.",
  alternates: { canonical: "/hereby/gizlilik" },
};

export default function GizlilikPage() {
  return (
    <HerebySayfa ust="Hereby" baslik="Gizlilik politikası" guncelleme="31 Aralık 2026">
      <p>Hereby'yi Berkay Doğan geliştirir. Bu sayfa, uygulamanın hangi bilgileri neden kullandığını açıklar.</p>
      <h2 style={h2}>Hesap</h2>
      <p>Hereby kayıt istemez. Uygulama açıldığında telefonuna özel, anonim bir kimlik oluşturulur. Adın, e-postan ya da telefon numaran alınmaz. iPhone'da bu kimlik telefonunun Anahtar Zinciri'nde saklanır; uygulamayı silip yeniden kursan da izlerin seninle kalır. Android'de kimlik, uygulamanın telefondaki kendi alanında saklanır.</p>
      <p>Android uygulaması telefondaki verilerini Google yedeğine almaz ve yeni telefona aktarmaz. Anonim kimlik ve aşağıda anlatılan, sık bulunduğun yerlere dair kayıtlar yalnız o telefonda kalır. Bu yüzden uygulamayı silip yeniden kurarsan ya da telefon değiştirirsen yeni bir anonim kimlikle başlarsın; eski izlerin yerinde durur ama artık senin izlerin olarak görünmez.</p>
      <h2 style={h2}>Konum</h2>
      <p>Yakınındaki izleri göstermek ve bırakacağın izin yerini belirlemek için konumun kullanılır. Anlık konumun başka kullanıcılara gösterilmez ve sunucuda saklanmaz. Bir iz ya da satır bıraktığında o yerin konumu yaklaşık 10 metre hassasiyetle saklanır; diğer kullanıcılara ise tam nokta yerine yaklaşık 150 metrelik bir alan olarak gösterilir.</p>
      <p>Sık bulunduğun yerlere (evin, okulun gibi) iz bırakmadan önce seni uyarmak için, hangi bölgede kaç farklı gün bulunduğun yalnızca telefonunda tutulur; hiçbir sunucuya gönderilmez.</p>
      <h2 style={h2}>Yakınlık bildirimi (isteğe bağlı, iPhone)</h2>
      <p>Bu ayar şimdilik yalnız iPhone'da var; Android sürümü konumunu arka planda kullanmaz. "Yakınında bir iz olunca haber ver" ayarı kapalı gelir. Açarsan, konumun arka planda ve yalnızca önemli yer değişikliklerinde (yaklaşık 500 metrede bir) kullanılır: uygulama sunucuya yakınında açılabilir bir iz olup olmadığını sorar ve varsa sana bildirim gönderir. Bu sorgularda konumun saklanmaz. Ayarı istediğin zaman kapatabilirsin.</p>
      <h2 style={h2}>İz yolu yürüyüşü (isteğe bağlı, iPhone)</h2>
      <p>Bir iz yolunda "Yürüyüşe başla"ya dokunursan, yürüyüş boyunca konumun kesin olarak ve uygulama kapalıyken de kullanılır: kilit ekranında ve Dynamic Island'da sıradaki durağın uzaklığını göstermek için. Bu hesap telefonunda yapılır ve bu konum saklanmaz. Yürüyüş sürerken ekranın üstünde konum göstergesi görünür. Yürüyüş, "Yürüyüşü bitir"e dokunduğunda, yolun bütün durakları okununca ya da en geç 4 saat sonra kendiliğinden durur.</p>
      <h2 style={h2}>Mahlas (isteğe bağlı)</h2>
      <p>İstersen bir mahlas seçip izlerini onunla imzalayabilirsin; her izde ayrıca sorulur. Mahlas yalnızca imzaladığın izlerde, o izi okuyan kişilere görünür; mahlasla arama yapılamaz. İmzalı izlerinden birini yerinde okuyan kişi, öteki imzalı izlerinin yaklaşık yerlerini (yaklaşık 150 metre) haritada görebilir; metinleri gösterilmez, son 48 saatte bıraktıkların gösterilmez. Bunu Hesap ve gizlilik'ten kapatabilirsin. Mahlası kaldırdığında geçmiş imzaların da adsız olur.</p>
      <h2 style={h2}>Kendine izler ve zaman kapsülleri</h2>
      <p>"Yalnız bana" seçeneğiyle bıraktığın izler yalnızca sana görünür; o yere döndüğünde hatırlatabilmek için bu izlerin tam noktası saklanır ve başka hiçbir kullanıcıya gösterilmez. Hatırlatma, yalnızca yakınlık bildirimini açtıysan ve telefonun izin verdiyse çalışır; bu kontrol telefonunda yapılır, konumun sunucuya gönderilmez. Zaman kapsülleri açılış tarihine kadar kimse tarafından okunamaz.</p>
      <h2 style={h2}>Bıraktığın izler ve cevaplar</h2>
      <p>Yazdığın satırlar, bıraktığın yerin yaklaşık konumuyla birlikte saklanır ve o yere gelen kullanıcılara adsız olarak gösterilir. Kimin yazdığı hiçbir kullanıcıya gösterilmez.</p>
      <h2 style={h2}>Fotoğraflar (isteğe bağlı)</h2>
      <p>Bir ize fotoğraf ekleyebilirsin. Fotoğraf telefonunda küçültülüp yeniden kaydedilir; bu sırada içindeki konum ve cihaz bilgisi (EXIF) silinir, sunucuya hiç gitmez. Fotoğraf, bağlantısını bilen herkesin açabileceği bir depolama alanında saklanır ve izi okuyanlara izin metniyle birlikte gösterilir.</p>
      <p>Fotoğraflar yayımlanmadan önce incelenir. İnceleme için Berkay Doğan'a bir bildirim gider; bu bildirim ntfy.sh hizmeti üzerinden gönderilir ve fotoğrafın bağlantısını içerir, senin kim olduğuna dair bir bilgi içermez. Uygun bulunmayan fotoğraf gizlenir, izin metni görünmeye devam eder. Verilerimi sil dediğinde fotoğrafların da depodan silinir.</p>
      <h2 style={h2}>Birine bırak</h2>
      <p>Bir satırı belirli birine bırakmak istediğinde rastgele bir kod ve bağlantı oluşturulur. Bağlantıyı yalnızca senin paylaştığın kişi açabilir. Bağlantıyı açan kişiye satırın bırakıldığı semt ve yaklaşık 150 metrelik alan gösterilir. Bağlantıyı kimin açtığı, anonim kimliğiyle kaydedilir; sana yalnızca satırının okunup okunmadığı ve ne zaman okunduğu gösterilir, okuyanın kim olduğu gösterilmez.</p>
      <h2 style={h2}>writtenby. (Kitap sekmesi)</h2>
      <p>Kitap sekmesinde yazdığın satırlar; yazdığın yerin konumu ve semt adıyla birlikte saklanır ve o yere gelen kullanıcılara adsız olarak gösterilir. Basım izni 18 yaş ve üstü içindir ve kendiliğinden kapalıdır. İzin verdiğin satırlar, yıl bitince basılacak kitap için Berkay Doğan tarafından derlenebilir; kitapta mahlasınla ya da adsız yer alırsın. Kitap baskıya gidene kadar iznini geri alabilir, satırını tamamen çekebilirsin.</p>
      <p>Kitap satılabilir; satırı basılanlara ödeme yapılmaz. Kitap hazırlanırken, basımına izin verdiğin satırı dilini bilen gönüllü bir okur da görebilir. Gönüllüye yalnız satırın, günü ve sorusu gösterilir; anonim kimliğin ve konumun verilmez. Kitap basıldıktan sonra satırını geri çeksen de basılmış kopyalardan çıkarılamaz.</p>
      <h2 style={h2}>Şarkı iliştirme</h2>
      <p>Bir ize o an radyoda çalan şarkıyı iliştirirsen, şarkının ve radyonun adı izle birlikte saklanır. Şarkı listesi nowby.co'dan alınır; bu sırada senden hiçbir bilgi gönderilmez.</p>
      <h2 style={h2}>Hesap defteri</h2>
      <p>Gece sorularına verdiğin cevaplar yalnızca telefonunda saklanır, hiçbir sunucuya gönderilmez. Bir cevabı iz olarak bırakmayı seçersen yalnızca o satır paylaşılır.</p>
      <h2 style={h2}>Şikâyetler ve engellemeler</h2>
      <p>Şikâyet ettiğin izler ve sebebi, şikâyet ettiğin kitap satırları incelenmek üzere kaydedilir. İnceleme için Berkay Doğan'a ntfy.sh hizmeti üzerinden bir bildirim gider. Bildirimde yalnız şikâyetin sebebi ve sayısı yazar; metin, metni yazan ve şikâyet eden yer almaz. Bir günde çok iz bırakıldığında da onay için bir bildirim gider; onda izin semti, türü ve onay düğmeleri bulunur. Engellediğin kişiyle ilgili kayıt, onun izlerini, cevaplarını ve kitap satırlarını sana göstermemek için tutulur; engellenen kişi bunu bilmez.</p>
      <h2 style={h2}>Reklam ve takip yok</h2>
      <p>Hereby reklam göstermez, seni başka uygulamalar ya da siteler arasında takip etmez ve verini satmaz.</p>
      <h2 style={h2}>"Kitabı al" bağlantısı</h2>
      <p>Berkay Doğan'ın kitaplarından gelen "Yazarın izi" kartlarındaki "Kitabı al" bağlantısı, kitabın Kitapyurdu sayfasını berkaydogan.co üzerinden açar. berkaydogan.co, bu bağlantıya kaç kez dokunulduğunu yalnız uygulama ve kitap adıyla sayar; seni, cihazını, konumunu ya da hangi izi açtığını bilmez. Hereby bunun için hiçbir şey göndermez; sayım, bağlantı tarayıcında açılınca sitede yapılır. Kitapyurdu'nda olanlar Kitapyurdu'nun kendi gizlilik politikasına tabidir.</p>
      <h2 style={h2}>Verilerin nerede?</h2>
      <p>Veriler, Supabase altyapısıyla Avrupa Birliği'nde (Frankfurt) bulunan sunucularda saklanır.</p>
      <p>Kaybolmasınlar diye her gece şifreli bir yedek alınır. Yedekler yalnız Almanya'daki kendi sunucumuzda 30 gün tutulur, sonra silinir. Yedekleri yalnız Berkay Doğan'daki anahtar açabilir.</p>
      <h2 style={h2}>Silme</h2>
      <p>Uygulamada İzlerim → Verilerimi sil ile bütün izlerin, cevapların, fotoğrafların ve anonim kimliğin kalıcı olarak silinir. Silinen veriler şifreli yedeklerden de en geç 30 gün içinde silinir.</p>
      <h2 style={h2}>KVKK kapsamında aydınlatma</h2>
      <p><strong>Veri sorumlusu:</strong> Berkay Doğan (iletişim: hello@berkaydogan.co).</p>
      <p><strong>İşlenen veriler:</strong> telefonuna özel anonim kimlik numarası; bıraktığın izlerin, cevapların ve writtenby. satırlarının metni, tarihi, konumu ve semt adı; basım izni tercihin; izin verdiysen bunun tarihi, telefonunun dili, uygulama sürümü ve hangi izin metnini onayladığın; isteğe bağlı mahlasın; izlere eklediğin fotoğraflar; Birine bırak bağlantılarının açılma kayıtları; şikâyet ve engelleme kayıtları. Ad, e-posta, telefon numarası gibi kimlik bilgileri işlenmez.</p>
      <p><strong>Amaç ve hukuki sebep:</strong> veriler, Hereby hizmetinin sunulması (6698 sayılı Kanun m.5/2-c, sözleşmenin kurulması ve ifası) ile kullanıcıların güvenliği ve kurallara aykırı içeriğin incelenmesi (m.5/2-f, meşru menfaat) amacıyla işlenir. Reklam, profilleme ya da satış amacıyla işlenmez.</p>
      <p><strong>Aktarım:</strong> veriler, barındırma hizmeti için Supabase altyapısıyla, şifreli yedekleri için Hetzner altyapısıyla Almanya'daki (Avrupa Birliği) sunucularda saklanır; bu nedenle yurt dışına aktarılmış olur. Fotoğraf, şikâyet ve günlük sınır bildirimleri ntfy.sh hizmeti üzerinden iletilir; ne içerdikleri yukarıda anlatılmıştır, kim olduğuna dair bilgi içermezler. Kitapta basılmasına izin verdiğin satırlar, kitap hazırlanırken yukarıda anlatıldığı gibi gönüllü bir okura gösterilebilir ve kitapta yayımlanır. Veriler bunların dışında hiçbir üçüncü kişiyle paylaşılmaz; yasal bir zorunluluk olursa yetkili mercilerle paylaşılabilir.</p>
      <p><strong>Saklama süresi:</strong> izlerin ve cevapların, sen silene ya da kurallara aykırı olduğu için kaldırılana kadar saklanır. Verilerimi sil dediğinde anonim kimliğinle birlikte hepsi kalıcı olarak silinir. Şifreli yedekler 30 gün tutulur; silinen veriler yedeklerden de en geç 30 gün içinde gider.</p>
      <p><strong>Hakların (m.11):</strong> verilerinin işlenip işlenmediğini öğrenme, bilgi isteme, işlenme amacını öğrenme, aktarıldığı kişileri bilme, eksik ya da yanlışsa düzeltilmesini, silinmesini isteme, itiraz etme ve zarara uğradıysan giderilmesini talep etme haklarına sahipsin. Başvurunu hello@berkaydogan.co adresine yazabilirsin; en geç 30 gün içinde yanıtlanır. Anonim kimlikle çalıştığımız için başvurunda hangi izden söz ettiğini belirtmen gerekebilir.</p>
    </HerebySayfa>
  );
}
