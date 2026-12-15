import { EVENT_CATEGORIES, ZIRVE_26_SPEAKERS } from '../data/eventsData.js';
import { CAMPUS_VENUES, BRAND_PRESS_KIT } from '../data/projectsData.js';
import { Store, compressImageFile, downloadCsv, downloadTextFile } from '../utils/storage.js';
import { Icons } from '../utils/icons.js';

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const panelState = {
  unlocked: false,
  activeTab: 'events', // 'events' | 'recruitment' | 'projects' | 'submissions' | 'team'
  editingEventId: null,
  draftPhotos: [],
  subFilterCat: 'all',
  flashMsg: ''
};

export function renderAdminPanel({
  container,
  events,
  mgmtRecruitment,
  eventRegistrations,
  announcements,
  projectTeams,
  submissions,
  teamSlots,
  onSaveEvents,
  onResetEvents,
  onSaveMgmtRecruitment,
  onSaveEventRegistrations,
  onSaveAnnouncements,
  onSaveProjects,
  onResetProjects,
  onSaveSubmissions,
  onSaveTeam,
  onResetTeam,
  onFullRestore,
  onClosePanel
}) {
  const settings = Store.loadAdminSettings();

  if (settings.adminPin && settings.adminPin.trim() && !panelState.unlocked) {
    container.innerHTML = `
      <div class="subpage-topbar">
        <div class="myh-container subpage-topbar-inner">
          <button type="button" class="btn-cream-outline btn-sm" id="pin-back-btn">${Icons.arrowLeft}<span>Ana Sayfaya Dön</span></button>
          <strong>HMKÜ MYH KULÜP YÖNETİM PANELİ</strong>
          <span></span>
        </div>
      </div>
      <div class="myh-container" style="padding:56px 32px;max-width:520px;">
        <div class="cream-panel">
          <span class="box-kicker">YÖNETİCİ DOĞRULAMASI</span>
          <h3>Yönetim Paneli PIN Girişi</h3>
          <p style="font-size:13.5px;color:#444;margin:8px 0 16px;">Belirlediğiniz yönetici PIN kodunu girerek panele erişebilirsiniz.</p>
          <form id="admin-pin-form" class="myh-form">
            <div class="field">
              <label>Yönetici PIN / Şifre</label>
              <input type="password" id="admin-pin-input" placeholder="PIN Kodunuz" required />
            </div>
            <button type="submit" class="btn-charcoal-full">Panele Giriş Yap</button>
            <p id="admin-pin-err" style="color:#9d3731;font-weight:700;font-size:13px;" hidden>Hatalı PIN kodu girdiniz.</p>
          </form>
        </div>
      </div>
    `;
    document.getElementById('pin-back-btn').addEventListener('click', onClosePanel);
    document.getElementById('admin-pin-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('admin-pin-input').value.trim();
      if (val === settings.adminPin.trim()) {
        panelState.unlocked = true;
        renderAdminPanel(arguments[0]);
      } else {
        document.getElementById('admin-pin-err').hidden = false;
      }
    });
    return;
  }

  const rerender = () =>
    renderAdminPanel({
      container,
      events: Store.loadEvents(),
      mgmtRecruitment: Store.loadMgmtRecruitment(),
      eventRegistrations: Store.loadEventRegistrations(),
      announcements: Store.loadAnnouncements(),
      projectTeams: Store.loadProjects(),
      submissions: Store.loadSubmissions(),
      teamSlots: Store.loadTeam(),
      onSaveEvents,
      onResetEvents,
      onSaveMgmtRecruitment,
      onSaveEventRegistrations,
      onSaveAnnouncements,
      onSaveProjects,
      onResetProjects,
      onSaveSubmissions,
      onSaveTeam,
      onResetTeam,
      onFullRestore,
      onClosePanel
    });

  const showFlash = (msg) => {
    panelState.flashMsg = msg;
    rerender();
    setTimeout(() => {
      panelState.flashMsg = '';
      const el = document.getElementById('admin-flash-toast');
      if (el) el.hidden = true;
    }, 3200);
  };

  container.innerHTML = `
    <div class="subpage-topbar">
      <div class="myh-container subpage-topbar-inner">
        <button type="button" class="btn-cream-outline btn-sm" id="panel-back-home-btn">
          ${Icons.arrowLeft}
          <span>Siteye Dön &amp; Önizle</span>
        </button>
        <div class="subpage-breadcrumb">
          <span>HMKÜ MYH</span>
          <span>//</span>
          <strong>KULÜP YÖNETİM VE İÇERİK KONTROL PANELİ</strong>
        </div>
        <a href="#/basvuru/etkinlik" class="btn-cream-solid btn-sm">
          <span>Başvuru Merkezini Gör</span>
          ${Icons.arrowRight}
        </a>
      </div>
    </div>

    <div class="myh-container app-page-body">
      <div class="app-page-header">
        <span class="section-eyebrow">YÖNETİCİ KONTROL MERKEZİ · ETKİNLİK, DUYURU, PROJE VE BAŞVURU SİSTEMİ</span>
        <h1 class="section-heading">HMKÜ MYH Kulüp Yönetim Paneli</h1>
        <p class="section-lead">
          Çoklu fotoğrafla <strong>yeni etkinlik albümleri yayınlayabilir</strong>, dönemlik <strong>yönetim ve etkinlik katılımcı kayıtlarını açıp kapatabilir</strong>, <strong>proje takımı ilanlarını</strong> yönetebilir ve tüm başvuruları <strong>Excel (.CSV)</strong> veya tam sistem yedeği (<strong>.JSON</strong>) olarak dışa aktarabilirsiniz.
        </p>
      </div>

      ${
        panelState.flashMsg
          ? `<div class="admin-flash-banner" id="admin-flash-toast">${Icons.check} <span>${esc(panelState.flashMsg)}</span></div>`
          : ''
      }

      <!-- 5 Sekmeli Yönetim Menüsü -->
      <div class="admin-nav-tabs admin-five-tabs" role="tablist">
        <button type="button" class="app-main-tab ${panelState.activeTab === 'events' ? 'is-active' : ''}" data-adm-tab="events">
          <div class="tab-icon-line">${Icons.camera}<span>Etkinlik &amp; Galeri</span></div>
          <small>${events.length} Faaliyet Yayında</small>
        </button>
        <button type="button" class="app-main-tab ${panelState.activeTab === 'recruitment' ? 'is-active' : ''}" data-adm-tab="recruitment">
          <div class="tab-icon-line">${Icons.megaphone}<span>Duyuru &amp; Kayıtlar</span></div>
          <small>Yönetim: ${mgmtRecruitment.isOpen ? 'AÇIK' : 'KAPALI'}</small>
        </button>
        <button type="button" class="app-main-tab ${panelState.activeTab === 'projects' ? 'is-active' : ''}" data-adm-tab="projects">
          <div class="tab-icon-line">${Icons.cpu}<span>Proje Takımları</span></div>
          <small>${projectTeams.length} Takım İlanı</small>
        </button>
        <button type="button" class="app-main-tab ${panelState.activeTab === 'submissions' ? 'is-active' : ''}" data-adm-tab="submissions">
          <div class="tab-icon-line">${Icons.inbox}<span>Başvurular &amp; Yedek</span></div>
          <small>${submissions.length} Kayıtlı Başvuru</small>
        </button>
        <button type="button" class="app-main-tab ${panelState.activeTab === 'team' ? 'is-active' : ''}" data-adm-tab="team">
          <div class="tab-icon-line">${Icons.users}<span>Yönetim Kadrosu</span></div>
          <small>${teamSlots.filter((t) => t.name && t.name.trim()).length} / ${teamSlots.length} Dolu</small>
        </button>
      </div>

      <div id="admin-tab-mount"></div>
    </div>
  `;

  document.getElementById('panel-back-home-btn').addEventListener('click', onClosePanel);

  container.querySelectorAll('[data-adm-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      panelState.activeTab = btn.dataset.admTab;
      rerender();
    });
  });

  const mount = document.getElementById('admin-tab-mount');

  /* ========================================================================
     SEKME 1: ETKİNLİK EKLE & GALERİ YÖNETİMİ
     ======================================================================== */
  if (panelState.activeTab === 'events') {
    const editingEv = panelState.editingEventId
      ? events.find((e) => e.id === panelState.editingEventId)
      : null;

    if (editingEv && panelState.draftPhotos.length === 0 && editingEv.photos?.length) {
      panelState.draftPhotos = [...editingEv.photos];
    }

    const catOptions = EVENT_CATEGORIES.filter((c) => c.id !== 'all')
      .map(
        (c) =>
          `<option value="${esc(c.id)}" ${editingEv?.category === c.id ? 'selected' : ''}>${esc(c.labelTr)}</option>`
      )
      .join('');

    mount.innerHTML = `
      <div class="admin-two-col">
        <div class="cream-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <div>
              <span class="box-kicker">${editingEv ? 'MEVCUT FAALİYETİ DÜZENLE' : 'YENİ ETKİNLİK & FOTOĞRAF ALBÜMÜ EKLE'}</span>
              <h3>${editingEv ? esc(editingEv.titleTr) : 'Yeni Etkinlik Oluştur'}</h3>
            </div>
            ${
              editingEv
                ? `<button type="button" class="btn-outline-dark btn-sm" id="cancel-edit-ev-btn">Yeni Ekleme Modu</button>`
                : ''
            }
          </div>

          <form id="admin-event-form" class="myh-form">
            <div class="field">
              <label>Etkinlik Başlığı *</label>
              <input name="titleTr" type="text" required value="${esc(editingEv?.titleTr || '')}" placeholder="Örn: Savunma Teknolojileri Zirvesi ’27" />
            </div>

            <div class="form-two-col">
              <div class="field">
                <label>Kategori *</label>
                <select name="category">${catOptions}</select>
              </div>
              <div class="field">
                <label>Tarih / Saat *</label>
                <input name="dateTr" type="text" required value="${esc(editingEv?.dateTr || '')}" placeholder="Örn: 18 Mart 2027" />
              </div>
            </div>

            <div class="form-two-col">
              <div class="field">
                <label>Mekân / Konum *</label>
                <input name="locationTr" type="text" required value="${esc(editingEv?.locationTr || '')}" placeholder="Örn: HMKÜ Atatürk Konferans Salonu" />
              </div>
              <div class="field">
                <label>Belge Kodu &amp; Üst Etiket</label>
                <input name="badgeTr" type="text" value="${esc(editingEv?.badgeTr || '')}" placeholder="Örn: KONFERANS · 12 KARE" />
              </div>
            </div>

            <div class="form-two-col">
              <div class="field">
                <label>Etkinlik Kapsamı / Metrik</label>
                <input name="metrics" type="text" value="${esc(editingEv?.metrics || '')}" placeholder="Örn: 4 Konuşmacı · 300+ Katılımcı" />
              </div>
              <div class="field">
                <label>Paydaşlar / Konuşmacılar (Virgülle Ayırın)</label>
                <input name="partners" type="text" value="${esc(editingEv ? editingEv.partners.join(', ') : 'HMKÜ MYH (@mkumyh)')}" placeholder="HMKÜ MYH, ASELSAN, İSTE..." />
              </div>
            </div>

            <div class="field">
              <label>Kısa Kart Özeti *</label>
              <textarea name="summaryTr" rows="2" required placeholder="Etkinliğin 1-2 cümlelik özeti...">${esc(editingEv?.summaryTr || '')}</textarea>
            </div>

            <div class="field">
              <label>Detaylı Etkinlik Açıklaması / Hikâyesi *</label>
              <textarea name="fullDescriptionTr" rows="4" required placeholder="Etkinlik kapsamı, konuşulan başlıklar ve çıktılar...">${esc(editingEv?.fullDescriptionTr || '')}</textarea>
            </div>

            <div class="field">
              <label>Instagram Gönderi Bağlantısı</label>
              <input name="instagramUrl" type="text" value="${esc(editingEv?.instagramUrl || 'https://www.instagram.com/mkumyh/')}" />
            </div>

            <div class="photo-uploader-box">
              <div class="pu-header">
                <strong>Sağa Kaydırmalı Etkinlik Fotoğrafları (${panelState.draftPhotos.length} Kare Seçili)</strong>
                <span>Bilgisayarınızdan çoklu fotoğraf seçebilir veya yerel görsel yolu ekleyebilirsiniz.</span>
              </div>

              <div class="pu-controls">
                <label class="btn-crimson-solid" style="cursor:pointer;display:inline-flex;align-items:center;gap:8px;width:fit-content;">
                  ${Icons.camera}
                  <span>Bilgisayardan Çoklu Fotoğraf Seç</span>
                  <input type="file" id="ev-multi-photo-input" accept="image/*" multiple hidden />
                </label>
                <div class="pu-url-row">
                  <input type="text" id="ev-photo-url-input" placeholder="veya görsel yolu/URL (/images/events/...)" />
                  <button type="button" class="btn-outline-dark" id="ev-add-url-btn">Ekle</button>
                </div>
              </div>

              <div class="pu-thumbs-grid" id="pu-thumbs-grid">
                ${
                  panelState.draftPhotos.length === 0
                    ? `<p style="font-size:12.5px;color:#666;grid-column:1/-1;">Henüz fotoğraf seçilmedi.</p>`
                    : panelState.draftPhotos
                        .map(
                          (src, i) => `
                          <div class="pu-thumb-item">
                            <img src="${esc(src)}" alt="Fotoğraf ${i + 1}" />
                            <span class="pu-idx">${String(i + 1).padStart(2, '0')}</span>
                            <button type="button" class="pu-del" data-del-draft-photo="${i}" title="Kaldır">✕</button>
                          </div>
                        `
                        )
                        .join('')
                }
              </div>
            </div>

            <button type="submit" class="btn-charcoal-full">
              ${editingEv ? 'Etkinlik Değişikliklerini Kaydet' : 'Etkinliği Yayınla (Sağa Kaydırmalı Galeriye Ekle)'}
            </button>
          </form>
        </div>

        <div class="cream-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
            <div>
              <span class="box-kicker">YAYINDAKİ FAALİYET ARŞİVİ (${events.length})</span>
              <h3>Mevcut Etkinlikleri Yönet</h3>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-crimson-solid btn-sm" id="export-events-js-btn">eventsData.js İndir</button>
              <button type="button" class="btn-outline-dark btn-sm" id="reset-default-events-btn">Sıfırla</button>
            </div>
          </div>

          <div class="admin-events-list">
            ${events
              .map(
                (ev, idx) => `
                <div class="adm-ev-item">
                  <img
                    src="${esc(ev.photos?.[0] || ev.fallbackCover || './images/brand/mkumyh-club-emblem.svg')}"
                    onerror="this.onerror=null;this.src='./images/brand/mkumyh-club-emblem.svg';"
                    alt=""
                  />
                  <div class="adm-ev-info">
                    <strong>${esc(ev.docCode ? `${ev.docCode} · ` : '')}${esc(ev.titleTr)}</strong>
                    <span>${esc(ev.dateTr)} · ${ev.photos?.length || 0} Fotoğraf</span>
                  </div>
                  <div class="adm-ev-btns">
                    ${idx > 0 ? `<button type="button" class="btn-outline-dark btn-sm" data-moveup-ev="${esc(ev.id)}" title="İlk Sıraya Taşı">↑</button>` : ''}
                    <button type="button" class="btn-outline-dark btn-sm" data-edit-ev="${esc(ev.id)}">Düzenle</button>
                    <button type="button" class="btn-outline-dark btn-sm" data-delete-ev="${esc(ev.id)}" style="color:#9d3731;border-color:#9d3731;">Sil</button>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    const cancelBtn = document.getElementById('cancel-edit-ev-btn');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        panelState.editingEventId = null;
        panelState.draftPhotos = [];
        rerender();
      });
    }

    document.getElementById('ev-multi-photo-input').addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      for (const f of files) {
        try {
          const dataUrl = await compressImageFile(f, 1280, 0.82);
          panelState.draftPhotos.push(dataUrl);
        } catch (err) {
          console.error(err);
        }
      }
      rerender();
    });

    document.getElementById('ev-add-url-btn').addEventListener('click', () => {
      const inp = document.getElementById('ev-photo-url-input');
      const val = inp.value.trim();
      if (!val) return;
      panelState.draftPhotos.push(val);
      inp.value = '';
      rerender();
    });

    mount.querySelectorAll('[data-del-draft-photo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        panelState.draftPhotos.splice(Number(btn.dataset.delDraftPhoto), 1);
        rerender();
      });
    });

    document.getElementById('admin-event-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const d = Object.fromEntries(fd.entries());
      const photos =
        panelState.draftPhotos.length > 0
          ? [...panelState.draftPhotos]
          : ['./images/brand/mkumyh-club-emblem.svg'];

      const newObj = {
        id: editingEv ? editingEv.id : `etkinlik-${Date.now()}`,
        docCode: editingEv?.docCode || `FAAL-27/${String(events.length + 1).padStart(2, '0')}`,
        category: d.category,
        featured: true,
        badgeTr: d.badgeTr?.trim() || `ETKİNLİK · ${photos.length} KARE`,
        badgeEn: `EVENT · ${photos.length} FRAMES`,
        titleTr: d.titleTr.trim(),
        titleEn: d.titleTr.trim(),
        dateTr: d.dateTr.trim(),
        dateEn: d.dateTr.trim(),
        locationTr: d.locationTr.trim(),
        locationEn: d.locationTr.trim(),
        partners: d.partners
          ? d.partners
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : ['HMKÜ MYH (@mkumyh)'],
        metrics: d.metrics?.trim() || `${photos.length} Saha Karesi`,
        summaryTr: d.summaryTr.trim(),
        fullDescriptionTr: d.fullDescriptionTr.trim(),
        instagramUrl: d.instagramUrl?.trim() || 'https://www.instagram.com/mkumyh/',
        photos,
        fallbackCover: photos[0]
      };

      const updated = editingEv
        ? events.map((item) => (item.id === editingEv.id ? newObj : item))
        : [newObj, ...events];

      onSaveEvents(updated);
      panelState.editingEventId = null;
      panelState.draftPhotos = [];
      showFlash(editingEv ? 'Etkinlik kaydı güncellendi.' : 'Yeni etkinlik sağa kaydırmalı galeriye yayınlandı.');
    });

    mount.querySelectorAll('[data-edit-ev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = events.find((ev) => ev.id === btn.dataset.editEv);
        if (!target) return;
        panelState.editingEventId = target.id;
        panelState.draftPhotos = [...(target.photos || [])];
        rerender();
      });
    });

    mount.querySelectorAll('[data-moveup-ev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = events.find((ev) => ev.id === btn.dataset.moveupEv);
        if (!target) return;
        onSaveEvents([target, ...events.filter((ev) => ev.id !== target.id)]);
        showFlash(`"${target.titleTr}" ilk sıraya taşındı.`);
      });
    });

    mount.querySelectorAll('[data-delete-ev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSaveEvents(events.filter((ev) => ev.id !== btn.dataset.deleteEv));
        showFlash('Etkinlik listeden kaldırıldı.');
      });
    });

    document.getElementById('reset-default-events-btn').addEventListener('click', () => {
      onResetEvents();
      panelState.editingEventId = null;
      panelState.draftPhotos = [];
      showFlash('Varsayılan etkinlik arşivi geri yüklendi.');
    });

    document.getElementById('export-events-js-btn').addEventListener('click', () => {
      const code =
        `export const EVENT_CATEGORIES = ${JSON.stringify(EVENT_CATEGORIES, null, 2)};\n\n` +
        `export const ZIRVE_26_SPEAKERS = ${JSON.stringify(ZIRVE_26_SPEAKERS, null, 2)};\n\n` +
        `export const CLUB_EVENTS = ${JSON.stringify(events, null, 2)};\n`;
      downloadTextFile('eventsData.js', code);
    });
    return;
  }

  /* ========================================================================
     SEKME 2: DUYURU, YÖNETİM BAŞVURU DÖNEMİ & ETKİNLİK KATILIMCI ALIMI
     ======================================================================== */
  if (panelState.activeTab === 'recruitment') {
    const baseUrl = `${window.location.origin}${window.location.pathname}`;

    mount.innerHTML = `
      <div class="admin-two-col">
        <div style="display:flex;flex-direction:column;gap:22px;">
          <div class="cream-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
              <div>
                <span class="box-kicker">DÖNEMLİK YÖNETİM &amp; KOORDİNATÖRLÜK ALIMI</span>
                <h3>Kulüp Yönetim Başvuru Dönemi</h3>
              </div>
              <button
                type="button"
                class="${mgmtRecruitment.isOpen ? 'btn-crimson-solid' : 'btn-outline-dark'} btn-sm"
                id="toggle-mgmt-open-btn"
              >
                ${mgmtRecruitment.isOpen ? 'DURUM: AÇIK (Kapatmak İçin Tıkla)' : 'DURUM: KAPALI (Açmak İçin Tıkla)'}
              </button>
            </div>

            <form id="admin-mgmt-period-form" class="myh-form">
              <div class="form-two-col">
                <div class="field">
                  <label>Dönem Başlığı *</label>
                  <input name="periodTitle" type="text" required value="${esc(mgmtRecruitment.periodTitle)}" />
                </div>
                <div class="field">
                  <label>Son Başvuru Tarihi *</label>
                  <input name="deadline" type="text" required value="${esc(mgmtRecruitment.deadline)}" />
                </div>
              </div>

              <div class="field">
                <label>Duyuru &amp; Başvuru Açıklaması *</label>
                <textarea name="summary" rows="2" required>${esc(mgmtRecruitment.summary)}</textarea>
              </div>

              <div class="field">
                <label>Mülakat / Değerlendirme Bilgisi</label>
                <input name="interviewInfo" type="text" value="${esc(mgmtRecruitment.interviewInfo)}" />
              </div>

              <div class="field">
                <label>Başvuruya Açık Kadrolar (Her Satıra Bir Görev) *</label>
                <textarea name="openRoles" rows="5" required>${esc((mgmtRecruitment.openRoles || []).join('\n'))}</textarea>
              </div>

              <label class="checkbox-line">
                <input type="checkbox" name="showInTopBanner" ${mgmtRecruitment.showInTopBanner ? 'checked' : ''} />
                <span>Başvurular açıkken en üst canlı duyuru şeridinde sabitle</span>
              </label>

              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button type="submit" class="btn-charcoal-lg">Dönem Ayarlarını Kaydet</button>
                <button type="button" class="btn-outline-dark" data-copy-link="${esc(`${baseUrl}#/basvuru/yonetim`)}">
                  Başvuru Linkini Kopyala
                </button>
              </div>
            </form>
          </div>

          <div class="cream-panel">
            <span class="box-kicker">ETKİNLİĞE KATILIMCI ALIMI · KAYIT FORMU OLUŞTURUCU</span>
            <h3>Yeni Etkinlik Katılımcı Kaydı Aç</h3>
            <form id="admin-new-evreg-form" class="myh-form" style="margin-top:12px;">
              <div class="field">
                <label>Etkinlik Adı *</label>
                <input name="title" type="text" required placeholder="Örn: İHA & Otonom Sistemler Uygulamalı Atölyesi" />
              </div>
              <div class="form-two-col">
                <div class="field">
                  <label>Etkinlik Tarihi &amp; Saati *</label>
                  <input name="eventDate" type="text" required placeholder="Örn: 12 Mart 2027 · 13:30" />
                </div>
                <div class="field">
                  <label>Son Kayıt Tarihi *</label>
                  <input name="deadline" type="text" required placeholder="Örn: 10 Mart 2027 · 23:59" />
                </div>
              </div>
              <div class="form-two-col">
                <div class="field">
                  <label>Mekân / Salon *</label>
                  <input name="location" type="text" required placeholder="Örn: HMKÜ Mühendislik Fak. Konferans Salonu" />
                </div>
                <div class="field">
                  <label>Kontenjan Limiti (Kişi) *</label>
                  <input name="quota" type="number" min="1" value="100" required />
                </div>
              </div>
              <div class="form-two-col">
                <div class="field">
                  <label>Katılım Belgesi Bilgisi</label>
                  <input name="certificateInfo" type="text" value="Katılım Belgesi Verilecektir" />
                </div>
                <div class="field">
                  <label>Ulaşım / Servis Bilgisi</label>
                  <input name="transportInfo" type="text" value="Kampüs İçi Etkinlik" />
                </div>
              </div>
              <div class="field">
                <label>Katılımcıya Sorulacak Özel Soru</label>
                <input name="customQuestionLabel" type="text" placeholder="Örn: Kendi dizüstü bilgisayarınızla katılabilecek misiniz?" />
              </div>
              <div class="field">
                <label>Etkinlik &amp; Kayıt Açıklaması *</label>
                <textarea name="summary" rows="2" required placeholder="Etkinlik kapsamı..."></textarea>
              </div>
              <label class="checkbox-line">
                <input type="checkbox" name="alsoCreateAnnouncement" checked />
                <span>Ana sayfadaki Duyurular bölümüne otomatik duyuru kartı ekle</span>
              </label>
              <button type="submit" class="btn-charcoal-full">Etkinlik Katılımcı Kaydını Başlat</button>
            </form>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:22px;">
          <div class="cream-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <div>
                <span class="box-kicker">ETKİNLİK KAYIT FORMLARI (${eventRegistrations.length})</span>
                <h3>Katılımcı Alımlarını Yönet</h3>
              </div>
              <button type="button" class="btn-crimson-solid btn-sm" id="export-announcements-js-btn">
                announcementsData.js İndir
              </button>
            </div>

            <div class="admin-events-list">
              ${eventRegistrations
                .map((reg) => {
                  const localCnt = submissions.filter((s) => s.category === 'etkinlik' && s.targetId === reg.id).length;
                  const totalCnt = Number(reg.registeredBase || 0) + localCnt;
                  return `
                    <div class="adm-reg-card">
                      <span class="cp-status ${reg.status === 'open' ? 'st-open' : 'st-closed'}">
                        ${reg.status === 'open' ? 'KAYIT AÇIK' : reg.status === 'full' ? 'KONTENJAN DOLDU' : 'KAPALI'}
                      </span>
                      <h4 style="margin-top:5px;">${esc(reg.title)}</h4>
                      <small>${esc(reg.eventDate)} · ${totalCnt} / ${esc(reg.quota)} Kayıt</small>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">
                        <button type="button" class="btn-outline-dark btn-sm" data-reg-status="${esc(reg.id)}" data-next="open">Aç</button>
                        <button type="button" class="btn-outline-dark btn-sm" data-reg-status="${esc(reg.id)}" data-next="full">Kontenjan Doldur</button>
                        <button type="button" class="btn-outline-dark btn-sm" data-reg-status="${esc(reg.id)}" data-next="closed">Kapat</button>
                        <button type="button" class="btn-outline-dark btn-sm" data-copy-link="${esc(`${baseUrl}#/basvuru/etkinlik/${reg.id}`)}">Link Kopyala</button>
                        <button type="button" class="btn-outline-dark btn-sm" data-del-reg="${esc(reg.id)}" style="color:#9d3731;border-color:#9d3731;">Sil</button>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="cream-panel">
            <span class="box-kicker">ANA SAYFA DUYURU MERKEZİ (${announcements.length})</span>
            <h3>Yeni Duyuru Yayınla</h3>
            <form id="admin-new-ann-form" class="myh-form" style="margin:12px 0 18px;">
              <div class="field">
                <label>Duyuru Başlığı *</label>
                <input name="title" type="text" required placeholder="Örn: Bahar Dönemi Genel Kurul Toplantısı" />
              </div>
              <div class="form-two-col">
                <div class="field">
                  <label>Duyuru Türü</label>
                  <select name="type">
                    <option value="etkinlik">Etkinlik Kayıt Duyurusu</option>
                    <option value="yonetim">Yönetim / Ekip Başvuru Duyurusu</option>
                    <option value="genel">Genel Topluluk Duyurusu</option>
                  </select>
                </div>
                <div class="field">
                  <label>Üst Rozet</label>
                  <input name="badge" type="text" placeholder="Örn: RESMİ DUYURU" required />
                </div>
              </div>
              <div class="field">
                <label>Duyuru Açıklaması *</label>
                <textarea name="summary" rows="2" required placeholder="Duyuru metni..."></textarea>
              </div>
              <button type="submit" class="btn-charcoal-full">Duyuruyu Yayınla</button>
            </form>

            <div class="admin-events-list">
              ${announcements
                .map(
                  (a) => `
                  <div class="adm-reg-card">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                      <div>
                        <span class="cp-status ${a.status === 'active' ? 'st-open' : 'st-closed'}">
                          ${a.status === 'active' ? 'AKTİF' : 'ARŞİV'} · ${esc(a.badge)}
                        </span>
                        <h4 style="margin-top:4px;font-size:14.5px;">${esc(a.title)}</h4>
                      </div>
                      <div style="display:flex;gap:6px;">
                        <button type="button" class="btn-outline-dark btn-sm" data-toggle-ann="${esc(a.id)}">
                          ${a.status === 'active' ? 'Arşivle' : 'Aktif Et'}
                        </button>
                        <button type="button" class="btn-outline-dark btn-sm" data-del-ann="${esc(a.id)}" style="color:#9d3731;border-color:#9d3731;">✕</button>
                      </div>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('toggle-mgmt-open-btn').addEventListener('click', () => {
      const updated = { ...mgmtRecruitment, isOpen: !mgmtRecruitment.isOpen };
      onSaveMgmtRecruitment(updated);
      showFlash(updated.isOpen ? 'Kulüp Yönetim Başvuruları açıldı.' : 'Kulüp Yönetim Başvuruları kapatıldı.');
    });

    document.getElementById('admin-mgmt-period-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      onSaveMgmtRecruitment({
        ...mgmtRecruitment,
        periodTitle: String(fd.get('periodTitle')).trim(),
        deadline: String(fd.get('deadline')).trim(),
        summary: String(fd.get('summary')).trim(),
        interviewInfo: String(fd.get('interviewInfo')).trim(),
        openRoles: String(fd.get('openRoles'))
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        showInTopBanner: fd.has('showInTopBanner')
      });
      showFlash('Yönetim başvuru dönemi güncellendi.');
    });

    document.getElementById('admin-new-evreg-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const d = Object.fromEntries(fd.entries());
      const newId = `kayit-${Date.now()}`;
      const newReg = {
        id: newId,
        status: 'open',
        showInTopBanner: true,
        title: d.title.trim(),
        categoryBadge: `ETKİNLİK KAYDI · ${d.quota} KONTENJAN`,
        eventDate: d.eventDate.trim(),
        deadline: d.deadline.trim(),
        location: d.location.trim(),
        quota: Number(d.quota || 100),
        registeredBase: 0,
        certificateInfo: d.certificateInfo?.trim() || 'Katılım Belgesi Verilecektir',
        transportInfo: d.transportInfo?.trim() || 'Kampüs İçi',
        customQuestionLabel: d.customQuestionLabel?.trim() || '',
        summary: d.summary.trim()
      };
      onSaveEventRegistrations([newReg, ...eventRegistrations]);

      if (fd.has('alsoCreateAnnouncement')) {
        onSaveAnnouncements([
          {
            id: `duyuru-${Date.now()}`,
            type: 'etkinlik',
            pinned: true,
            status: 'active',
            date: new Date().toLocaleDateString('tr-TR'),
            badge: `ETKİNLİK KAYDI · ${d.quota} KONTENJAN`,
            title: `${d.title.trim()} — Katılımcı Kayıtları Açıldı`,
            summary: d.summary.trim(),
            ctaLabel: 'Etkinliğe Kayıt Ol',
            targetRoute: 'etkinlik',
            targetId: newId
          },
          ...announcements
        ]);
      }
      showFlash(`"${newReg.title}" için katılımcı kayıt formu yayınlandı.`);
    });

    mount.querySelectorAll('[data-reg-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSaveEventRegistrations(
          eventRegistrations.map((r) => (r.id === btn.dataset.regStatus ? { ...r, status: btn.dataset.next } : r))
        );
        showFlash('Kayıt durumu güncellendi.');
      });
    });

    mount.querySelectorAll('[data-del-reg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSaveEventRegistrations(eventRegistrations.filter((r) => r.id !== btn.dataset.delReg));
        showFlash('Kayıt formu kaldırıldı.');
      });
    });

    document.getElementById('admin-new-ann-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const type = String(fd.get('type'));
      onSaveAnnouncements([
        {
          id: `duyuru-${Date.now()}`,
          type,
          pinned: true,
          status: 'active',
          date: new Date().toLocaleDateString('tr-TR'),
          badge: String(fd.get('badge')).trim(),
          title: String(fd.get('title')).trim(),
          summary: String(fd.get('summary')).trim(),
          ctaLabel: type === 'yonetim' ? 'Yönetim Başvurusuna Git' : type === 'etkinlik' ? 'Etkinlik Kaydına Git' : 'Detayları İncele',
          targetRoute: type === 'yonetim' ? 'yonetim' : type === 'etkinlik' ? 'etkinlik' : 'uyelik',
          targetId: ''
        },
        ...announcements
      ]);
      showFlash('Yeni duyuru yayınlandı.');
    });

    mount.querySelectorAll('[data-toggle-ann]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSaveAnnouncements(
          announcements.map((a) =>
            a.id === btn.dataset.toggleAnn ? { ...a, status: a.status === 'active' ? 'closed' : 'active' } : a
          )
        );
        showFlash('Duyuru durumu güncellendi.');
      });
    });

    mount.querySelectorAll('[data-del-ann]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSaveAnnouncements(announcements.filter((a) => a.id !== btn.dataset.delAnn));
        showFlash('Duyuru kaldırıldı.');
      });
    });

    mount.querySelectorAll('[data-copy-link]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copyLink);
          const prev = btn.textContent;
          btn.textContent = 'Link Kopyalandı';
          setTimeout(() => {
            btn.textContent = prev;
          }, 2000);
        } catch (_) {}
      });
    });

    document.getElementById('export-announcements-js-btn').addEventListener('click', () => {
      const code =
        `export const INITIAL_MANAGEMENT_RECRUITMENT = ${JSON.stringify(mgmtRecruitment, null, 2)};\n\n` +
        `export const INITIAL_EVENT_REGISTRATIONS = ${JSON.stringify(eventRegistrations, null, 2)};\n\n` +
        `export const INITIAL_ANNOUNCEMENTS = ${JSON.stringify(announcements, null, 2)};\n`;
      downloadTextFile('announcementsData.js', code);
    });
    return;
  }

  /* ========================================================================
     SEKME 3: PROJE & YARIŞMA TAKIMLARI İLAN YÖNETİMİ
     ======================================================================== */
  if (panelState.activeTab === 'projects') {
    mount.innerHTML = `
      <div class="admin-two-col">
        <div class="cream-panel">
          <span class="box-kicker">TEKNOFEST · TÜBİTAK 2209 · GSB ÜNİDES</span>
          <h3>Yeni Proje / Yarışma Takımı İlanı Aç</h3>
          <form id="admin-new-proj-form" class="myh-form" style="margin-top:12px;">
            <div class="form-two-col">
              <div class="field">
                <label>Program / Yarışma *</label>
                <select name="program">
                  <option value="TEKNOFEST">TEKNOFEST</option>
                  <option value="TÜBİTAK 2209-A">TÜBİTAK 2209-A</option>
                  <option value="TÜBİTAK 2209-B">TÜBİTAK 2209-B</option>
                  <option value="GSB ÜNİDES">GSB ÜNİDES</option>
                  <option value="KULÜP AR-GE">KULÜP AR-GE / AÇIK KAYNAK</option>
                </select>
              </div>
              <div class="field">
                <label>Proje Kodu</label>
                <input name="code" type="text" value="PRJ-27/0${projectTeams.length + 1}" required />
              </div>
            </div>
            <div class="field">
              <label>Proje / Takım Başlığı *</label>
              <input name="title" type="text" required placeholder="Örn: Sürü İHA Görev Algoritmaları Takımı" />
            </div>
            <div class="form-two-col">
              <div class="field">
                <label>Yürütücü Komite *</label>
                <input name="leadUnit" type="text" required placeholder="Örn: KOM-02 · Savunma Teknolojileri" />
              </div>
              <div class="field">
                <label>Çalışma Temposu *</label>
                <input name="commitment" type="text" required placeholder="Örn: Haftalık 6 Saat Atölye" />
              </div>
            </div>
            <div class="field">
              <label>Aranan Roller (Virgülle Ayırın) *</label>
              <input name="neededRoles" type="text" required placeholder="Örn: Python / ROS2, Gömülü Sistem, Mekanik Tasarım" />
            </div>
            <div class="field">
              <label>Proje Özeti *</label>
              <textarea name="summary" rows="3" required placeholder="Takımın hedefi ve çalışma kapsamı..."></textarea>
            </div>
            <button type="submit" class="btn-charcoal-full">Proje Takımı İlanını Yayınla</button>
          </form>
        </div>

        <div class="cream-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
            <div>
              <span class="box-kicker">AKTİF PROJE PAZARI (${projectTeams.length})</span>
              <h3>Mevcut Proje Takımları</h3>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-crimson-solid btn-sm" id="export-projects-js-btn">projectsData.js İndir</button>
              <button type="button" class="btn-outline-dark btn-sm" id="reset-projects-btn">Sıfırla</button>
            </div>
          </div>

          <div class="admin-events-list">
            ${projectTeams
              .map(
                (p) => `
                <div class="adm-reg-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="cp-status ${p.status === 'open' ? 'st-open' : 'st-closed'}">${esc(p.code)} · ${esc(p.program)} (${p.status === 'open' ? 'AÇIK' : 'KAPALI'})</span>
                  </div>
                  <h4 style="margin-top:6px;">${esc(p.title)}</h4>
                  <small>${esc(p.leadUnit)} · Roller: ${esc((p.neededRoles || []).join(', '))}</small>
                  <div style="display:flex;gap:6px;margin-top:10px;">
                    <button type="button" class="btn-outline-dark btn-sm" data-toggle-proj="${esc(p.id)}">
                      ${p.status === 'open' ? 'Alımı Kapat' : 'Alımı Aç'}
                    </button>
                    <button type="button" class="btn-outline-dark btn-sm" data-del-proj="${esc(p.id)}" style="color:#9d3731;border-color:#9d3731;">Sil</button>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    document.getElementById('admin-new-proj-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const d = Object.fromEntries(fd.entries());
      const newProj = {
        id: `prj-${Date.now()}`,
        code: d.code.trim(),
        program: d.program,
        status: 'open',
        stage: 'Takım Üyesi Alımı Açık',
        title: d.title.trim(),
        leadUnit: d.leadUnit.trim(),
        neededRoles: d.neededRoles
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        commitment: d.commitment.trim(),
        summary: d.summary.trim()
      };
      onSaveProjects([newProj, ...projectTeams]);
      showFlash(`"${newProj.title}" proje panosuna eklendi.`);
    });

    mount.querySelectorAll('[data-toggle-proj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSaveProjects(
          projectTeams.map((p) =>
            p.id === btn.dataset.toggleProj ? { ...p, status: p.status === 'open' ? 'closed' : 'open' } : p
          )
        );
        showFlash('Proje takımı alım durumu güncellendi.');
      });
    });

    mount.querySelectorAll('[data-del-proj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSaveProjects(projectTeams.filter((p) => p.id !== btn.dataset.delProj));
        showFlash('Proje ilanı kaldırıldı.');
      });
    });

    document.getElementById('reset-projects-btn').addEventListener('click', () => {
      onResetProjects();
      showFlash('Varsayılan proje takımları geri yüklendi.');
    });

    document.getElementById('export-projects-js-btn').addEventListener('click', () => {
      const code =
        `export const INITIAL_PROJECT_TEAMS = ${JSON.stringify(projectTeams, null, 2)};\n\n` +
        `export const CAMPUS_VENUES = ${JSON.stringify(CAMPUS_VENUES, null, 2)};\n\n` +
        `export const BRAND_PRESS_KIT = ${JSON.stringify(BRAND_PRESS_KIT, null, 2)};\n`;
      downloadTextFile('projectsData.js', code);
    });
    return;
  }

  /* ========================================================================
     SEKME 4: GELEN BAŞVURULAR, EXCEL (CSV), TAM SİSTEM YEDEĞİ (.JSON) & AYARLAR
     ======================================================================== */
  if (panelState.activeTab === 'submissions') {
    const filtered = submissions.filter((s) => {
      if (panelState.subFilterCat !== 'all' && s.category !== panelState.subFilterCat) return false;
      return true;
    });

    mount.innerHTML = `
      <div class="cream-panel" style="margin-bottom:22px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
          <div>
            <span class="box-kicker">BAŞVURU &amp; YOKLAMA HAVUZU</span>
            <h3>Gelen Başvurular (${filtered.length} Kayıt)</h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <select id="sub-filter-cat" style="padding:8px 10px;border:1px solid #c5a16b;max-width:100%;">
              <option value="all" ${panelState.subFilterCat === 'all' ? 'selected' : ''}>Tüm Başvuru Türleri (${submissions.length})</option>
              <option value="etkinlik" ${panelState.subFilterCat === 'etkinlik' ? 'selected' : ''}>Etkinlik Kayıtları (${submissions.filter((s) => s.category === 'etkinlik').length})</option>
              <option value="yonetim" ${panelState.subFilterCat === 'yonetim' ? 'selected' : ''}>Yönetim Başvuruları (${submissions.filter((s) => s.category === 'yonetim').length})</option>
              <option value="proje" ${panelState.subFilterCat === 'proje' ? 'selected' : ''}>Proje Takımları (${submissions.filter((s) => s.category === 'proje').length})</option>
              <option value="uyelik" ${panelState.subFilterCat === 'uyelik' ? 'selected' : ''}>Genel Üyelik &amp; Sponsorluk (${submissions.filter((s) => s.category === 'uyelik').length})</option>
            </select>
            <button type="button" class="btn-crimson-solid" id="export-submissions-csv-btn" style="display:inline-flex;align-items:center;gap:6px;">
              ${Icons.download}
              <span>Excel / CSV İndir (.csv)</span>
            </button>
          </div>
        </div>

        ${
          filtered.length === 0
            ? `<p style="padding:20px;background:#fff;border-left:4px solid #9d3731;font-size:13.5px;">Seçili kategoride henüz kayıt bulunmuyor.</p>`
            : `
            <div class="submissions-table-wrap">
              <table class="myh-table">
                <thead>
                  <tr>
                    <th>Ref / Tarih</th>
                    <th>Tür &amp; Hedef</th>
                    <th>Ad Soyad &amp; Öğrenci No</th>
                    <th>Bölüm / Sınıf</th>
                    <th>İletişim</th>
                    <th>Tercih / Notlar</th>
                    <th>Durum (Sorgulamada Görünür)</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered
                    .map(
                      (s) => `
                      <tr>
                        <td><strong>${esc(s.id)}</strong><br/><small>${esc(s.createdAt)}</small></td>
                        <td><span class="sp-badge">${esc(s.category.toUpperCase())}</span><br/><small>${esc(s.targetTitle)}</small></td>
                        <td><strong>${esc(s.name)}</strong><br/><small>${esc(s.studentNo || '-')}</small></td>
                        <td>${esc(s.department)}<br/><small>${esc(s.grade || '')}</small></td>
                        <td>${esc(s.phone)}<br/><small>${esc(s.email)}</small></td>
                        <td style="max-width:250px;font-size:12px;"><strong>${esc(s.role1 || '')}</strong>${s.notes ? `<br/>${esc(s.notes)}` : ''}</td>
                        <td>
                          <select data-sub-status="${esc(s.id)}" style="padding:4px 6px;font-size:12px;">
                            ${[
                              'Onaylandı (Kayıtlı)',
                              'Değerlendirmede (Mülakat Bekliyor)',
                              'Mülakata Çağrıldı',
                              'Takım Kaptanı İncelemesinde',
                              'Kabul Edildi',
                              'Yedek Liste',
                              'Aktif Üye Adayı'
                            ]
                              .map((st) => `<option value="${esc(st)}" ${s.status === st ? 'selected' : ''}>${esc(st)}</option>`)
                              .join('')}
                          </select>
                        </td>
                        <td>
                          <button type="button" class="btn-outline-dark btn-sm" data-del-sub="${esc(s.id)}" style="color:#9d3731;">✕</button>
                        </td>
                      </tr>
                    `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          `
        }
      </div>

      <div class="admin-two-col">
        <div class="cream-panel">
          <span class="box-kicker">TAM VERİ YEDEĞİ &amp; TAŞIMA</span>
          <h3>Tüm Panel Verilerini Yedekle / Geri Yükle (.JSON)</h3>
          <p style="font-size:13.5px;color:#333;margin:6px 0 14px;">
            Eklediğiniz tüm etkinlikleri, fotoğrafları, duyuruları, proje ilanlarını, başvuruları ve yönetim kadrosunu tek bir <code>.json</code> paketinde bilgisayarınıza yedekleyebilir veya başka bir bilgisayarda geri yükleyebilirsiniz.
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-charcoal-lg" id="export-full-json-btn">Tam Sistem Yedeğini İndir (.JSON)</button>
            <label class="btn-outline-dark" style="cursor:pointer;display:inline-flex;align-items:center;">
              <span>Yedek Dosyası Yükle (.JSON)</span>
              <input type="file" id="import-full-json-input" accept="application/json,.json" hidden />
            </label>
          </div>
        </div>

        <div class="cream-panel">
          <span class="box-kicker">CANLI YAYIN &amp; GÜVENLİK</span>
          <h3>Webhook Bağlantısı ve Yönetici PIN Şifresi</h3>
          <form id="admin-settings-form" class="myh-form" style="margin-top:10px;">
            <div class="field">
              <label>Canlı Başvuru Webhook / Formspree URL (İsteğe Bağlı)</label>
              <input name="webhookUrl" type="url" value="${esc(settings.webhookUrl || '')}" placeholder="https://formspree.io/f/xxxxxx" />
            </div>
            <div class="field">
              <label>Yönetim Paneli Giriş PIN Şifresi (Boş = Şifresiz)</label>
              <input name="adminPin" type="text" value="${esc(settings.adminPin || '')}" placeholder="Örn: 1992" />
            </div>
            <button type="submit" class="btn-charcoal-lg" style="width:fit-content;">Ayarları Kaydet</button>
          </form>
        </div>
      </div>
    `;

    document.getElementById('sub-filter-cat').addEventListener('change', (e) => {
      panelState.subFilterCat = e.target.value;
      rerender();
    });

    document.getElementById('export-submissions-csv-btn').addEventListener('click', () => {
      downloadCsv(
        `hmku-myh-basvurular-${new Date().toISOString().slice(0, 10)}.csv`,
        ['Referans No', 'Tarih', 'Kategori', 'Etkinlik / Dönem', 'Durum', 'Ad Soyad', 'Öğrenci No', 'Fakülte / Bölüm', 'Sınıf / Süre', 'Telefon', 'E-Posta', '1. Tercih', '2. Tercih', 'Notlar'],
        filtered.map((s) => [
          s.id,
          s.createdAt,
          s.category,
          s.targetTitle,
          s.status,
          s.name,
          s.studentNo,
          s.department,
          s.grade,
          s.phone,
          s.email,
          s.role1,
          s.role2,
          s.notes
        ])
      );
    });

    document.getElementById('export-full-json-btn').addEventListener('click', () => {
      const bundle = Store.exportFullBackup();
      downloadTextFile(
        `hmku-myh-tam-yedek-${new Date().toISOString().slice(0, 10)}.json`,
        JSON.stringify(bundle, null, 2),
        'application/json;charset=utf-8'
      );
    });

    document.getElementById('import-full-json-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (Store.importFullBackup(parsed)) {
            if (onFullRestore) onFullRestore();
            showFlash('Tam sistem yedeği başarıyla geri yüklendi.');
          }
        } catch (err) {
          alert('Geçersiz JSON yedek dosyası.');
        }
      };
      reader.readAsText(file);
    });

    mount.querySelectorAll('[data-sub-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        onSaveSubmissions(
          submissions.map((s) => (s.id === sel.dataset.subStatus ? { ...s, status: sel.value } : s))
        );
      });
    });

    mount.querySelectorAll('[data-del-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSaveSubmissions(submissions.filter((s) => s.id !== btn.dataset.delSub));
        rerender();
      });
    });

    document.getElementById('admin-settings-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      Store.saveAdminSettings({
        webhookUrl: String(fd.get('webhookUrl') || '').trim(),
        adminPin: String(fd.get('adminPin') || '').trim()
      });
      panelState.unlocked = true;
      showFlash('Güvenlik ve webhook ayarları kaydedildi.');
    });
    return;
  }

  /* ========================================================================
     SEKME 5: YÖNETİM EKİBİ KADROSU YÜKLEME
     ======================================================================== */
  mount.innerHTML = `
    <div class="cream-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
        <div>
          <span class="box-kicker">YÖNETİM KURULU &amp; KOORDİNATÖRLÜK KARTLARI</span>
          <h3>Yönetim Ekibi Üyelerini Yükle / Güncelle</h3>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-outline-dark btn-sm" id="adm-add-team-slot">+ Yeni Görev Ekle</button>
          <button type="button" class="btn-outline-dark btn-sm" id="adm-reset-team">Boş Kadroya Sıfırla</button>
          <button type="button" class="btn-crimson-solid btn-sm" id="adm-export-team">teamData.js İndir</button>
        </div>
      </div>

      <div class="team-editor-list" style="max-height:none;">
        ${teamSlots
          .map(
            (slot, idx) => `
            <div class="te-row">
              <label class="te-avatar-pick" title="Fotoğraf Seç">
                ${slot.photo ? `<img src="${esc(slot.photo)}" alt="" />` : '<span>Fotoğraf<br>Seç</span>'}
                <input type="file" accept="image/*" data-adm-team-file="${idx}" hidden />
              </label>
              <input type="text" value="${esc(slot.roleTr)}" data-adm-team-field="roleTr" data-idx="${idx}" placeholder="Görev / Unvan" />
              <input type="text" value="${esc(slot.name)}" data-adm-team-field="name" data-idx="${idx}" placeholder="Ad Soyad (Boş bırakılabilir)" />
              <input type="text" value="${esc(slot.department)}" data-adm-team-field="department" data-idx="${idx}" placeholder="Fakülte / Bölüm" />
              <input type="text" value="${esc(slot.linkedin)}" data-adm-team-field="linkedin" data-idx="${idx}" placeholder="LinkedIn URL" />
            </div>
          `
          )
          .join('')}
      </div>
    </div>
  `;

  mount.querySelectorAll('[data-adm-team-field]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const idx = Number(inp.dataset.idx);
      teamSlots[idx][inp.dataset.admTeamField] = inp.value;
      onSaveTeam(teamSlots);
    });
  });

  mount.querySelectorAll('[data-adm-team-file]').forEach((fileInp) => {
    fileInp.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const idx = Number(fileInp.dataset.admTeamFile);
      teamSlots[idx].photo = await compressImageFile(file, 700, 0.84);
      onSaveTeam(teamSlots);
      rerender();
    });
  });

  document.getElementById('adm-add-team-slot').addEventListener('click', () => {
    teamSlots.push({
      id: `member-${Date.now()}`,
      roleTr: 'Yönetim Kurulu Üyesi',
      roleEn: 'Board Member',
      unitTr: 'Yönetim Kurulu',
      unitEn: 'Executive Board',
      name: '',
      department: '',
      photo: '',
      linkedin: '',
      email: ''
    });
    onSaveTeam(teamSlots);
    rerender();
  });

  document.getElementById('adm-reset-team').addEventListener('click', () => {
    onResetTeam();
    showFlash('Yönetim ekibi kartları boş duruma sıfırlandı.');
  });

  document.getElementById('adm-export-team').addEventListener('click', () => {
    downloadTextFile(
      'teamData.js',
      `export const INITIAL_TEAM_SLOTS = ${JSON.stringify(teamSlots, null, 2)};\n`
    );
  });
}
