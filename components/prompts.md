# prompts.md

**Ders / Ödev:** MYE104 · Yapay Zekâ Destekli Modern Yazılım Geliştirme · Ödev 1
**Kullanılan LLM:** Claude (Anthropic), claude.ai sohbet arayüzü
**Tarih:** 12 Aralık 2026
**Proje:** Kürküm Kirlenmesin: Bataklık Zıplaması (Expo Go + react-native-webview + Supabase)

Bu dosyadaki promptlar, sohbette yazdığım metinlerdir. Hatalar ve çözümler de sohbette gerçekten karşılaştıklarımdır.

---

## Prompt 1: Oyun fikri ve ilk kod

**Ekler:** Ödev yönergesi (PDF) ve oyunda kullanmak istediğim 6 adet diva/divo kurbağa görseli.

**Prompt (aynen):**

> Merhaba Claude, üniversite ödevim için Expo Snack (Expo Go) üzerinde çalışacak ve aynı zamanda web tarayıcıda da mobil oyun düzeninde sorunsuz oynanabilecek, Supabase veritabanına bağlı ve tek bir App.js dosyasından oluşan komik bir mobil oyun geliştirmek istiyorum. Ekte sana ödev yönergemi ve oyunda kullanmak istediğim kibirli, lüks giyimli (kürk şallı, inci kolyeli, bastonlu, sabahlıklı) diva ve divo kurbağa karakter görsellerini yükledim. Çok önemli çalışma kuralı: Bana oyunun eksiksiz, çalışır durumdaki tüm kodunu tek mesajda (App.js) ver; hiçbir yeri kısaltma veya // ... devamı yazma. Kodun hemen ardından veya öncesinde, Supabase kurulumundan Expo Snack'te çalıştırmaya, test etmeye ve GitHub teslimine kadar yapmam gereken her şeyi tek bir mesajda, sırayla ve adım adım anlat. 1. Teknik Zorunluluklar (Ödev Kuralları) Tek Dosya & WebView: Tüm kod yalnızca tek bir App.js dosyasında olmalı. Oyunun tüm arayüzü, grafikleri, sesleri ve oyun mantığı HTML, CSS ve JavaScript olarak bu dosyanın içine gömülmeli ve react-native-webview ile tam ekran gösterilmelidir. Hem Web Hem Mobil Uyum: Oyun hem Expo Snack web önizlemesinde/tarayıcıda hem de telefon üzerindeki Expo Go uygulamasında aynı akıcılıkta, taşma veya kayma olmadan çalışmalıdır (touch-action: none, dokunmatik ve fare olaylarının birlikte desteklenmesi, dikey/mobil odaklı duyarlı tasarım). Supabase Bağlantısı: WebView içindeki HTML kısmında Supabase'e CDN (@supabase/supabase-js) üzerinden bağlanılmalıdır. Kodun en üstünde kolayca değiştirebileceğim şekilde const SUPABASE_URL = "SUPABASE_URL_BURAYA"; ve const SUPABASE_KEY = "SUPABASE_KEY_BURAYA"; yer tutucuları bulunmalıdır. Veritabanı İşlemleri: Veritabanında skorlar tablosu kullanılacaktır (Sütunlar: id, oyuncu_adi, puan, created_at). Oyun bittiğinde oyuncu adı ve puan skorlar tablosuna kaydedilmeli (insert), ayrıca oyun içindeki "Skor Tablosu" ekranında en yüksek skorlar veritabanından çekilip (select) gösterilmelidir. (Tabloda sadece okuma ve ekleme izni vardır; silme ve güncelleme yapılmayacaktır). 2. Oyun Konsepti: "Kürküm Kirlenmesin: Bataklık Zıplaması" Karakter Seçme Ekranı: Oyun başlamadan önce kullanıcıya karakter seçme ekranı sun. Ekte yüklediğim karakter görsellerini baz alan (kürk şallı mor farlı diva, makyaj aynalı sahne divası, bordo kadife kürklü bıyıklı divo, şapkalı ve bastonlu bordo pelerinli divo, zümrüt yeşili sabahlıklı kürk şallı divo) karakter kartları oluştur. Ekteki görselleri harici/kırık link olmadan güvenilir şekilde göm (veya her karakteri aynı lüks ve kibirli tarzda detaylı SVG/Canvas karakter çizimiyle render et; ekte görseli olmayan ekstra kurbağa karakterleri de aynı tarzda sen çizip ekle). Seçilen karakterin adı, unvanı ve kibirli sloganı ekranda görünsün. Oynanış Mekaniği: Seçilen diva/divo kurbağa bataklık hattında ilerler veya platformlar/taşlar üzerinde zıplar; hedefi kürkünü, sabahlığını ve takılarını çamura/kire bulamadan en yüksek puanı toplamak. Ekrana basılı tutarak/çekerek veya dokunarak zıplama gücünü/yüksekliğini ayarla; havadayken ikinci bir dokunuşla komik bir "Diva Süzülüşü" (kürk/yelpaze/etek paraşüt süzülüşü) yapabilsin. Önüne çıkan çamur birikintileri, çamur sıçratan engeller ve kirletici nesnelerden kaçın; altın/inci/lüks aksesuar topladıkça ekstra puan kazan. Çamura düşer veya kirlenirse kürk batıyor, komik bir "Kürküm mahvoldu!" tepkisi çıkıyor, oyun bitiyor ve oyuncu adı girilerek puan Supabase'e kaydediliyor. Ses Efektleri (Web Audio API): Harici ses dosyasına gerek kalmadan tarayıcının Web Audio API ile zıplama, süzülme, puan/inci toplama, çamura düşme/kirlenme ve buton tıklama sesleri üret. Ekranın köşesinde sesi açıp kapatma (Ses Açık / Kapalı) butonu bulundur. 3. İstenen Çıktı Formatı Supabase SQL & RLS Kurulumu: skorlar tablosu için çalıştıracağım SQL komutlarını ve dikkat etmem gereken noktaları yaz. Eksiksiz App.js Kodu: Tek bir App.js dosyası içinde tüm HTML/CSS/JS, karakter seçme ekranı, oyun motoru, sesler ve Supabase skor kayıt/listeleme kodunu ver. Adım Adım Uygulama & Teslim Rehberi: Kod yapıştırma, react-native-webview ekleme, SUPABASE_URL ve SUPABASE_KEY yerleştirme, Expo Go ve web testleri, hata kontrolü ve GitHub/Snack teslim adımlarını tek seferde sırayla anlat.

**Claude'un cevabı:**
- Supabase için tablo, RLS, policy ve `grant` komutlarını içeren SQL.
- Tek dosyalık `App.js`: Android/iOS'ta `react-native-webview`, web önizlemesinde `iframe`. Oyun HTML, CSS ve JavaScript olarak dosyanın içine gömülü.
- Yüklediğim 6 görsel kart olarak gömüldü (küçültülmüş, base64). Oyun içindeki kurbağalar da Canvas ile aynı tarzda çizildi.
- Oyun: zıplama (basılı tutarak yükseklik), havada ikinci dokunuşla Diva Süzülüşü, çamur birikintisi / çamur fıskiyesi / uçan çamur topu, inci-altın-elmas toplama, "Kürküm mahvoldu!" bitişi.
- Web Audio API ile tüm sesler ve Ses Açık/Kapalı düğmesi.
- Supabase `insert` (skor kaydı) ve `select` (en yüksek 10 skor) kodu, adım adım uygulama ve teslim rehberi.
- Yüklediğim listede olmayan 6. görsel (yelpazeli, gözlüklü diva) de "Leydi Yelpaze" adıyla 6. karakter olarak eklendi.

**Sonuç:** Kod ve rehber tek seferde geldi. Oyunu açıp oyun sonu ekranına kadar ilerleyebildim. Skor kaydında sorun çıktı (Hata 1 ve Hata 2).

---

## Prompt 2: Skor kaydı sorunu

**Prompt (aynen):**

> skor kaydedilmiyor

**Claude'un cevabı:** Hata mesajını göremediği için olası nedenleri sıraladı, sorun giderme tablosu verdi ve kodu sağlamlaştırdı (ayrıntılar Hata 1'de).

**Sonuç:** Hata mesajı hâlâ görünüyordu (Prompt 3).

---

## Prompt 3: Hata mesajının ekran görüntüsü

**Ek:** Ekran görüntüsü. Oyun sonunda isim kutusunun altında şu mesaj görünüyordu.

**Mesaj:** `Kaydedilemedi: Invalid path specified in request URL`

**Claude'un cevabı:** Hatanın tablo/izin değil, adres kaynaklı olduğunu açıkladı ve kodu düzeltti (ayrıntılar Hata 2'de).

---

## Prompt 4: Teslim dosyaları

**Prompt (aynen):**

> 12. adımı bana sen yapıp ver

**Claude'un cevabı:** Bu `prompts.md` dosyası ve `README.md` hazırlandı.

---

## Karşılaştığım hatalar ve çözümleri

### Hata 1: Skor kaydedilmiyor
- **Belirti:** Oyun bitince "Skoru kaydet"e basıyorum, skor Supabase'e gitmiyor.
- **Claude'un teşhisi:** Gerçek hata mesajı bilinmediği için gerçek bir Supabase projesinde kaydı bozabilecek üç ihtimal belirlendi:
  1. Kayıt isteği, eklenen satırı geri okumak için de `select` izni istiyordu. Policy eksik ya da yanlışsa insert de reddedilebilirdi.
  2. `SUPABASE_URL` ya da anahtarın başında/sonunda boşluk, tırnak veya fazladan yol bulunabilirdi.
  3. Supabase kütüphanesi CDN'den yüklenemeyebilirdi.
- **Çözüm (`App.js` güncellendi):**
  - Kayıt artık yalnızca `insert` yapıyor, sonucu geri okumuyor.
  - URL ve anahtar otomatik temizleniyor.
  - CDN yedeği eklendi: önce jsDelivr, olmazsa unpkg, o da olmazsa aynı tabloya doğrudan REST ile bağlanma.
  - Secret / `service_role` anahtarı yapıştırılırsa kod onu kullanmayı reddedip uyarı veriyor.
  - Ekrandaki hata mesajları Türkçe ve nedene göre ayrıldı: izin, tablo yok, ağ, geçersiz anahtar.

### Hata 2: `Invalid path specified in request URL`
- **Hata mesajı:** `Kaydedilemedi: Invalid path specified in request URL`
- **Nedeni (Claude'un teşhisi):** Supabase, isteğin gittiği adresi geçerli bir yol olarak bulamıyor. Bu, tablo, izin veya anahtar sorununda çıkan bir mesaj değil. Neredeyse her zaman `SUPABASE_URL` değerinde fazladan bir şey olduğunda çıkar: sonda `/`, `/rest/v1/` ya da bir yol parçası. Bu durumda istek adresi `.../rest/v1/rest/v1/skorlar` gibi bozuluyor.
- **Hatayı yeniden üretme:** Claude, kapıda yol kontrolü yapan sahte bir sunucuyla aynı mesajı yeniden üretti.
- **Çözüm:**
  - `SUPABASE_URL` yalnızca `https://PROJEKODU.supabase.co` biçimine indiriliyor (yol, eğik çizgi ve `/rest/v1` atılıyor; `https://` yazılmamışsa ekleniyor).
  - Hata hâlâ çıkarsa mesaj, kullanılan adresi gösteriyor.
  - Doğru kullanım: `const SUPABASE_URL = "https://abcdxyzproje.supabase.co";`
- **Sonuç:** Yeni `App.js` Snack'e yüklendikten sonra skor kaydı denendi: (çalıştı / çalışmadı, buraya yaz).

---

## Notlar (yapay zekâ kullanımı hakkında)
- Claude, `App.js`'i burada Expo Go'da değil, gerçek bir Chromium tarayıcıda ve sahte Supabase sunucusuyla test etti: oyun akışı, kayıt, skor tablosu ve hata durumları. Gerçek Supabase projesiyle testleri (kayıt ve skor tablosu) kendim yaptım.
- Supabase'de yalnızca publishable (anon) anahtar kullanıldı. Secret anahtar hiçbir yere yazılmadı.
