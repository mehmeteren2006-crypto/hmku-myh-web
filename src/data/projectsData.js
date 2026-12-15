/**
 * HMKÜ MYH Proje Pazarı, Yarışma Takımı İlanları, Kurumsal Basın Kiti ve Kampüs Mekân Rehberi
 */

export const INITIAL_PROJECT_TEAMS = [
  {
    id: 'prj-iha-otonom',
    code: 'PRJ-26/01',
    program: 'TEKNOFEST',
    status: 'open', // 'open' | 'closed'
    stage: 'Takım Üyesi Alımı Açık',
    title: 'Otonom Görev & Görüntü İşleme Tabanlı İHA Takımı',
    leadUnit: 'KOM-02 · Savunma Teknolojileri & Havacılık',
    neededRoles: ['Gömülü Sistem (STM32 / Pixhawk)', 'Bilgisayarlı Görü (Python / OpenCV)', 'Mekanik & Kompozit Tasarım', 'Teknik Raporlama (ŞTR / KTR)'],
    commitment: 'Haftalık 6–8 Saat Atölye & Simülasyon',
    summary:
      'TEKNOFEST İnsansız Hava Araçları yarışma şartnamesine uygun olarak hedef tespiti, otonom rota takibi ve görev bırakma mekanizması geliştiren disiplinlerarası mühendislik takımı.'
  },
  {
    id: 'prj-tubitak-ai',
    code: 'PRJ-26/02',
    program: 'TÜBİTAK 2209-B',
    status: 'open',
    stage: 'Akademik Danışman & Sanayi Eşleşmesi',
    title: 'Savunma ve Üretim Hatları İçin Yapay Zekâ Destekli Yüzey Hata Tespiti',
    leadUnit: 'KOM-01 & KOM-03 · Yapay Zekâ / Ar-Ge',
    neededRoles: ['Derin Öğrenme & Veri Seti Hazırlığı', 'Arayüz Geliştirme', 'Literatür Taraması & 2209-B Başvuru Yazımı'],
    commitment: 'Haftalık 4–6 Saat Araştırma Toplantısı',
    summary:
      'TÜBİTAK 2209-B Sanayiye Yönelik Lisans Araştırma Projeleri programı kapsamında bölgesel sanayi kuruluşlarıyla ortak yürütülecek gerçek zamanlı kalite kontrol yazılımı.'
  },
  {
    id: 'prj-unides-kamp',
    code: 'PRJ-26/03',
    program: 'GSB ÜNİDES',
    status: 'open',
    stage: 'Hibe Dosyası & Operasyon Ekibi',
    title: 'Hatay Üniversiteler Arası Milli Yetkinlik ve Girişimcilik Kampı',
    leadUnit: 'KOM-04 & KOM-05 · Zirve Operasyon & Dış İlişkiler',
    neededRoles: ['GSB ÜNİDES Proje & Bütçe Yazımı', 'Konuşmacı & Kurumsal Paydaş İletişimi', 'Saha Lojistik Planlama', 'Görsel Kimlik & Prodüksiyon'],
    commitment: 'Haftalık 4 Saat Planlama',
    summary:
      'Gençlik ve Spor Bakanlığı ÜNİDES desteğiyle HMKÜ ve bölge üniversitelerindeki öğrencileri savunma sanayii mentörleriyle bir araya getirecek uygulamalı vaka analizi ve yetkinlik kampı.'
  },
  {
    id: 'prj-acik-kaynak',
    code: 'PRJ-26/04',
    program: 'KULÜP AR-GE',
    status: 'open',
    stage: 'Sürekli Geliştirme',
    title: 'HMKÜ Öğrenci Yetkinlik Haritası & Açık Kaynak Teknik Rehber Platformu',
    leadUnit: 'KOM-01 & KOM-06 · Yazılım & Dijital Medya',
    neededRoles: ['Frontend / Web Mimari', 'Teknik İçerik Editörlüğü', 'UI / Sistem Tasarımı'],
    commitment: 'Esnek / GitHub Tabanlı Katkı',
    summary:
      'Kampüs öğrencilerinin savunma sanayii staj takvimlerine, ders/proje kaynaklarına ve kulüp açık kaynak kod depolarına tek noktadan eriştiği dijital mühendislik arşivi.'
  }
];

export const CAMPUS_VENUES = [
  {
    code: 'MKN-01',
    name: 'HMKÜ Tayfur Sökmen Merkez Kampüsü',
    subtitle: 'Kulüp Merkez Koordinasyon, Tanıtım Standı ve Kampüs Konferans Salonları',
    address: 'Alahan Mah., Tayfur Sökmen Kampüsü, 31060 Antakya / Hatay',
    coords: '36.3289° K, 36.1956° D',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hatay+Mustafa+Kemal+Üniversitesi+Tayfur+Sökmen+Kampüsü'
  },
  {
    code: 'MKN-02',
    name: 'İskenderun Teknik Üniversitesi (İSTE) Merkez Kampüs',
    subtitle: 'Bölgesel Ortak Zirveler (Zamansız Zirve ’26 — Turuncu & Kırmızı Salon)',
    address: 'Meydan Mah. 512 Sok., 31200 İskenderun / Hatay',
    coords: '36.5786° K, 36.1544° D',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=İskenderun+Teknik+Üniversitesi+Merkez+Kampüs'
  },
  {
    code: 'MKN-03',
    name: 'İskenderun İlçe Halk Kütüphanesi Konferans Salonu',
    subtitle: 'Bölge Teknoloji Buluşmaları (GDG DevFest Hatay Paydaş Etkinlik Alanı)',
    address: 'Yenişehir Mah., 31200 İskenderun / Hatay',
    coords: '36.5872° K, 36.1701° D',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=İskenderun+İlçe+Halk+Kütüphanesi'
  }
];

export const BRAND_PRESS_KIT = {
  colors: [
    { name: 'MYH Kurumsal Bordo', hex: '#9D3731', usage: 'Birincil Zemin & Vurgu' },
    { name: 'Arşiv Fildişi / Krem', hex: '#FBEFDD', usage: 'Kart, Çekmece & Alt Bilgi Yüzeyi' },
    { name: 'Stratejik Bronz / Altın', hex: '#C5A16B', usage: 'Cetvel Çizgileri & Bölüm Kicker' },
    { name: 'Teknik Antrasit', hex: '#575756', usage: 'Yönlendirme Kutuları & İkincil Eylem' }
  ],
  assets: [
    {
      title: 'HMKÜ MYH Öğrenci Kulübü Arması (SVG)',
      desc: 'Afiş, paydaş duyurusu ve dijital ortaklık kullanımları için ölçeklenebilir vektörel kulüp arması.',
      path: './images/brand/mkumyh-club-emblem.svg',
      filename: 'hmku-myh-kulup-armasi.svg'
    },
    {
      title: 'Milli Yetkinlik Hamlesi Logosu — Koyu Zemin (SVG)',
      desc: 'Bordo ve koyu zeminli tasarımlar için beyaz vektörel tipografik logo.',
      path: './images/brand/myh-official-white.svg',
      filename: 'milli-yetkinlik-hamlesi-beyaz.svg'
    },
    {
      title: 'Milli Yetkinlik Hamlesi Logosu — Açık Zemin (SVG)',
      desc: 'Krem ve beyaz zeminli belgeler için çift tonlu (bordo yıldız + antrasit) resmi vektörel logo.',
      path: './images/brand/myh-official-crimson.svg',
      filename: 'milli-yetkinlik-hamlesi-kurumsal.svg'
    }
  ]
};
