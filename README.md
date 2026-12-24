# NightFox Studio — Web Sitesi Paketi

Mor-siyah temalı, mobil uyumlu ve statik NightFox Studio sitesi. Kullanıcının gönderdiği şeffaf arka planlı NightFox logosu pakete dahil edilmiştir. Logo beyaz kutu olmadan kullanılır; ana sayfada fareyle eğim ve sürükleme etkileşimi bulunur.

## İçerik

- `index.html` — Ana sayfa
- `uygulamalar.html` — Uygulama kataloğu
- `diskkey.html` — DiskKey detay sayfası
- `usbtester.html` — NightFox USB Tester detay sayfası
- `hakkinda.html` — Hakkında
- `sss.html` — Sıkça sorulan sorular
- `destek.html` — Destek ve iletişim
- `guncellemeler.html` — Güncellemeler
- `yol-haritasi.html` — Geliştirme yol haritası (v1.7)
- `gizlilik.html` — Gizlilik bilgilendirmesi
- `404.html` — Özel 404 hata sayfası
- `assets/` — Stil, JavaScript, şeffaf NightFox logosu ve favicon dosyaları

## İlk düzenlenecek dosya

`assets/js/config.js` dosyasını açıp şu alanları daha sonra doldurabilirsin:

- `supportEmail`: İletişim formunun e-posta adresi. Form, sunucuya veri göndermez; kullanıcının e-posta uygulamasında taslak açar.
- `supportUrl`: Ödeme kuruluşu tarafından onaylanmış gerçek destek/ödeme bağlantısı. Şu anda boş bırakılmıştır; ödeme sistemi aktif değildir.
- `downloads.diskkey`: DiskKey'in resmî GitHub Releases indirme bağlantısı.
- `downloads.usbtester`: USB Tester yayımlandığında indirme bağlantısı.
- `links.github`: NightFox Studio GitHub bağlantısı.

Boş bağlantılar için site sahte URL üretmez; kullanıcıya bilgilendirme gösterir.

## Yerel test

Klasörü bilgisayarına çıkartıp `index.html` dosyasını tarayıcıda açabilirsin. Daha gerçekçi test için klasörde terminal açıp Python yüklüyse `python -m http.server 8000` komutunu çalıştır ve `http://localhost:8000` adresini ziyaret et.

## Cloudflare Pages'e yayınlama

1. Klasör içeriğini bir GitHub deposunun kök dizinine yükle.
2. Cloudflare hesabında **Workers & Pages → Create → Pages → Connect to Git** yolunu izle.
3. Depoyu seç. Framework preset: **None**.
4. Build command alanını boş bırak; build output directory olarak projenin kök dizinini seç (arayüzün istediği değere göre `.`).
5. Deploy et. Cloudflare ücretsiz `*.pages.dev` adresi oluşturur.
6. `404.html` özel hata sayfası olarak kullanılabilir.

## Önemli notlar

- Bu paket statik web sitesidir; veritabanı, kullanıcı hesabı, sunucu taraflı iletişim formu veya ödeme entegrasyonu içermez.
- Destek/ödeme butonu yalnızca `supportUrl` tanımlandığında dış bağlantıyı açar. Önce ödeme kuruluşunun başvuru ve kullanım şartlarını, yaş/temsilci koşullarını ve destek/bağış modelini onaylat.
- Ödeme alınmaya başlandığında gizlilik, mesafeli hizmet/bağış açıklamaları ve ilgili hukuki metinler gereksinimlere göre güncellenmelidir.
- DiskKey indirme bağlantısını yalnızca resmî ve doğrulanabilir kaynağa yönlendir.
- USB Tester sayfası, ürün henüz yayımlanmadığı için açıkça “yakında” olarak işaretlenmiştir.


## Logo notu

`assets/images/nightfox-logo.png` şeffaf PNG biçimindedir. `favicon.png` tarayıcı sekmesi simgesidir. Ana sayfadaki logo alanı fare hareketine tepki verir ve sürüklenerek perspektif açısından incelenebilir. Bu sürümde gerçek riglenmiş 3D karakter/GLB modeli bulunmaz; göz kırpma ve bağımsız baş animasyonu, gerçek 3D model hazırlandığında eklenecektir.


## Site details
- Public contact: support.nightfox@gmail.com
- GitHub profile/repository link intentionally left blank until provided.
- Turkish and English language switch is included.
- Support/payment and download URLs remain inactive until official links are configured.


## v1.3 – 3D NightFox

- Ana sayfaya Three.js ile koddan oluşturulan etkileşimli 3D tilki maskotu eklendi.
- Fare hareketi baş/bakış yönünü etkiler; sürükleme modeli yatay eksende döndürür.
- Kuyruk salınımı, göz kırpma ve mor/pembe parçacık efektleri eklendi.
- Arka planın mor ve pembe atmosferik ışıkları güçlendirildi.
- Three.js CDN üzerinden yüklenir; internet veya WebGL kullanılamazsa statik logo yedeği gösterilir.
- Blender kurulumu gerekmez.

Not: Bu sürümdeki tilki, Three.js geometrilerinden prosedürel olarak oluşturulmuş stilize bir 3D prototiptir; dışarıdan hazırlanmış rig'li bir GLB karakter değildir.

## v1.4 – Language consistency pass

- Expanded English translations for split hero headings, page titles, FAQ questions, support labels, product notes and footer/navigation text.
- Added translation handling for visible `title` and `aria-label` attributes.
- Preserved Turkish originals when switching between TR and EN.
- The interactive Three.js fox and ambient purple/pink styling from v1.3 remain included.

Note: The 3D fox is still a procedural Three.js prototype. The next visual milestone is refining its face, ears, layered tail and natural animation, followed by mobile performance checks.


## v1.6.1 — Applications catalogue
- Reworked the Applications page into a responsive two-product showcase.
- Added the supplied DiskKey icon, accurate v1.6.0 status, official GitHub Releases download link and official release-history link.
- Clarified that NightFox USB Tester is planned and not downloadable yet.
- Added mobile layouts, reduced-motion support, product feature summaries and English translations.

## v1.6.2 — Güncelleme Merkezi
- Güncelleme sayfası ürün bazlı sürüm arşivine dönüştürüldü.
- DiskKey v1.6.0, v1.5.0, v1.4.0 ve v1.0.0 yayın notları eklendi.
- DiskKey resmî GitHub Releases ve resmî sürüm geçmişi bağlantıları eklendi.
- DiskKey / Studio filtreleri, mobil düzen ve erişilebilir durum etiketleri eklendi.
- NightFox USB Tester'ın henüz yayımlanmadığı açıkça belirtildi.

## v1.7 — Yol Haritası
- Yeni `yol-haritasi.html` sayfası eklendi.
- Tamamlanan, mevcut odak, planlanan ve değerlendirilen çalışmalar ayrı durumlarla gösterilir.
- Geliştirme Laboratuvarı, Güven ve Şeffaflık Merkezi, ürün görselleri/rehberler ve topluluk geri bildirimi sonraki hedefler olarak listelendi.
- Kesin tarih veya tamamlanma sözü verilmediği açıkça belirtildi.
- Yol Haritası bağlantısı mevcut sayfaların üst menüsüne eklendi; önceki sayfalar ve içerikleri korundu.
- Türkçe/İngilizce metinler, mobil düzen ve reduced-motion desteği eklendi.

## v1.8 — Etkileşim ve performans
- Üstte mor-pembe sayfa kaydırma ilerleme çubuğu eklendi.
- Kartlar, bölüm başlıkları ve SSS öğeleri kaydırdıkça kademeli olarak belirir (reveal-on-scroll).
- Kartlarda fareyi takip eden ışık (spotlight) ve ürün kartlarında yükselme efekti eklendi.
- 3D tilki: göz kırpma hatası düzeltildi (zaman farkı hesabı), sekme/ekran dışındayken çizim durdurulur (pil ve CPU tasarrufu).
- 3D tilkiye dokununca/tıklayınca zıplama, kulak dikme ve hızlı kuyruk sallama tepkisi eklendi.
- SSS sayfasında `/` tuşu arama kutusuna odaklanır.
- `_headers`: X-Frame-Options ve statik dosyalar için uzun önbellek eklendi.
- Tüm efektler `prefers-reduced-motion` ayarına saygı gösterir.

## v1.9 — Duyuru şeridi, yukarı dön, kart eğimi, zaman çizelgesi
- Üstte kapatılabilir duyuru şeridi eklendi (assets/js/config.js içindeki `announcement` alanından düzenlenir; mesajı değiştirince `key` değerini de değiştir ki kapatmış kullanıcılar yeni duyuruyu görsün).
- Sağ altta "yukarı dön" butonu: bir ekran boyu kaydırınca belirir.
- Uygulamalar ve ana sayfadaki ürün kartlarında fareyle hafif 3D eğilme (tilt) efekti eklendi (sadece fare ile kullanılan cihazlarda).
- Güncellemeler sayfasındaki sürüm çizgisi artık kaydırdıkça canlanıyor: nokta parlıyor, çizgi yukarıdan aşağı doluyor.
- Tüm yeni metinler TR/EN çeviri sözlüğüne eklendi.
- `prefers-reduced-motion` ayarı açık olan kullanıcılarda eğim ve dolum animasyonları devre dışı kalır.

## v2.0 — Arama, açık/koyu tema, mobil düzeltme
- **Hata düzeltmesi:** Mobilde TR/EN düğmesi görünmüyordu çünkü düğme hem `.btn` hem `.lang-toggle` sınıfını taşıyordu ve mobil CSS kuralı tüm `.btn` öğelerini gizliyordu. Artık `.lang-toggle` özel olarak görünür tutuluyor.
- **Site geneli arama:** Header'daki büyüteç simgesine tıklayınca (veya masaüstünde Ctrl/Cmd+K, SSS dışındaki sayfalarda `/`) tüm sayfalarda arama yapan bir pencere açılıyor. Dizin `assets/js/search-data.js` dosyasında; yeni sayfa eklediğinde oraya bir satır eklemen yeterli.
- **Açık/koyu tema anahtarı:** Header'daki güneş/ay simgesiyle açık temaya geçilebiliyor. Tercih tarayıcıda saklanıyor (`localStorage`), sistem açık temalıysa ilk ziyarette otomatik açık başlıyor. Bunu mümkün kılmak için CSS'teki ~120 sabit renk, tema değişkenlerine taşındı; görsel olarak koyu temada hiçbir şey değişmedi.
- Her iki özellik de TR/EN çeviri sözlüğüne eklendi.

Not: Açık tema için ana panel renkleri (kartlar, header, footer, form alanları vb.) değişkenlere taşınıp açık sürümleri tanımlandı; bazı dekoratif bulanık parıltı efektleri (ambient glow) kasıtlı olarak değiştirilmedi çünkü düşük opaklıkta her iki temada da iyi görünüyor. Siteyi yayınlamadan önce birkaç sayfayı açık temada gözden geçirmeni öneririm; bire bir görsel test burada yapılamadı.

## v2.1 — Mevsimlik efektler
Tarihe göre otomatik olarak dört moddan biri aktif olur (şu an Aralık = kış):

- **Kış:** Arka planda ve kartların üstünde kar yağıyor. Kartlar zamanla üstlerinde ince bir kar birikintisiyle "kar tutuyor" (üstüne gelince erir). Fareyi basılı tutup sürükleyerek kartopu yapılabiliyor; bırakınca dağılıyor.
- **İlkbahar:** Ekranda birkaç küçük böcek dolaşıyor, bir kelebek zaman zaman gelip bir yere konuyor; fare yaklaşınca ürküp kaçıyor. Ekranın altında bir tırtıl sağa sola geziniyor.
- **Yaz:** Köşede parlayan bir güneş ışığı ve havada yavaşça süzülen ince toz zerrecikleri var.
- **Sonbahar:** Kuru yapraklar (turuncu/kahve tonları) dönerek düşüyor.

Test etmek için `assets/js/config.js` içindeki `seasons.force` alanına `"kis"`, `"ilkbahar"`, `"yaz"` ya da `"sonbahar"` yaz; boş bırakırsan tarihe göre otomatik seçilir.

Performans ve erişilebilirlik: `prefers-reduced-motion` açık olan kullanıcılarda efektler tamamen devre dışı kalır, mobilde parçacık sayısı azaltılır, sekme arka plana alındığında çizim duruyor. Efektler tamamen `pointer-events:none` bir katmanda çalıştığı için hiçbir linke/butona tıklamayı engellemez.

Not: Bunu da bu ortamda gerçek bir tarayıcıda görsel olarak test edemedim; mantık ve performans önlemleri sağlam ama bilgisayarına indirince bir göz atmanı öneririm. Beğenmediğin bir orantı/hız olursa (kar çok hızlı/yavaş, kelebek çok ürkek vb.) söyle, sayılarla oynaması kolay.


## NightFox 3D Maskotu (v2.4)

Ana sayfadaki 3D maskot, `assets/models/nightfox-fox.glb` dosyasından yüklenir.
Model, Blender GLB animasyon kliplerini (kuyruk hareketi ve göz kırpma) birlikte oynatır.
Three.js ve GLTFLoader, ana sayfadaki import map üzerinden jsDelivr CDN ile yüklenir.
Model indirilemez veya WebGL başlatılamazsa NightFox logosu yedek görsel olarak görünür.


## v2.5 — Winter effects and snow interactions

- Replaced the basic snowfall with layered flakes of different sizes, speeds, opacity and depth.
- Added variable wind and gusts, subtle snow crystals and foreground motion.
- Cards now collect a soft snow cap over time.
- Drag the snow at a card's top edge to collect it into a snowball; release to throw it and create a small snow burst.
- Snow effects remain on the seasonal canvas and do not replace the existing website components.
- The v2.4 Blender GLB fox integration and its animation setup are preserved.


## v2.8 additions
- Development Laboratory page: `gelistirme-laboratuvari.html`.
- App catalogue filters, product preview/gallery slots and system requirement panels.
- Branded intro loader, optional low-power mode and enhanced 3D fox entrance.
- Pointer spotlight, card glass finish and shared navigation entry.
