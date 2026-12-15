import { Store } from '../utils/storage.js';
import { Icons } from '../utils/icons.js';
import { downloadDigitalPassPng } from '../utils/passGenerator.js';

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function forwardToWebhookIfConfigured(payload) {
  const cfg = Store.loadAdminSettings();
  if (!cfg.webhookUrl || !cfg.webhookUrl.trim()) return;
  try {
    await fetch(cfg.webhookUrl.trim(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.warn('Webhook gönderim uyarısı:', err);
  }
}

/**
 * Site İçi Başvuru Merkezi Sayfası
 * Rotalar: #/basvuru/etkinlik, #/basvuru/yonetim, #/basvuru/proje, #/basvuru/uyelik, #/basvuru/sorgula
 */
export function renderApplicationPage({
  container,
  activeTab = 'etkinlik',
  selectedCampaignId = '',
  mgmtRecruitment,
  eventRegistrations,
  projectTeams = [],
  submissions,
  onNewSubmission,
  onBackHome
}) {
  const openOrAllRegs = eventRegistrations;
  const activeReg =
    openOrAllRegs.find((r) => r.id === selectedCampaignId) ||
    openOrAllRegs.find((r) => r.status === 'open') ||
    openOrAllRegs[0];

  const activeProj =
    projectTeams.find((p) => p.id === selectedCampaignId) ||
    projectTeams.find((p) => p.status === 'open') ||
    projectTeams[0];

  const getRegCount = (reg) => {
    if (!reg) return 0;
    const localCount = submissions.filter((s) => s.category === 'etkinlik' && s.targetId === reg.id).length;
    return Number(reg.registeredBase || 0) + localCount;
  };

  const subSlug =
    activeTab === 'etkinlik' && activeReg
      ? `/${activeReg.id}`
      : activeTab === 'proje' && activeProj
      ? `/${activeProj.id}`
      : '';
  const shareUrl = `${window.location.origin}${window.location.pathname}#/basvuru/${activeTab}${subSlug}`;

  container.innerHTML = `
    <div class="subpage-topbar">
      <div class="myh-container subpage-topbar-inner">
        <button type="button" class="btn-cream-outline btn-sm" id="app-back-home-btn">
          ${Icons.arrowLeft}
          <span>Ana Sayfaya Dön</span>
        </button>
        <div class="subpage-breadcrumb">
          <span>HMKÜ MYH</span>
          <span>//</span>
          <strong>BAŞVURU, KAYIT VE BELGE DOĞRULAMA MERKEZİ</strong>
        </div>
        <button type="button" class="btn-cream-solid btn-sm" id="copy-app-page-link-btn" data-url="${esc(shareUrl)}">
          ${Icons.copy}
          <span>Sayfa Bağlantısını Kopyala</span>
        </button>
      </div>
    </div>

    <div class="myh-container app-page-body">
      <div class="app-page-header">
        <span class="section-eyebrow">DOK. KODU: HMKÜ-MYH/BSV-2026 · RESMİ KAYIT PORTALI</span>
        <h1 class="section-heading">Etkinlik Kayıt, Yönetim ve Proje Takımı Başvuru Merkezi</h1>
        <p class="section-lead">
          Kontenjanlı etkinlik kayıtlarınızı, dönemlik yönetim/koordinatörlük adaylıklarınızı ve yarışma takımı başvurularınızı tek merkezden tamamlayabilir; başvurunuz sonunda isminize özel <strong>Dijital Giriş &amp; Kayıt Belgesini (.PNG)</strong> indirebilirsiniz.
        </p>
      </div>

      <!-- 5 Başvuru & Sorgulama Sekmesi -->
      <div class="app-page-nav-tabs app-five-tabs" role="tablist">
        <button type="button" class="app-main-tab ${activeTab === 'etkinlik' ? 'is-active' : ''}" data-route-tab="etkinlik">
          <div class="tab-icon-line">${Icons.ticket}<span>Etkinlik Kaydı</span></div>
          <small>${eventRegistrations.filter((e) => e.status === 'open').length} Açık Etkinlik</small>
        </button>
        <button type="button" class="app-main-tab ${activeTab === 'yonetim' ? 'is-active' : ''}" data-route-tab="yonetim">
          <div class="tab-icon-line">${Icons.shield}<span>Yönetim Başvurusu</span></div>
          <small>${mgmtRecruitment.isOpen ? 'Dönem Açık' : 'Dönem Kapalı'}</small>
        </button>
        <button type="button" class="app-main-tab ${activeTab === 'proje' ? 'is-active' : ''}" data-route-tab="proje">
          <div class="tab-icon-line">${Icons.cpu}<span>Proje Takımları</span></div>
          <small>${projectTeams.filter((p) => p.status === 'open').length} Açık Takım</small>
        </button>
        <button type="button" class="app-main-tab ${activeTab === 'uyelik' ? 'is-active' : ''}" data-route-tab="uyelik">
          <div class="tab-icon-line">${Icons.users}<span>Genel Üyelik</span></div>
          <small>Yıl Boyu Açık</small>
        </button>
        <button type="button" class="app-main-tab ${activeTab === 'sorgula' ? 'is-active' : ''}" data-route-tab="sorgula">
          <div class="tab-icon-line">${Icons.search}<span>Kayıt Sorgula</span></div>
          <small>Ref No &amp; Belge İndir</small>
        </button>
      </div>

      <div id="app-tab-panel-mount"></div>
    </div>
  `;

  document.getElementById('app-back-home-btn').addEventListener('click', onBackHome);

  document.getElementById('copy-app-page-link-btn').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(btn.dataset.url);
      btn.querySelector('span').textContent = 'Bağlantı Kopyalandı';
      setTimeout(() => {
        btn.querySelector('span').textContent = 'Sayfa Bağlantısını Kopyala';
      }, 2200);
    } catch (_) {}
  });

  container.querySelectorAll('[data-route-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.location.hash = `#/basvuru/${btn.dataset.routeTab}`;
    });
  });

  const mount = document.getElementById('app-tab-panel-mount');

  /* ---------------- SEKME 1: ETKİNLİK KATILIMCI ALIMI ---------------- */
  if (activeTab === 'etkinlik') {
    if (!openOrAllRegs.length) {
      mount.innerHTML = `
        <div class="closed-period-card">
          <span class="sp-badge">AKTİF KAYIT BULUNMUYOR</span>
          <h3>Şu Anda Katılımcı Kaydı Açık Bir Etkinlik Bulunmamaktadır</h3>
          <p>Yeni zirve, teknik gezi ve atölye kayıtları açıldığında bu sayfada listelenecektir.</p>
        </div>
      `;
      return;
    }

    const currentCount = getRegCount(activeReg);
    const quota = Math.max(1, Number(activeReg.quota || 100));
    const pct = Math.min(100, Math.round((currentCount / quota) * 100));
    const isRegOpen = activeReg.status === 'open' && currentCount < quota;

    mount.innerHTML = `
      <div class="app-split-grid">
        <aside class="app-sidebar-col">
          <div class="cream-panel">
            <span class="box-kicker">KAYIT LİSTESİ</span>
            <h3>Etkinlik Seçin</h3>
            <div class="campaign-selector-list">
              ${openOrAllRegs
                .map((reg) => {
                  const cnt = getRegCount(reg);
                  const openFlag = reg.status === 'open' && cnt < Number(reg.quota || 9999);
                  return `
                    <button
                      type="button"
                      class="campaign-pick-card ${reg.id === activeReg.id ? 'is-selected' : ''}"
                      data-pick-reg="${esc(reg.id)}"
                    >
                      <div class="cp-top">
                        <span class="cp-status ${openFlag ? 'st-open' : 'st-closed'}">
                          ${openFlag ? 'KAYIT AÇIK' : reg.status === 'full' || cnt >= reg.quota ? 'KONTENJAN DOLDU' : 'KAYIT KAPANDI'}
                        </span>
                        <span class="cp-quota">${cnt} / ${esc(reg.quota)} Kişi</span>
                      </div>
                      <strong>${esc(reg.title)}</strong>
                      <small>${esc(reg.eventDate)} · ${esc(reg.location)}</small>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="cream-panel">
            <span class="sp-badge">${esc(activeReg.categoryBadge)}</span>
            <h3 style="margin-top:10px;">${esc(activeReg.title)}</h3>
            <p style="font-size:13.5px;color:#333;margin:8px 0 14px;">${esc(activeReg.summary)}</p>

            <div class="quota-meter-box">
              <div class="qm-row">
                <strong>Kontenjan Doluluk Oranı</strong>
                <span>${currentCount} / ${esc(activeReg.quota)} Katılımcı (%${pct})</span>
              </div>
              <div class="qm-bar"><div class="qm-fill" style="width:${pct}%"></div></div>
            </div>

            <ul class="detail-meta-list">
              <li><strong>Etkinlik Tarihi:</strong> ${esc(activeReg.eventDate)}</li>
              <li><strong>Son Başvuru:</strong> ${esc(activeReg.deadline)}</li>
              <li><strong>Mekân / Salon:</strong> ${esc(activeReg.location)}</li>
              <li><strong>Katılım Belgesi:</strong> ${esc(activeReg.certificateInfo)}</li>
              <li><strong>Ulaşım / Düzen:</strong> ${esc(activeReg.transportInfo)}</li>
            </ul>
          </div>
        </aside>

        <div class="cream-panel">
          ${
            isRegOpen
              ? `
              <span class="box-kicker">KATILIMCI KAYIT FORMU</span>
              <h3>${esc(activeReg.title)}</h3>
              <p style="font-size:13.5px;color:#444;margin-bottom:16px;">
                Kayıt tamamlandığında etkinlik girişinde kullanabileceğiniz isme özel <strong>Dijital Giriş Belgesi (.PNG)</strong> oluşturulur.
              </p>
              <form id="inpage-event-reg-form" class="myh-form">
                <div class="form-two-col">
                  <div class="field">
                    <label>Ad Soyad *</label>
                    <input name="name" type="text" placeholder="Adınız Soyadınız" required />
                  </div>
                  <div class="field">
                    <label>Öğrenci Numarası (veya Kurum) *</label>
                    <input name="studentNo" type="text" placeholder="Örn: 202312345" required />
                  </div>
                </div>

                <div class="form-two-col">
                  <div class="field">
                    <label>Telefon (WhatsApp Bilgilendirme) *</label>
                    <input name="phone" type="tel" placeholder="05XX XXX XX XX" required />
                  </div>
                  <div class="field">
                    <label>E-Posta Adresi *</label>
                    <input name="email" type="email" placeholder="ornek@ogr.mku.edu.tr" required />
                  </div>
                </div>

                <div class="form-two-col">
                  <div class="field">
                    <label>Üniversite / Fakülte / Bölüm *</label>
                    <input name="department" type="text" placeholder="Örn: HMKÜ Bilgisayar Müh. / İİBF" required />
                  </div>
                  <div class="field">
                    <label>Sınıf / Düzey *</label>
                    <select name="grade" required>
                      <option value="Hazırlık / 1. Sınıf">Hazırlık / 1. Sınıf</option>
                      <option value="2. Sınıf">2. Sınıf</option>
                      <option value="3. Sınıf">3. Sınıf</option>
                      <option value="4. Sınıf">4. Sınıf</option>
                      <option value="Lisansüstü / Mezun / Misafir">Lisansüstü / Mezun / Misafir</option>
                    </select>
                  </div>
                </div>

                ${
                  activeReg.customQuestionLabel
                    ? `
                    <div class="field">
                      <label>${esc(activeReg.customQuestionLabel)}</label>
                      <textarea name="customAnswer" rows="3" placeholder="Yanıtınızı buraya yazabilirsiniz..."></textarea>
                    </div>
                  `
                    : ''
                }

                <label class="checkbox-line">
                  <input type="checkbox" required />
                  <span>Etkinlik katılım ve yoklama listesi kapsamında bilgilerimin işlenmesini onaylıyorum.</span>
                </label>

                <button type="submit" class="btn-charcoal-full">Etkinlik Kaydımı Tamamla ve Giriş Belgesi Üret</button>
              </form>
              <div id="inpage-event-reg-feedback" class="form-result-box" hidden></div>
            `
              : `
              <div class="closed-period-card">
                <span class="sp-badge">KAYIT DÖNEMİ KAPALI</span>
                <h3>Bu Etkinlik İçin Katılımcı Alımı Tamamlanmıştır</h3>
                <p>Kontenjan dolmuş veya son başvuru tarihi sona ermiştir. Sol menüden diğer açık etkinlikleri inceleyebilirsiniz.</p>
              </div>
            `
          }
        </div>
      </div>
    `;

    mount.querySelectorAll('[data-pick-reg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.location.hash = `#/basvuru/etkinlik/${btn.dataset.pickReg}`;
      });
    });

    const form = document.getElementById('inpage-event-reg-form');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const data = Object.fromEntries(fd.entries());
        const refCode = `MYH-ETK-${Math.floor(100000 + Math.random() * 900000)}`;
        const record = {
          id: refCode,
          createdAt: new Date().toLocaleString('tr-TR'),
          category: 'etkinlik',
          targetId: activeReg.id,
          targetTitle: activeReg.title,
          status: 'Onaylandı (Kayıtlı)',
          name: data.name,
          studentNo: data.studentNo,
          phone: data.phone,
          email: data.email,
          department: data.department,
          grade: data.grade,
          role1: `${activeReg.eventDate} · ${activeReg.location}`,
          role2: '',
          notes: data.customAnswer || ''
        };

        onNewSubmission(record, false);
        await forwardToWebhookIfConfigured(record);

        const fb = document.getElementById('inpage-event-reg-feedback');
        fb.hidden = false;
        fb.innerHTML = `
          <div class="ticket-confirmation">
            <span class="sp-badge">KAYIT ONAYLANDI · REF: ${esc(refCode)}</span>
            <h4 style="margin-top:8px;">${esc(data.name)} — ${esc(activeReg.title)}</h4>
            <p style="font-size:13px;margin:6px 0;">
              Referans Kodunuz: <strong>${esc(refCode)}</strong>. Bu kod ile "Kayıt Sorgula" sekmesinden durumunuzu her zaman görüntüleyebilirsiniz.
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <button type="button" class="btn-card-primary" id="dl-event-pass-btn" style="display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;">
                ${Icons.download}
                <span>Dijital Giriş Kartını İndir (.PNG)</span>
              </button>
            </div>
          </div>
        `;
        document.getElementById('dl-event-pass-btn').addEventListener('click', () => {
          downloadDigitalPassPng(record);
        });
        form.reset();
      });
    }
    return;
  }

  /* ---------------- SEKME 2: KULÜP YÖNETİM & KOORDİNATÖRLÜK BAŞVURUSU ---------------- */
  if (activeTab === 'yonetim') {
    mount.innerHTML = `
      <div class="app-split-grid">
        <aside class="app-sidebar-col">
          <div class="cream-panel">
            <span class="sp-badge">${esc(mgmtRecruitment.isOpen ? mgmtRecruitment.badgeText : 'BAŞVURU DÖNEMİ KAPALI')}</span>
            <h3 style="margin-top:10px;">${esc(mgmtRecruitment.periodTitle)}</h3>
            <p style="font-size:13.5px;color:#333;margin:8px 0 14px;">${esc(mgmtRecruitment.summary)}</p>

            <ul class="detail-meta-list">
              <li><strong>Dönem Durumu:</strong> ${mgmtRecruitment.isOpen ? 'Başvurular Açık' : 'Dönem Dışı (Kapalı)'}</li>
              <li><strong>Son Başvuru Tarihi:</strong> ${esc(mgmtRecruitment.deadline)}</li>
              <li><strong>Değerlendirme Süreci:</strong> ${esc(mgmtRecruitment.interviewInfo)}</li>
            </ul>

            <div style="margin-top:16px;">
              <span class="box-kicker">ADAY KRİTERLERİ</span>
              <ul class="sponsor-benefits" style="margin-top:6px;">
                ${(mgmtRecruitment.requirements || []).map((r) => `<li>${esc(r)}</li>`).join('')}
              </ul>
            </div>

            <div style="margin-top:16px;">
              <span class="box-kicker">AÇIK GÖREV VE KOORDİNATÖRLÜKLER</span>
              <div class="sp-partners-chips" style="margin-top:6px;">
                ${(mgmtRecruitment.openRoles || []).map((r) => `<span>${esc(r)}</span>`).join('')}
              </div>
            </div>
          </div>
        </aside>

        <div class="cream-panel">
          ${
            mgmtRecruitment.isOpen
              ? `
              <span class="box-kicker">YÖNETİM KURULU &amp; KOORDİNATÖRLÜK ADAY FORMU</span>
              <h3>Kulüp Yönetim ve Aktif Ekip Başvurusu</h3>
              <p style="font-size:13.5px;color:#444;margin-bottom:16px;">
                Görev dağılımı ve mülakat planlaması için tercih ettiğiniz koordinatörlükleri ve katkı vizyonunuzu paylaşın.
              </p>
              <form id="inpage-mgmt-form" class="myh-form">
                <div class="form-two-col">
                  <div class="field">
                    <label>Ad Soyad *</label>
                    <input name="name" type="text" placeholder="Adınız Soyadınız" required />
                  </div>
                  <div class="field">
                    <label>HMKÜ Öğrenci Numarası *</label>
                    <input name="studentNo" type="text" placeholder="Örn: 202210405" required />
                  </div>
                </div>

                <div class="form-two-col">
                  <div class="field">
                    <label>Telefon (WhatsApp) *</label>
                    <input name="phone" type="tel" placeholder="05XX XXX XX XX" required />
                  </div>
                  <div class="field">
                    <label>E-Posta Adresi *</label>
                    <input name="email" type="email" placeholder="ornek@ogr.mku.edu.tr" required />
                  </div>
                </div>

                <div class="form-two-col">
                  <div class="field">
                    <label>Fakülte / Bölüm *</label>
                    <input name="department" type="text" placeholder="Örn: Mühendislik Fak. / İİBF" required />
                  </div>
                  <div class="field">
                    <label>Sınıf &amp; Haftalık Ayırabileceğiniz Süre *</label>
                    <select name="availability" required>
                      <option value="1-2. Sınıf · Haftada 5+ Saat">1-2. Sınıf · Haftada 5+ Saat</option>
                      <option value="1-2. Sınıf · Haftada 8+ Saat">1-2. Sınıf · Haftada 8+ Saat</option>
                      <option value="3-4. Sınıf · Haftada 5+ Saat">3-4. Sınıf · Haftada 5+ Saat</option>
                      <option value="3-4. Sınıf · Haftada 8+ Saat">3-4. Sınıf · Haftada 8+ Saat</option>
                      <option value="Lisansüstü · Esnek Zamanlı">Lisansüstü · Esnek Zamanlı</option>
                    </select>
                  </div>
                </div>

                <div class="form-two-col">
                  <div class="field">
                    <label>1. Tercih Görev / Koordinatörlük *</label>
                    <select name="role1" required>
                      ${(mgmtRecruitment.openRoles || [])
                        .map((r) => `<option value="${esc(r)}">${esc(r)}</option>`)
                        .join('')}
                    </select>
                  </div>
                  <div class="field">
                    <label>2. Tercih Görev / Ekip</label>
                    <select name="role2">
                      <option value="Tek Tercihim Var">Tek Tercihim Var</option>
                      ${(mgmtRecruitment.openRoles || [])
                        .map((r) => `<option value="${esc(r)}">${esc(r)}</option>`)
                        .join('')}
                    </select>
                  </div>
                </div>

                <div class="field">
                  <label>Geçmiş Topluluk, Proje, Organizasyon veya Teknik Deneyimleriniz *</label>
                  <textarea name="experience" rows="3" placeholder="Daha önce yer aldığınız öğrenci kulüpleri, TEKNOFEST/TÜBİTAK takımları, tasarım/yazılım/iletişim becerileriniz..." required></textarea>
                </div>

                <div class="field">
                  <label>Motivasyonunuz &amp; HMKÜ MYH’de Hayata Geçirmek İstediğiniz Projeler *</label>
                  <textarea name="motivation" rows="3" placeholder="Seçtiğiniz koordinatörlükte bu dönem hangi etkinlikleri veya yenilikleri yapmak istersiniz?" required></textarea>
                </div>

                <div class="form-two-col">
                  <div class="field">
                    <label>LinkedIn / GitHub / Portfolyo Linki</label>
                    <input name="links" type="text" placeholder="https://linkedin.com/in/..." />
                  </div>
                  <div class="field">
                    <label>Mülakat Tercihi *</label>
                    <select name="interviewMode">
                      <option value="Kampüste Yüz Yüze">Kampüste Yüz Yüze Görüşme</option>
                      <option value="Çevrim İçi (Online)">Çevrim İçi (Google Meet / Zoom)</option>
                      <option value="Her İkisi de Uygun">Her İkisi de Uygun</option>
                    </select>
                  </div>
                </div>

                <button type="submit" class="btn-charcoal-full">Yönetim Aday Başvurumu Kaydet</button>
              </form>
              <div id="inpage-mgmt-feedback" class="form-result-box" hidden></div>
            `
              : `
              <div class="closed-period-card">
                <span class="sp-badge">DÖNEM DIŞI</span>
                <h3>Kulüp Yönetim &amp; Koordinatörlük Başvuruları Şu Anda Kapalıdır</h3>
                <p>Yeni dönem yönetim ve komite koordinatörlüğü alımları açıldığında ana sayfadaki duyuru bandından ve <strong>@mkumyh</strong> hesabımızdan ilan edilecektir.</p>
              </div>
            `
          }
        </div>
      </div>
    `;

    const form = document.getElementById('inpage-mgmt-form');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const data = Object.fromEntries(fd.entries());
        const refCode = `MYH-YNT-${Math.floor(100000 + Math.random() * 900000)}`;
        const record = {
          id: refCode,
          createdAt: new Date().toLocaleString('tr-TR'),
          category: 'yonetim',
          targetId: mgmtRecruitment.id,
          targetTitle: mgmtRecruitment.periodTitle,
          status: 'Değerlendirmede (Mülakat Bekliyor)',
          name: data.name,
          studentNo: data.studentNo,
          phone: data.phone,
          email: data.email,
          department: data.department,
          grade: data.availability,
          role1: data.role1,
          role2: data.role2,
          notes: `Deneyim: ${data.experience} | Motivasyon: ${data.motivation} | Mülakat: ${data.interviewMode} | Link: ${data.links || '-'}`
        };

        onNewSubmission(record, false);
        await forwardToWebhookIfConfigured(record);

        const fb = document.getElementById('inpage-mgmt-feedback');
        fb.hidden = false;
        fb.innerHTML = `
          <div class="ticket-confirmation">
            <span class="sp-badge">ADAY KAYDI ALINDI · KOD: ${esc(refCode)}</span>
            <h4 style="margin-top:8px;">${esc(data.name)} — ${esc(data.role1)}</h4>
            <p style="font-size:13px;margin:6px 0;">
              Aday başvurunuz değerlendirme havuzuna eklendi. Referans kodunuzla (<strong>${esc(refCode)}</strong>) mülakat durumunuzu sorgulayabilirsiniz.
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <button type="button" class="btn-card-primary" id="dl-mgmt-pass-btn" style="display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;">
                ${Icons.download}
                <span>Aday Başvuru Belgesini İndir (.PNG)</span>
              </button>
            </div>
          </div>
        `;
        document.getElementById('dl-mgmt-pass-btn').addEventListener('click', () => {
          downloadDigitalPassPng(record);
        });
        form.reset();
      });
    }
    return;
  }

  /* ---------------- SEKME 3: PROJE & YARIŞMA TAKIMLARI BAŞVURUSU ---------------- */
  if (activeTab === 'proje') {
    if (!projectTeams.length) {
      mount.innerHTML = `<div class="closed-period-card"><h3>Aktif Proje Takımı İlanı Bulunmuyor</h3></div>`;
      return;
    }

    mount.innerHTML = `
      <div class="app-split-grid">
        <aside class="app-sidebar-col">
          <div class="cream-panel">
            <span class="box-kicker">AÇIK PROJE &amp; YARIŞMA TAKIMLARI</span>
            <h3>Takım Seçin</h3>
            <div class="campaign-selector-list">
              ${projectTeams
                .map(
                  (p) => `
                  <button
                    type="button"
                    class="campaign-pick-card ${p.id === activeProj.id ? 'is-selected' : ''}"
                    data-pick-proj="${esc(p.id)}"
                  >
                    <div class="cp-top">
                      <span class="cp-status ${p.status === 'open' ? 'st-open' : 'st-closed'}">${esc(p.code)} · ${esc(p.program)}</span>
                      <span>${p.status === 'open' ? 'ALIM AÇIK' : 'KAPALI'}</span>
                    </div>
                    <strong>${esc(p.title)}</strong>
                    <small>${esc(p.leadUnit)}</small>
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="cream-panel">
            <span class="sp-badge">${esc(activeProj.code)} · ${esc(activeProj.program)}</span>
            <h3 style="margin-top:10px;">${esc(activeProj.title)}</h3>
            <p style="font-size:13.5px;color:#333;margin:8px 0 14px;">${esc(activeProj.summary)}</p>
            <ul class="detail-meta-list">
              <li><strong>Yürütücü Komite:</strong> ${esc(activeProj.leadUnit)}</li>
              <li><strong>Mevcut Aşama:</strong> ${esc(activeProj.stage)}</li>
              <li><strong>Çalışma Temposu:</strong> ${esc(activeProj.commitment)}</li>
            </ul>
            <div style="margin-top:14px;">
              <span class="box-kicker">ARANAN TEKNİK &amp; OPERASYONEL ROLLER</span>
              <div class="sp-partners-chips" style="margin-top:6px;">
                ${(activeProj.neededRoles || []).map((r) => `<span>${esc(r)}</span>`).join('')}
              </div>
            </div>
          </div>
        </aside>

        <div class="cream-panel">
          <span class="box-kicker">PROJE TAKIMI ADAY FORMU</span>
          <h3>${esc(activeProj.title)} — Takıma Başvur</h3>
          <form id="inpage-proj-form" class="myh-form" style="margin-top:14px;">
            <div class="form-two-col">
              <div class="field">
                <label>Ad Soyad *</label>
                <input name="name" type="text" required placeholder="Adınız Soyadınız" />
              </div>
              <div class="field">
                <label>Öğrenci Numarası *</label>
                <input name="studentNo" type="text" required placeholder="Öğrenci No" />
              </div>
            </div>
            <div class="form-two-col">
              <div class="field">
                <label>Telefon (WhatsApp) *</label>
                <input name="phone" type="tel" required placeholder="05XX XXX XX XX" />
              </div>
              <div class="field">
                <label>E-Posta *</label>
                <input name="email" type="email" required placeholder="ornek@ogr.mku.edu.tr" />
              </div>
            </div>
            <div class="form-two-col">
              <div class="field">
                <label>Fakülte / Bölüm / Sınıf *</label>
                <input name="department" type="text" required placeholder="Örn: Elektrik-Elektronik Müh. 3. Sınıf" />
              </div>
              <div class="field">
                <label>Üstlenmek İstediğiniz Rol *</label>
                <select name="role1">
                  ${(activeProj.neededRoles || []).map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="field">
              <label>Kullandığınız Araçlar, Yazılım Dilleri veya Proje Deneyiminiz *</label>
              <textarea name="notes" rows="3" required placeholder="Örn: Python, STM32, SolidWorks, akademik rapor yazımı, bütçe planlama vb."></textarea>
            </div>
            <button type="submit" class="btn-charcoal-full">Proje Takımı Başvurumu Gönder</button>
          </form>
          <div id="inpage-proj-feedback" class="form-result-box" hidden></div>
        </div>
      </div>
    `;

    mount.querySelectorAll('[data-pick-proj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.location.hash = `#/basvuru/proje/${btn.dataset.pickProj}`;
      });
    });

    document.getElementById('inpage-proj-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const data = Object.fromEntries(fd.entries());
      const refCode = `MYH-PRJ-${Math.floor(100000 + Math.random() * 900000)}`;
      const record = {
        id: refCode,
        createdAt: new Date().toLocaleString('tr-TR'),
        category: 'proje',
        targetId: activeProj.id,
        targetTitle: `${activeProj.code} · ${activeProj.title}`,
        status: 'Takım Kaptanı İncelemesinde',
        name: data.name,
        studentNo: data.studentNo,
        phone: data.phone,
        email: data.email,
        department: data.department,
        grade: activeProj.program,
        role1: data.role1,
        role2: '',
        notes: data.notes
      };
      onNewSubmission(record, false);
      await forwardToWebhookIfConfigured(record);

      const fb = document.getElementById('inpage-proj-feedback');
      fb.hidden = false;
      fb.innerHTML = `
        <strong>Proje takımı başvurunuz alındı (${esc(refCode)})!</strong>
        <div style="margin-top:8px;">
          <button type="button" class="btn-card-primary" id="dl-proj-pass-btn" style="display:inline-flex;align-items:center;gap:6px;">
            ${Icons.download}<span>Başvuru Belgesini İndir (.PNG)</span>
          </button>
        </div>
      `;
      document.getElementById('dl-proj-pass-btn').addEventListener('click', () => downloadDigitalPassPng(record));
      e.target.reset();
    });
    return;
  }

  /* ---------------- SEKME 4: GENEL ÜYELİK & CV HAVUZU ---------------- */
  if (activeTab === 'uyelik') {
    mount.innerHTML = `
      <div class="app-split-grid">
        <aside class="app-sidebar-col">
          <div class="cream-panel">
            <span class="sp-badge">YIL BOYU AÇIK</span>
            <h3 style="margin-top:10px;">HMKÜ MYH Genel Topluluk Üyeliği &amp; Yetenek Havuzu</h3>
            <p style="font-size:13.5px;color:#333;margin:8px 0 14px;">
              Genel üyelerimiz tüm zirve, teknik gezi, Savunma Gelişim çalışma grupları ve TEKNOFEST/TÜBİTAK takım eşleştirmelerinden öncelikli haberdar olur.
            </p>
            <ul class="sponsor-benefits">
              <li>Tüm fakülte, yüksekokul ve MYO öğrencilerine ücretsiz üyelik</li>
              <li>WhatsApp duyuru ve komite çalışma gruplarına katılım</li>
              <li>Staj ve aday mühendislik için kulüp CV havuzunda yer alma</li>
            </ul>
          </div>
        </aside>

        <div class="cream-panel">
          <span class="box-kicker">GENEL ÜYE KAYIT FORMU</span>
          <h3>Topluluğa Katıl</h3>
          <form id="inpage-general-member-form" class="myh-form" style="margin-top:14px;">
            <div class="form-two-col">
              <div class="field">
                <label>Ad Soyad *</label>
                <input name="name" type="text" required placeholder="Adınız Soyadınız" />
              </div>
              <div class="field">
                <label>Öğrenci Numarası *</label>
                <input name="studentNo" type="text" required placeholder="Öğrenci No" />
              </div>
            </div>
            <div class="form-two-col">
              <div class="field">
                <label>Telefon (WhatsApp) *</label>
                <input name="phone" type="tel" required placeholder="05XX XXX XX XX" />
              </div>
              <div class="field">
                <label>E-Posta *</label>
                <input name="email" type="email" required placeholder="ornek@ogr.mku.edu.tr" />
              </div>
            </div>
            <div class="form-two-col">
              <div class="field">
                <label>Fakülte / Bölüm *</label>
                <input name="department" type="text" required placeholder="Bölümünüz" />
              </div>
              <div class="field">
                <label>İlgi Duyduğunuz Komite *</label>
                <select name="committee">
                  <option value="KOM-01 · Yapay Zekâ & Yazılım">KOM-01 · Yapay Zekâ &amp; Yazılım</option>
                  <option value="KOM-02 · Savunma Teknolojileri & TEKNOFEST">KOM-02 · Savunma Teknolojileri &amp; TEKNOFEST</option>
                  <option value="KOM-03 · Ar-Ge & TÜBİTAK">KOM-03 · Ar-Ge &amp; TÜBİTAK</option>
                  <option value="KOM-04 · Zirve & Etkinlik">KOM-04 · Zirve &amp; Etkinlik</option>
                  <option value="KOM-05 · Kurumsal İletişim & Sponsorluk">KOM-05 · Kurumsal İletişim &amp; Sponsorluk</option>
                  <option value="KOM-06 · Medya & Tasarım">KOM-06 · Medya &amp; Tasarım</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>Notunuz / Katılmak İstediğiniz Proje Alanı</label>
              <textarea name="notes" rows="3" placeholder="İsteğe bağlı notunuz..."></textarea>
            </div>
            <button type="submit" class="btn-charcoal-full">Üyelik Kaydımı Tamamla</button>
          </form>
          <div id="inpage-general-feedback" class="form-result-box" hidden></div>
        </div>
      </div>
    `;

    document.getElementById('inpage-general-member-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const data = Object.fromEntries(fd.entries());
      const refCode = `MYH-UYE-${Math.floor(100000 + Math.random() * 900000)}`;
      const record = {
        id: refCode,
        createdAt: new Date().toLocaleString('tr-TR'),
        category: 'uyelik',
        targetId: 'genel-uyelik',
        targetTitle: 'HMKÜ MYH Genel Topluluk Üyeliği',
        status: 'Aktif Üye Adayı',
        name: data.name,
        studentNo: data.studentNo,
        phone: data.phone,
        email: data.email,
        department: data.department,
        grade: '-',
        role1: data.committee,
        role2: '',
        notes: data.notes || ''
      };
      onNewSubmission(record, false);
      await forwardToWebhookIfConfigured(record);

      const fb = document.getElementById('inpage-general-feedback');
      fb.hidden = false;
      fb.innerHTML = `
        <strong>Üyelik kaydınız oluşturuldu (${esc(refCode)})!</strong>
        <div style="margin-top:8px;">
          <button type="button" class="btn-card-primary" id="dl-mem-pass-btn" style="display:inline-flex;align-items:center;gap:6px;">
            ${Icons.download}<span>Üye Kayıt Kartını İndir (.PNG)</span>
          </button>
        </div>
      `;
      document.getElementById('dl-mem-pass-btn').addEventListener('click', () => downloadDigitalPassPng(record));
      e.target.reset();
    });
    return;
  }

  /* ---------------- SEKME 5: BAŞVURU DURUMU SORGULA & GİRİŞ BELGESİ İNDİR ---------------- */
  mount.innerHTML = `
    <div class="cream-panel" style="max-width:760px;margin:0 auto;">
      <span class="box-kicker">KAYIT VE BELGE DOĞRULAMA SİSTEMİ</span>
      <h3>Başvuru Durumu Sorgula &amp; Dijital Giriş Belgesi İndir</h3>
      <p style="font-size:13.5px;color:#333;margin:6px 0 16px;">
        Başvuru sırasında verilen <strong>Referans Kodunuzu</strong> (örn: <code>MYH-ETK-123456</code>, <code>MYH-YNT-...</code>) veya <strong>Öğrenci Numaranızı</strong> girerek güncel değerlendirme/onay durumunuzu görüntüleyebilir ve PNG giriş belgenizi tekrar indirebilirsiniz.
      </p>
      <form id="lookup-status-form" style="display:flex;gap:10px;flex-wrap:wrap;">
        <input
          type="text"
          id="lookup-query-input"
          placeholder="Referans Kodu (MYH-...) veya Öğrenci No girin"
          required
          style="flex:1 1 200px;min-width:0;width:100%;padding:11px 14px;border:2px solid #9d3731;font-size:14.5px;"
        />
        <button type="submit" class="btn-charcoal-lg">Kaydı Sorgula</button>
      </form>
      <div id="lookup-results-area" style="margin-top:18px;"></div>
    </div>
  `;

  document.getElementById('lookup-status-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('lookup-query-input').value.trim().toLowerCase();
    const out = document.getElementById('lookup-results-area');
    if (!q) return;

    const matches = submissions.filter(
      (s) =>
        (s.id && s.id.toLowerCase() === q) ||
        (s.studentNo && s.studentNo !== '-' && s.studentNo.toLowerCase() === q) ||
        (s.email && s.email.toLowerCase() === q)
    );

    if (matches.length === 0) {
      out.innerHTML = `<div class="form-result-box">Girilen referans kodu veya öğrenci numarasıyla eşleşen bir kayıt bulunamadı.</div>`;
      return;
    }

    out.innerHTML = matches
      .map(
        (m, i) => `
        <div class="form-result-box" style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <span class="sp-badge">${esc(m.id)} · ${esc(m.status)}</span>
            <small>${esc(m.createdAt)}</small>
          </div>
          <h4 style="margin-top:8px;">${esc(m.name)} — ${esc(m.targetTitle)}</h4>
          <p style="font-size:13px;color:#333;margin:4px 0 10px;">Bölüm: ${esc(m.department)} · Tercih/Detay: ${esc(m.role1 || '-')}</p>
          <button type="button" class="btn-card-primary" data-dl-lookup="${i}" style="display:inline-flex;align-items:center;gap:6px;width:auto;">
            ${Icons.download}
            <span>Dijital Belgeyi İndir (.PNG)</span>
          </button>
        </div>
      `
      )
      .join('');

    out.querySelectorAll('[data-dl-lookup]').forEach((btn) => {
      btn.addEventListener('click', () => {
        downloadDigitalPassPng(matches[Number(btn.dataset.dlLookup)]);
      });
    });
  });
}
