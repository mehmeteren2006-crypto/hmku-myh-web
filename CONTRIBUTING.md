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

## Katkı Alanları
- Mobil responsive düzenlemeler ve erişilebilirlik iyileştirmeleri
- İngilizce (`EN`) çeviri kapsamının genişletilmesi
- Yeni etkinlik fotoğrafları, konuşmacı dosyaları veya proje takımı ilanları
- Yönetim ekibi (`src/data/teamData.js`) ve duyuru güncellemeleri
