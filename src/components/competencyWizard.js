import { Icons } from '../utils/icons.js';

const WIZARD_OPTIONS = {
  discipline: [
    { id: 'eng', code: 'D-01', label: 'Mühendislik & Bilişim Bilimleri', sub: 'Bilgisayar, Elektrik-Elektronik, Makine, İnşaat vb.' },
    { id: 'econ', code: 'D-02', label: 'İktisadi, İdari & Sosyal Bilimler', sub: 'İİBF, İşletme, İktisat, Uluslararası İlişkiler, Kamu Yönetimi' },
    { id: 'sci', code: 'D-03', label: 'Temel Bilimler, Eğitim & Sağlık', sub: 'Fen-Edebiyat, Eğitim Fakültesi, Sağlık ve Disiplinlerarası Alanlar' },
    { id: 'voc', code: 'D-04', label: 'Meslek Yüksekokulları (MYO)', sub: 'Uygulamalı Teknik Programlar, Mekatronik, Bilgisayar Programcılığı' }
  ],
  focus: [
    { id: 'ai', code: 'O-01', label: 'Yazılım Mimarisi & Yapay Zekâ', sub: 'Veri bilimi, üretken yapay zekâ, açık kaynak ve web/mobil sistemler' },
    { id: 'def', code: 'O-02', label: 'Savunma Donanımı & Otonom Sistemler', sub: 'İHA, gömülü sistemler, sensör füzyonu, havacılık ve siber güvenlik' },
    { id: 'rnd', code: 'O-03', label: 'Akademik Ar-Ge, Hibe & Proje Yazımı', sub: 'TÜBİTAK 2209-A/B, GSB ÜNİDES, literatür analizi ve girişimcilik' },
    { id: 'ops', code: 'O-04', label: 'Zirve Yönetimi, Kurumsal İlişkiler & Medya', sub: 'Bölgesel konferanslar, B2B sponsorluk, kurumsal iletişim ve tasarım' }
  ],
  goal: [
    { id: 'teknofest', code: 'H-01', label: 'TEKNOFEST Yarışma Finalisti Olmak', sub: 'Takım içinde aktif teknik veya operasyonel görev üstlenmek' },
    { id: 'grant', code: 'H-02', label: 'TÜBİTAK / ÜNİDES Proje Destek Hibesi', sub: 'Mezuniyet öncesi resmi fonlanmış bir Ar-Ge projesine imza atmak' },
    { id: 'career', code: 'H-03', label: 'Savunma Sanayii Stajı & Teknik Portfolyo', sub: 'Savunma Kariyer, Teknik Okullar ve CV havuzuyla erken kariyer' },
    { id: 'lead', code: 'H-04', label: 'Yönetim, Koordinatörlük & Liderlik', sub: 'Kulüp yönetiminde ve büyük ölçekli zirve mutfağında deneyim' }
  ]
};

function computeRecommendation(sel) {
  let primaryCom = 'KOM-01 · Yapay Zekâ, Yazılım & Veri Bilimi Komitesi';
  let secondaryCom = 'KOM-03 · Ar-Ge, Akademik Projeler & Girişimcilik Komitesi';
  let ssaSchool = 'Yapay Zekâ Okulu & Sistem Mühendisliği Okulu';
  let matchedProject = 'PRJ-26/02 · TÜBİTAK 2209-B Yapay Zekâ Destekli Kalite Kontrol';
  let routeTarget = '#/basvuru/yonetim';

  if (sel.focus === 'def' || sel.goal === 'teknofest') {
    primaryCom = 'KOM-02 · Savunma Teknolojileri, Havacılık & TEKNOFEST Komitesi';
    secondaryCom = sel.discipline === 'econ'
      ? 'KOM-05 · Kurumsal İletişim, Paydaş & Sponsorluk Komitesi'
      : 'KOM-01 · Yapay Zekâ, Yazılım & Veri Bilimi Komitesi';
    ssaSchool = 'Aviyonik Okulu · Güdüm, Seyrüsefer ve Kontrol Okulu';
    matchedProject = 'PRJ-26/01 · Otonom Görev & Görüntü İşleme Tabanlı İHA Takımı';
  } else if (sel.focus === 'rnd' || sel.goal === 'grant') {
    primaryCom = 'KOM-03 · Ar-Ge, Akademik Projeler & Girişimcilik Komitesi';
    secondaryCom = 'KOM-04 · Zirve, Etkinlik & Saha Operasyonları Komitesi';
    ssaSchool = 'Proje Yönetimi Okulu & Sistem Mühendisliği Okulu';
    matchedProject = sel.discipline === 'econ'
      ? 'PRJ-26/03 · GSB ÜNİDES Hatay Milli Yetkinlik ve Girişimcilik Kampı'
      : 'PRJ-26/02 · TÜBİTAK 2209-B Yapay Zekâ Destekli Yüzey Hata Tespiti';
  } else if (sel.focus === 'ops' || sel.goal === 'lead') {
    primaryCom = sel.discipline === 'econ'
      ? 'KOM-05 · Kurumsal İletişim, Paydaş & Sponsorluk Komitesi'
      : 'KOM-04 · Zirve, Etkinlik & Saha Operasyonları Komitesi';
    secondaryCom = 'KOM-06 · Medya, Dijital İçerik & Görsel Tasarım Komitesi';
    ssaSchool = 'Proje Yönetimi Okulu & Savunma Gelişim Liderlik Modülleri';
    matchedProject = 'PRJ-26/03 · GSB ÜNİDES Hatay Milli Yetkinlik ve Girişimcilik Kampı';
  } else if (sel.focus === 'ai') {
    primaryCom = 'KOM-01 · Yapay Zekâ, Yazılım & Veri Bilimi Komitesi';
    secondaryCom = 'KOM-02 · Savunma Teknolojileri, Havacılık & TEKNOFEST Komitesi';
    ssaSchool = 'Yapay Zekâ Okulu & Siber Güvenlik Okulu';
    matchedProject = 'PRJ-26/04 · HMKÜ Açık Kaynak Teknik Rehber & Yetkinlik Platformu';
  }

  if (sel.goal === 'career') {
    routeTarget = '#/basvuru/etkinlik';
  }

  const steps30Days = [
    `1. Hafta: ${primaryCom.split('·')[0].trim()} çalışma grubuna ve oryantasyon toplantısına katılım.`,
    `2–3. Hafta: Savunma Gelişim portalı üzerinden "${ssaSchool.split('&')[0].trim()}" hazırlık modüllerinin tamamlanması.`,
    `4. Hafta: "${matchedProject}" ekibinde görev paketi seçimi ve dönem çıktı planlaması.`
  ];

  return { primaryCom, secondaryCom, ssaSchool, matchedProject, steps30Days, routeTarget };
}

export function mountCompetencyWizard(container) {
  if (!container) return;

  const sel = {
    discipline: 'eng',
    focus: 'def',
    goal: 'teknofest'
  };

  function render() {
    const rec = computeRecommendation(sel);

    const renderOptionGroup = (groupKey, title, stepNum) => `
      <div class="wiz-group">
        <div class="wiz-group-head">
          <span class="wiz-step-idx">ADIM 0${stepNum}</span>
          <h4>${title}</h4>
        </div>
        <div class="wiz-options-list">
          ${WIZARD_OPTIONS[groupKey]
            .map(
              (opt) => `
              <button
                type="button"
                class="wiz-opt-btn ${sel[groupKey] === opt.id ? 'is-selected' : ''}"
                data-wiz-group="${groupKey}"
                data-wiz-val="${opt.id}"
              >
                <div class="wiz-opt-top">
                  <span class="wiz-code">${opt.code}</span>
                  <strong>${opt.label}</strong>
                </div>
                <small>${opt.sub}</small>
              </button>
            `
            )
            .join('')}
        </div>
      </div>
    `;

    container.innerHTML = `
      <div class="wizard-matrix-grid">
        <div class="wizard-inputs-col">
          ${renderOptionGroup('discipline', 'Fakülte / Öğrenim Disiplininiz', 1)}
          ${renderOptionGroup('focus', 'Birincil Üretim ve Katkı Odağınız', 2)}
          ${renderOptionGroup('goal', 'Dönem Sonu Hedef Çıktınız', 3)}
        </div>

        <aside class="wizard-dossier-col">
          <div class="dossier-card">
            <div class="dossier-stamp-row">
              <span class="dossier-doc-no">ANALİZ KODU · MYH-${sel.discipline.toUpperCase()}-${sel.focus.toUpperCase()}</span>
              <span class="sp-badge">YETKİNLİK EŞLEŞMESİ HAZIR</span>
            </div>

            <h3>Önerilen HMKÜ MYH Yetkinlik Yol Haritanız</h3>
            <p class="dossier-intro">
              Seçtiğiniz disiplin ve hedef profiline göre kulüp içi en yüksek etki üretebileceğiniz komite, ulusal teknik okul ve aktif proje takımı eşleşmesi:
            </p>

            <div class="dossier-kv-grid">
              <div class="dossier-kv">
                <span class="kv-label">BİRİNCİL ÇALIŞMA KOMİTESİ</span>
                <strong>${rec.primaryCom}</strong>
              </div>
              <div class="dossier-kv">
                <span class="kv-label">DESTEKLEYİCİ İKİNCİ KOMİTE</span>
                <strong>${rec.secondaryCom}</strong>
              </div>
              <div class="dossier-kv">
                <span class="kv-label">SAVUNMA AKADEMİ TEKNİK OKUL HEDEFİ</span>
                <strong>${rec.ssaSchool}</strong>
              </div>
              <div class="dossier-kv">
                <span class="kv-label">ÖNERİLEN AKTİF PROJE TAKIMI</span>
                <strong>${rec.matchedProject}</strong>
              </div>
            </div>

            <div class="dossier-roadmap">
              <span class="kv-label">İLK 30 GÜNLÜK EYLEM PLANI</span>
              <ul>
                ${rec.steps30Days.map((s) => `<li>${s}</li>`).join('')}
              </ul>
            </div>

            <div class="dossier-actions">
              <a href="${rec.routeTarget}" class="btn-card-primary" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 18px;">
                <span>Bu Yol Haritasıyla Başvuruya Geç</span>
                ${Icons.arrowRight}
              </a>
              <a href="#proje-pazari" class="btn-card-lightbox" style="display:inline-flex;align-items:center;gap:6px;padding:12px 16px;">
                <span>Proje Takımlarını İncele</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    `;

    container.querySelectorAll('[data-wiz-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sel[btn.dataset.wizGroup] = btn.dataset.wizVal;
        render();
      });
    });
  }

  render();
}
