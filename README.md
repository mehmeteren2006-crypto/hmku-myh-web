# HMKÜ Millî Yetkinlik Hamlesi Öğrenci Topluluğu (@mkumyh) Resmi Dijital Platformu

Hatay Mustafa Kemal Üniversitesi Millî Yetkinlik Hamlesi Öğrenci Topluluğu (`@mkumyh`) için, ulusal **`milliyetkinlikhamlesi.com.tr`** görsel mimarisi (`#9d3731` MYH Bordo, `#131111` Taktik Koyu, `#fbefdd` Arşiv Kremi, `#c5a16b` Bronz/Altın ve `Chakra Petch` mühendislik tipografisi) temel alınarak sıfır şablon/emoji prensibiyle geliştirilmiştir.

## Canlı Yayın & Doğrudan Paylaşılabilir Rotalar (Instagram Bio & Hikâye Bağlantıları)

- **Canlı Ana Sayfa (GitHub Pages):** `https://mehmeteren2006-crypto.github.io/hmku-myh-web/`
- **Etkinlik Katılımcı Kayıt Merkezi:** `https://mehmeteren2006-crypto.github.io/hmku-myh-web/#/basvuru/etkinlik`
- **Kulüp Yönetim & Koordinatörlük Başvurusu:** `https://mehmeteren2006-crypto.github.io/hmku-myh-web/#/basvuru/yonetim`
- **Proje & Yarışma Takımları Başvurusu:** `https://mehmeteren2006-crypto.github.io/hmku-myh-web/#/basvuru/proje`
- **Genel Üyelik & CV Havuzu:** `https://mehmeteren2006-crypto.github.io/hmku-myh-web/#/basvuru/uyelik`
- **Başvuru Durumu Sorgula & PNG Giriş Belgesi İndir:** `https://mehmeteren2006-crypto.github.io/hmku-myh-web/#/basvuru/sorgula`
- **5 Sekmeli Kulüp Yönetim Paneli:** `https://mehmeteren2006-crypto.github.io/hmku-myh-web/#/panel`

## Öne Çıkan Özgün Modüller

1. **Çift Katmanlı Sağa Kaydırmalı Faaliyet Belgeseli & 9 Konuşmacı Kataloğu (`#etkinlikler`):**
   - `@mkumyh` arşivinden yerel olarak indirilen 70+ yüksek çözünürlüklü gerçek saha fotoğrafı, belge kodları (`FAAL-26/01`..`09`), otomatik akış (cruise) modu, tam ekran Lightbox ve *Zamansız Zirve ’26* 9 konuşmacı oturum dosyası.
2. **İnteraktif Yetkinlik & Komite Eşleştirme Matrisi (`#yetkinlik-analizi`):**
   - Öğrencinin fakültesi, katkı odağı ve dönem hedef çıktısına göre birincil/ikincil çalışma komitesini, Savunma Sanayii Akademi Teknik Okul hedefini, aktif proje takımını ve ilk 30 günlük eylem planını çıkaran karar destek modülü.
3. **Proje Pazarı & Yarışma Takımı İlan Panosu (`#proje-pazari`):**
   - TEKNOFEST, TÜBİTAK 2209-A/B, GSB ÜNİDES ve Kulüp Ar-Ge takımlarının açık görev rollerini listeleyen ve doğrudan rol bazlı başvuru alan pano.
4. **HTML5 Canvas Dijital Giriş Kartı (.PNG) & Canlı Kayıt Sorgulama:**
   - Etkinlik veya yönetim başvurusu tamamlandığında katılımcının ismine, bölümüne ve referans koduna (`MYH-ETK-...`) özel doğrulama matrisli resmi giriş kartını `.PNG` olarak üretip indirir.
5. **Paydaş Basın / Vektörel Logo Kiti & Kampüs Koordinat Rehberi (`#basin-mekan`):**
   - Paydaş toplulukların ortak etkinlik afişlerinde kullanabileceği tek tıkla indirilebilir `.SVG` kulüp armaları, kopyalanabilir kurumsal renk kodları ve yerleşke harita bağlantıları.
6. **5 Sekmeli Kulüp Yönetim Paneli (`#/panel`):**
   - **Etkinlik & Galeri:** Çoklu fotoğrafla yeni etkinlik ekleme, düzenleme, sıralama ve `eventsData.js` indirme.
   - **Duyuru & Kayıtlar:** Yönetim başvuru dönemini tek tıkla Aç/Kapat yapma, yeni etkinlik katılımcı alım formu oluşturma ve `announcementsData.js` indirme.
   - **Proje Takımları:** Yeni yarışma takımı ilanı açma/kapatma ve `projectsData.js` indirme.
   - **Başvurular & Yedek:** Başvuru durumu güncelleme (sorgulama ekranına anında yansır), Türkçe uyumlu **Excel (`.csv`)** yoklama listesi indirme, **Tam Sistem Yedeği (`.json`)** alma/geri yükleme, Webhook ve PIN şifresi ayarları.
   - **Yönetim Kadrosu:** Yönetim kurulu üye fotoğraflarını yükleme ve `teamData.js` indirme.

## Açık Kaynak Geliştirme Takımları (6 Çalışma Bölümü)

Projeye katkıda bulunmak isteyen kulüp üyeleri [Issues (Açık Görevler)](https://github.com/mehmeteren2006-crypto/hmku-myh-web/issues) sayfasından kendi takımlarına ait etiketi seçip **Fork** açarak geliştirmeye başlayabilir:

| Takım / Bölüm | GitHub Etiketi | Sorumlu Dosya Alanı |
| :--- | :--- | :--- |
| **1. Arayüz & Tasarım Sistemi (UI/UX)** | `takim:ui-ux` | `index.html`, `src/styles/main.css`, `src/utils/icons.js` |
| **2. Backend & Başvuru Altyapısı** | `takim:backend` | `src/utils/storage.js`, `src/components/applicationPage.js`, `src/components/adminPanel.js` |
| **3. Dijital Belge, QR & Ar-Ge Araçları** | `takim:ar-ge-qr` | `src/utils/passGenerator.js`, `src/components/competencyWizard.js` |
| **4. İçerik, Medya & Kurumsal İletişim** | `takim:icerik-medya` | `src/data/eventsData.js`, `src/data/announcementsData.js`, `src/data/teamData.js`, `public/images/` |
| **5. Proje Pazarı & Savunma Ekosistemi** | `takim:proje-pazari` | `src/data/projectsData.js`, `src/data/ecosystemData.js` |
| **6. Kalite Kontrol, SEO & DevOps** | `takim:devops-seo` | `.github/workflows/deploy.yml`, `vite.config.js`, `CONTRIBUTING.md` |

Detaylı çalışma kuralları ve PR adımları için [CONTRIBUTING.md](./CONTRIBUTING.md) dosyasını inceleyin.
