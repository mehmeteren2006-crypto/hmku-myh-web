/**
 * HATAY MUSTAFA KEMAL ÜNİVERSİTESİ MİLLİ YETKİNLİK HAMLESİ (@mkumyh)
 * DÖNEMSEL DUYURULAR, ETKİNLİK KATILIMCI ALIMI VE YÖNETİM EKİBİ BAŞVURU DÖNEMLERİ
 *
 * Not: Sitedeki "⚙ Kulüp Yönetim Paneli" üzerinden yeni duyuru, etkinlik kayıt formu
 * veya yönetim başvuru dönemi ekleyip açıp kapatabilir ve güncel dosyayı indirebilirsiniz.
 */

export const INITIAL_MANAGEMENT_RECRUITMENT = {
  id: 'yonetim-donem-2026-2027',
  isOpen: true,
  showInTopBanner: true,
  periodTitle: '2026 – 2027 Dönemi Kulüp Yönetim & Koordinatörlük Başvuruları',
  badgeText: 'YÖNETİM BAŞVURULARI AÇIK',
  deadline: '30 Aralık 2026 · 23:59',
  interviewInfo: 'Başvuru sonrası ön değerlendirmeyi geçen adaylarla kampüste veya çevrim içi tanışma mülakatı yapılacaktır.',
  summary:
    'HMKÜ Millî Yetkinlik Hamlesi Öğrenci Topluluğu yönetim kurulunda, komite koordinatörlüklerinde ve aktif operasyon ekiplerinde görev alarak zirveleri, TEKNOFEST takımlarını ve kurumsal iş birliklerini birlikte yöneteceğimiz ekip arkadaşlarımızı arıyoruz!',
  requirements: [
    'Hatay Mustafa Kemal Üniversitesi aktif öğrencisi olmak (tüm fakülte ve sınıflar başvurabilir)',
    'Haftalık düzenli ekip toplantılarına ve dönem içi etkinlik operasyonlarına vakit ayırabilmek',
    'Takım çalışmasına, sorumluluk almaya ve kurumsal temsil kültürüne yatkın olmak'
  ],
  openRoles: [
    'Yönetim Kurulu & Genel Koordinasyon Adaylığı',
    'Ar-Ge, Proje & TEKNOFEST Komitesi Koordinatörlüğü / Ekibi',
    'Etkinlik, Zirve & Saha Operasyonları Koordinatörlüğü / Ekibi',
    'Kurumsal İletişim & Sponsorluk Koordinatörlüğü / Ekibi',
    'Sosyal Medya, İçerik, Fotoğraf/Video & Tasarım Ekibi',
    'Kampüs Temsilcisi (Fakülte / MYO Elçisi)'
  ]
};

export const INITIAL_EVENT_REGISTRATIONS = [
  {
    id: 'kayit-savunma-kariyer-atolye',
    status: 'open', // 'open' | 'full' | 'closed'
    showInTopBanner: true,
    title: 'Savunma Kariyer Staj Hazırlık & TÜBİTAK 2209 Proje Atölyesi',
    categoryBadge: 'ETKİNLİK KATILIMCI KAYDI AÇIK',
    eventDate: '24 Aralık 2026 · 14:00 – 17:00',
    deadline: '23 Aralık 2026 · 20:00',
    location: 'HMKÜ Tayfur Sökmen Kampüsü — Konferans Salonu',
    quota: 120,
    registeredBase: 34,
    certificateInfo: 'Katılım Belgesi Verilecektir',
    transportInfo: 'Kampüs İçi Etkinlik',
    customQuestionLabel: 'Atölyede odaklanmak istediğiniz öncelikli başlık nedir? (Staj/CV, TÜBİTAK 2209, TEKNOFEST Takımı vb.)',
    summary:
      'Ulusal savunma sanayii staj programları (Savunma Kariyer), teknik CV hazırlama kriterleri ve TÜBİTAK 2209-A/B & ÜNİDES proje başvuru adımlarını uygulamalı olarak ele alacağımız dönem içi atölyemiz için katılımcı kayıtları açılmıştır.'
  },
  {
    id: 'kayit-bahar-teknoloji-zirvesi',
    status: 'open',
    showInTopBanner: false,
    title: 'HMKÜ Milli Yetkinlik & Geleceğin Teknolojileri Buluşması (Ön Kayıt)',
    categoryBadge: 'ÖN KAYIT AÇIK · KONTENJANLI',
    eventDate: 'Bahar Dönemi 2027 · Tam Gün Zirve',
    deadline: 'Kontenjan Dolana Kadar',
    location: 'Hatay Mustafa Kemal Üniversitesi Atatürk Konferans Salonu',
    quota: 350,
    registeredBase: 88,
    certificateInfo: 'İsme Özel Dijital Katılım Sertifikası',
    transportInfo: 'İskenderun & Merkez Servis Planlaması Sorulacaktır',
    customQuestionLabel: 'Ulaşım / servis ihtiyacı veya konuşmacılara yöneltmek istediğiniz soru var mı?',
    summary:
      'Sektör profesyonelleri, savunma ve teknoloji ekosistemi temsilcileri ile akademisyenlerin yer alacağı büyük kampüs zirvemiz için erken katılımcı ön kayıt formu.'
  }
];

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'duyuru-yonetim-2026',
    type: 'yonetim', // 'yonetim' | 'etkinlik' | 'genel'
    pinned: true,
    status: 'active', // 'active' | 'closed'
    date: '14 Aralık 2026',
    badge: 'YÖNETİM & EKİP ALIMI',
    title: '2026 – 2027 Dönemi Kulüp Yönetim ve Koordinatörlük Başvuruları Başladı!',
    summary:
      'Komite koordinatörlükleri, zirve organizasyon mutfağı, sosyal medya/tasarım ve kurumsal iletişim ekiplerimizde aktif rol almak isteyen HMKÜ öğrencileri için dönem başvurularımız site üzerinden açılmıştır.',
    ctaLabel: 'Yönetim Başvuru Sayfasına Git →',
    targetRoute: 'yonetim',
    targetId: 'yonetim-donem-2026-2027'
  },
  {
    id: 'duyuru-kariyer-atolye',
    type: 'etkinlik',
    pinned: true,
    status: 'active',
    date: '14 Aralık 2026',
    badge: 'ETKİNLİK KAYDI · 120 KONTENJAN',
    title: 'Savunma Kariyer Staj & TÜBİTAK 2209 Proje Atölyesi Katılımcı Kayıtları Açıldı',
    summary:
      'Kontenjanı 120 kişiyle sınırlı olan uygulamalı staj hazırlık ve proje yazım atölyemize katılmak için site içi kayıt formunu doldurarak yerinizi ayırtabilirsiniz.',
    ctaLabel: 'Etkinliğe Kayıt Ol →',
    targetRoute: 'etkinlik',
    targetId: 'kayit-savunma-kariyer-atolye'
  },
  {
    id: 'duyuru-devfest-tesekkur',
    type: 'genel',
    pinned: false,
    status: 'closed',
    date: '29 Kasım 2026',
    badge: 'TAMAMLANAN ETKİNLİK DUYURUSU',
    title: 'GDG DevFest Hatay 2026 Paydaşlığımız Başarıyla Tamamlandı',
    summary:
      'İskenderun Halk Kütüphanesi’nde düzenlenen DevFest Hatay 2026’da standımızı ziyaret eden ve oturumlara katılan tüm HMKÜ öğrencilerine teşekkür ederiz.',
    ctaLabel: 'Etkinlik Fotoğraflarını Gör →',
    targetRoute: 'gallery',
    targetId: 'devfest-hatay-2026'
  }
];
