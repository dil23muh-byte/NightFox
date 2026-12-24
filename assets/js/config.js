/* Site bağlantılarını buradan kolayca ekleyebilirsin. Boş bırakılan bağlantılar aktif olmaz. */
window.NIGHTFOX_CONFIG = {
  supportEmail: "support.nightfox@gmail.com",                 // Örn: destek@seninalanadin.com
  supportUrl: "",                   // Onaylanmış bağış/ödeme sayfası bağlantısı
  downloads: {
    diskkey: "https://github.com/VaultKeyexe/VaultKeyApp/releases",                    // DiskKey GitHub Releases indirme bağlantısı
    usbtester: "",                  // USB Tester yayımlandığında indirme bağlantısı
    aracane: "",                    // Araçhane yayımlandığında indirme bağlantısı
    petbudget: "",                  // PetBudget yayımlandığında indirme bağlantısı
    nftelegram: ""                  // NFTelegram yayımlandığında indirme bağlantısı
  },
  appNames: {
    usbtester: "NightFox USB Tester",
    aracane: "Araçhane",
    petbudget: "PetBudget",
    nftelegram: "NFTelegram"
  },
  links: {
    github: ""                       // NightFox Studio GitHub profil/depo bağlantısı
  },
  announcement: {
    enabled: true,                  // false yaparsan duyuru şeridi hiç görünmez
    message: "NightFox Studio projelerinin gelişimini Yol Haritası sayfasından takip et.", // Duyuru metni
    href: "yol-haritasi.html",       // Tıklanınca gidilecek sayfa (boş bırakılabilir)
    key: "nf-ann-studio-roadmap-v26"           // Mesajı değiştirince bu anahtarı da değiştir, aksi halde kapatmış kullanıcılar yeni duyuruyu görmez
  },
  seasons: {
    enabled: true,   // false yaparsan hiçbir mevsimlik efekt çalışmaz
    force: ""        // boş: tarihe göre otomatik. Test etmek için: "kis", "ilkbahar", "yaz", "sonbahar"
  }
};
