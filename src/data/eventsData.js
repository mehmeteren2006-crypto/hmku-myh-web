/**
 * @mkumyh Resmi Instagram Hesabından Derlenen Gerçek Etkinlikler ve Çoklu Fotoğraf Albümleri
 * Her kayıtta kurumsal belge kodu (docCode), konuşmacı/oturum detayları ve tam fotoğraf dizisi yer alır.
 */

const rangePhotos = (folder, count, ext = 'jpg') =>
  Array.from({ length: count }, (_, i) => `./images/events/${folder}/${String(i + 1).padStart(2, '0')}.${ext}`);

export const EVENT_CATEGORIES = [
  { id: 'all', labelTr: 'Tüm Faaliyetler', labelEn: 'All Operations' },
  { id: 'zirve', labelTr: 'Zirve & Konferans', labelEn: 'Summits & Conferences' },
  { id: 'teknik-gezi', labelTr: 'TEKNOFEST & Saha İnceleme', labelEn: 'TEKNOFEST & Field Visits' },
  { id: 'paydas', labelTr: 'Paydaş & Teknoloji Buluşmaları', labelEn: 'Partner & Tech Symposia' },
  { id: 'kampus', labelTr: 'Kampüs & Oryantasyon', labelEn: 'Campus & Onboarding' },
  { id: 'ozel-gun', labelTr: 'Milli Günler & Anma', labelEn: 'National Commemorations' }
];

export const ZIRVE_26_SPEAKERS = [
  { name: 'Prof. Dr. Itır Erhart', handle: '@itirerhart', topic: 'Yapay Zekâ Çağında İyilik, Sorumluluk ve İnsan Olmanın Anlamı', poster: './images/events/zamansiz-konusmacilar/02-itir-erhart.jpg' },
  { name: 'Ozan Sihay', handle: '@ozansihay', topic: 'Üretken Yapay Zekâ, Sinema ve Yaratıcı Üretim Biçimlerinin Dönüşümü', poster: './images/events/zamansiz-konusmacilar/03-ozan-sihay.jpg' },
  { name: 'Melih Elidüzgün', handle: '@meliheliduzgun', topic: 'Geleceğin Çalışma Dünyası ve Yeni Nesil İnsani Yetkinlikler', poster: './images/events/zamansiz-konusmacilar/04-melih-eliduzgun.jpg' },
  { name: 'Ali Başoğlu', handle: '@alidelon97', topic: 'Dijital Dünyada İçerik, Algı ve Gerçekliği Ayırt Etmek', poster: './images/events/zamansiz-konusmacilar/05-ali-basoglu.jpg' },
  { name: 'Hakan Bilgin', handle: '@hbilgin', topic: 'Alışkanlıklardan Seçimlere: Kararlarımız Gerçekten Bize mi Ait?', poster: './images/events/zamansiz-konusmacilar/06-hakan-bilgin.jpg' },
  { name: 'Eda Horozlu', handle: '@edahorozlu', topic: 'Fizik ve Nörobilim Perspektifinden İnsan Davranışı ve Karar Mekanizmaları', poster: './images/events/zamansiz-konusmacilar/07-eda-horozlu.jpg' },
  { name: 'Mehmet Kaya', handle: '@mkaya.neuromarketing', topic: 'Algoritmalar Çağında Güven Duygusu, Nöropazarlama ve Sahicilik', poster: './images/events/zamansiz-konusmacilar/08-mehmet-kaya.jpg' },
  { name: 'Zeynep Küçük', handle: '@woman.engineer', topic: 'Teknoloji Geleceği Şekillendirirken Mühendislikte İnsanın Yeri', poster: './images/events/zamansiz-konusmacilar/09-zeynep-kucuk.jpg' },
  { name: 'Emre Uzunboy', handle: '@emreuzunboy', topic: 'Ekranın İçinde Büyüyen Nesil: Görünür Olurken Kendin Kalabilmek', poster: './images/events/zamansiz-konusmacilar/10-emre-uzunboy.jpg' }
];

export const CLUB_EVENTS = [
  {
    id: 'zamansiz-zirve-26',
    docCode: 'FAAL-26/01',
    category: 'zirve',
    featured: true,
    hasSpeakerRoster: true,
    badgeTr: 'BÖLGESEL ZİRVE · 20 BELGESEL KARE',
    badgeEn: 'REGIONAL SUMMIT · 20 ARCHIVE FRAMES',
    titleTr: 'Zamansız Zirve ’26: Yapay Zekâ Çağında İnsan Olmak',
    titleEn: 'Timeless Summit ’26: Being Human in the Age of AI',
    dateTr: '09 – 11 Ekim 2026',
    dateEn: 'Oct 9–11, 2026',
    locationTr: 'İskenderun Teknik Üniversitesi — Merkez Kampüs Turuncu / Kırmızı Salon',
    locationEn: 'İskenderun Technical University — Main Auditorium, Hatay',
    partners: ['HMKÜ MYH (@mkumyh)', 'HMKÜ Ar-Ge Topluluğu', 'İSTE', 'Zamansız (@zamansiz.co_)'],
    metrics: '9 Konuşmacı · 500+ Katılımcı · Tam Gün Disiplinlerarası Zirve',
    summaryTr:
      'Hatay’da üniversite öğrencileri, akademisyenler ve sektör profesyonellerini buluşturan Zamansız Zirve ’26 kapsamında; yapay zekânın dönüştürdüğü dünyada insanın özünü, üretkenliği ve geleceğin yetkinliklerini 9 konuşmacıyla ele aldık.',
    fullDescriptionTr:
      'Hatay’da İskenderun Teknik Üniversitesi ev sahipliğinde, HMKÜ Millî Yetkinlik Hamlesi Öğrenci Topluluğu, HMKÜ Ar-Ge Topluluğu ve Zamansız paydaşlığında tam gün süren kapsamlı bir düşünce ve teknoloji buluşması gerçekleştirdik. “Yapay Zekâ Çağında İnsan Olmak” başlığı altında; nörobilimden üretken yapay zekâya, mühendislik etiğinden dijital gerçeklik algısına uzanan 9 oturumda yüzlerce üniversiteli genci konuşmacılarla buluşturduk.',
    instagramUrl: 'https://www.instagram.com/zamansiz.co_/p/DeXLGXyCFV8/',
    photos: rangePhotos('zamansiz-zirve-26', 20, 'jpg'),
    fallbackCover: './images/posts-thumb/post-10.jpg'
  },
  {
    id: 'zamansiz-iste-ekip',
    docCode: 'FAAL-26/02',
    category: 'zirve',
    featured: true,
    badgeTr: 'SAHA OPERASYONU · 17 KARE',
    badgeEn: 'FIELD OPERATIONS · 17 FRAMES',
    titleTr: 'Zamansız Zirve ’26 — Saha Koordinasyonu, Kulis ve Fuaye Operasyonu',
    titleEn: 'Timeless Summit ’26 — Field Coordination & Backstage Operations',
    dateTr: '15 Ekim 2026',
    dateEn: 'Oct 15, 2026',
    locationTr: 'İskenderun Teknik Üniversitesi Merkez Kampüs',
    locationEn: 'İskenderun Technical University Central Campus',
    partners: ['HMKÜ MYH (@mkumyh)', 'HMKÜ Ar-Ge (@hmkuargetoplulugu)'],
    metrics: '17 Saha Karesi · Konuşmacı Protokol & Sahne Yönetimi',
    summaryTr:
      'HMKÜ Milli Yetkinlik Hamlesi operasyon ekibimizin zirve boyunca yürüttüğü sahne arkası akış yönetimi, konuşmacı koordinasyonu, kayıt masası ve fuaye etkileşimlerinden belge niteliğinde kareler.',
    fullDescriptionTr:
      'Büyük ölçekli bir bölgesel zirvenin mutfağında yer alan kulüp üyelerimiz; sahne akış kontrolü, konuşmacı ağırlama protokolü, katılımcı yönlendirme ve üniversiteler arası koordinasyon süreçlerini bizzat sahada yönetti. Öğrencilerin operasyonel liderlik ve kriz yönetimi yetkinliklerini gerçek bir organizasyonda pekiştirdiği saha belgeseli.',
    instagramUrl: 'https://www.instagram.com/mkumyh/p/DehCiAVCE3U/',
    photos: rangePhotos('zamansiz-iste-ekip', 17, 'jpg'),
    fallbackCover: './images/posts-thumb/post-09.jpg'
  },
  {
    id: 'devfest-hatay-2026',
    docCode: 'FAAL-26/03',
    category: 'paydas',
    featured: true,
    badgeTr: 'YAZILIM & YAPAY ZEKÂ KONFERANSI',
    badgeEn: 'SOFTWARE & AI CONFERENCE',
    titleTr: 'GDG DevFest Hatay 2026 — Bölgesel Geliştirici ve Teknoloji Paydaşlığı',
    titleEn: 'GDG DevFest Hatay 2026 — Regional Developer & Engineering Partnership',
    dateTr: '28 Kasım 2026 · 09:00 – 17:00',
    dateEn: 'Nov 28, 2026 · 09:00 – 17:00',
    locationTr: 'İskenderun İlçe Halk Kütüphanesi Konferans Salonu, Hatay',
    locationEn: 'İskenderun Public Library Auditorium, Hatay',
    partners: ['Google Developer Groups (GDG) Hatay', 'HMKÜ MYH (@mkumyh)', '16 Öğrenci Topluluğu'],
    metrics: '09:00–17:00 Tam Gün · 16 Paydaş Topluluk · Yazılım & AI Oturumları',
    summaryTr:
      'Google Developer Groups (GDG) Hatay ev sahipliğinde ve bölge üniversite topluluklarının ortak paydaşlığıyla düzenlenen DevFest Hatay 2026’da yazılım mimarileri ve yapay zekâ oturumlarında resmi paydaş olarak yer aldık.',
    fullDescriptionTr:
      'GDG Hatay ev sahipliğinde Hatay ve İskenderun’daki 16 teknik ve akademik öğrenci topluluğunun güç birliğiyle gerçekleştirilen DevFest Hatay 2026’da HMKÜ Millî Yetkinlik Hamlesi Öğrenci Topluluğu olarak resmi paydaşlar arasında yerimizi aldık. Üyelerimizin yazılım geliştirme, bulut teknolojileri ve üretken yapay zekâ ekosistemindeki mühendislerle doğrudan tanışmasını sağladık.',
    instagramUrl: 'https://www.instagram.com/mkumyh/p/DgIre-soUMP/',
    photos: ['./images/events/devfest-hatay-2026/01.jpg', './images/posts-thumb/post-00.jpg'],
    fallbackCover: './images/posts-thumb/post-00.jpg'
  },
  {
    id: 'teknofest-saha',
    docCode: 'FAAL-26/04',
    category: 'teknik-gezi',
    featured: true,
    badgeTr: 'SAVUNMA & HAVACILIK · 10 SAHA KARESİ',
    badgeEn: 'DEFENSE & AEROSPACE · 10 FIELD FRAMES',
    titleTr: 'TEKNOFEST Teknik Saha Ziyareti & Milli Teknoloji Sistemleri İncelemesi',
    titleEn: 'TEKNOFEST Field Inspection & National Defense Systems Review',
    dateTr: '01 – 07 Ekim 2026',
    dateEn: 'Oct 1–7, 2026',
    locationTr: 'TEKNOFEST Havacılık, Uzay ve Teknoloji Festivali Sahası',
    locationEn: 'TEKNOFEST Aerospace & Technology Festival Grounds',
    partners: ['HMKÜ MYH (@mkumyh)', 'MKÜ TEKNOFEST (@mkuteknofest)', 'Savunma Sanayii Ekosistemi'],
    metrics: '10 Saha Karesi · Hava, Denizaltı ve Otonom Sistemler İncelemesi',
    summaryTr:
      'Milli savunma sanayii, askeri ve sivil havacılık platformları, insansız sistemler ve denizaltı teknolojilerini sahada inceledik; TEKNOFEST yarışma çadırlarında finalist takımlar ve sektör mühendisleriyle teknik görüşmeler yaptık.',
    fullDescriptionTr:
      'MKÜ TEKNOFEST Topluluğu iş birliğiyle gerçekleştirdiğimiz saha ziyaretinde; Türkiye’nin milli teknoloji ve savunma sanayii hamlesinin somut çıktılarını yerinde gözlemledik. Hava platformlarından deniz sistemlerine, öğrenci yarışma stantlarından Savunma Sanayii Başkanlığı paydaş alanlarına kadar edindiğimiz teknik gözlemleri kampüs içi proje takımlarımızın yol haritasına aktardık.',
    instagramUrl: 'https://www.instagram.com/mkumyh/p/Dd8bzUIggrc/',
    photos: [...rangePhotos('teknofest-saha', 9, 'webp'), './images/posts-thumb/post-16.jpg'],
    fallbackCover: './images/posts-thumb/post-17.jpg'
  },
  {
    id: 'cop31-iklim-zirvesi',
    docCode: 'FAAL-26/05',
    category: 'paydas',
    featured: false,
    badgeTr: 'SAHA RÖPORTAJI & SÜRDÜRÜLEBİLİRLİK',
    badgeEn: 'FIELD INTERVIEWS & SUSTAINABILITY',
    titleTr: 'COP31 İklim Zirvesi Saha Çalışması & Akademik Görüş Serisi',
    titleEn: 'COP31 Climate Summit Field Coverage & Academic Perspectives',
    dateTr: '16 Kasım 2026',
    dateEn: 'Nov 16, 2026',
    locationTr: 'Hatay Mustafa Kemal Üniversitesi & COP31 Paydaş Alanı',
    locationEn: 'Hatay Mustafa Kemal University & COP31 Venue',
    partners: ['HMKÜ MYH (@mkumyh)', 'HMKÜ Ar-Ge Topluluğu', 'HMKÜ SKS'],
    metrics: '2 Saha Prodüksiyonu · Akademisyen ve Öğrenci Röportajları',
    summaryTr:
      'Küresel iklim politikalarının ve sürdürülebilir mühendislik çözümlerinin tartışıldığı COP31 gündeminde; akademisyenlerimiz ve öğrenci arkadaşlarımızla yeşil dönüşüm ve temiz teknoloji üzerine saha röportajları gerçekleştirdik.',
    fullDescriptionTr:
      'Geleceğin mühendislik ve yönetim yetkinliklerinin ayrılmaz bir parçası olan enerji dönüşümü ve sürdürülebilirlik başlığında HMKÜ Ar-Ge Topluluğu ile ortak saha prodüksiyonu yürüttük. Akademisyenlerimizin ve öğrencilerimizin COP31 sürecine dair teknik ve toplumsal değerlendirmelerini kayıt altına alarak dijital mecralarımızda yayımladık.',
    instagramUrl: 'https://www.instagram.com/hmkuargetoplulugu/reel/DfzljvsoKQ3/',
    photos: ['./images/posts-thumb/post-01.jpg', './images/posts-thumb/post-02.jpg'],
    fallbackCover: './images/posts-thumb/post-01.jpg'
  },
  {
    id: 'kampus-tanitim-standi',
    docCode: 'FAAL-26/06',
    category: 'kampus',
    featured: true,
    badgeTr: 'KAMPÜS ORYANTASYON · 5 KARE',
    badgeEn: 'CAMPUS ONBOARDING · 5 FRAMES',
    titleTr: 'HMKÜ Tanıtım Standı Günleri, Üye Kayıt & Komite Görev Dağılımı',
    titleEn: 'HMKÜ Campus Welcome Booth, Member Registration & Committee Kickoff',
    dateTr: '08 – 20 Ekim 2026',
    dateEn: 'Oct 8–20, 2026',
    locationTr: 'Hatay Mustafa Kemal Üniversitesi — Tayfur Sökmen Kampüsü',
    locationEn: 'HMKÜ Tayfur Sökmen Main Campus, Antakya',
    partners: ['HMKÜ MYH (@mkumyh)', 'HMKÜ Sağlık, Kültür ve Spor Daire Başkanlığı'],
    metrics: 'Tanıtım Standı · Yeni Üye Oryantasyonu · 6 Komite Kurulumu',
    summaryTr:
      'Akademik yıl açılışında Tayfur Sökmen Kampüsü’nde kurduğumuz tanıtım standında yüzlerce HMKÜ öğrencisiyle tanıştık; Milli Yetkinlik Hamlesi araçlarını tanıttık ve dönem içi komite görev dağılımlarımızı tamamladık.',
    fullDescriptionTr:
      'Güz dönemi başlangıcında kampüs tanıtım standımızda farklı fakültelerden öğrencilerle birebir görüşerek kulüp çalışma modelimizi, Savunma Gelişim eğitim modüllerini ve yarışma takımlarımızı anlattık. Stant haftasının hemen ardından ilk genel kurul ve komite koordinasyon toplantımızı yaparak dönem içi görev dağılımlarını netleştirdik.',
    instagramUrl: 'https://www.instagram.com/mkumyh/reel/DehQHGIo8hR/',
    photos: [
      './images/posts-thumb/post-08.jpg',
      './images/posts-thumb/post-07.jpg',
      './images/posts-thumb/post-06.jpg',
      './images/posts-thumb/post-05.jpg',
      './images/posts-thumb/post-11.jpg'
    ],
    fallbackCover: './images/posts-thumb/post-08.jpg'
  },
  {
    id: 'zamansiz-konusmacilar',
    docCode: 'FAAL-26/07',
    category: 'zirve',
    featured: false,
    hasSpeakerRoster: true,
    badgeTr: 'OTURUM ARŞİVİ · 10 GÖRSEL KART',
    badgeEn: 'SESSION ARCHIVE · 10 CARDS',
    titleTr: 'Zamansız Zirve ’26 — 9 Konuşmacı ve Tematik Oturum Seçkisi',
    titleEn: 'Timeless Summit ’26 — 9 Speakers & Thematic Session Dossier',
    dateTr: '27 Eylül – 09 Ekim 2026',
    dateEn: 'Sep 27 – Oct 9, 2026',
    locationTr: 'İskenderun Teknik Üniversitesi — Merkez Kampüs Kırmızı Salon',
    locationEn: 'İskenderun Technical University — Red Hall',
    partners: ZIRVE_26_SPEAKERS.map((s) => s.name),
    metrics: '9 Tematik Oturum · Yapay Zekâ, Nörobilim, Mühendislik ve Medya',
    summaryTr:
      'Nörobilim ve fizikten üretken yapay zekâ sinemasına, mühendislikte insan faktöründen algoritmalar çağında karar alma süreçlerine uzanan 9 konuşmacımızın oturum dosyaları.',
    fullDescriptionTr:
      'Zirve öncesinde her bir konuşmacımızın uzmanlık alanını temel bir felsefi ve teknik soru etrafında çerçevelediğimiz 9 bölümlük içerik dizisi: Prof. Dr. Itır Erhart, Ozan Sihay, Melih Elidüzgün, Ali Başoğlu, Hakan Bilgin, Eda Horozlu, Mehmet Kaya, Zeynep Küçük ve Emre Uzunboy.',
    instagramUrl: 'https://www.instagram.com/zamansiz.co_/p/DeMmPxNIQ37/',
    photos: [
      './images/events/zamansiz-konusmacilar/01-mekan-afis.jpg',
      './images/events/zamansiz-konusmacilar/02-itir-erhart.jpg',
      './images/events/zamansiz-konusmacilar/03-ozan-sihay.jpg',
      './images/events/zamansiz-konusmacilar/04-melih-eliduzgun.jpg',
      './images/events/zamansiz-konusmacilar/05-ali-basoglu.jpg',
      './images/events/zamansiz-konusmacilar/06-hakan-bilgin.jpg',
      './images/events/zamansiz-konusmacilar/07-eda-horozlu.jpg',
      './images/events/zamansiz-konusmacilar/08-mehmet-kaya.jpg',
      './images/events/zamansiz-konusmacilar/09-zeynep-kucuk.jpg',
      './images/events/zamansiz-konusmacilar/10-emre-uzunboy.jpg'
    ],
    fallbackCover: './images/posts-thumb/post-12.jpg'
  },
  {
    id: 'kampus-vize-haftasi',
    docCode: 'FAAL-26/08',
    category: 'kampus',
    featured: false,
    badgeTr: 'KAMPÜS İLETİŞİMİ · 5 KARE',
    badgeEn: 'CAMPUS SERIES · 5 FRAMES',
    titleTr: 'Akademik Sınav Haftası & Kampüs İçi Topluluk İletişim Serisi',
    titleEn: 'Midterm Academic Week & Campus Community Communication Series',
    dateTr: '01 Kasım 2026',
    dateEn: 'Nov 1, 2026',
    locationTr: 'Hatay Mustafa Kemal Üniversitesi',
    locationEn: 'Hatay Mustafa Kemal University',
    partners: ['HMKÜ MYH Medya & İçerik Komitesi'],
    metrics: '5 SlaytlıkGörsel Seri · Kampüs İçi Etkileşim',
    summaryTr:
      'Sınav dönemi temposunda akademik disiplin ile topluluk bağını bir arada tuttuğumuz, sınav sonrası atölye takvimine geçişi duyurduğumuz kampüs iletişim serimiz.',
    fullDescriptionTr:
      'Medya ve Tasarım Komitemiz tarafından hazırlanan 5 karelik sınav haftası iletişim serisiyle; yoğun ders temposundaki üyelerimizle dinamik bir bağ kurduk ve sınav haftası sonrasındaki teknik etkinlik takvimimizin hazırlıklarını paylaştık.',
    instagramUrl: 'https://www.instagram.com/mkumyh/p/DfMULf5iJcr/',
    photos: rangePhotos('kampus-vize-haftasi', 5, 'webp'),
    fallbackCover: './images/posts-thumb/post-04.jpg'
  },
  {
    id: '10-kasim-anma',
    docCode: 'FAAL-26/09',
    category: 'ozel-gun',
    featured: false,
    badgeTr: 'MİLLİ ŞİAR & KURUMSAL VEFA',
    badgeEn: 'NATIONAL COMMEMORATION',
    titleTr: '10 Kasım Gazi Mustafa Kemal Atatürk’ü Anma',
    titleEn: 'November 10 Commemoration of Gazi Mustafa Kemal Atatürk',
    dateTr: '10 Kasım 2026',
    dateEn: 'Nov 10, 2026',
    locationTr: 'Hatay Mustafa Kemal Üniversitesi',
    locationEn: 'Hatay Mustafa Kemal University',
    partners: ['HMKÜ Millî Yetkinlik Hamlesi Öğrenci Kulübü'],
    metrics: '88. Yıl Dönümü Resmi Anma Paylaşımı',
    summaryTr:
      'Üniversitemizin adını onurla taşıdığı Cumhuriyetimizin kurucusu Gazi Mustafa Kemal Atatürk’ü, ebediyete intikalinin 88. yıl dönümünde bilim ve tam bağımsızlık hedefiyle andık.',
    fullDescriptionTr:
      'Cumhuriyetimizin kurucusu Gazi Mustafa Kemal Atatürk’ü, ebediyete intikalinin 88. yıl dönümünde saygı, minnet ve özlemle anıyoruz. Hatay Mustafa Kemal Üniversitesi Millî Yetkinlik Hamlesi Öğrenci Kulübü olarak; açtığı yolda, gösterdiği hedeflere durmadan yürüyeceğimize olan inancımızla hatırasını ve ilkelerini yaşatmaya devam edeceğiz.',
    instagramUrl: 'https://www.instagram.com/mkumyh/p/DfjHvSuoTqY/',
    photos: ['./images/events/10-kasim-anma/01.webp', './images/posts-thumb/post-03.jpg'],
    fallbackCover: './images/posts-thumb/post-03.jpg'
  }
];
