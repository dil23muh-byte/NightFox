(function(){
  const translations = {
    "Ana Sayfa":"Home", "Uygulamalar":"Apps", "Hakkında":"About", "SSS":"FAQ", "Güncellemeler":"Updates", "Destek / İletişim":"Support / Contact", "Projeleri keşfet ↗":"Explore projects ↗", "Projeleri keşfet":"Explore projects",
    "Bağımsız yazılım stüdyosu":"Independent software studio", "Fikirlerden faydalı yazılımlara.":"Turning ideas into useful software.", "NightFox Studio; günlük ihtiyaçlara odaklanan, anlaşılır ve özenli dijital araçlar geliştiren bağımsız bir yazılım stüdyosudur. Projelerimizi keşfet, gelişim yolculuğumuza eşlik et.":"NightFox Studio is an independent software studio project focused on thoughtful, easy-to-use digital tools. Explore our projects and follow their progress.", "Uygulamaları keşfet ↗":"Explore apps ↗", "Stüdyoyu tanı":"Meet the studio", "Bağımsız geliştirme":"Independent development", "Kullanıcı odaklı tasarım":"User-focused design", "Ücretsiz erişim hedefi":"Free access in mind",
    "Projelerimiz":"Our projects", "Şu anda vitrinde.":"In the spotlight.", "İlk ürünlerimizi tanı. Bazı projeler yayında, bazıları ise geliştirme yolculuğunda.":"Meet our first products. Some projects are available, while others are still in development.", "Ürün":"Product", "DiskKey":"DiskKey", "USB bellekteki dosyalarını parola korumalı bir alan içinde yönetmeye yardımcı olan Windows uygulaması.":"A Windows application that helps you manage files on a USB drive in a password-protected space.", "İndir ↗":"Download ↗", "İndir":"Download", "Detaylar":"Details", "Yakında":"Coming soon", "NightFox USB Tester":"NightFox USB Tester", "USB belleklerin kullanılabilir kapasitesini ve yazılan verinin doğruluğunu kontrol etmeye yönelik araç projesi.":"A planned utility for checking a USB drive's usable capacity and verifying written data.", "Fikir aşamasında":"Concept stage", "Yeni projeler":"New projects", "NightFox Studio ürün ailesine eklenecek yeni araçlar üzerinde fikirler birikiyor. Duyuruları takip edebilirsin.":"We are exploring ideas for new tools to join the NightFox Studio collection. Follow our updates for announcements.", "Gelişmeleri gör":"See what's new",
    "Yaklaşımımız":"Our approach", "Basit olsun. İşini iyi yapsın.":"Keep it simple. Make it work well.", "Bir yazılımın güçlü olması kadar anlaşılır olması da önemli. Gereksiz karmaşayı azaltan, insanların gerçek ihtiyaçlarına cevap veren araçlar geliştirmeye odaklanıyoruz.":"Software should be capable and easy to understand. We focus on tools that reduce unnecessary complexity and solve real problems.", "Kolay anlaşılır arayüzler":"Clear, intuitive interfaces", "İhtiyaca yönelik özellikler":"Purposeful features", "Gelişime açık projeler":"Projects that keep improving", "Şeffaf ürün bilgileri":"Transparent product information", "Topluluğun parçası ol":"Be part of the community", "Geliştirmeye destek ver.":"Support development.", "Projelerimizi faydalı buluyorsan geri bildirim paylaşabilir veya gelişim çalışmalarına gönüllü destek olabilirsin.":"If you find our projects useful, you can share feedback or voluntarily support their development.", "Her fikir bir iz bırakır.":"Every idea leaves a mark.", "Görüşlerin, hata bildirimlerin ve desteğin yeni sürümlere yön verir.":"Your ideas, bug reports and support help shape future releases.", "Destek / İletişim ↗":"Support / Contact ↗",
    "Bağımsız yazılım projeleri, sade deneyimler ve faydalı dijital araçlar. Küçük adımlarla, özenle geliştiriliyor.":"Independent software projects, simple experiences and useful digital tools — built carefully, one step at a time.", "Projeyi destekle ↗":"Support the project ↗", "Keşfet":"Explore", "Yardım":"Help", "Sıkça Sorulan Sorular":"Frequently asked questions", "İletişim":"Contact", "Destek ol":"Support us", "Bilgi":"Information", "Gizlilik":"Privacy", "404 sayfası":"404 page", "© NightFox Studio. Tüm hakları saklıdır.":"© NightFox Studio. All rights reserved.", "Mor bir iz, faydalı bir fikir.":"A purple trace, a useful idea.",
    "Ana Sayfa":"Home", "Ürün koleksiyonu":"Product collection", "İşini kolaylaştıran araçlar.":"Tools that make things easier.", "NightFox Studio tarafından geliştirilen ve geliştirilmesi planlanan uygulamaları bu sayfada bulabilirsin. Yayın durumu her ürün kartında açıkça belirtilir.":"Discover applications developed or planned by NightFox Studio. The status of each product is clearly shown on its card.", "Ürün sayfası hazır":"Product page ready", "USB bellekteki dosyalarını parola korumalı bir alanda yönetmek için tasarlanan Windows uygulaması. Türkçe, İngilizce, Rusça ve Arapça arayüz desteği bulunur.":"A Windows application designed to help manage files on a USB drive in a password-protected space. It supports Turkish, English, Russian and Arabic interfaces.", "Geliştirme planında":"In development", "USB belleklerin kapasitesini ve veri bütünlüğünü test etmeye yönelik bağımsız araç projesi. Henüz indirilebilir bir sürümü bulunmuyor.":"An independent utility project for testing USB drive capacity and data integrity. No downloadable release is available yet.", "İndirme bağlantıları, ilgili ürünün yayımlanmış sürümü hazır olduğunda etkinleştirilecektir. Bağlantılar assets/js/config.js dosyasından yönetilir.":"Download links will be enabled when an official release is available. Links are managed in assets/js/config.js.",
    "Bu iz burada bitiyor.":"This trail ends here.", "Aradığın sayfayı bulamadık. Bağlantı değişmiş, taşınmış ya da hiç oluşturulmamış olabilir.":"We couldn't find the page you were looking for. The link may have changed, moved or never existed.", "Ana sayfaya dön ↗":"Back to home ↗", "Uygulamaları gör":"View apps", "NightFox Studio · Sayfa bulunamadı":"NightFox Studio · Page not found",
    "NightFox Studio ürünü":"A NightFox Studio product", "USB dosyaların için kontrol.":"Control for your USB files.", "DiskKey, USB bellekteki dosyalarını parola korumalı bir alan içinde yönetmene yardımcı olan Windows uygulamasıdır.":"DiskKey is a Windows application that helps you manage files on a USB drive in a password-protected space.", "DiskKey'in amacı, USB bellekteki dosyaların için parola korumalı bir kullanım alanı sunmaktır. Uygulama ücretsiz olarak sunulmak üzere geliştirilmiştir.":"DiskKey aims to provide a password-protected workspace for files on a USB drive. The application is being developed to be offered free of charge.", "Öne çıkan bilgiler":"Highlights", "Windows masaüstü uygulaması.":"Windows desktop application.", "Türkçe, İngilizce, Rusça ve Arapça arayüz seçenekleri.":"Turkish, English, Russian and Arabic interface options.", "Arapça arayüz için sağdan sola (RTL) düzen desteği.":"Right-to-left (RTL) layout support for Arabic.", "USB sürücüsündeki dosyaları uygulama üzerinden yönetme yaklaşımı.":"Manage files on a USB drive through the application.", "İndirme":"Download", "Resmî sürüm bağlantısı site yöneticisi tarafından eklendiğinde bu düğme çalışacaktır. İndirme yaparken yalnızca resmî sürümleri kullan.":"This button will work once the site administrator adds the official release link. Always download official releases.", "DiskKey'i indir ↗":"Download DiskKey ↗", "Tüm uygulamalar":"All apps", "Güvenlik notu:":"Security note:",
    "Gelişim günlüğü":"Development log", "Her sürümde bir adım ileri.":"A step forward with every release.", "Ürün duyuruları, yeni sürümler ve stüdyo gelişmeleri bu sayfada paylaşılacak.":"Product announcements, new releases and studio news will be shared here.", "Güncelleme akışı":"Update feed", "Yayınlanan sürümlerin tarihleri, değişiklikleri ve indirme bağlantıları burada listelenecek. Şu an site ilk kurulum aşamasında olduğu için henüz resmi sürüm duyuruları eklenmedi.":"Release dates, changes and download links will appear here. The site is in its initial setup stage, so official release announcements have not been added yet.", "İlk tanıtım sitesi hazırlanıyor. Ürün kataloğu, yardım merkezi ve iletişim alanı oluşturuldu.":"The first studio website is being prepared. The product catalogue, help centre and contact area are in place.", "Ürün sayfası açıldı. Güncel indirme bağlantısı yapılandırıldığında burada yayınlanacak.":"The product page is live. The current download link will be published here once configured.", "Proje tanıtım sayfası hazırlandı. Geliştirme ve yayın duyuruları ileride eklenecek.":"The project information page is ready. Development and release announcements will be added later.", "Resmî bağlantılar":"Official links", "Yeni sürümleri yalnızca NightFox Studio'nun veya ürünün resmi bağlantılarından indir.":"Download new releases only from official NightFox Studio or product links.",
    "Bizi tanıyın":"Get to know us", "Merakla başlayan, özenle büyüyen":"Built on curiosity, growing with care", "bir stüdyo.":"a studio.", "NightFox Studio, günlük hayattaki gerçek ihtiyaçlara yönelik kullanışlı dijital araçlar geliştirmeyi hedefleyen bağımsız bir yazılım stüdyosu projesidir. Amacımız; sade tasarım, anlaşılır kullanım ve kullanıcı geri bildirimleriyle gelişen yazılımlar üretmek ve bunları mümkün olduğunca ücretsiz erişilebilir tutmaktır.":"NightFox Studio is an independent software studio project focused on useful digital tools for real, everyday needs. Our aim is to create software shaped by simple design, clear usability and user feedback, and to keep it accessible for free whenever possible.", "Amacımız":"Our mission", "Teknolojinin karmaşık olmak zorunda olmadığına inanıyoruz. NightFox Studio; güvenilirlik, kullanım kolaylığı ve şeffaflığı ön planda tutarak farklı ihtiyaçlara odaklanan bağımsız projeler geliştirir. Her ürünün kapsamı, mevcut durumu ve özellikleri kendi sayfasında açıkça paylaşılır.":"We believe technology does not have to be complicated. NightFox Studio develops independent projects for different needs, prioritising reliability, ease of use and transparency. Each product's scope, current status and features are explained on its own page.", "NightFox Studio çatısı altında farklı ihtiyaçlara hitap eden araçlar yer alacak. Her ürün kendi sayfasında özellikleri, kullanım bilgileri ve sürüm notlarıyla tanıtılacak.":"The NightFox Studio collection will include tools for different needs. Each product will have its own page with features, usage information and release notes.", "Nasıl çalışıyoruz?":"How we work", "Önce gerçek bir ihtiyacı tanımlıyor, ardından bu ihtiyaca mümkün olduğunca sade bir çözüm tasarlıyoruz. Geri bildirimleri değerlendiriyor, hataları düzeltmeye ve projeleri geliştirmeye çalışıyoruz.":"We start by identifying a real need and then design the simplest practical solution. We review feedback, fix issues and continue improving our projects.", "Netlik:":"Clarity:", "Özellikleri ve ürün durumunu doğru anlatmak.":"Describe features and product status accurately.", "Kullanışlılık:":"Usability:", "Gereksiz karmaşadan uzak arayüzler tasarlamak.":"Design interfaces without unnecessary complexity.", "Şeffaflık:":"Transparency:", "Henüz hazır olmayan özellikleri açıkça belirtmek.":"Clearly identify features that are not ready yet.", "Erişilebilirlik:":"Accessibility:", "Uygulamaları mümkün olduğunca ücretsiz sunmak.":"Make applications free whenever possible.", "Bağımsız geliştirme":"Independent development", "NightFox Studio bağımsız bir geliştirme projesi olarak ilerliyor. DiskKey ve NightFox USB Tester gibi projelerle başlayarak zaman içinde yeni araçlar, açık dokümantasyon ve kullanıcı geri bildirimleriyle daha faydalı bir yazılım koleksiyonu oluşturmayı hedefliyoruz. Henüz yayınlanmamış özellikleri veya ürünleri hazırmış gibi göstermemeye özen gösteriyoruz.":"NightFox Studio is moving forward as an independent development project. Starting with projects such as DiskKey and NightFox USB Tester, we aim to build a more useful software collection over time through new tools, clear documentation and user feedback. We take care not to present unreleased products or features as if they were ready.", "Birlikte geliştirelim.":"Let's build together.", "Öneri, hata bildirimi veya iş birliği fikirleri için":"For suggestions, bug reports or collaboration ideas, visit the", "iletişim sayfasını":"contact page", "kullanabilirsin.":".", "Bağımsız yazılım projeleri ve dijital araçlar.":"Independent software projects and digital tools.",
    "Yardım merkezi":"Help centre", "Merak ettiklerin burada.":"Find your answers here.", "NightFox Studio, uygulamalar ve destek süreçleri hakkında sık sorulan sorular.":"Frequently asked questions about NightFox Studio, its applications and support.", "NightFox Studio, farklı ihtiyaçlara yönelik bağımsız yazılım projelerinin geliştirildiği ve tanıtıldığı bir stüdyo markasıdır.":"NightFox Studio is a studio brand for developing and presenting independent software projects for different needs.", "Hedefimiz uygulamalarımızı mümkün olduğunca ücretsiz sunmaktır. Her ürünün lisans ve kullanım koşulları kendi ürün sayfasında ayrıca açıklanır.":"Our goal is to offer our applications for free whenever possible. Each product's licence and usage terms are explained on its own page.", "DiskKey'in indirme bağlantısı, yayımlanmış sürüm bağlantısı eklendiğinde Uygulamalar ve DiskKey sayfalarında etkin olacaktır. Şu an bağlantı yapılandırılmamışsa İndir düğmesi bilgilendirme gösterir.":"DiskKey's download link will become active on the Apps and DiskKey pages once an official release link is added. Until then, the Download button displays an informational message.", "USB Tester şu anda proje/yakında durumundadır. Henüz indirilebilir bir sürüm sunulmuyor. Yayınlandığında bu sayfada ve Güncellemeler bölümünde duyurulacaktır.":"USB Tester is currently planned/in development. No downloadable version is available yet. Its release will be announced here and on the Updates page.", "Destek / İletişim sayfasındaki formu kullanabilirsin. Form, cihazındaki e-posta uygulamasında bir taslak oluşturur; bunun çalışması için site yöneticisinin e-posta adresini yapılandırmış olması gerekir.":"You can use the form on the Support / Contact page. It creates a draft in your device's email app.", "Destek alanı hazırlanmıştır ancak ödeme bağlantısı henüz etkin değildir. Uygun bir ödeme kuruluşu ve gerekli hesap koşulları netleştiğinde resmi bağlantı burada yayımlanacaktır. Şu anda bu sitede kart bilgisi alınmaz.":"The support area is prepared, but no payment link is active yet. An official link will be published once a suitable payment provider and account requirements are confirmed. This site does not collect card details.", "Ürünlerin desteklediği işletim sistemleri kendi ürün sayfalarında açıklanır. DiskKey için Windows uygulaması bilgisi verilmiştir. USB Tester'ın platform desteği yayın öncesinde duyurulacaktır.":"Supported operating systems are listed on each product page. DiskKey is listed as a Windows application. USB Tester's platform support will be announced before release.", "Geri bildirim, hata bildirimi ve uygun iş birliği önerileriyle katkıda bulunabilirsin. Destek sayfasındaki iletişim alanını kullan.":"You can contribute with feedback, bug reports and relevant collaboration ideas. Use the contact area on the Support page.",
    "Gelecek proje":"Upcoming project", "USB belleğini tanımaya hazırlan.":"Get to know your USB drive.", "NightFox USB Tester, USB belleklerde kapasite ve veri bütünlüğü kontrolü yapmaya yönelik planlanan bir araçtır.":"NightFox USB Tester is a planned utility for checking USB drive capacity and data integrity.", "Projenin hedefi, USB belleğe test verisi yazmak ve bu veriyi geri okuyarak doğrulamak; kullanıcıya anlaşılır bir test raporu sunmaktır.":"The goal is to write test data to a USB drive, read it back for verification and provide an understandable test report.", "Planlanan yaklaşım":"Planned approach", "USB sürücüsünü ve kullanılabilir alanı tanıma.":"Detect the USB drive and available space.", "Ayrılmış test verisi yazma ve geri okuma.":"Write dedicated test data and read it back.", "Veri bütünlüğünü kontrol etme.":"Verify data integrity.", "Test sonucu ve rapor oluşturma.":"Generate a test result and report.", "Test dosyalarını güvenli biçimde temizleme seçenekleri.":"Provide safe options for cleaning up test files.", "Önemli:":"Important:", "Bu proje henüz indirilebilir değildir. Özellikler geliştirme sırasında değişebilir.":"This project is not available for download yet. Features may change during development.", "İndirme yakında":"Download coming soon", "Gelişmeleri takip et":"Follow updates", "Capacity & integrity testing":"Capacity & integrity testing",
    "Yan yana geliştirelim":"Let's build together", "Bir iz bırakmak ister misin?":"Would you like to leave a mark?", "Görüşlerin, hata bildirimlerin ve gönüllü desteğin NightFox Studio projelerinin gelişmesine yardımcı olur.":"Your feedback, bug reports and voluntary support help NightFox Studio projects grow.", "Gönüllü destek":"Voluntary support", "Projelerin devam etmesine katkı sağla.":"Help keep projects moving.", "Destek tamamen isteğe bağlıdır. Uygulamaları kullanmak veya temel özelliklerden yararlanmak için ödeme yapman gerekmez.":"Support is entirely optional. You do not need to pay to use the applications or their core features.", "Destek bağlantısını aç ↗":"Open support link ↗", "Ödeme altyapısı henüz etkin değildir. Bu alan bir ödeme ekranı değildir ve kart bilgisi toplamaz.":"The payment system is not active yet. This is not a checkout page and it does not collect card details.", "Sponsor ve iş birliği":"Sponsorship & collaboration", "İş birliği için yaz ↗":"Contact us about collaboration ↗", "Bize ulaş":"Get in touch", "Mesajını gönder.":"Send us a message.", "Bir hata mı buldun, fikir mi paylaşmak istiyorsun? Konuyu kısaca anlatman yeterli.":"Found a bug or have an idea to share? Just tell us briefly.", "İletişim konuları":"Contact topics", "Mesajını doğru başlıkla iletmen yanıtlamayı kolaylaştırır.":"Choosing the right topic helps us respond.", "Genel iletişim":"General enquiries", "Soru, öneri ve geri bildirim":"Questions, suggestions and feedback", "Hata bildirimi":"Bug report", "Uygulama adı, sürüm ve hata açıklaması":"App name, version and issue details", "Sponsorluk / iş birliği":"Sponsorship / collaboration", "Proje desteği ve ortak çalışma önerileri":"Project support and partnership ideas", "İletişim formu":"Contact form", "Form, e-posta uygulamanda mesaj taslağı oluşturur. Bu statik sitede mesajlar sunucuya gönderilmez.":"The form creates a message draft in your email app. Messages are not sent to a server by this static website.", "Adın":"Your name", "Adını yaz":"Enter your name", "Yanıt e-posta adresin":"Your reply email", "Konu":"Subject", "Mesajın":"Your message", "Mesajını buraya yaz...":"Write your message here...", "E-posta taslağı oluştur ↗":"Create email draft ↗", "Gönder düğmesi e-posta uygulamanı açar; mesajı sen kontrol edip gönderirsin.":"The button opens your email app; you review and send the message yourself.",
    "Gizlilik bilgilendirmesi":"Privacy information", "Veri konusunda açıklık.":"Transparency about data.", "Bu sayfa, NightFox Studio'nun statik tanıtım sitesinin mevcut davranışını açıklar.":"This page explains how the current static NightFox Studio website works.", "Bu site hangi verileri toplar?":"What data does this site collect?", "Bu paketteki site statik HTML, CSS ve JavaScript dosyalarından oluşur. Kendi başına kullanıcı hesabı, veritabanı, analiz aracı veya izleme çerezi içermez.":"This website consists of static HTML, CSS and JavaScript files. It does not itself include user accounts, a database, analytics tools or tracking cookies.", "İletişim formu":"Contact form", "İletişim formu, yapılandırılmış bir e-posta adresi varsa cihazındaki e-posta uygulamasında taslak oluşturur. Form verileri bu sitenin bir sunucusuna gönderilmez. Taslağı gönderip göndermemek kullanıcının tercihidir.":"If an email address is configured, the contact form creates a draft in your device's email application. Form data is not sent to this website's server. You decide whether to send the draft.", "Harici bağlantılar":"External links", "İndirme, ödeme veya sosyal bağlantılar daha sonra yönetici tarafından eklenebilir. Bu bağlantılara gidildiğinde ilgili hizmetin kendi gizlilik ve kullanım koşulları geçerli olur.":"Download, payment or social links may be added by the site administrator later. The privacy policies and terms of the relevant service apply when you visit those links.", "Barındırma sağlayıcısı":"Hosting provider", "Site GitHub Pages veya Cloudflare Pages gibi bir hizmette yayımlanırsa, barındırma sağlayıcısı teknik günlükler ve güvenlik kayıtları işleyebilir. Bu işlemler ilgili sağlayıcının kendi politikalarına tabidir.":"If the site is hosted by a service such as GitHub Pages or Cloudflare Pages, the hosting provider may process technical logs and security records under its own policies.", "Bu bilgilendirme hakkında":"About this notice", "Bu metin mevcut statik site paketi için başlangıç bilgilendirmesidir; hukuki danışmanlık veya kapsamlı bir veri koruma bildirimi değildir. Analitik, ödeme veya üyelik gibi özellikler eklendiğinde metin güncellenmelidir.":"This is an initial notice for the current static website package; it is not legal advice or a comprehensive data protection notice. This text should be updated if analytics, payments or memberships are added.", "İlgili sayfalar":"Related pages",
    "Sayfa bulunamadı":"Page not found", "Ana sayfa":"Home", "Bizi tanıyın":"About us", "Destek / İletişim sayfası":"Support / Contact page",
  "Yol Haritası":"Roadmap",
  "Gelişim planı · Şeffaf ilerleme":"Development plan · Transparent progress",
  "Küçük adımlar,":"Small steps,",
  "büyük hedefler.":"big ambitions.",
  "NightFox Studio'da tamamlanan işleri, üzerinde çalıştığımız alanları ve değerlendirdiğimiz fikirleri burada paylaşıyoruz. Planlar ihtiyaçlara göre değişebilir; kesinleşmemiş işler için tarih sözü vermiyoruz.":"Here we share completed work, current focus areas and ideas under consideration at NightFox Studio. Plans may change as needs evolve; we do not promise dates for unconfirmed work.",
  "Tamamlandı":"Completed",
  "Mevcut odak":"Current focus",
  "Planlanıyor":"Planned",
  "Değerlendiriliyor":"Under consideration",
  "STÜDYO YOLCULUĞU":"STUDIO JOURNEY",
  "Gelişim aşamaları":"Development stages",
  "Durum etiketleri, her başlığın şu anki yerini gösterir.":"Status labels show where each item currently stands.",
  "ŞU ANKİ WEB SİTESİ":"CURRENT WEBSITE",
  "v1.7 geliştirme aşaması":"v1.7 in development",
  "Temel web sitesi":"Website foundation",
  "NightFox Studio'nun ana sayfası ve temel bilgi mimarisi oluşturuldu.":"The NightFox Studio homepage and core information architecture are in place.",
  "Ana sayfa ve uygulama kataloğu":"Homepage and application catalogue",
  "DiskKey ve USB Tester tanıtım sayfaları":"DiskKey and USB Tester product pages",
  "Hakkında, SSS, destek ve gizlilik sayfaları":"About, FAQ, support and privacy pages",
  "Türkçe / İngilizce dil geçişi ve mobil uyum":"Turkish / English language switch and responsive layout",
  "Stüdyoyu tanı ↗":"Meet the studio ↗",
  "Mevcut odak · v1.7":"Current focus · v1.7",
  "Geliştirme hedeflerini ve ilerleme durumlarını ziyaretçiler için anlaşılır hale getirmek.":"Make development goals and progress clear to visitors.",
  "Tamamlanan, aktif ve planlanan işleri ayırma":"Separate completed, active and planned work",
  "Gerçekçi ve tarihsiz hedef sunumu":"Realistic goals without fixed dates",
  "Mobil uyumlu, erişilebilir durum kartları":"Responsive and accessible status cards",
  "Bu sayfa · v1.7":"This page · v1.7",
  "Geliştirme Laboratuvarı":"Development Lab",
  "Deneysel fikirleri, prototipleri ve henüz ürünleşmemiş çalışmaları ayrı bir alanda göstermek.":"Show experimental ideas, prototypes and work that is not yet a product in a dedicated space.",
  "Deneysel projeler için tanıtım kartları":"Showcase cards for experimental projects",
  "Proje aşaması ve kısa teknik notlar":"Project stages and brief technical notes",
  "Yayımlanmamış çalışmalar için net uyarılar":"Clear notices for unreleased work",
  "Gelecek çalışma":"Future work",
  "Güven ve Şeffaflık Merkezi":"Trust & Transparency Centre",
  "Ürünlerin çalışma biçimini ve kullanıcı açısından önemli bilgileri tek noktada toplamak.":"Bring together how products work and the information that matters to users.",
  "Gizlilik ve veri işleme açıklamaları":"Privacy and data-handling explanations",
  "İnternet bağlantısı gerektiren özellikler":"Features that require an internet connection",
  "Güvenlik bildirimleri ve resmî kaynaklar":"Security notices and official sources",
  "Mevcut gizlilik bilgisi ↗":"Current privacy information ↗",
  "Ürün görselleri ve rehberler":"Product visuals and guides",
  "Uygulamaları indirmeden önce tanımayı kolaylaştıracak gerçek ekran görüntüleri ve kısa kullanım içerikleri.":"Real screenshots and short guides to help visitors understand apps before downloading.",
  "Ürün arayüzü ekran görüntüleri":"Product interface screenshots",
  "Öne çıkan özelliklerin görsel anlatımı":"Visual explanations of key features",
  "İlk kullanım rehberleri":"Getting-started guides",
  "Uygulamaları incele ↗":"Explore applications ↗",
  "Haberler ve topluluk geri bildirimi":"News and community feedback",
  "Yeni duyuruları ve kullanıcı önerilerini daha düzenli paylaşmanın yollarını araştırmak.":"Explore better ways to share announcements and user suggestions.",
  "Stüdyo haberleri ve önemli duyurular":"Studio news and important announcements",
  "Öneri ve hata bildirim akışı":"Suggestion and bug-report flow",
  "Geri bildirimlerin durumunu paylaşma":"Share feedback status",
  "Geri bildirim gönder ↗":"Send feedback ↗",
  "Planlama notu:":"Planning note:",
  "Bu sayfadaki planlanan başlıklar geliştirme hedeflerini gösterir; kesin yayın tarihi veya tamamlanma garantisi değildir. Öncelikler, teknik ihtiyaçlara ve geri bildirimlere göre değişebilir.":"The planned items on this page are development goals, not guaranteed completion dates or release commitments. Priorities may change based on technical needs and feedback.",
  "GÖRÜŞÜNÜ PAYLAŞ":"SHARE YOUR FEEDBACK",
  "Bir sonraki adımda ne görmeliyiz?":"What should we build next?",
  "Önerini veya karşılaştığın bir sorunu NightFox Studio'ya ilet. Geri bildirimler, geliştirme önceliklerini belirlememize yardımcı olur.":"Send NightFox Studio your suggestion or report a problem. Feedback helps us set development priorities.",
  };
  // v1.4: translations for split headings, labels, navigation and page-specific content.
  Object.assign(translations, {
    "Independent software":"Independent software", "Veri konusunda":"Transparency about", "açıklık.":"your data.",
    "Destek ve İletişim":"Support & Contact", "Bir iz bırakmak":"Leave your mark", "ister misin?":".",
    "25 TL":"TRY 25", "küçük destek":"small contribution", "50 TL":"TRY 50", "destek":"contribution", "100 TL":"TRY 100", "güçlü destek":"generous contribution", "Özel":"Custom", "tutar":"amount",
    "İyi fikirler, iyi iş birlikleriyle daha uzağa ulaşır.":"Good ideas go further with great collaborations.", "Teknoloji toplulukları, bağımsız geliştiriciler ve uygun işletmelerden proje desteklerini değerlendirmeye açığız.":"We welcome project support and collaboration enquiries from technology communities, independent developers and suitable businesses.",
    "E-posta:":"Email:", ". İletişim formu da mesajını bu adrese gönderilmek üzere e-posta taslağı olarak hazırlar.":". The contact form also prepares an email draft addressed here.",
    "Merak ettiklerin":"Your questions", "burada.":"answered.", "NightFox Studio nedir?":"What is NightFox Studio?", "Uygulamalar ücretsiz mi?":"Are the applications free?", "DiskKey'i nereden indirebilirim?":"Where can I download DiskKey?", "USB Tester şu anda kullanılabilir mi?":"Is USB Tester available now?", "Hata veya öneri nasıl gönderebilirim?":"How can I send feedback or report a bug?", "Bağış veya destek ödemesi yapabilir miyim?":"Can I make a donation or support payment?", "Uygulamalar hangi işletim sistemlerini destekliyor?":"Which operating systems are supported?", "NightFox Studio'ya nasıl katkı sağlayabilirim?":"How can I contribute to NightFox Studio?",
    "USB dosyaların için":"For your USB files", "kontrol.":"protection.", "USB file security":"USB file security", "Güvenlik notu:":"Security note:",
    "İşini kolaylaştıran":"Tools to make", "araçlar.":"your work easier.", "Merakla başlayan,":"Born from curiosity,", "özenle büyüyen":"growing with care", "bir stüdyo.":"a studio.",
    "Her sürümde bir adım":"One step forward", "ileri.":"with every release.", "NightFox Studio web sitesi":"NightFox Studio website", "USB belleğini":"Get to know", "tanımaya hazırlan.":"your USB drive.", "Yakında / geliştirme planında":"Coming soon / in development",
    "Bu iz burada bitiyor.":"This trail ends here.", "NightFox hazırlanıyor…":"Preparing NightFox…", "Sürükle ve keşfet":"Drag to explore", "Fikir. Tasarım. Geliştirme.":"Ideas. Design. Development.",
    "Ana sayfa":"Home", "GitHub ↗":"GitHub ↗", "Tüm hakları saklıdır.":"All rights reserved.", "NightFox Studio":"NightFox Studio", "©":"©",
    "→ Sıkça Sorulan Sorular":"→ Frequently Asked Questions", "→ Destek / İletişim":"→ Support / Contact", "→ Uygulamalar":"→ Apps", "→ Güncellemeler":"→ Updates", "→ DiskKey":"→ DiskKey", "→ USB Tester":"→ USB Tester", "→ İletişim":"→ Contact", "→ Uygulamalar":"→ Apps",
    "Bu sayfa ürünün tanıtımını yapar; bağımsız bir güvenlik denetimi veya kriptografik sertifika iddiasında bulunmaz. Güvenlik özellikleri ve sürüm ayrıntıları yayımlanan uygulama belgelerinde açıklanmalıdır.":"This page introduces the product; it does not claim an independent security audit or cryptographic certification. Security features and release details should be described in the published application documentation.",
    "Kapasite testi uzun sürebilir ve USB belleğe veri yazar. Ürün yayımlandığında test öncesi yedekleme, mevcut dosyaları koruma ve test kapsamı hakkında açık uyarılar sunulmalıdır.":"Capacity testing can take time and writes data to the USB drive. When released, the product should clearly explain backups, protection of existing files and test scope before testing begins.",
    "Sıkça Sorulan Sorular":"Frequently Asked Questions", "Destek ve İletişim | NightFox Studio":"Support & Contact | NightFox Studio", "Sayfa Bulunamadı":"Page Not Found"
  });
  Object.assign(translations, {
    "Küçük fikirler, kullanışlı araçlara dönüşüyor":"Small ideas become useful tools",
    "Teknolojiye":"Technology, with", "farklı":"a different", "bir iz bırak.":"kind of impact.",
    "Ürünlerimizi keşfet, gelişim sürecimizi yakından takip et.":"Explore our products and follow their progress.",
    "Projeleri keşfet":"Explore projects", "NightFox'u tanı":"Meet NightFox",
    "Şeffaf proje süreci":"Transparent project development", "Fikirden ürüne, özenle.":"From idea to product, with care.",
    "Ürün ve projeler":"Products & projects", "Fikirler hayata geçiyor.":"Ideas are becoming reality.",
    "NightFox Studio çatısı altında geliştirdiğimiz araçları keşfet. Yayındaki ürünleri incele, sıradaki projelerden haberdar ol.":"Explore the tools we build at NightFox Studio. Discover available products and follow what's coming next.",
    "Yayında":"Available", "Geliştiriliyor":"In development", "Keşif aşamasında":"In exploration",
    "Birlikte geliştirelim":"Let's build together"
  });
  Object.assign(translations,{
    "Küçük fikirler, kullanışlı araçlara dönüşüyor":"Small ideas become useful tools",
    "Teknolojiye ":"Make a different mark on ",
    "bir iz bırak.":"technology.",
    "Projelerimizi keşfet, gelişim sürecimizi yakından takip et.":"Explore our products and follow their development.",
    "Projeleri keşfet":"Explore projects",
    "NightFox'u tanı →":"Meet NightFox →",
    "Şeffaf proje süreci":"Transparent development",
    "Ürün ve projeler":"Products and projects",
    "Fikirler hayata geçiyor.":"Ideas come to life.",
    "Yayında · v1.6.0":"Available · v1.6.0",
    "USB bellekteki klasörleri parola ile korumaya yardımcı olan ücretsiz Windows uygulaması. Dosya koruma işlemleri çevrimdışı çalışır.":"A free Windows app that helps protect USB folders with a password. File protection works offline.",
    "USB klasörlerin için ":"A secure space for your USB ",
    "güvenli alan.":"folders.",
    "Öne çıkan özellikler":"Key features",
    "Son sürüm · v1.6.0":"Latest release · v1.6.0",
    "Parola türetme maliyeti dört kat artırıldı. Yeni kurtarma kodları 20 karaktere çıkarıldı. Windows ekran kilidi ve boşta kalma durumları için bildirimler ile 180 günlük parola yaşı hatırlatması eklendi. Eski sürücüler desteklenmeye devam eder.":"Password derivation cost was increased fourfold. New recovery codes are 20 characters long. Notifications for Windows lock and idle events, plus a 180-day password-age reminder, were added. Existing drives remain supported.",
    "İndirme düğmesi seni DiskKey'in resmî GitHub Releases sayfasına götürür. Buradan yayımlanan en güncel Windows sürümünü seçebilirsin.":"The download button opens DiskKey's official GitHub Releases page, where you can choose the latest Windows release.",
    "USB Tester şu anda kullanılabilir mi?":"Is USB Tester available yet?",
    "Üç hatalı parola girişinden sonra uygulama 30 saniyeliğine geçici olarak kilitlenir.":"After three incorrect password attempts, the app is temporarily locked for 30 seconds.",
    "NightFox ürün koleksiyonu":"NightFox product collection", "Fikirlerden doğan faydalı araçlar.":"Useful tools born from ideas.", "Günlük ihtiyaçlara odaklanan yazılımlar geliştiriyoruz. Yayındaki ürünleri indirebilir, geliştirme aşamasındaki projelerin ilerleyişini takip edebilirsin.":"We build software focused on everyday needs. Download released products and follow projects in development.", "1 yayınlanmış ürün":"1 released product", "1 geliştirme projesi":"1 project in development", "Ürünleri keşfet ↗":"Explore products ↗", "Ürünleri keşfet":"Explore products", "Uygulamalarımız":"Our applications", "Her ürünün yayın durumu, platformu ve resmî bağlantıları açıkça belirtilir.":"Each product's release status, platform and official links are clearly shown.", "Yayında · v1.6.0":"Available · v1.6.0", "USB belleğindeki klasörleri parola ile korumaya yardımcı olan ücretsiz Windows uygulaması.":"A free Windows application that helps protect folders on USB drives with a password.", "Ücretsiz":"Free", "Çevrimdışı koruma":"Offline protection", "4 dil":"4 languages", "Klasör tabanlı parola koruması ve şifreleme":"Folder-based password protection and encryption", "Kurtarma kodu ve kurtarma sorusu":"Recovery code and security question", "Otomatik kilit ve güvenlik hatırlatmaları":"Auto-lock and security reminders", "DiskKey'i indir ↗":"Download DiskKey ↗", "DiskKey'i indir":"Download DiskKey", "Ürünü incele":"Explore product", "v1.6.0 sürüm notlarını görüntüle ↗":"View v1.6.0 release notes ↗", "Platform duyurulacak":"Platform to be announced", "USB belleklerin gerçek kullanılabilir kapasitesini ve yazılan verinin doğruluğunu kontrol etmeye yönelik planlanan araç.":"A planned utility to check a USB drive's usable capacity and verify written data.", "Kapasite kontrolü":"Capacity check", "Veri doğrulama":"Data verification", "Test raporu":"Test report", "USB sürücüsünü ve kullanılabilir alanı tanıma":"Detect the USB drive and available space", "Test verisini yazıp geri okuyarak doğrulama":"Write and read back test data for verification", "Sonuçları anlaşılır bir raporda sunma":"Present results in a clear report", "Henüz yayımlanmadı":"Not released yet", "Proje detayları":"Project details", "Yayınlandığında Güncellemeler bölümünde duyurulacak.":"The release will be announced in the Updates section.", "Şeffaf yayın durumu:":"Clear release status:", "DiskKey indirilebilir durumdadır. NightFox USB Tester henüz geliştirme planındadır; indirme bağlantısı veya kesin çıkış tarihi bulunmamaktadır.":"DiskKey is available to download. NightFox USB Tester is still planned; there is no download link or confirmed release date.", "GELİŞİMİ TAKİP ET":"FOLLOW DEVELOPMENT", "Yeni araçlar yolda.":"More tools are on the way.", "Ürünlerin yeni sürümlerini ve geliştirme duyurularını güncellemeler sayfasından takip edebilirsin.":"Follow new releases and development announcements on the Updates page.", "Güncellemelere göz at ↗":"Browse updates ↗"
  });
  Object.assign(translations, {
    'Hareketli efektleri kapat':'Turn motion effects off',
    'Hareketli efektleri aç':'Turn motion effects on',
    'Hareket: açık':'Motion: on',
    'Hareket: kapalı':'Motion: off',
    'NightFox Studio projelerinin gelişimini Yol Haritası sayfasından takip et.':"Follow NightFox Studio's progress on the Roadmap page."
  });
  const key='nightfox-language';
  Object.assign(translations, {
    "Sorularda ara...":"Search questions...", "Sık sorulan sorularda ara":"Search frequently asked questions",
    "Tümü":"All", "Stüdyo":"Studio", "Projeler":"Projects", "Destek":"Support", "8 soru":"8 questions",
    "Aramana uygun soru bulunamadı.":"No questions match your search.", "Farklı bir kelime deneyebilir veya başka bir kategori seçebilirsin.":"Try another keyword or choose a different category.",
    "DiskKey hangi dilleri destekliyor?":"Which languages does DiskKey support?", "DiskKey arayüzü Türkçe, İngilizce, Rusça ve Arapça dillerini destekler. Arapça için sağdan sola (RTL) düzen bulunur.":"DiskKey supports Turkish, English, Russian and Arabic. It includes a right-to-left (RTL) layout for Arabic.",
    "DiskKey'in dosya koruma işlemleri çevrimdışı çalışır mı?":"Does DiskKey protect files offline?", "Evet. Dosya koruma işlemleri çevrimdışı yürütülür. İnternet bağlantısı yalnızca yeni sürüm kontrolü gibi çevrimiçi işlemler için kullanılır.":"Yes. File-protection operations work offline. An internet connection is only used for online tasks such as checking for updates.",
    "DiskKey'in güncel sürüm bilgilerine nereden ulaşabilirim?":"Where can I find current DiskKey release information?", "NightFox Studio Güncellemeler sayfasından veya":"Visit the NightFox Studio Updates page or the", "resmî sürüm geçmişinden":"official release history",
    "Doğrudan e-posta":"Direct email", "Adresi kopyala":"Copy address", "İletişim formu da bu adrese gönderilmek üzere e-posta taslağı oluşturur.":"The contact form also creates an email draft addressed here.",
    "Mesajını hazırla; e-posta uygulamanda taslak olarak açılacak. Hiçbir mesaj bu site üzerinden otomatik gönderilmez.":"Prepare your message; it will open as a draft in your email app. No message is sent automatically through this website.",
    "Gizlilik: Form verileri bu web sitesinin sunucusuna gönderilmez. Açılan e-postayı kontrol edip göndermek sana kalır.":"Privacy: Form data is not sent to this website's server. You review and send the email yourself.",
    "E-posta adresi kopyalandı.":"Email address copied.", "Kopyalama desteklenmiyor; e-posta uygulaman açılıyor.":"Copying is unavailable; opening your email app."
  });
  Object.assign(translations, {
    "Bizi tanıyın · Bağımsız geliştirme":"Get to know us · Independent development",
    "Merakla başlar.":"It starts with curiosity.",
    "Faydaya dönüşür.":"It becomes something useful.",
    "NightFox Studio, günlük hayattaki gerçek ihtiyaçlara yönelik kullanışlı dijital araçlar geliştirmeyi hedefleyen bağımsız bir yazılım stüdyosu projesidir. Sade tasarım, anlaşılır kullanım ve şeffaf ürün bilgileriyle fikirleri faydalı araçlara dönüştürmeye odaklanıyoruz.":"NightFox Studio is an independent software studio project focused on useful digital tools for real everyday needs. We turn ideas into practical tools through simple design, clear usability and transparent product information.",
    "Projeleri keşfet":"Explore projects", "İletişime geç":"Get in touch",
    "Şeffaf ürün durumu":"Transparent product status", "Kullanıcı odaklı yaklaşım":"User-focused approach",
    "Sadelik":"Simplicity", "Gereksiz karmaşayı azaltan, kolay anlaşılır deneyimler tasarlamak.":"Designing clear experiences that reduce unnecessary complexity.",
    "Şeffaflık":"Transparency", "Ürünlerin özelliklerini, sınırlarını ve yayın durumunu açıkça paylaşmak.":"Clearly communicating product features, limitations and release status.",
    "Gelişim":"Improvement", "Geri bildirimleri dikkate alarak projeleri adım adım iyileştirmek.":"Improving projects step by step by listening to feedback.",
    "Erişilebilirlik":"Accessibility", "Yazılımları mümkün olduğunca ücretsiz ve ulaşılabilir tutmayı hedeflemek.":"Aiming to keep software free and accessible whenever possible.",
    "NEDEN NIGHTFOX?":"WHY NIGHTFOX?", "Teknoloji karmaşık olmak zorunda değil.":"Technology doesn't have to be complicated.", "İyi bir araç, işini kolaylaştırırken nasıl çalıştığını da anlaşılır kılmalı.":"A good tool should make your work easier while remaining easy to understand.",
    "NightFox Studio'nun çıkış noktası basit: Gerçek bir ihtiyacı fark etmek ve o ihtiyaca odaklanan, kullanımı anlaşılır bir çözüm geliştirmek. Her projede gösterişli özelliklerden önce işlevselliğe, güvenilirliğe ve kullanıcı deneyimine önem veriyoruz.":"The idea behind NightFox Studio is simple: identify a real need and build an understandable solution focused on it. In every project, we value functionality, reliability and user experience over flashy features.",
    "Projeler geliştikçe ürün sayfalarında kullanım bilgilerini, sürüm notlarını ve bilinen sınırlamaları paylaşmayı amaçlıyoruz. Henüz hazır olmayan bir özelliği tamamlanmış gibi sunmuyor; geliştirme aşamasındaki fikirleri de açıkça belirtiyoruz.":"As projects evolve, we aim to share usage information, release notes and known limitations on their product pages. We don't present unfinished features as complete, and we clearly label projects that are still in development.",
    "Küçük adımlar, sürekli gelişim.":"Small steps, continuous improvement.", "Her güncelleme, ürünü daha anlaşılır ve kullanışlı hâle getirmek için bir fırsat.":"Every update is an opportunity to make a product clearer and more useful.",
    "GELİŞTİRME YAKLAŞIMI":"OUR DEVELOPMENT APPROACH", "Fikirden kullanışlı ürüne.":"From an idea to a useful product.", "Projeleri belirli adımlarla ele alıyor, süreç boyunca ürünün gerçek durumunu görünür tutuyoruz.":"We approach projects in clear steps and keep their actual status visible throughout the process.",
    "01 / İHTİYAÇ":"01 / NEED", "Problemi anla":"Understand the problem", "Önce hangi ihtiyacın karşılanacağını ve çözümün kimlere yardımcı olacağını tanımlarız.":"First, we define the need and who the solution is intended to help.",
    "02 / TASARIM":"02 / DESIGN", "Sade çözüm kur":"Design a simple solution", "Gereken özelliklere odaklanır, kolay anlaşılır bir kullanım akışı oluşturmaya çalışırız.":"We focus on essential features and aim to create a clear user flow.",
    "03 / GELİŞTİRME":"03 / DEVELOPMENT", "Test et ve iyileştir":"Test and improve", "Çalışan özellikleri kontrol eder, sorunları giderir ve yeni sürümleri hazırlarız.":"We check features, fix issues and prepare new releases.",
    "04 / PAYLAŞIM":"04 / RELEASE", "Şeffafça yayınla":"Release transparently", "Ürün durumunu, sürüm notlarını ve indirme bağlantılarını resmî sayfalarda paylaşırız.":"We publish product status, release notes and download links on official pages.",
    "STÜDYO EKOSİSTEMİ":"STUDIO PROJECTS", "Üzerinde çalıştığımız projeler.":"Projects we're working on.", "Tüm uygulamaları gör ↗":"View all apps ↗", "Yayında · v1.6.0":"Available · v1.6.0", "USB belleklerdeki klasörleri parola ile korumaya yardımcı olan ücretsiz Windows uygulaması. Dosya koruma işlemleri çevrimdışı çalışır.":"A free Windows application that helps protect folders on USB drives with a password. File protection works offline.", "DiskKey'i incele ↗":"Explore DiskKey ↗", "Geliştirme planında":"Planned", "USB belleklerin kullanılabilir kapasitesini ve yazılan verinin doğruluğunu kontrol etmeye yönelik planlanan araç projesi.":"A planned utility for checking a USB drive's usable capacity and verifying written data.", "Proje detayları ↗":"Project details ↗",
    "BİRLİKTE GELİŞTİRELİM":"LET'S BUILD TOGETHER", "Her fikir yeni bir iz bırakır.":"Every idea leaves a mark.", "Önerilerin, hata bildirimlerin ve soruların projelerin gelişmesine yardımcı olur. Görüşlerini bizimle paylaşabilirsin.":"Your suggestions, bug reports and questions help our projects improve. We'd love to hear your feedback.", "NightFox Studio'ya ulaş ↗":"Contact NightFox Studio ↗",
    "Yeni: v1.7 Yol Haritası sayfası yayında.":"New: the v1.7 Roadmap page is live.",
    "Duyuruyu kapat":"Dismiss announcement", "Sayfanın başına dön":"Back to top",
    "Sitede ara":"Search the site", "Açık temaya geç":"Switch to light theme", "Koyu temaya geç":"Switch to dark theme"
  });
  Object.assign(translations, {"PDF birleştirme, sıkıştırma ve parola koruması": "Merge, compress and password-protect PDFs", "Resim boyutlandırma ve format dönüştürme": "Resize and convert images", "ZIP, QR kod ve hash araçları": "ZIP, QR code and hash tools", "Ücretsiz": "Free", "Çevrimdışı": "Offline", "Toplu işlem": "Batch processing", "Yapım Aşamasında": "In development", "PDF, resim ve dosya işlemlerini tek uygulamada toplayan ücretsiz Windows araç kutusu.": "A free Windows toolbox that brings PDF, image and file tasks into one app.", "Henüz yayımlanmadı": "Not released yet", "Gelir ve gider takibi, harcama grafikleri": "Income and expense tracking with spending charts", "Günlük harcama hedefi ve oyun parası": "Daily spending goal and in-game coins", "Kedi, köpek veya civcivini besle": "Feed your cat, dog or chick", "Banka bağlantısı yok": "No bank connection", "Veriler cihazında": "Data stays on device", "3D evcil hayvanlı, internetsiz bütçe takip uygulaması.": "An offline budget tracker with a 3D pet.", "Ghost Mode ile gizlilik seçenekleri": "Privacy options with Ghost Mode", "Mesaj filtreleri ve mesaj takibi": "Message filters and message tracking", "Özel ikonlar ve NF Settings ekranı": "Custom icons and an NF Settings screen", "Özel beta": "Private beta", "Türkçe ve İngilizce": "Turkish and English", "Telegram'ın açık kaynak koduna dayanan, ek özellikli bağımsız istemci. Telegram ile resmî bağlantısı yoktur.": "An independent client with extra features, based on Telegram's open-source code. Not affiliated with Telegram.", "4 geliştirme projesi": "4 projects in development", "DiskKey indirilebilir durumdadır. Diğer projeler henüz yayımlanmadı; indirme bağlantısı veya kesin çıkış tarihi bulunmamaktadır.": "DiskKey is available to download. The other projects are not released yet; there is no download link or confirmed release date."});
  Object.assign(translations, {"faydalı araçlar.":"Useful tools."});
  Object.assign(translations, {"In development": "In development", "PDF birleştirme, sayfa düzenleme, döndürme ve sıkıştırma": "Merge PDFs, edit and rotate pages, and compress files", "PDF ↔ resim dönüşümü, filigran ekleme, parola koyma/kaldırma": "Convert between PDF and images, add watermarks, and set or remove passwords", "Resim boyutlandırma, format dönüştürme ve toplu sıkıştırma": "Resize images, convert formats and batch-compress them", "Toplu yeniden adlandırma, ZIP oluşturma/açma": "Batch renaming, and creating or extracting ZIP archives", "QR kod oluşturma, hash hesaplama ve metin sayacı": "QR code generation, hash calculation and a text counter", "Ücretsiz": "Free", "Çevrimdışı": "Offline", "Windows": "Windows", "Yapım aşamasındaki proje": "Project in development", "Araçhane, günlük bilgisayar kullanımında ihtiyaç duyulan PDF, resim ve dosya işlemlerini tek bir uygulama üzerinden sunmayı hedefleyen, tamamen çevrimdışı çalışan ücretsiz bir Windows araç kutusudur.": "Araçhane is a free, fully offline Windows toolbox aiming to bring the PDF, image and file tasks people need day to day into a single app.", "Yapım aşamasında": "In development", "Planlanan özellikler": "Planned features", "Not:": "Note:", "Dosyalar tamamen bilgisayarında işlenir; hiçbir dosya çevrimiçi bir servise yüklenmez ve hesap oluşturma zorunluluğu yoktur.": "Files are processed entirely on your computer; nothing is uploaded to an online service and no account is required.", "Bu proje henüz indirilebilir değildir. Özellikler geliştirme sırasında değişebilir.": "This project is not downloadable yet. Features may change during development.", "Henüz yayımlanmadı": "Not released yet", "Uygulamalar sayfasına dön": "Back to Apps", "Gelir ve gider kayıtları: tutar, kategori, not ve tarih": "Income and expense entries with amount, category, note and date", "Günlük harcama hedefi ve hedef altında kalındığında kazanılan oyun parası": "A daily spending goal, with in-game coins earned for staying under it", "Bütçeye uyuma göre değişen pet mutluluk mekaniği": "A pet-happiness mechanic that reacts to how well you stick to your budget", "Son 30 günün harcamalarını gösteren kategori bazlı pasta grafik": "A category pie chart of the last 30 days of spending", "Windows masaüstü ve Android için tek uygulama, veriler cihazda kalır": "One app for both Windows desktop and Android, with data kept on the device", "Android": "Android", "PetBudget, bir 3D evcil hayvanı (kedi, köpek veya civciv) besleyip mutlu ederek bütçe disiplinini oyunlaştıran, banka hesabına bağlanmayan ve tamamen çevrimdışı çalışan bir bütçe takip uygulamasıdır.": "PetBudget is an offline budget tracker that gamifies spending discipline by letting you feed and keep happy a 3D pet (a cat, dog or chick), with no bank connection required.", "PetBudget banka hesabına bağlanmaz; tüm bakiye ve harcama bilgileri tamamen manuel olarak girilir ve yalnızca cihazında, yerel olarak saklanır.": "PetBudget does not connect to a bank account; all balance and spending data is entered manually and stored only locally, on your own device.", "Private beta": "Private beta", "Ghost Mode: çevrimiçi durumu, son görülme ve okundu bilgisini gizleme": "Ghost Mode: hide your online status, last-seen info and read receipts", "Silinen mesajları yerel olarak saklama ve düzenlenen mesajların eski sürümlerini görüntüleme": "Store deleted messages locally and view earlier versions of edited messages", "Kelime/kullanıcı bazlı mesaj filtreleri": "Word- and user-based message filters", "Özel uygulama ikonları, Türkçe/İngilizce dil desteği ve NF Settings ekranı": "Custom app icons, Turkish/English language support and an NF Settings screen", "Aynı cihazda standart 4 yerine daha fazla Telegram hesabı ekleyebilme": "Add more Telegram accounts on the same device than the standard limit of 4", "Özel beta": "Private beta", "Android (APK)": "Android (APK)", "TR / EN": "TR / EN", "İncele": "Explore", "Bağımsız proje · özel beta": "Independent project · private beta", "NFTelegram, Telegram'ın açık kaynak kodu üzerine kurulu, gizlilik ve özelleştirme odaklı ek özelliklerle zenginleştirilmiş bağımsız bir Telegram istemcisidir.": "NFTelegram is an independent Telegram client built on Telegram's open-source code, enriched with extra features focused on privacy and customization.", "NFTelegram, Telegram FZ-LLC ile resmî bir bağlantısı olmayan bağımsız bir projedir; şu an özel beta aşamasındadır ve Google Play Store'da yayınlanmamaktadır. Giriş bilgilerin yalnızca Telegram'ın sunucularına gider.": "NFTelegram is an independent project with no official affiliation to Telegram FZ-LLC; it is currently in a private beta and is not published on the Google Play Store. Your login details only go to Telegram's own servers.", "NightFox Studio; günlük ihtiyaçlara odaklanan, anlaşılır ve özenli dijital araçlar geliştiren bağımsız bir yazılım stüdyosudur. Ürünlerimizi keşfet, gelişim sürecimizi yakından takip et.": "NightFox Studio is an independent software studio building thoughtful, easy-to-use digital tools for everyday needs. Explore our products and follow our progress closely.", "“İyi bir araç, kullanıcının önüne çıkmaz; işini kolaylaştırır.”": "“A good tool doesn't get in the user's way; it makes the job easier.”", "NightFox Studio yaklaşımı": "The NightFox Studio approach", "DiskKey, USB belleklerdeki klasörleri parola ile korumaya yardımcı olan ücretsiz bir Windows uygulamasıdır. Dosya koruma işlemleri çevrimdışı çalışır; internet yalnızca sürüm kontrolü için gerekir.": "DiskKey is a free Windows application that helps protect folders on USB drives with a password. File protection works offline; internet access is only used to check for updates.", "DiskKey, USB belleklerdeki klasörleri parola korumalı şekilde kullanmana yardımcı olan ücretsiz bir Windows uygulamasıdır. Koruma işlemleri çevrimdışı yürütülür; GitHub bağlantısı yeni sürümleri kontrol etmek için kullanılır.": "DiskKey is a free Windows application that helps you keep folders on USB drives password-protected. Protection runs offline; the GitHub link is only used to check for new versions.", "Klasör seçerek parola koruması ve şifreleme.": "Select a folder to password-protect and encrypt it.", "Üç hatalı parola girişinden sonra 30 saniyelik geçici kilit.": "A 30-second temporary lock after three incorrect password attempts.", "Belirlenen süre boyunca işlem yapılmadığında otomatik kilit.": "Automatic lock after a set period of inactivity.", "Türkçe, İngilizce, Rusça ve Arapça arayüz; Arapça için RTL desteği.": "Turkish, English, Russian and Arabic interface, with RTL support for Arabic.", "Dosya koruma işlemlerinde internet bağlantısı gerektirmeyen çalışma.": "Works without an internet connection for file protection.", "Sürüm geçmişi": "Release history", "Windows · Ücretsiz · Çevrimdışı koruma": "Windows · Free · Offline protection", "Yayın notları · Sürüm takibi": "Release notes · Version tracking", "NightFox Studio ürünlerinin yayınlanan sürümlerini, önemli değişikliklerini ve resmî indirme bağlantılarını buradan takip edebilirsin.": "Follow the released versions, key changes and official download links for NightFox Studio products here.", "Yayındaki ürün": "Released product", "DiskKey son sürümü": "Latest DiskKey version", "DiskKey lisansı": "DiskKey license", "SÜRÜM ARŞİVİ": "VERSION ARCHIVE", "Yayın geçmişi": "Release history", "Ürün seçerek ilgili sürüm notlarını görüntüle.": "Select a product to view its release notes.", "Güncel sürüm": "Current version", "Daha güçlü parola koruması ve yeni güvenlik araçları": "Stronger password protection and new security tools", "Parola türetme güvenliği güçlendirildi; kurtarma kodları yenilendi ve kilit/parola hatırlatmaları geliştirildi.": "Password derivation security was strengthened; recovery codes were renewed and lock/password reminders were improved.", "Daha güçlü scrypt": "Stronger scrypt", "Yeni kod biçimi uzatıldı. Sürücü Araçları bölümünden yeni kurtarma kodu oluşturulabilir; yenisi oluşturulunca eski kod geçersiz olur.": "The new code format was extended. A new recovery code can be generated from the Drive Tools section; generating a new one invalidates the old code.", "Boşta kalma, Windows ekran kilidi veya Ctrl+Alt+L ile sürücüler kilitlendiğinde bildirim gösterilir. Bildirimler ayarlardan kapatılabilir.": "A notification is shown when drives are locked due to inactivity, the Windows screen lock, or Ctrl+Alt+L. Notifications can be turned off in settings.", "Parola yaşı hatırlatması": "Password age reminder", "Parola 180 gündür değiştirilmediyse sürücü açıldığında hatırlatma gösterilir. Eski sürücülerde sayaç ilk v1.6.0 kilit açma işleminde başlar.": "A reminder appears when a drive is unlocked if the password hasn't been changed in 180 days. For older drives, the counter starts at the first unlock under v1.6.0.", "Windows uygulaması · Ücretsiz": "Windows application · Free", "SHA-256 doğrulamalı güncelleme ve otomatik kurulum": "SHA-256 verified updates and automatic installation", "Güncelleme dosyasının bütünlüğünü kontrol eden ve isteğe bağlı otomatik kurulum sağlayan güncelleme akışı eklendi.": "An update flow was added that checks the update file's integrity and offers optional automatic installation.", "Çalışan EXE'nin SHA-256 özeti GitHub Releases'teki dosyayla karşılaştırılır.": "The running EXE's SHA-256 hash is compared against the file on GitHub Releases.", "İndirilen EXE'nin boyutu ve SHA-256 özeti doğrulanır; farklı dosyalar kabul edilmez.": "The downloaded EXE's size and SHA-256 hash are verified; mismatching files are rejected.", "İsteğe bağlı otomatik kurulum, açık sürücüleri kilitleyip doğrulanmış dosyayı yükler.": "Optional automatic installation locks open drives and installs the verified file.", "Uygulama USB'den çalışıyorsa USB üzerindeki EXE de güncellenebilir.": "If the app is running from a USB drive, the EXE on the drive can be updated too.", "Güncelleme güvenliği": "Update security", "Diller, kullanım kolaylığı ve güncelleme kontrolü": "Languages, usability and update checks", "Çok dilli kullanım, arayüz iyileştirmeleri ve sürüm kontrolü yenilikleri.": "Multilingual support, interface improvements and version-check updates.", "Türkçe, İngilizce, Rusça ve Arapça dil desteği; Arapça için RTL düzeni.": "Turkish, English, Russian and Arabic language support, with an RTL layout for Arabic.", "İlk kullanım rehberine animasyonlu USB ikonu eklendi.": "An animated USB icon was added to the first-use guide.", "Web demosunda parola değiştirme ve şifre kaldırma kontrolleri iyileştirildi.": "Password-change and encryption-removal controls were improved in the web demo.", "Parola ve güvenlik cevabı alanlarına göster/gizle düğmeleri eklendi.": "Show/hide buttons were added to the password and security-answer fields.", "GitHub Releases üzerinden açılışta, saatte bir ve internet geri geldiğinde sürüm kontrolü yapılır.": "Version checks run via GitHub Releases on startup, every hour, and whenever the internet connection returns.", "Yeni sürüm bulunduğunda bildirim gösterilir; indirme ve kurulum otomatik başlatılmaz.": "A notification appears when a new version is found; download and installation are never started automatically.", "Çok dilli arayüz": "Multilingual interface", "İlk DiskKey sürümü": "First DiskKey release", "USB belleklerdeki klasörleri parola korumalı şekilde yönetmek için Windows uygulamasının ilk yayını.": "The first release of the Windows application for managing password-protected folders on USB drives.", "Parola koruması ve dosya şifreleme.": "Password protection and file encryption.", "Kurtarma kodu ve hatalı girişlerde geçici kilit.": "Recovery code and a temporary lock on failed attempts.", "Otomatik kilit ve dosya yönetimi araçları.": "Automatic lock and file-management tools.", "İlk yayın": "First release", "Tam sürüm geçmişi ↗": "Full release history ↗", "Site güncellemesi": "Site update", "Studio web sitesi geliştirmeleri": "Studio website improvements", "Ürün kataloğu ve tanıtım sayfaları yenileniyor. Güncelleme merkezi, NightFox Studio ürünlerinin sürüm notlarını tek yerde toplamaya başladı.": "The product catalogue and showcase pages are being refreshed. The update center now brings release notes for NightFox Studio products together in one place.", "Ana sayfa ve uygulama kartları görsel olarak iyileştirildi.": "The home page and app cards were visually improved.", "DiskKey ikon ve ürün bilgileri resmî ürün sitesiyle eşleştirildi.": "The DiskKey icon and product details were aligned with the official product site.", "Güncelleme arşivi ürün bazlı filtreleme ile yenilendi.": "The update archive was refreshed with per-product filtering.", "Uygulamaları görüntüle ↗": "View apps ↗", "HIZLI ERİŞİM": "QUICK ACCESS", "USB bellekteki klasörleri parola ile korumaya yardımcı olan Windows uygulaması.": "A Windows application that helps protect folders on USB drives with a password.", "Ürünün resmî sürüm geçmişi ↗": "The product's official release history ↗", "USB bellek kapasite doğrulama aracı geliştirme planında. Resmî sürüm yayınlandığında notları burada paylaşılacak.": "The USB capacity-verification tool is planned for development. Release notes will be shared here once it's officially released.", "Güvenli indirme hatırlatması": "Safe download reminder", "Uygulamaları yalnızca bu sayfadaki veya ürünün resmî sitesindeki bağlantılardan indir.": "Only download applications from the links on this page or the product's official site.", "BİLGİ VE DESTEK": "INFO & SUPPORT", "Bir sürüm hakkında sorun mu var?": "Having trouble with a release?", "Kurulum, güncelleme veya kullanım konusunda yardıma ihtiyacın varsa destek sayfasına göz at.": "If you need help with installation, updates or usage, check out the support page.", "DiskKey resmî sürüm geçmişinden": "from DiskKey's official release history", "inceleyebilirsin.": ".", "ÜRÜNLER": "PRODUCTS", "4 geliştirme projesi": "4 projects in development", "DiskKey, NightFox USB Tester, Araçhane, PetBudget ve NFTelegram. Ürün": "DiskKey, NightFox USB Tester, Araçhane, PetBudget and NFTelegram. Product", "DiskKey indirilebilir durumdadır. Diğer projeler henüz yayımlanmadı; indirme bağlantısı veya kesin çıkış tarihi bulunmamaktadır.": "DiskKey is available to download. The other projects are not released yet; there is no download link or confirmed release date.", "Yapım Aşamasında": "In development", "Toplu işlem": "Batch processing", "PDF birleştirme, sıkıştırma ve parola koruması": "Merge, compress and password-protect PDFs", "Resim boyutlandırma ve format dönüştürme": "Resize and convert images", "ZIP, QR kod ve hash araçları": "ZIP, QR code and hash tools", "Banka bağlantısı yok": "No bank connection", "Veriler cihazında": "Data stays on device", "Gelir ve gider takibi, harcama grafikleri": "Income and expense tracking with spending charts", "Günlük harcama hedefi ve oyun parası": "Daily spending goal and in-game coins", "Kedi, köpek veya civcivini besle": "Feed your cat, dog or chick", "Türkçe ve İngilizce": "Turkish and English", "Ghost Mode ile gizlilik seçenekleri": "Privacy options with Ghost Mode", "Mesaj filtreleri ve mesaj takibi": "Message filters and message tracking", "Özel ikonlar ve NF Settings ekranı": "Custom icons and an NF Settings screen", "PDF, resim ve dosya işlemlerini tek uygulamada toplayan ücretsiz Windows araç kutusu.": "A free Windows toolbox that brings PDF, image and file tasks into one app.", "3D evcil hayvanlı, internetsiz bütçe takip uygulaması.": "An offline budget tracker with a 3D pet.", "Telegram'ın açık kaynak koduna dayanan, ek özelliklerle zenginleştirilmiş bağımsız istemci.": "An independent client with extra features, based on Telegram's open-source code.", "Telegram'ın açık kaynak koduna dayanan, ek özelliklerle zenginleştirilmiş bağımsız istemci. Telegram ile resmî bağlantısı yoktur.": "An independent client with extra features, based on Telegram's open-source code. Not affiliated with Telegram.", "Detaylar": "Details"});
  // v2.7 — missing page copy and dynamically generated interface strings.
  Object.assign(translations, {
    "404 - Sayfa Bulunamadı | NightFox Studio": "404 - Page Not Found | NightFox Studio",
    "NightFox Studio. Tüm hakları saklıdır.": "NightFox Studio. All rights reserved.",
    "Araçhane | NightFox Studio": "Araçhane | NightFox Studio",
    "Ana menü": "Main menu",
    "NightFox Studio görsel alanı": "NightFox Studio visual area",
    "Etkileşimli üç boyutlu NightFox tilki maskotu": "Interactive 3D NightFox fox mascot",
    "Ürün filtresi": "Product filters",
    "Araçhane uygulama ikonu": "Araçhane app icon",
    "/ Araçhane": "/ Araçhane",
    "/ Destek ve İletişim": "/ Support & Contact",
    "DiskKey | NightFox Studio": "DiskKey | NightFox Studio",
    "USB klasörlerin için": "A secure space",
    "güvenli alan.": "for your USB folders.",
    "Kurtarma kodu veya kurtarma sorusuyla parola yenileme.": "Reset your password with a recovery code or security question.",
    "Resmî site": "Official website",
    "Bu sayfa ürünün tanıtımını yapar; bağımsız bir güvenlik denetimi veya kriptografik sertifika iddiasında bulunmaz. Güvenlik özellikleri ve sürüm ayrıntıları yayımlanan uygulama belgelerinde kontrol edilmelidir.": "This page introduces the product; it does not claim an independent security audit or cryptographic certification. Check the published application documentation for security features and release details.",
    "Gizlilik | NightFox Studio": "Privacy | NightFox Studio",
    "/ Gizlilik": "/ Privacy",
    "Güncelleme Merkezi | NightFox Studio": "Update Center | NightFox Studio",
    "/ Güncelleme Merkezi": "/ Update Center",
    "Her yenilik,": "Every update,",
    "tek bir merkezde.": "in one place.",
    "20 karakterli kurtarma kodu": "20-character recovery code",
    "Windows kilit bildirimleri": "Windows lock notifications",
    "Resmî indirme ↗": "Official download ↗",
    "Windows · Ücretsiz": "Windows · Free",
    "Hakkında | NightFox Studio": "About | NightFox Studio",
    "/ Hakkında": "/ About",
    "Ana Sayfa | NightFox Studio": "Home | NightFox Studio",
    "NFTelegram | NightFox Studio": "NFTelegram | NightFox Studio",
    "/ NFTelegram": "/ NFTelegram",
    "PetBudget | NightFox Studio": "PetBudget | NightFox Studio",
    "/ PetBudget": "/ PetBudget",
    "Sıkça Sorulan Sorular | NightFox Studio": "Frequently Asked Questions | NightFox Studio",
    "/ SSS": "/ FAQ",
    "DiskKey’i resmî GitHub Releases sayfasından indirebilirsin. Güncel sürüm ve indirme dosyaları için": "You can download DiskKey from the official GitHub Releases page. For the latest version and downloads, use the",
    "sayfasını kullan.": "page.",
    "NightFox USB Tester | NightFox Studio": "NightFox USB Tester | NightFox Studio",
    "/ USB Tester": "/ USB Tester",
    "Uygulamalar | NightFox Studio": "Apps | NightFox Studio",
    "/ Uygulamalar": "/ Apps",
    "Fikirlerden doğan": "Born from ideas:",
    "faydalı araçlar.": "useful tools.",
    "Yol Haritası | NightFox Studio": "Roadmap | NightFox Studio",
    "/ Yol Haritası": "/ Roadmap",
    "Paroladan anahtar türetme maliyeti 4 kat artırıldı. Eski sürücüler açılmaya devam eder ve ilk açılışta yeni ayara yükseltilir.": "The password-based key-derivation cost was increased fourfold. Existing drives remain compatible and are upgraded to the new setting when first unlocked.",
    "Menüyü aç": "Open menu",
    "Menüyü kapat": "Close menu",
    "↑↓ gezin · Enter aç": "↑↓ to navigate · Enter to open",
    "Esc kapat": "Esc to close",
    "NightFox hazır": "NightFox is ready",
    "NightFox hazırlanıyor…": "Preparing NightFox…",
    "3D model yüklenemedi · logo gösteriliyor": "Could not load the 3D model · showing logo",
    "Bu uygulama henüz yayımlanmadı. Duyurular için Güncellemeler sayfasını takip et.": "This app has not been released yet. Follow the Updates page for announcements.",
    "İndirme bağlantısı henüz eklenmedi. assets/js/config.js dosyasından bağlantıyı tanımlayabilirsin.": "The download link has not been added yet. You can configure it in assets/js/config.js.",
    "Destek/ödeme bağlantısı henüz aktif değil. Güvenilir ödeme altyapısı hazır olduğunda buraya eklenecek.": "The support/payment link is not active yet. It will be added when a suitable payment provider is ready.",
    "GitHub bağlantısı henüz eklenmedi. assets/js/config.js dosyasını düzenleyebilirsin.": "The GitHub link has not been added yet. You can configure it in assets/js/config.js.",
    "İletişim e-posta adresi henüz ayarlanmamış. assets/js/config.js içindeki supportEmail alanını doldur.": "The contact email has not been configured yet. Set the supportEmail field in assets/js/config.js.",
    "E-posta adresi kopyalandı.": "Email address copied.",
    "Kopyalama desteklenmiyor; e-posta uygulaman açılıyor.": "Clipboard access is unavailable; opening your email app.",
    "Eşleşen bir sayfa bulunamadı.": "No matching page found.",
    "Sayfa ara…": "Search pages…",
    "Sitede ara": "Search the site",
    "Duyuruyu kapat": "Dismiss announcement",
    "Sayfanın başına dön": "Back to top",
    "Hareketli efektleri kapat": "Turn motion effects off",
    "Hareketli efektleri aç": "Turn motion effects on",
    "Hareket: açık": "Motion: on",
    "Hareket: kapalı": "Motion: off"
  });

  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const reverseTranslations = Object.create(null);
  Object.entries(translations).forEach(([turkish, english]) => {
    if (typeof english === 'string' && !reverseTranslations[english]) reverseTranslations[english] = turkish;
  });

  function currentIsEnglish() {
    return document.documentElement.lang === 'en';
  }

  function rememberTextNode(node) {
    if (originalText.has(node)) return;
    const raw = node.nodeValue || '';
    const trimmed = raw.trim();
    const stored = currentIsEnglish() && reverseTranslations[trimmed]
      ? raw.replace(trimmed, reverseTranslations[trimmed])
      : raw;
    originalText.set(node, stored);
  }

  function translateTextNode(node, en) {
    if (!node || node.nodeType !== Node.TEXT_NODE || !node.nodeValue.trim()) return;
    const parent = node.parentElement;
    if (!parent || parent.closest('script,style,noscript,textarea,option,.lang-toggle')) return;
    rememberTextNode(node);
    const raw = originalText.get(node);
    const trimmed = raw.trim();
    if (!trimmed) return;
    const translated = en ? (translations[trimmed] || trimmed) : trimmed;
    const nextValue = raw.replace(trimmed, translated);
    if (node.nodeValue !== nextValue) node.nodeValue = nextValue;
  }

  function translateAttributes(scope, en) {
    const selector = '[placeholder],[aria-label],[title],[alt]';
    const elements = [];
    if (scope && scope.nodeType === Node.ELEMENT_NODE && scope.matches(selector)) elements.push(scope);
    if (scope && scope.querySelectorAll) elements.push(...scope.querySelectorAll(selector));
    const placeholders = {
      'Adını yaz': 'Enter your name',
      'ornek@mail.com': 'you@example.com',
      'Örn. DiskKey hata bildirimi': 'e.g. DiskKey bug report',
      'Mesajını buraya yaz...': 'Write your message here...',
      'Sorularda ara...': 'Search questions...',
      'Sayfa ara…': 'Search pages…'
    };

    elements.forEach((element) => {
      let saved = originalAttributes.get(element);
      if (!saved) {
        saved = {};
        originalAttributes.set(element, saved);
      }
      ['placeholder', 'aria-label', 'title', 'alt'].forEach((attribute) => {
        if (!element.hasAttribute(attribute)) return;
        const currentValue = element.getAttribute(attribute);
        if (!(attribute in saved)) {
          saved[attribute] = en && reverseTranslations[currentValue]
            ? reverseTranslations[currentValue]
            : currentValue;
        }
        const original = saved[attribute];
        const value = attribute === 'placeholder'
          ? (en ? (placeholders[original] || translations[original] || original) : original)
          : (en ? (translations[original] || original) : original);
        if (element.getAttribute(attribute) !== value) element.setAttribute(attribute, value);
      });
    });
  }

  function translateTree(scope, en) {
    if (!scope) return;
    if (scope.nodeType === Node.TEXT_NODE) {
      translateTextNode(scope, en);
    } else if (scope.nodeType === Node.ELEMENT_NODE || scope.nodeType === Node.DOCUMENT_NODE) {
      const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) translateTextNode(node, en);
      translateAttributes(scope, en);
    }
  }


  Object.assign(translations, {
    "Geliştirme Laboratuvarı": "Development Lab",
    "Fikirler · Deneyler · Prototipler": "Ideas · Experiments · Prototypes",
    "Fikirlerin geliştiği": "Where ideas",
    "yer.": "take shape.",
    "NightFox Studio Laboratuvarı; henüz ürünleşmemiş fikirleri, deneysel özellikleri ve geliştirme aşamasındaki çalışmaları şeffaf biçimde paylaşır.": "The NightFox Studio Lab shares early ideas, experimental features and works in progress before they become products.",
    "Deneysel çalışmalar": "Experimental work",
    "Açık geliştirme süreci": "Open development",
    "Kesin tarih taahhüdü yok": "No fixed release promises",
    "LABORATUVAR": "THE LAB",
    "Çalışma alanları": "Workspaces",
    "Laboratuvar filtreleri": "Lab filters",
    "Tümü": "All",
    "Geliştiriliyor": "In progress",
    "Planlanıyor": "Planned",
    "Konsept": "Concept",
    "5 çalışma gösteriliyor": "Showing 5 projects",
    "Mevcut ürün": "Existing product",
    "Geliştirme planında": "Planned",
    "Web deneyimi": "Web experience",
    "Fikir ve prototip": "Idea and prototype",
    "Ürün güveni ve şeffaflık": "Product trust and transparency",
    "USB belleklerdeki klasörleri parola ile korumaya yardımcı olan Windows uygulaması. Ürün geliştirmesi sürüm notları ve kullanıcı geri bildirimleri üzerinden ilerler.": "A Windows application that helps protect folders on USB drives with a password. Product development continues through release notes and user feedback.",
    "USB bellek kapasitesini ve yazılan verinin bütünlüğünü kontrol etmeye yönelik masaüstü araç fikri. Güvenli test akışı ve veri koruma uyarıları önceliklidir.": "A desktop utility concept for checking USB capacity and written-data integrity. A safe testing flow and data-protection warnings are priorities.",
    "Blender modelinin web üzerinde akıcı çalışması, bakış yönü, kuyruk hareketi ve mobil dokunmatik etkileşimleri üzerinde iyileştirme alanı.": "Improving the Blender model's web performance, gaze direction, tail motion and mobile touch interactions.",
    "Erişilebilirlik ve performanstan ödün vermeden küçük mikro etkileşimler, hareket azaltma ayarları ve daha anlaşılır gezinme deneyimleri.": "Small micro-interactions, reduced-motion controls and clearer navigation without sacrificing accessibility or performance.",
    "Her uygulama için açık sistem gereksinimleri, veri işleme açıklamaları, sürüm kaynakları ve güvenlik bilgilendirmeleri.": "Clear system requirements, data-handling explanations, release sources and security notes for every app.",
    "Windows": "Windows",
    "Güvenlik": "Security",
    "Veri doğrulama": "Data verification",
    "Windows hedefi": "Windows target",
    "Deneyler, prototipler ve fikirler": "Experiments, prototypes and ideas",
    "Laboratuvar notu": "Lab note",
    "Bu sayfa fikir ve prototipleri gösterir. Burada listelenen çalışmaların tamamı yayımlanmış ürün değildir. İndirme bağlantısı olmayan başlıklar için kesin yayın tarihi verilmez; kapsam ve öncelikler geliştirme sırasında değişebilir.": "This page shows ideas and prototypes. Not every listed project is a released product. No fixed release dates are given for items without a download link; scope and priorities may change during development.",
    "GERİ BİLDİRİM": "FEEDBACK",
    "Bir fikrin mi var?": "Have an idea?",
    "Laboratuvardaki bir çalışma hakkında görüşünü veya yeni bir araç fikrini bize iletebilirsin.": "Share your thoughts about a lab project or send us an idea for a new tool.",
    "Fikrini paylaş ↗": "Share your idea ↗",
    "3D tilkiyi sürükleyerek keşfet": "Drag the 3D fox to explore",
    "Uygulamaları keşfet": "Explore apps",
    "Geliştirme Laboratuvarı ↗": "Development Lab ↗",
    "Geliştirme Laboratuvarı →": "Development Lab →",
    "ÜRÜN GÖRÜNÜMÜ": "PRODUCT PREVIEW",
    "DiskKey arayüz galerisi": "DiskKey interface gallery",
    "Gerçek uygulama ekran görüntüleri eklendiğinde bu alan, büyütülebilir görsellerle güncellenecek.": "This area will be updated with zoomable images when real application screenshots are added.",
    "Uygulama ana ekranı": "Application home screen",
    "USB klasör yönetimi": "USB folder management",
    "Güvenlik ve kurtarma": "Security and recovery",
    "Gerçek ekran görüntüsü bekleniyor": "Awaiting real screenshot",
    "Ana ekran": "Home screen",
    "Klasör yönetimi": "Folder management",
    "Güvenlik seçenekleri": "Security options",
    "SİSTEM GEREKSİNİMLERİ": "SYSTEM REQUIREMENTS",
    "DiskKey için gerekenler": "What DiskKey needs",
    "En az 2 GB RAM": "At least 2 GB RAM",
    "Gerekli .NET bileşenleri": "Required .NET components",
    "USB sürücüsüne erişim izni": "Access to the USB drive",
    "SÜRÜM BİLGİSİ": "VERSION INFORMATION",
    "Sürüm tarihi resmî yayın sayfasında listelenir.": "The release date is listed on the official release page.",
    "Resmî sürüm bilgisi ↗": "Official release information ↗",
    "USB Tester önizlemesi": "USB Tester preview",
    "Uygulama henüz geliştirme planında olduğu için gerçek ekran görüntüleri ve arayüz ayrıntıları yayımlanmadı.": "As the app is still in the planning stage, real screenshots and interface details have not been published.",
    "Sürücü seçimi": "Drive selection",
    "Test ilerlemesi": "Test progress",
    "Sonuç raporu": "Result report",
    "Arayüz yayımlandığında eklenecek": "To be added when the interface is ready",
    "Sürücü seçimi": "Drive selection",
    "Test raporu": "Test report",
    "Gereksinimler açıklanacak": "Requirements to be announced",
    "Ürün henüz geliştirme aşamasında. İşletim sistemi, bellek ve depolama gereksinimleri yayımlanabilir sürüm hazırlandığında duyurulacak.": "The product is still in development. Operating-system, memory and storage requirements will be announced when a releasable version is ready.",
    "Henüz yayımlanmadı": "Not released yet",
    "İndirme dosyası ve güncelleme tarihi bulunmuyor. Ürün durumu değiştiğinde Güncelleme Merkezi'nde duyurulacak.": "There is no download file or update date yet. Changes to the product status will be announced in the Update Center.",
    "Güncelleme Merkezi ↗": "Update Center ↗",
    "Uygulama filtreleri": "App filters",
    "Yayında": "Available",
    "6 proje gösteriliyor": "Showing 6 projects",
    "proje gösteriliyor": "projects shown",
    "Ana menü": "Main menu",
    "NightFox Studio yükleniyor": "Loading NightFox Studio",
    "Fikirden ürüne, özenle.": "From idea to product, with care.",
    "Performans modu": "Performance mode",
    "Performans modunu aç": "Enable performance mode",
    "Performans modunu kapat": "Disable performance mode",
    "Performans: açık": "Performance: on",
    "Performans: kapalı": "Performance: off",
    "Görsel galeri": "Image gallery",
    "Sürüm bilgisi": "Version information",
    "Güncelleme tarihi": "Update date",
    "Yayın tarihi resmî sürüm geçmişinde belirtilir.": "The release date is shown in the official release history.",
    "Geliştirme laboratuvarı": "Development lab"
  });

  function setLanguage(lang, persist = true) {
    const normalized = lang === 'en' ? 'en' : 'tr';
    const en = normalized === 'en';
    document.documentElement.lang = normalized;
    document.querySelectorAll('.lang-toggle').forEach((button) => {
      button.textContent = en ? 'TR' : 'EN';
      button.setAttribute('aria-label', en ? 'Switch to Turkish' : 'Switch to English');
    });

    translateTree(document.body, en);

    const title = document.querySelector('title');
    if (title) {
      if (!title.dataset.trTitle) title.dataset.trTitle = title.textContent;
      title.textContent = en
        ? (translations[title.dataset.trTitle] || title.dataset.trTitle
            .replace('Ana Sayfa', 'Home')
            .replace('Uygulamalar', 'Apps')
            .replace('Hakkında', 'About')
            .replace('Sıkça Sorulan Sorular', 'Frequently Asked Questions')
            .replace('Güncellemeler', 'Updates')
            .replace('Destek ve İletişim', 'Support & Contact')
            .replace('Gizlilik', 'Privacy')
            .replace('Sayfa Bulunamadı', 'Page Not Found'))
        : title.dataset.trTitle;
    }

    document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach((meta) => {
      if (!meta.dataset.trContent) meta.dataset.trContent = meta.content;
      meta.content = en
        ? 'Independent software projects and useful digital tools from NightFox Studio.'
        : meta.dataset.trContent;
    });
    document.querySelectorAll('meta[property="og:title"]').forEach((meta) => {
      if (!meta.dataset.trContent) meta.dataset.trContent = meta.content;
      meta.content = en ? (translations[meta.dataset.trContent] || meta.dataset.trContent) : meta.dataset.trContent;
    });

    if (persist) {
      try { localStorage.setItem(key, normalized); } catch (_) {}
    }
    window.dispatchEvent(new CustomEvent('nightfox:languagechange', {
      detail: { language: normalized }
    }));
  }

  window.NightFoxI18n = {
    setLanguage,
    translate(value) {
      if (typeof value !== 'string') return value;
      return currentIsEnglish() ? (translations[value] || value) : (reverseTranslations[value] || value);
    },
    get language() { return document.documentElement.lang || 'tr'; }
  };

  document.addEventListener('DOMContentLoaded', () => {
    let savedLanguage = 'tr';
    try { savedLanguage = localStorage.getItem(key) || 'tr'; } catch (_) {}
    setLanguage(savedLanguage, false);

    document.querySelectorAll('.lang-toggle').forEach((button) => {
      button.addEventListener('click', () => setLanguage(document.documentElement.lang === 'tr' ? 'en' : 'tr'));
    });

    const observer = new MutationObserver((records) => {
      const en = currentIsEnglish();
      records.forEach((record) => {
        record.addedNodes.forEach((node) => translateTree(node, en));
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });

})();
