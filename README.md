# 🍽️ TARİF BURADA

TheMealDB API üzerinden binlerce yemek tarifine ulaşabileceğiniz, React Native (Expo) ile geliştirilmiş bir mobil yemek tarifi uygulamasıdır. Kategorilere göre tarifleri keşfedebilir, tarif detaylarını inceleyebilir, malzeme listelerini görüntüleyebilir ve yemeğin yapılışını YouTube videosu ile izleyebilirsiniz.


## 📷 Ekran Görüntüsü

<img width="369" height="720" alt="EkranKayd2026-06-1214 08 56-ezgif com-video-to-gif-converter" src="https://github.com/user-attachments/assets/3cdde735-6aee-43c6-9a08-3b2d1de46813" />

## 🛠️ Kullanılan Teknolojiler

- React Native 0.85.3
- React 19.2.3
- Expo SDK 56
- NativeWind (Tailwind CSS for React Native)
- TheMealDB API — Yemek tarifleri veri kaynağı
- @react-navigation/native & @react-navigation/stack — Sayfa navigasyonu
- react-native-reanimated — Animasyonlar
- @react-native-seoul/masonry-list — Masonry (Pinterest tarzı) liste düzeni
- expo-image — Önbellekli görsel yükleme
- react-native-youtube-iframe — YouTube video oynatıcı
- react-native-heroicons — İkon seti
- Axios — HTTP istekleri
- react-native-responsive-screen — Duyarlı ekran ölçüleri

## ⭐ Özellikler

- 🌟 **Karşılama Ekranı** — Spring animasyonlu halka efektleri ile açılış ekranı, otomatik yönlendirme
- 🗂️ **Kategori Listesi** — Yatay kaydırılabilir kategori barı ile tarifleri filtreleme (Beef, Chicken, Dessert vb.)
- 🧱 **Masonry Tarif Listesi** — Tarifleri 2 sütunlu, farklı yüksekliklerde kart düzeniyle görüntüleme
- 📋 **Tarif Detay Sayfası** — Yemek görseli, bölge bilgisi, süre, porsiyon, kalori ve zorluk kartları
- 🥕 **Malzeme Listesi** — Tarifte kullanılan tüm malzemelerin dinamik olarak listelenmesi
- 📝 **Yapılış Talimatları** — Adım adım tarif anlatımı
- ▶️ **YouTube Video Desteği** — Tarifin yapılış videosunu uygulama içinde izleme
- ❤️ **Favori Butonu** — Tarifleri beğenme/beğenmekten vazgeçme etkileşimi
- 🔍 **Arama Alanı** — Tarif arama için tasarlanmış arama çubuğu
- 🖼️ **Görsel Önbellekleme** — expo-image ile memory-disk cache politikası sayesinde hızlı görsel yükleme
- 💫 **Akıcı Animasyonlar** — FadeIn / FadeInDown giriş animasyonları ve kartlarda kademeli (staggered) gecikme efekti
- ⏳ **Yükleme Durumu** — API isteği süresince loading göstergesi ile kullanıcı deneyimi
- 📱 **Responsive Tasarım** — react-native-responsive-screen ile her ekran boyutuna uyumlu arayüz

## 💡 Teknik Özellikler

- **TheMealDB API Entegrasyonu** — Kategoriler (`categories.php`), kategoriye göre tarifler (`filter.php`) ve tarif detayı (`lookup.php`) için üç ayrı endpoint kullanımı
- **Stack Navigator** — Welcome → Home → RecipeDetail arasında header'sız stack geçişi, tarif verisi route params ile taşınır
- **CachedImage Helper** — expo-image üzerine kurulu, `cachePolicy="memory-disk"` ve 300ms geçiş animasyonlu özel görsel bileşeni; `cssInterop` ile NativeWind className desteği
- **Shared Transition Tag** — Liste kartındaki görsel ile detay sayfasındaki görsel arasında paylaşımlı geçiş animasyonu
- **Dinamik Malzeme Ayrıştırma** — API'den gelen `strIngredient1..19` alanları döngüyle taranarak dolu malzemeler dinamik olarak listelenir
- **YouTube Video ID Ayrıştırma** — Regex ile YouTube URL'sinden video ID'si çıkarılarak iframe oynatıcıya aktarılır
- **Reanimated Spring Animasyonları** — Welcome ekranında `useSharedValue` ve `withSpring` ile genişleyen halka efekti
- **Kademeli Liste Animasyonu** — Her tarif kartı `index * 100ms` gecikme ile FadeInDown animasyonuyla ekrana gelir
- **NativeWind ile Stil** — Tailwind CSS sınıfları doğrudan React Native bileşenlerine uygulanır
- **Modüler Bileşen Yapısı** — `screens`, `components`, `navigation` ve `helpers` klasörleriyle ayrıştırılmış temiz mimari
