# HMKÜ Millî Yetkinlik Hamlesi Öğrenci Topluluğu (@mkumyh) Resmi Dijital Platformu

Hatay Mustafa Kemal Üniversitesi Millî Yetkinlik Hamlesi Öğrenci Topluluğu (`@mkumyh`) için, ulusal **`milliyetkinlikhamlesi.com.tr`** görsel mimarisi (`#9d3731` MYH Bordo, `#131111` Taktik Koyu, `#fbefdd` Arşiv Kremi, `#c5a16b` Bronz/Altın ve `Chakra Petch` mühendislik tipografisi) temel alınarak sıfır şablon/emoji prensibiyle geliştirilmiştir.

## Doğrudan Paylaşılabilir Rotalar (Instagram Bio & Hikâye Bağlantıları)

- **Ana Sayfa:** `http://127.0.0.1:5174/`
- **Etkinlik Katılımcı Kayıt Merkezi:** `http://127.0.0.1:5174/#/basvuru/etkinlik`
- **Kulüp Yönetim & Koordinatörlük Başvurusu:** `http://127.0.0.1:5174/#/basvuru/yonetim`
- **Proje & Yarışma Takımları Başvurusu:** `http://127.0.0.1:5174/#/basvuru/proje`
- **Genel Üyelik & CV Havuzu:** `http://127.0.0.1:5174/#/basvuru/uyelik`
- **Başvuru Durumu Sorgula & PNG Giriş Belgesi İndir:** `http://127.0.0.1:5174/#/basvuru/sorgula`
- **5 Sekmeli Kulüp Yönetim Paneli:** `http://127.0.0.1:5174/#/panel`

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
