# Kürküm Kirlenmesin: Bataklık Zıplaması

Kibirli, lüks giyimli diva ve divo kurbağaların bataklıkta kürklerini çamurdan korumaya çalıştığı komik bir mobil oyun.
MYE104 · Yapay Zekâ Destekli Modern Yazılım Geliştirme · Ödev 1 · Expo Go + react-native-webview + Supabase

**Snack linki:** [https://snack.expo.dev/@buse_dik/healthy-yellow-watermelon]

## Ne yapıyor?
- 6 karakterden birini seçersin; adı, unvanı ve kibirli sloganı ekranda görünür.
- Ekrana **dokun**: zıpla. **Basılı tut**: daha yükseğe zıpla. **Havadayken tekrar dokun**: Diva Süzülüşü (kürk, pelerin ya da yelpaze paraşüt olur; enerjisi sınırlıdır).
- Çamur birikintilerinden, çamur fıskiyelerinden ve uçan çamur toplarından kaç. İnci (+5), altın (+15) ve elmas (+40) topla.
- Kürküne çamur bulaşırsa "Kürküm mahvoldu!" der ve oyun biter. Adını yazıp skorunu Supabase'e kaydedersin.
- **Skor Tablosu** ekranı en yüksek 10 skoru Supabase'den çeker.
- Tüm sesler (zıplama, süzülme, toplama, çamura düşme, buton tıklaması) Web Audio API ile üretilir; harici ses dosyası yoktur. Köşedeki düğme sesi açıp kapatır.
- Bilgisayarda Boşluk veya ↑ tuşu da zıplatır.

## Karakterler
| Karakter | Unvan |
|---|---|
| Madam Lila | Tırnak Bakımı Hanımefendisi |
| Divine Pırıltı | Bataklık Sahnesinin Yıldızı |
| Leydi Yelpaze | Bataklığın Sosyete Sözcüsü |
| Sör Kadife | Bıyıklı Bataklık Beyefendisi |
| Kont Baston | Pelerinli Bataklık Kontu |
| Paşa Zümrüt | Sabahlıklı Bataklık Paşası |

## Teknik özet
- Tek dosya: `App.js`. HTML, CSS ve JavaScript dosyanın içine gömülüdür.
- Expo Go'da `react-native-webview` ile tam ekran çalışır. Snack web önizlemesinde ve tarayıcıda aynı oyun bir `iframe` içinde çalışır.
- Supabase'e CDN üzerinden `@supabase/supabase-js` ile bağlanır. Kütüphane yüklenemezse aynı tabloya doğrudan REST ile bağlanan bir yedek vardır.
- Tablo: `skorlar (id, oyuncu_adi, puan, created_at)`. RLS açık; yalnızca `select` ve `insert` izni vardır. Silme ve güncelleme yoktur.
- Karakter kartlarındaki görseller küçültülüp base64 olarak gömülmüştür (harici link yok). Oyun içindeki kurbağalar Canvas ile çizilmiştir.

## Nasıl çalıştırılır?
1. Supabase'de yeni proje aç ve aşağıdaki SQL'i **SQL Editor**'de çalıştır.
2. Project Settings → API Keys sayfasından **Project URL** ve **Publishable key** (`sb_publishable_...`) değerlerini kopyala.
3. `App.js` dosyasının en üstündeki iki satırı doldur:
   ```js
   const SUPABASE_URL = "https://PROJEKODU.supabase.co";
   const SUPABASE_KEY = "sb_publishable_...";
   ```
   URL sadece `https://PROJEKODU.supabase.co` biçiminde olmalı (sonuna `/` ya da `/rest/v1` ekleme).
4. Snack'te `App.js` içeriğini yapıştır, `react-native-webview` için **Add dependency**'ye bas ve Save'e bas.
5. Telefonda Expo Go ile QR kodu okut ya da Snack'in web önizlemesinde dene.

## Supabase SQL
```sql
create table if not exists public.skorlar (
  id bigint generated always as identity primary key,
  oyuncu_adi text not null check (char_length(btrim(oyuncu_adi)) between 1 and 20),
  puan integer not null check (puan >= 0 and puan <= 1000000),
  created_at timestamptz not null default now()
);
alter table public.skorlar enable row level security;
create policy "skorlar okuma"  on public.skorlar for select to anon using (true);
create policy "skorlar ekleme" on public.skorlar for insert to anon with check (true);
revoke all on public.skorlar from anon, authenticated;
grant select, insert on public.skorlar to anon;
grant usage, select on all sequences in schema public to anon;
```

## Sık karşılaşılan hatalar
| Mesaj | Çözüm |
|---|---|
| Supabase ayarlanmadı | `SUPABASE_URL` ve `SUPABASE_KEY` hâlâ yer tutucu. Değerleri yaz ve Save'e bas. |
| Invalid path specified in request URL | `SUPABASE_URL` yalnızca `https://PROJEKODU.supabase.co` olmalı. |
| permission denied | SQL'deki `grant` satırlarını çalıştır. |
| skorlar tablosu bulunamadı | Tablo SQL'ini aynı projede çalıştır. |
| API anahtarı geçersiz | Publishable anahtarı yeniden kopyala (başında/sonunda boşluk olmasın). |

## Ekran görüntüleri
Expo Go'dan alınan görüntüler `screenshots/` klasöründedir.

![Karakter seçimi](screenshots/1-karakter-secimi.png)
![Oyun içi](screenshots/2-oyun.png)
![Skor tablosu (Supabase verisi)](screenshots/3-skor-tablosu.png)

## Yapay zekâ kullanımı
Oyun Claude (Anthropic) ile geliştirilmiştir. Kullanılan promptlar, karşılaşılan hatalar ve çözümleri [`prompts.md`](prompts.md) dosyasındadır.

## Güvenlik
Supabase secret (service_role) anahtarı hiçbir yerde kullanılmamıştır. Kodda yalnızca publishable anahtar vardır. Tabloda silme ve güncelleme izni yoktur.
