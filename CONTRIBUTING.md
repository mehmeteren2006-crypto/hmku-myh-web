# Katkıda Bulunma Rehberi (Contributing)

Hatay Mustafa Kemal Üniversitesi **Millî Yetkinlik Hamlesi Öğrenci Topluluğu (`@mkumyh`)** web platformunu açık kaynak olarak birlikte geliştiriyoruz. Tüm öğrenci arkadaşlarımız, topluluk üyelerimiz ve geliştiriciler projeye **Fork (Kök)** açarak katkıda bulunabilir.

## Nasıl Katkı Sağlayabilirsiniz?

1. **Projeyi Fork'layın:** Sağ üstteki **Fork** butonuna tıklayarak kendi GitHub hesabınıza kopyalayın.
2. **Yerel Ortamda Çalıştırın:**
   ```bash
   git clone https://github.com/<kullanici-adiniz>/hmku-myh-web.git
   cd hmku-myh-web
   npm install
   npm run dev
   ```
3. **Yeni Bir Dal (Branch) Oluşturun:**
   ```bash
   git checkout -b ozellik/yeni-bolum-adi
   ```
4. **Değişikliklerinizi Yapın ve Test Edin:**
   - `npm run build` komutunun hatasız tamamlandığından emin olun.
5. **Commit ve Pull Request (PR) Gönderin:**
   ```bash
   git add .
   git commit -m "feat: açıklama"
   git push origin ozellik/yeni-bolum-adi
   ```
   Ardından GitHub üzerinden ana depoya **Pull Request** açın.

## 6 Çalışma Takımı ve Dosya Sorumluluk Sınırları

Dosya çakışmalarını (`merge conflict`) önlemek için her takım kendi modül dosyalarında çalışır:

| Takım Adı | GitHub Etiketi | Uygun Bölümler | Sorumlu Olduğu Dosyalar |
| :--- | :--- | :--- | :--- |
| **1. Arayüz & Tasarım Sistemi** | `takim:ui-ux` | Bilgisayar/Yazılım, Grafik Tasarım, Görsel İletişim | `index.html`, `src/styles/main.css`, `src/utils/icons.js` |
| **2. Backend & Başvuru Altyapısı** | `takim:backend` | Bilgisayar, Elektrik-Elektronik, Bilişim Sistemleri | `src/utils/storage.js`, `src/components/applicationPage.js`, `src/components/adminPanel.js` |
| **3. Dijital Belge, QR & Araçlar** | `takim:ar-ge-qr` | Bilgisayar, Matematik, Endüstri Müh. | `src/utils/passGenerator.js`, `src/components/competencyWizard.js` |
| **4. İçerik, Medya & İletişim** | `takim:icerik-medya` | İİBF, İletişim, Edebiyat, Medya Ekibi | `src/data/eventsData.js`, `src/data/announcementsData.js`, `src/data/teamData.js`, `public/images/` |
| **5. Proje Pazarı & Ekosistem** | `takim:proje-pazari` | Makine, EEE, Havacılık/İHA, TEKNOFEST Kaptanları | `src/data/projectsData.js`, `src/data/ecosystemData.js` |
| **6. Kalite Kontrol, SEO & DevOps** | `takim:devops-seo` | Deneyimli Git/GitHub & Web Sorumluları | `.github/workflows/deploy.yml`, `vite.config.js`, `CONTRIBUTING.md` |

## Dal (Branch) İsimlendirme Standardı
- `feat/<takim>-<kisa-aciklama>` (Örn: `feat/backend-supabase-entegrasyonu`, `feat/qr-kapi-yoklama`, `feat/medya-yeni-etkinlikler`)
- `fix/<takim>-<hata-adi>` (Örn: `fix/ui-mobil-kart-boslugu`)

## Kurumsal Tasarım Kuralları
- Arayüzde **emoji kullanılmaz**; yalnızca `src/utils/icons.js` içerisindeki `1.6px` monokrom teknik SVG ikonlar kullanılır.
- `milliyetkinlikhamlesi.com.tr` renk sistemi (`#9d3731` Bordo, `#131111` Taktik Koyu, `#fbefdd` Krem, `#c5a16b` Altın) ve keskin `0px` kart geometrisi korunur.
- PR göndermeden önce `npm run build` çalıştırılarak derleme hatası olmadığından emin olunur.
