import { EVENT_CATEGORIES, ZIRVE_26_SPEAKERS } from './data/eventsData.js';
import {
  HERO_TABS,
  MYH_PILLAR_CARDS,
  COMMITTEES,
  SSA_TECHNICAL_SCHOOLS,
  PUBLICATIONS_AND_GUIDES,
  UPCOMING_ROADMAP,
  STATS_SLIDES,
  PARTNERS_LIST,
  SPONSORSHIP_TIERS,
  FAQ_ITEMS
} from './data/ecosystemData.js';
import { CAMPUS_VENUES, BRAND_PRESS_KIT } from './data/projectsData.js';
import { Store } from './utils/storage.js';
import { Icons } from './utils/icons.js';
import { downloadDigitalPassPng } from './utils/passGenerator.js';
import { mountCompetencyWizard } from './components/competencyWizard.js';
import { renderApplicationPage } from './components/applicationPage.js';
import { renderAdminPanel } from './components/adminPanel.js';

/* ==========================================================================
   UYGULAMA DURUMU (STATE)
   ========================================================================== */
const state = {
  lang: localStorage.getItem('hmku_myh_lang') || 'tr',
  theme: localStorage.getItem('hmku_myh_theme') || 'crimson', // 'crimson' | 'tactical' | 'light'
  heroIndex: 0,
  activeCategory: 'all',
  annFilter: 'all',
  events: Store.loadEvents(),
  selectedEventId: '',
  filmstripAutoPlay: false,
  filmstripTimer: null,
  activeStream: 'publications',
  statsIndex: 0,
  lightbox: {
    open: false,
    eventId: '',
    photoIndex: 0
  },
  teamSlots: Store.loadTeam(),
  mgmtRecruitment: Store.loadMgmtRecruitment(),
  eventRegistrations: Store.loadEventRegistrations(),
  announcements: Store.loadAnnouncements(),
  projectTeams: Store.loadProjects(),
  submissions: Store.loadSubmissions()
};

state.selectedEventId = state.events[0]?.id || '';
state.lightbox.eventId = state.selectedEventId;

const UI_STRINGS = {
  tr: {
    brandSub: 'HATAY MUSTAFA KEMAL ÜNİVERSİTESİ ÖĞRENCİ TOPLULUĞU',
    navAnnouncements: 'DUYURULAR',
    navEvents: 'FAALİYETLER',
    navProjects: 'PROJELER',
    navMatrix: 'YETKİNLİK MATRİSİ',
    navTeam: 'YÖNETİM',
    navApplyPage: 'BAŞVURU MERKEZİ',
    joinNowBtn: 'BAŞVUR',
    eventsHeading: 'Neler Yapıyoruz? Faaliyetlerimiz ve Saha Belgeseli',
    eventsSub:
      'Bölgesel yapay zekâ zirvelerinden TEKNOFEST saha incelemelerine, GDG DevFest ve COP31 paydaşlıklarından kampüs stantlarımıza kadar tüm çalışmalarımızı sağa kaydırarak fotoğrafları ve öyküleriyle inceleyebilirsiniz.',
    committeesHeading: '6 Çalışma Komitemiz',
    teamHeading: 'Yönetim Ekibimiz',
    partnersHeading: 'Paydaşlarımız ve Sponsorluk Paketleri'
  },
  en: {
    brandSub: 'HATAY MUSTAFA KEMAL UNIVERSITY STUDENT CHAPTER',
    navAnnouncements: 'ANNOUNCEMENTS',
    navEvents: 'OPERATIONS',
    navProjects: 'PROJECTS',
    navMatrix: 'COMPETENCY MATRIX',
    navTeam: 'BOARD',
    navApplyPage: 'APPLY PORTAL',
    joinNowBtn: 'APPLY',
    eventsHeading: 'Operations & Horizontal Field Documentary',
    eventsSub:
      'Swipe right across our regional AI summits, TEKNOFEST field inspections, GDG DevFest & COP31 collaborations, and campus onboarding booths.',
    committeesHeading: '6 Working Committees',
    teamHeading: 'Executive Board & Leadership',
    partnersHeading: 'Partners & Corporate Sponsorship Tiers'
  }
};

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function reloadStateFromStore() {
  state.events = Store.loadEvents();
  state.teamSlots = Store.loadTeam();
  state.mgmtRecruitment = Store.loadMgmtRecruitment();
  state.eventRegistrations = Store.loadEventRegistrations();
  state.announcements = Store.loadAnnouncements();
  state.projectTeams = Store.loadProjects();
  state.submissions = Store.loadSubmissions();
  if (!state.events.some((e) => e.id === state.selectedEventId)) {
    state.selectedEventId = state.events[0]?.id || '';
  }
}

function recordSubmission(record, shouldRerenderRoute = true) {
  state.submissions = [record, ...state.submissions];
  Store.saveSubmissions(state.submissions);
  renderTopAnnouncementBar();
  renderAnnouncementsHub();
  if (shouldRerenderRoute) handleRoute();
}

/* ==========================================================================
   MOUSE İLE SÜRÜKLEYEREK SAĞA-SOLA KAYDIRMA YARDIMCISI
   ========================================================================== */
function enableDragScroll(container) {
  if (!container || container.dataset.dragBound === '1') return;
  container.dataset.dragBound = '1';

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let moved = false;

  container.addEventListener('mousedown', (e) => {
    if (e.target.closest('button, a, input')) return;
    isDown = true;
    moved = false;
    startX = e.pageX - container.offsetLeft;
    scrollLeft = container.scrollLeft;
  });

  window.addEventListener('mouseup', () => {
    isDown = false;
  });

  container.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 1.35;
    if (Math.abs(walk) > 6) moved = true;
    if (moved) {
      e.preventDefault();
      container.scrollLeft = scrollLeft - walk;
    }
  });

  container.addEventListener(
    'click',
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    },
    true
  );
}

/* ==========================================================================
   1. 3'LÜ TEMA SİSTEMİ (MYH BORDO / TAKTİK KOYU / KURUMSAL AÇIK) & DİL
   ========================================================================== */
function applyTheme() {
  document.body.classList.toggle('light-mode', state.theme === 'light');
  document.body.classList.toggle('tactical-dark', state.theme === 'tactical');
  const themeText =
    state.theme === 'crimson' ? 'BORDO' : state.theme === 'tactical' ? 'TAKTİK' : 'AÇIK';
  const lbl = document.getElementById('theme-mode-label');
  if (lbl) lbl.textContent = themeText;
  const drawerLbl = document.getElementById('drawer-theme-label');
  if (drawerLbl) drawerLbl.textContent = themeText;
  localStorage.setItem('hmku_myh_theme', state.theme);
}

function cycleTheme() {
  const order = ['crimson', 'tactical', 'light'];
  const idx = order.indexOf(state.theme);
  state.theme = order[(idx + 1) % order.length];
  applyTheme();
}

function applyI18n() {
  const dict = UI_STRINGS[state.lang];
  document.documentElement.lang = state.lang;
  const upperLang = state.lang.toUpperCase();
  document.getElementById('lang-label').textContent = upperLang;
  const drawerLang = document.getElementById('drawer-lang-label');
  if (drawerLang) drawerLang.textContent = upperLang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  localStorage.setItem('hmku_myh_lang', state.lang);
}

/* ==========================================================================
   2. ÜST CANLI DUYURU ŞERİDİ & ANA SAYFA DUYURULAR / AÇIK BAŞVURULAR BÖLÜMÜ
   ========================================================================== */
function renderTopAnnouncementBar() {
  const bar = document.getElementById('top-announcement-bar');
  const navPill = document.getElementById('nav-active-calls-badge');
  const openEvents = state.eventRegistrations.filter((r) => r.status === 'open');
  const activeCallsCount = (state.mgmtRecruitment.isOpen ? 1 : 0) + openEvents.length;

  if (navPill) {
    navPill.textContent = String(activeCallsCount);
    navPill.hidden = activeCallsCount === 0;
  }

  const bannerItems = [];
  if (state.mgmtRecruitment.isOpen && state.mgmtRecruitment.showInTopBanner) {
    bannerItems.push(`
      <span class="top-ann-pill">
        <span class="top-ann-tag">YÖNETİM ALIMI</span>
        <span>${escapeHtml(state.mgmtRecruitment.periodTitle)} · Son: ${escapeHtml(state.mgmtRecruitment.deadline)}</span>
        <a href="#/basvuru/yonetim" class="top-ann-cta">Başvuru Formu →</a>
      </span>
    `);
  }

  const featuredOpenReg = openEvents.find((r) => r.showInTopBanner) || openEvents[0];
  if (featuredOpenReg) {
    bannerItems.push(`
      <span class="top-ann-pill">
        <span class="top-ann-tag">ETKİNLİK KAYDI</span>
        <span>${escapeHtml(featuredOpenReg.title)}</span>
        <a href="#/basvuru/etkinlik/${escapeHtml(featuredOpenReg.id)}" class="top-ann-cta">Kaydol →</a>
      </span>
    `);
  }

  if (bannerItems.length === 0) {
    bar.hidden = true;
    return;
  }

  bar.hidden = false;
  bar.innerHTML = `
    <div class="myh-container top-ann-inner">
      <div class="top-ann-items">${bannerItems.join('')}</div>
      <a href="#/basvuru/etkinlik" class="top-ann-cta">Başvuru Merkezi (${activeCallsCount} Açık Çağrı) →</a>
    </div>
  `;
}

function renderAnnouncementsHub() {
  const liveWrap = document.getElementById('live-recruitment-cards');
  const gridWrap = document.getElementById('announcements-cards-grid');
  if (!liveWrap || !gridWrap) return;

  const primaryReg =
    state.eventRegistrations.find((r) => r.status === 'open') || state.eventRegistrations[0];

  let eventCallHtml = '';
  if (primaryReg) {
    const localCnt = state.submissions.filter(
      (s) => s.category === 'etkinlik' && s.targetId === primaryReg.id
    ).length;
    const totalCnt = Number(primaryReg.registeredBase || 0) + localCnt;
    const quota = Math.max(1, Number(primaryReg.quota || 100));
    const pct = Math.min(100, Math.round((totalCnt / quota) * 100));
    const isOpen = primaryReg.status === 'open' && totalCnt < quota;

    eventCallHtml = `
      <article class="live-call-card ${isOpen ? '' : 'is-closed-call'}">
        <div class="lc-top">
          <span class="cp-status ${isOpen ? 'st-open' : 'st-closed'}">
            ${isOpen ? 'ETKİNLİK KATILIMCI KAYDI AÇIK' : 'KAYIT KAPALI / KONTENJAN DOLU'}
          </span>
          <span style="font-size:12px;font-weight:700;color:#9d3731;display:inline-flex;align-items:center;gap:5px;">
            ${Icons.calendar}
            <span>${escapeHtml(primaryReg.eventDate)}</span>
          </span>
        </div>
        <h3>${escapeHtml(primaryReg.title)}</h3>
        <p>${escapeHtml(primaryReg.summary)}</p>
        <div class="quota-meter-box">
          <div class="qm-row">
            <strong>Katılımcı Kontenjanı (${escapeHtml(primaryReg.location)})</strong>
            <span>${totalCnt} / ${quota} Kişi</span>
          </div>
          <div class="qm-bar"><div class="qm-fill" style="width:${pct}%"></div></div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:auto;padding-top:6px;">
          <a href="#/basvuru/etkinlik/${escapeHtml(primaryReg.id)}" class="btn-card-primary" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">
            <span>${isOpen ? 'Site İçi Etkinlik Kayıt Formunu Aç' : 'Diğer Açık Etkinlikleri İncele'}</span>
            ${Icons.arrowRight}
          </a>
        </div>
      </article>
    `;
  }

  const mgmt = state.mgmtRecruitment;
  const mgmtCallHtml = `
    <article class="live-call-card ${mgmt.isOpen ? '' : 'is-closed-call'}">
      <div class="lc-top">
        <span class="cp-status ${mgmt.isOpen ? 'st-open' : 'st-closed'}">
          ${mgmt.isOpen ? 'YÖNETİM & KOORDİNATÖRLÜK BAŞVURUSU AÇIK' : 'YÖNETİM BAŞVURU DÖNEMİ KAPALI'}
        </span>
        <span style="font-size:12px;font-weight:700;color:#9d3731;">Son Başvuru: ${escapeHtml(mgmt.deadline)}</span>
      </div>
      <h3>${escapeHtml(mgmt.periodTitle)}</h3>
      <p>${escapeHtml(mgmt.summary)}</p>
      <div class="sp-partners-chips" style="margin:4px 0;">
        ${(mgmt.openRoles || []).slice(0, 4).map((r) => `<span>${escapeHtml(r)}</span>`).join('')}
        ${(mgmt.openRoles || []).length > 4 ? `<span>+${mgmt.openRoles.length - 4} Kadro Daha</span>` : ''}
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:auto;padding-top:6px;">
        <a href="#/basvuru/yonetim" class="btn-card-primary" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">
          <span>${mgmt.isOpen ? 'Yönetim & Koordinatörlük Başvurusu Yap' : 'Dönem Bilgilerini Görüntüle'}</span>
          ${Icons.arrowRight}
        </a>
      </div>
    </article>
  `;

  liveWrap.innerHTML = eventCallHtml + mgmtCallHtml;

  const filteredAnns =
    state.annFilter === 'all'
      ? state.announcements
      : state.announcements.filter((a) => a.type === state.annFilter);

  gridWrap.innerHTML = filteredAnns
    .map((ann) => {
      let href = '#/basvuru/etkinlik';
      if (ann.targetRoute === 'yonetim') href = '#/basvuru/yonetim';
      else if (ann.targetRoute === 'etkinlik') {
        href = ann.targetId ? `#/basvuru/etkinlik/${ann.targetId}` : '#/basvuru/etkinlik';
      } else if (ann.targetRoute === 'gallery') {
        href = '#etkinlikler';
      }

      return `
        <article class="ann-item-card ${ann.status === 'active' ? 'ann-active' : ''}">
          <div class="ann-meta">
            <span>${escapeHtml(ann.badge)}</span>
            <span>${escapeHtml(ann.date)}</span>
          </div>
          <h4>${escapeHtml(ann.title)}</h4>
          <p>${escapeHtml(ann.summary)}</p>
          <a
            href="${escapeHtml(href)}"
            class="${ann.status === 'active' ? 'btn-card-primary' : 'btn-card-lightbox'}"
            ${ann.targetRoute === 'gallery' && ann.targetId ? `data-ann-gallery="${escapeHtml(ann.targetId)}"` : ''}
          >
            ${escapeHtml(ann.ctaLabel || 'Detayları Gör')}
          </a>
        </article>
      `;
    })
    .join('');

  gridWrap.querySelectorAll('[data-ann-gallery]').forEach((a) => {
    a.addEventListener('click', () => {
      const targetEvId = a.dataset.annGallery;
      if (state.events.some((ev) => ev.id === targetEvId)) {
        state.activeCategory = 'all';
        state.selectedEventId = targetEvId;
        renderEventCategoryTabs();
        renderFeaturedEventSpotlight();
        renderHorizontalEventsDeck();
      }
    });
  });
}

/* ==========================================================================
   3. HERO SLIDER & 4 ALT SEKME
   ========================================================================== */
function renderHero() {
  const slide = HERO_TABS[state.heroIndex];
  const isEn = state.lang === 'en';
  const contentEl = document.getElementById('hero-slide-content');
  const tabsEl = document.getElementById('hero-bottom-tabs');

  const paragraphs = (isEn ? slide.paragraphsEn : slide.paragraphsTr)
    .map((p) => `<p class="hero-slide-p">${escapeHtml(p)}</p>`)
    .join('');

  const highlights = (isEn ? slide.highlightsEn : slide.highlightsTr)
    .map((h) => `<div class="hero-hl-item">${Icons.star}<span>${escapeHtml(h)}</span></div>`)
    .join('');

  contentEl.innerHTML = `
    <span class="hero-eyebrow">${escapeHtml(isEn ? slide.eyebrowEn : slide.eyebrowTr)}</span>
    <h1 class="hero-slide-title">${escapeHtml(isEn ? slide.titleEn : slide.titleTr)}</h1>
    ${paragraphs}
    <div class="hero-highlights-grid">${highlights}</div>
    <div class="hero-cta-row">
      <a href="#/basvuru/etkinlik" class="btn-cream-solid">
        <span>${isEn ? 'Event & Board Applications' : 'Etkinlik Kayıt & Başvurular'}</span>
        ${Icons.arrowRight}
      </a>
      <a href="#yetkinlik-analizi" class="btn-cream-outline">
        <span>${isEn ? 'Competency Diagnostic' : 'Yetkinlik Yol Haritanı Çıkar'}</span>
      </a>
    </div>
  `;

  tabsEl.innerHTML = HERO_TABS.map(
    (tab, idx) => `
      <button
        type="button"
        role="tab"
        aria-selected="${idx === state.heroIndex}"
        class="hero-tab-btn ${idx === state.heroIndex ? 'is-active' : ''}"
        data-hero-idx="${idx}"
      >
        <span>${escapeHtml(isEn ? tab.tabLabelEn : tab.tabLabelTr)}</span>
        <span aria-hidden="true">&gt;</span>
      </button>
    `
  ).join('');

  tabsEl.querySelectorAll('[data-hero-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.heroIndex = Number(btn.dataset.heroIdx);
      renderHero();
    });
  });
}

/* ==========================================================================
   4. SAĞA KAYDIRMALI FAALİYET BELGESELİ, OTOMATİK AKIŞ & 9 KONUŞMACI DOSYASI
   ========================================================================== */
function getFilteredEvents() {
  if (state.activeCategory === 'all') return state.events;
  return state.events.filter((ev) => ev.category === state.activeCategory);
}

function renderEventCategoryTabs() {
  const isEn = state.lang === 'en';
  const wrap = document.getElementById('event-category-tabs');

  wrap.innerHTML = EVENT_CATEGORIES.map((cat) => {
    const count =
      cat.id === 'all'
        ? state.events.length
        : state.events.filter((e) => e.category === cat.id).length;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${state.activeCategory === cat.id}"
        class="filter-tab-btn ${state.activeCategory === cat.id ? 'is-active' : ''}"
        data-cat-id="${cat.id}"
      >
        ${escapeHtml(isEn ? cat.labelEn : cat.labelTr)} (${count})
      </button>
    `;
  }).join('');

  wrap.querySelectorAll('[data-cat-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.catId;
      const filtered = getFilteredEvents();
      if (!filtered.some((e) => e.id === state.selectedEventId) && filtered[0]) {
        state.selectedEventId = filtered[0].id;
      }
      renderEventCategoryTabs();
      renderFeaturedEventSpotlight();
      renderHorizontalEventsDeck();
    });
  });
}

function stopFilmstripTimer() {
  if (state.filmstripTimer) {
    clearInterval(state.filmstripTimer);
    state.filmstripTimer = null;
  }
}

function renderFeaturedEventSpotlight() {
  stopFilmstripTimer();
  const isEn = state.lang === 'en';
  const container = document.getElementById('featured-event-spotlight');
  const ev = state.events.find((e) => e.id === state.selectedEventId) || state.events[0];
  if (!ev) {
    container.innerHTML = `<p>Henüz etkinlik bulunmuyor. Yönetim Panelinden yeni etkinlik ekleyebilirsiniz.</p>`;
    return;
  }

  const photosHtml = ev.photos
    .map(
      (src, idx) => `
        <figure class="filmstrip-frame" data-open-lb="${escapeHtml(ev.id)}" data-photo-idx="${idx}">
          <img
            src="${escapeHtml(src)}"
            alt="${escapeHtml(ev.titleTr)} - Kare ${idx + 1}"
            loading="${idx < 4 ? 'eager' : 'lazy'}"
            onerror="this.onerror=null;this.src='${escapeHtml(ev.fallbackCover || './images/brand/mkumyh-club-emblem.svg')}';"
          />
          <span class="frame-index-pill">KARE ${String(idx + 1).padStart(2, '0')} / ${String(ev.photos.length).padStart(2, '0')}</span>
          <span class="frame-zoom-pill">Tam Ekran</span>
        </figure>
      `
    )
    .join('');

  container.innerHTML = `
    <div class="spotlight-top-grid">
      <div>
        <div class="sp-meta-row">
          ${ev.docCode ? `<span class="cp-status st-closed">${escapeHtml(ev.docCode)}</span>` : ''}
          <span class="sp-badge">${escapeHtml(isEn ? ev.badgeEn || ev.badgeTr : ev.badgeTr)}</span>
          <span class="sp-date-loc" style="display:inline-flex;align-items:center;gap:5px;">
            ${Icons.calendar}<span>${escapeHtml(isEn ? ev.dateEn || ev.dateTr : ev.dateTr)}</span>
          </span>
        </div>
        <h3 class="sp-title">${escapeHtml(isEn ? ev.titleEn || ev.titleTr : ev.titleTr)}</h3>
        <p class="sp-desc">${escapeHtml(ev.fullDescriptionTr)}</p>
      </div>

      <div class="sp-side-details">
        <div class="sp-detail-item">
          <strong>${isEn ? 'Location / Venue' : 'Yerleşke / Mekân'}</strong>
          <span>${escapeHtml(isEn ? ev.locationEn || ev.locationTr : ev.locationTr)}</span>
        </div>
        <div class="sp-detail-item">
          <strong>${isEn ? 'Impact & Scope' : 'Faaliyet Çıktısı'}</strong>
          <span>${escapeHtml(ev.metrics)}</span>
        </div>
        <div class="sp-detail-item">
          <strong>${isEn ? 'Partners & Contributors' : 'Paydaşlar & Katkı Sunanlar'}</strong>
          <div class="sp-partners-chips">
            ${(ev.partners || []).slice(0, 6).map((p) => `<span>${escapeHtml(p)}</span>`).join('')}
            ${(ev.partners || []).length > 6 ? `<span>+${ev.partners.length - 6}</span>` : ''}
          </div>
        </div>
        <div class="sp-actions-row">
          <button type="button" class="btn-card-primary" id="sp-open-full-lb-btn">
            ${isEn ? `Full Screen Archive (${ev.photos.length})` : `Tam Ekran Galeri (${ev.photos.length} Kare)`}
          </button>
          ${
            ev.hasSpeakerRoster
              ? `<button type="button" class="btn-card-lightbox" id="sp-open-speakers-btn">9 Konuşmacı Dosyası</button>`
              : ''
          }
          <a href="${escapeHtml(ev.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="btn-card-lightbox">
            Instagram ↗
          </a>
        </div>
      </div>
    </div>

    <div class="filmstrip-toolbar">
      <div class="filmstrip-label">
        ${Icons.camera}
        <span>BELGESEL FOTOĞRAF ŞERİDİ (${ev.photos.length} KARE) — Sağa doğru kaydırarak inceleyin</span>
      </div>
      <div class="filmstrip-controls">
        <button type="button" class="btn-outline-dark btn-sm" id="filmstrip-autoplay-btn">
          ${state.filmstripAutoPlay ? 'Akışı Durdur' : 'Otomatik Akış'}
        </button>
        <button type="button" class="square-arrow-btn" id="filmstrip-prev-btn" aria-label="Fotoğrafları Sola Kaydır">
          <svg viewBox="0 0 28 28" width="28" height="28">
            <path d="M18.6 14H9.4M12.8 9.2L9.4 14l3.4 4.8" stroke="#FBEFDD" stroke-width="1.6" fill="none"/>
          </svg>
        </button>
        <button type="button" class="square-arrow-btn" id="filmstrip-next-btn" aria-label="Fotoğrafları Sağa Kaydır">
          <svg viewBox="0 0 28 28" width="28" height="28">
            <path d="M9.4 14h9.2M15.2 9.2L18.6 14l-3.4 4.8" stroke="#FBEFDD" stroke-width="1.6" fill="none"/>
          </svg>
        </button>
      </div>
    </div>

    <div class="spotlight-photo-strip" id="spotlight-photo-strip" tabindex="0">
      ${photosHtml}
    </div>
  `;

  const strip = document.getElementById('spotlight-photo-strip');
  enableDragScroll(strip);

  if (state.filmstripAutoPlay) {
    state.filmstripTimer = setInterval(() => {
      if (!strip) return;
      if (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 10) {
        strip.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        strip.scrollBy({ left: 330, behavior: 'smooth' });
      }
    }, 2600);
  }

  document.getElementById('filmstrip-autoplay-btn').addEventListener('click', () => {
    state.filmstripAutoPlay = !state.filmstripAutoPlay;
    renderFeaturedEventSpotlight();
  });

  document.getElementById('filmstrip-prev-btn').addEventListener('click', () => {
    strip.scrollBy({ left: -640, behavior: 'smooth' });
  });
  document.getElementById('filmstrip-next-btn').addEventListener('click', () => {
    strip.scrollBy({ left: 640, behavior: 'smooth' });
  });
  document.getElementById('sp-open-full-lb-btn').addEventListener('click', () => {
    openLightbox(ev.id, 0);
  });

  const spkBtn = document.getElementById('sp-open-speakers-btn');
  if (spkBtn) {
    spkBtn.addEventListener('click', openSpeakersModal);
  }

  container.querySelectorAll('[data-open-lb]').forEach((frame) => {
    frame.addEventListener('click', () => {
      openLightbox(frame.dataset.openLb, Number(frame.dataset.photoIdx));
    });
  });
}

function openSpeakersModal() {
  const modal = document.getElementById('speakers-modal');
  const grid = document.getElementById('speakers-roster-grid');
  grid.innerHTML = ZIRVE_26_SPEAKERS.map(
    (s) => `
      <article class="speaker-dossier-card">
        <img src="${escapeHtml(s.poster)}" alt="${escapeHtml(s.name)}" />
        <div class="sdc-body">
          <small>${escapeHtml(s.handle)}</small>
          <h4>${escapeHtml(s.name)}</h4>
          <p>${escapeHtml(s.topic)}</p>
        </div>
      </article>
    `
  ).join('');
  modal.hidden = false;
}

function renderHorizontalEventsDeck() {
  const isEn = state.lang === 'en';
  const list = getFilteredEvents();
  const track = document.getElementById('horizontal-events-track');
  const countBadge = document.getElementById('events-count-badge');
  countBadge.textContent = `(${list.length} ${isEn ? 'Records' : 'Kayıt'})`;

  track.innerHTML = list
    .map((ev) => {
      const isSelected = ev.id === state.selectedEventId;
      const slidesHtml = ev.photos
        .map(
          (src, idx) => `
            <div class="card-photo-slide" data-card-lb="${escapeHtml(ev.id)}" data-photo-idx="${idx}">
              <img
                src="${escapeHtml(src)}"
                alt="${escapeHtml(ev.titleTr)} - ${idx + 1}"
                loading="lazy"
                onerror="this.onerror=null;this.src='${escapeHtml(ev.fallbackCover || './images/brand/mkumyh-club-emblem.svg')}';"
              />
            </div>
          `
        )
        .join('');

      return `
        <article class="event-slide-card ${isSelected ? 'is-selected' : ''}" data-card-id="${escapeHtml(ev.id)}">
          <div class="card-mini-carousel">
            <span class="card-photo-badge">${escapeHtml(ev.docCode ? `${ev.docCode} · ` : '')}${escapeHtml(isEn ? ev.dateEn || ev.dateTr : ev.dateTr)}</span>
            <span class="card-photo-count" data-counter-for="${escapeHtml(ev.id)}">01 / ${String(ev.photos.length).padStart(2, '0')}</span>
            <div class="card-photos-rail" data-rail-for="${escapeHtml(ev.id)}">
              ${slidesHtml}
            </div>
            ${
              ev.photos.length > 1
                ? `
              <div class="card-mini-nav">
                <button type="button" class="card-mini-btn" data-mini-prev="${escapeHtml(ev.id)}" aria-label="Önceki Fotoğraf">‹</button>
                <button type="button" class="card-mini-btn" data-mini-next="${escapeHtml(ev.id)}" aria-label="Sonraki Fotoğraf">›</button>
              </div>
            `
                : ''
            }
          </div>

          <div class="card-body">
            <div class="card-date-loc">
              <span>${escapeHtml(isEn ? ev.locationEn || ev.locationTr : ev.locationTr)}</span>
            </div>
            <h4 class="card-title">${escapeHtml(isEn ? ev.titleEn || ev.titleTr : ev.titleTr)}</h4>
            <p class="card-summary">${escapeHtml(ev.summaryTr)}</p>
            <div class="card-metrics">${escapeHtml(ev.metrics)}</div>
            <div class="card-footer-btns">
              <button type="button" class="btn-card-primary" data-focus-event="${escapeHtml(ev.id)}">
                ${isSelected ? 'Yukarıda Açık (Şeridi Kaydır)' : `Albümü & Öyküyü Aç (${ev.photos.length})`}
              </button>
              <button type="button" class="btn-card-lightbox" data-zoom-event="${escapeHtml(ev.id)}" title="Tam Ekran Aç">
                ${Icons.expand}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  enableDragScroll(track);

  track.querySelectorAll('[data-rail-for]').forEach((rail) => {
    const evId = rail.dataset.railFor;
    const ev = state.events.find((e) => e.id === evId);
    const counter = track.querySelector(`[data-counter-for="${evId}"]`);
    rail.addEventListener('scroll', () => {
      if (!counter || !rail.clientWidth || !ev) return;
      const idx = Math.min(ev.photos.length, Math.max(1, Math.round(rail.scrollLeft / rail.clientWidth) + 1));
      counter.textContent = `${String(idx).padStart(2, '0')} / ${String(ev.photos.length).padStart(2, '0')}`;
    });
  });

  track.querySelectorAll('[data-mini-prev]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const rail = track.querySelector(`[data-rail-for="${btn.dataset.miniPrev}"]`);
      if (rail) rail.scrollBy({ left: -rail.clientWidth, behavior: 'smooth' });
    });
  });

  track.querySelectorAll('[data-mini-next]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const rail = track.querySelector(`[data-rail-for="${btn.dataset.miniNext}"]`);
      if (rail) rail.scrollBy({ left: rail.clientWidth, behavior: 'smooth' });
    });
  });

  track.querySelectorAll('[data-focus-event]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedEventId = btn.dataset.focusEvent;
      renderFeaturedEventSpotlight();
      renderHorizontalEventsDeck();
      document.getElementById('featured-event-spotlight').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  track.querySelectorAll('[data-zoom-event]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(btn.dataset.zoomEvent, 0));
  });

  track.querySelectorAll('[data-card-lb]').forEach((slide) => {
    slide.addEventListener('click', () => {
      openLightbox(slide.dataset.cardLb, Number(slide.dataset.photoIdx));
    });
  });

  updateEventsScrollProgress();
}

function updateEventsScrollProgress() {
  const track = document.getElementById('horizontal-events-track');
  const bar = document.getElementById('events-scroll-progress');
  if (!track || !bar) return;
  const max = track.scrollWidth - track.clientWidth;
  if (max <= 0) {
    bar.style.width = '100%';
    return;
  }
  const pct = 20 + (track.scrollLeft / max) * 80;
  bar.style.width = `${Math.min(100, Math.max(20, pct))}%`;
}

/* ==========================================================================
   5. PROJE PAZARI, BASIN/LOGO KİTİ VE MEKÂN KOORDİNAT REHBERİ
   ========================================================================== */
function renderProjectsBoard() {
  const grid = document.getElementById('projects-board-grid');
  if (!grid) return;

  grid.innerHTML = state.projectTeams
    .map(
      (p) => `
      <article class="project-board-card">
        <div class="pbc-head">
          <span class="cp-status ${p.status === 'open' ? 'st-open' : 'st-closed'}">${escapeHtml(p.code)} · ${escapeHtml(p.program)}</span>
          <span class="pbc-unit">${escapeHtml(p.leadUnit)}</span>
        </div>
        <h3 class="pbc-title">${escapeHtml(p.title)}</h3>
        <p class="pbc-summary">${escapeHtml(p.summary)}</p>
        <div>
          <span class="box-kicker" style="margin-bottom:5px;">ARANAN GÖREV ROLLERİ</span>
          <div class="pbc-roles">
            ${(p.neededRoles || []).map((r) => `<span>${escapeHtml(r)}</span>`).join('')}
          </div>
        </div>
        <div class="pbc-foot">
          <span class="pbc-commit">${escapeHtml(p.commitment)}</span>
          <a href="#/basvuru/proje/${escapeHtml(p.id)}" class="btn-card-primary" style="flex:0 0 auto;padding:9px 16px;">
            ${p.status === 'open' ? 'Takıma Başvur →' : 'İlan Detayı'}
          </a>
        </div>
      </article>
    `
    )
    .join('');
}

function renderPressAndVenues() {
  const swatchesEl = document.getElementById('brand-swatches-row');
  const assetsEl = document.getElementById('brand-assets-list');
  const venuesEl = document.getElementById('venues-list');
  if (!swatchesEl || !assetsEl || !venuesEl) return;

  swatchesEl.innerHTML = BRAND_PRESS_KIT.colors
    .map(
      (c) => `
      <div class="swatch-box" data-copy-hex="${escapeHtml(c.hex)}" title="Kopyalamak için tıklayın">
        <div class="swatch-color" style="background:${escapeHtml(c.hex)}"></div>
        <strong>${escapeHtml(c.hex)}</strong>
        <span>${escapeHtml(c.name)}</span>
      </div>
    `
    )
    .join('');

  swatchesEl.querySelectorAll('[data-copy-hex]').forEach((box) => {
    box.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(box.dataset.copyHex);
        const st = box.querySelector('strong');
        const orig = st.textContent;
        st.textContent = 'KOPYALANDI';
        setTimeout(() => {
          st.textContent = orig;
        }, 1400);
      } catch (_) {}
    });
  });

  assetsEl.innerHTML = BRAND_PRESS_KIT.assets
    .map(
      (a) => `
      <div class="brand-asset-row">
        <div>
          <strong>${escapeHtml(a.title)}</strong>
          <span>${escapeHtml(a.desc)}</span>
        </div>
        <a href="${escapeHtml(a.path)}" download="${escapeHtml(a.filename)}" class="btn-card-primary" style="flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;">
          ${Icons.download}
          <span>SVG İndir</span>
        </a>
      </div>
    `
    )
    .join('');

  venuesEl.innerHTML = CAMPUS_VENUES.map(
    (v) => `
      <div class="venue-row">
        <div>
          <strong>${escapeHtml(v.code)} · ${escapeHtml(v.name)}</strong>
          <span>${escapeHtml(v.subtitle)}</span><br/>
          <span>${escapeHtml(v.address)}</span><br/>
          <span class="venue-coords">${escapeHtml(v.coords)}</span>
        </div>
        <a href="${escapeHtml(v.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn-card-lightbox" style="flex:0 0 auto;white-space:nowrap;">
          Haritada Aç ↗
        </a>
      </div>
    `
  ).join('');
}

/* ==========================================================================
   6. TAM EKRAN LIGHTBOX
   ========================================================================== */
function openLightbox(eventId, photoIndex = 0) {
  state.lightbox.open = true;
  state.lightbox.eventId = eventId;
  state.lightbox.photoIndex = photoIndex;
  document.getElementById('lightbox-modal').hidden = false;
  document.body.style.overflow = 'hidden';
  renderLightbox();
}

function closeLightbox() {
  state.lightbox.open = false;
  document.getElementById('lightbox-modal').hidden = true;
  document.body.style.overflow = '';
}

function renderLightbox() {
  const ev = state.events.find((e) => e.id === state.lightbox.eventId) || state.events[0];
  if (!ev) return;
  const idx = ((state.lightbox.photoIndex % ev.photos.length) + ev.photos.length) % ev.photos.length;
  state.lightbox.photoIndex = idx;

  document.getElementById('lb-counter').textContent = `KARE ${String(idx + 1).padStart(2, '0')} / ${String(ev.photos.length).padStart(2, '0')} · ${ev.dateTr}`;
  document.getElementById('lb-title').textContent = ev.titleTr;
  document.getElementById('lb-ig-link').href = ev.instagramUrl;
  document.getElementById('lb-desc').textContent = ev.fullDescriptionTr;

  const mainImg = document.getElementById('lb-main-img');
  mainImg.onerror = () => {
    mainImg.onerror = null;
    mainImg.src = ev.fallbackCover || './images/brand/mkumyh-club-emblem.svg';
  };
  mainImg.src = ev.photos[idx];
  mainImg.alt = `${ev.titleTr} - Kare ${idx + 1}`;

  const thumbs = document.getElementById('lb-thumbs-strip');
  thumbs.innerHTML = ev.photos
    .map(
      (src, i) => `
        <button type="button" class="lb-thumb ${i === idx ? 'is-active' : ''}" data-lb-idx="${i}">
          <img src="${escapeHtml(src)}" alt="Kare ${i + 1}" onerror="this.onerror=null;this.src='${escapeHtml(ev.fallbackCover || './images/brand/mkumyh-club-emblem.svg')}';" />
        </button>
      `
    )
    .join('');

  thumbs.querySelectorAll('[data-lb-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lightbox.photoIndex = Number(btn.dataset.lbIdx);
      renderLightbox();
    });
  });

  const activeThumb = thumbs.querySelector('.lb-thumb.is-active');
  if (activeThumb) activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

/* ==========================================================================
   7. EKOSİSTEM, KOMİTELER, SAYILARLA, YÖNETİM EKİBİ, PAYDAŞLAR & SSS
   ========================================================================== */
function renderPillarCards() {
  const isEn = state.lang === 'en';
  const grid = document.getElementById('pillar-cards-grid');

  grid.innerHTML = MYH_PILLAR_CARDS.map((card) => {
    const isExternal = card.url.startsWith('http');
    return `
      <a
        href="${escapeHtml(card.url)}"
        ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}
        class="myh-pillar-card"
      >
        <div class="pillar-vertical-badge">
          <img src="${escapeHtml(card.badgeImg)}" alt="${escapeHtml(card.titleTr)}" />
        </div>
        <div class="pillar-content">
          <div class="pillar-head-row">
            <h3>${escapeHtml(isEn ? card.titleEn : card.titleTr)}</h3>
            <span class="pillar-arrow-box">→</span>
          </div>
          <p>${escapeHtml(isEn ? card.descEn : card.descTr)}</p>
        </div>
      </a>
    `;
  }).join('');
}

function renderStreamTrack() {
  const track = document.getElementById('stream-track');

  if (state.activeStream === 'publications') {
    track.innerHTML = PUBLICATIONS_AND_GUIDES.map((pub) => {
      const isExt = pub.url.startsWith('http');
      return `
        <article class="stream-pub-card">
          <div class="stream-pub-img">
            <img src="${escapeHtml(pub.image)}" alt="${escapeHtml(pub.title)}" loading="lazy" />
          </div>
          <div class="stream-pub-body">
            <span class="stream-tag">${escapeHtml(pub.tag)}</span>
            <h4>${escapeHtml(pub.title)}</h4>
            <p>${escapeHtml(pub.desc)}</p>
            <a href="${escapeHtml(pub.url)}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn-card-primary">
              İncele ${isExt ? '↗' : '→'}
            </a>
          </div>
        </article>
      `;
    }).join('');
  } else if (state.activeStream === 'schools') {
    track.innerHTML = SSA_TECHNICAL_SCHOOLS.map(
      (sc) => `
        <article class="stream-school-card">
          <div>
            <span class="school-code">${escapeHtml(sc.badge)} · SAVUNMA AKADEMİ</span>
            <h4 style="margin-top:10px;">${escapeHtml(sc.name)}</h4>
            <p style="margin-top:6px;">${escapeHtml(sc.area)}</p>
          </div>
          <a href="${escapeHtml(sc.url)}" target="_blank" rel="noopener noreferrer" class="btn-card-primary">
            Müfredat &amp; Bilgi ↗
          </a>
        </article>
      `
    ).join('');
  } else {
    track.innerHTML = UPCOMING_ROADMAP.map(
      (rm) => `
        <article class="stream-roadmap-card">
          <div class="rm-top">
            <span class="rm-quarter">${escapeHtml(rm.quarter)}</span>
            <span class="rm-status">${escapeHtml(rm.status)}</span>
          </div>
          <h4>${escapeHtml(rm.title)}</h4>
          <p style="font-size:12.5px;font-weight:700;color:#9d3731;">${escapeHtml(rm.location)}</p>
          <p style="font-size:13.5px;color:#333;">${escapeHtml(rm.desc)}</p>
        </article>
      `
    ).join('');
  }

  track.scrollLeft = 0;
  enableDragScroll(track);
}

function renderCommittees() {
  const isEn = state.lang === 'en';
  const grid = document.getElementById('committees-grid');

  grid.innerHTML = COMMITTEES.map(
    (c) => `
      <article class="committee-card">
        <div class="com-top">
          <span class="com-code">${escapeHtml(c.code)}</span>
        </div>
        <h3>${escapeHtml(isEn ? c.titleEn : c.titleTr)}</h3>
        <div class="com-tags">
          ${c.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
        </div>
        <p>${escapeHtml(c.descTr)}</p>
        <div class="com-deliverable"><strong>Dönem Çıktıları:</strong> ${escapeHtml(c.deliverablesTr)}</div>
        <button type="button" class="com-apply-btn" data-pick-committee="${escapeHtml(c.titleTr)}">
          <span>Komite Başvurusuna Geç</span>
          <span>→</span>
        </button>
      </article>
    `
  ).join('');

  grid.querySelectorAll('[data-pick-committee]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.location.hash = '#/basvuru/yonetim';
    });
  });
}

function renderNumbers() {
  const isEn = state.lang === 'en';
  const slide = STATS_SLIDES[state.statsIndex];
  document.getElementById('numbers-category-title').textContent = isEn ? slide.categoryEn : slide.categoryTr;

  document.getElementById('numbers-columns').innerHTML = slide.items
    .map(
      (it) => `
        <div class="number-col">
          <span class="number-val">${escapeHtml(it.value)}</span>
          <span class="number-lbl">${escapeHtml(isEn ? it.labelEn : it.labelTr)}</span>
        </div>
      `
    )
    .join('');
}

function renderTeam() {
  const isEn = state.lang === 'en';
  const grid = document.getElementById('team-grid');

  grid.innerHTML = state.teamSlots
    .map((slot) => {
      const hasName = Boolean(slot.name && slot.name.trim());
      const hasPhoto = Boolean(slot.photo && slot.photo.trim());

      return `
        <article class="team-card">
          <div class="team-photo-box">
            <span class="team-unit-tag">${escapeHtml(isEn ? slot.unitEn || slot.unitTr : slot.unitTr)}</span>
            ${
              hasPhoto
                ? `<img class="member-photo" src="${escapeHtml(slot.photo)}" alt="${escapeHtml(slot.name || slot.roleTr)}" />`
                : `
                <div class="empty-avatar-placeholder">
                  <div class="empty-avatar-circle">
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.6">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                    </svg>
                  </div>
                  <span class="empty-upload-tag">${isEn ? 'Photo Pending' : 'Fotoğraf Yüklenecek'}</span>
                </div>
              `
            }
          </div>
          <div class="team-info">
            <span class="team-role">${escapeHtml(isEn ? slot.roleEn || slot.roleTr : slot.roleTr)}</span>
            <h3 class="team-name ${hasName ? '' : 'is-empty'}">
              ${hasName ? escapeHtml(slot.name) : isEn ? 'To Be Announced' : 'Bilgi Eklenecek'}
            </h3>
            <span class="team-dept">
              ${
                slot.department && slot.department.trim()
                  ? escapeHtml(slot.department)
                  : isEn
                  ? 'Hatay Mustafa Kemal University'
                  : 'Hatay Mustafa Kemal Üniversitesi'
              }
            </span>
            ${
              slot.linkedin || slot.email
                ? `
                <div class="team-social-row">
                  ${
                    slot.linkedin
                      ? `<a href="${escapeHtml(slot.linkedin)}" target="_blank" rel="noopener noreferrer" class="team-social-link">LinkedIn ↗</a>`
                      : ''
                  }
                  ${
                    slot.email
                      ? `<a href="mailto:${escapeHtml(slot.email)}" class="team-social-link">E-Posta</a>`
                      : ''
                  }
                </div>
              `
                : ''
            }
          </div>
        </article>
      `;
    })
    .join('');
}

function renderPartnersAndSponsorship() {
  document.getElementById('partners-strip').innerHTML = PARTNERS_LIST.map(
    (p) => `
      <div class="partner-tile">
        <span class="p-tag">${escapeHtml(p.tag)}</span>
        <h4>${escapeHtml(p.name)}</h4>
        <p>${escapeHtml(p.role)}</p>
      </div>
    `
  ).join('');

  document.getElementById('sponsorship-grid').innerHTML = SPONSORSHIP_TIERS.map(
    (sp) => `
      <article class="sponsor-card">
        <span class="sp-tier-badge">${escapeHtml(sp.badge)}</span>
        <h3>${escapeHtml(sp.tier)}</h3>
        <ul class="sponsor-benefits">
          ${sp.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
        </ul>
        <button type="button" class="btn-card-primary" data-sponsor-tier="${escapeHtml(sp.tier)}" style="margin-top:auto;">
          Kurumsal Görüşme Talep Et →
        </button>
      </article>
    `
  ).join('');

  document.querySelectorAll('[data-sponsor-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchFormTab('sponsor');
      const msg = document.getElementById('s-msg');
      msg.value = `${btn.dataset.sponsorTier} modeli kapsamında iş birliği görüşmesi talep ediyoruz.`;
      document.getElementById('uyelik').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function renderFaq() {
  const wrap = document.getElementById('faq-accordion');
  wrap.innerHTML = FAQ_ITEMS.map(
    (item, idx) => `
      <div class="faq-item">
        <button type="button" class="faq-q" aria-expanded="${idx === 0}" data-faq-idx="${idx}">
          <span>${escapeHtml(item.q)}</span>
          <span>${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="faq-a" ${idx === 0 ? '' : 'hidden'}>${escapeHtml(item.a)}</div>
      </div>
    `
  ).join('');

  wrap.querySelectorAll('[data-faq-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const isOpen = !answer.hidden;
      answer.hidden = isOpen;
      btn.setAttribute('aria-expanded', String(!isOpen));
      btn.lastElementChild.textContent = isOpen ? '+' : '−';
    });
  });
}

/* ==========================================================================
   8. HASH ROUTER (#/basvuru/... & #/panel)
   ========================================================================== */
function handleRoute() {
  const hash = window.location.hash || '';
  const homeView = document.getElementById('home-main-view');
  const appView = document.getElementById('application-page-view');
  const adminView = document.getElementById('admin-panel-view');

  if (hash.startsWith('#/basvuru')) {
    stopFilmstripTimer();
    const parts = hash.replace('#/basvuru', '').split('/').filter(Boolean);
    const activeTab = parts[0] || 'etkinlik';
    const campaignId = parts[1] || '';

    homeView.hidden = true;
    adminView.hidden = true;
    appView.hidden = false;

    renderApplicationPage({
      container: appView,
      activeTab,
      selectedCampaignId: campaignId,
      mgmtRecruitment: state.mgmtRecruitment,
      eventRegistrations: state.eventRegistrations,
      projectTeams: state.projectTeams,
      submissions: state.submissions,
      onNewSubmission: (rec, rerenderRoute = true) => {
        recordSubmission(rec, rerenderRoute);
      },
      onBackHome: () => {
        window.location.hash = '#duyurular';
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (hash.startsWith('#/panel')) {
    stopFilmstripTimer();
    homeView.hidden = true;
    appView.hidden = true;
    adminView.hidden = false;

    renderAdminPanel({
      container: adminView,
      events: state.events,
      mgmtRecruitment: state.mgmtRecruitment,
      eventRegistrations: state.eventRegistrations,
      announcements: state.announcements,
      projectTeams: state.projectTeams,
      submissions: state.submissions,
      teamSlots: state.teamSlots,
      onSaveEvents: (updated) => {
        state.events = updated;
        Store.saveEvents(updated);
        state.selectedEventId = updated[0]?.id || '';
        renderAll();
      },
      onResetEvents: () => {
        state.events = Store.resetEvents();
        state.selectedEventId = state.events[0]?.id || '';
        renderAll();
      },
      onSaveMgmtRecruitment: (updated) => {
        state.mgmtRecruitment = updated;
        Store.saveMgmtRecruitment(updated);
        renderTopAnnouncementBar();
        renderAnnouncementsHub();
      },
      onSaveEventRegistrations: (updated) => {
        state.eventRegistrations = updated;
        Store.saveEventRegistrations(updated);
        renderTopAnnouncementBar();
        renderAnnouncementsHub();
      },
      onSaveAnnouncements: (updated) => {
        state.announcements = updated;
        Store.saveAnnouncements(updated);
        renderAnnouncementsHub();
      },
      onSaveProjects: (updated) => {
        state.projectTeams = updated;
        Store.saveProjects(updated);
        renderProjectsBoard();
      },
      onResetProjects: () => {
        state.projectTeams = Store.resetProjects();
        renderProjectsBoard();
      },
      onSaveSubmissions: (updated) => {
        state.submissions = updated;
        Store.saveSubmissions(updated);
        renderAnnouncementsHub();
      },
      onSaveTeam: (updated) => {
        state.teamSlots = updated;
        Store.saveTeam(updated);
        renderTeam();
      },
      onResetTeam: () => {
        state.teamSlots = Store.resetTeam();
        renderTeam();
      },
      onFullRestore: () => {
        reloadStateFromStore();
        renderAll();
      },
      onClosePanel: () => {
        window.location.hash = '#kurumsal';
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  appView.hidden = true;
  adminView.hidden = true;
  homeView.hidden = false;

  if (hash && hash.startsWith('#') && !hash.startsWith('#/')) {
    const targetEl = document.querySelector(hash);
    if (targetEl) {
      setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth' }), 30);
    }
  }
}

/* ==========================================================================
   9. KOMUT PALETİ (CTRL+K) VE OLAY DİNLEYİCİLERİ
   ========================================================================== */
function buildSearchIndex() {
  const items = [
    {
      type: 'BAŞVURU MERKEZİ',
      title: 'Etkinlik Katılımcı Kayıt Sayfası',
      sub: 'Açık zirve ve atölyelere kaydolun, PNG giriş belgenizi indirin',
      action: () => {
        window.location.hash = '#/basvuru/etkinlik';
      }
    },
    {
      type: 'BAŞVURU MERKEZİ',
      title: state.mgmtRecruitment.periodTitle,
      sub: `Durum: ${state.mgmtRecruitment.isOpen ? 'AÇIK' : 'KAPALI'} · Son: ${state.mgmtRecruitment.deadline}`,
      action: () => {
        window.location.hash = '#/basvuru/yonetim';
      }
    },
    {
      type: 'BELGE DOĞRULAMA',
      title: 'Başvuru Durumu Sorgula & Giriş Belgesi İndir',
      sub: 'Referans kodunuz veya öğrenci numaranızla sorgulama yapın',
      action: () => {
        window.location.hash = '#/basvuru/sorgula';
      }
    },
    {
      type: 'YÖNETİCİ PANELİ',
      title: 'Kulüp Yönetim Paneli (Etkinlik, Duyuru, Proje & Excel)',
      sub: 'İçerik yönetim merkezi',
      action: () => {
        window.location.hash = '#/panel';
      }
    }
  ];

  state.projectTeams.forEach((p) => {
    items.push({
      type: `PROJE TAKIMI · ${p.program}`,
      title: `${p.code} · ${p.title}`,
      sub: `Roller: ${(p.neededRoles || []).join(', ')}`,
      action: () => {
        window.location.hash = `#/basvuru/proje/${p.id}`;
      }
    });
  });

  state.events.forEach((ev) => {
    items.push({
      type: `FAALİYET ARŞİVİ · ${ev.docCode || ''}`,
      title: ev.titleTr,
      sub: `${ev.dateTr} · ${ev.locationTr}`,
      action: () => {
        window.location.hash = '#etkinlikler';
        state.activeCategory = 'all';
        state.selectedEventId = ev.id;
        renderEventCategoryTabs();
        renderFeaturedEventSpotlight();
        renderHorizontalEventsDeck();
      }
    });
  });

  SSA_TECHNICAL_SCHOOLS.forEach((s) => {
    items.push({
      type: 'SAVUNMA SANAYİİ AKADEMİ TEKNİK OKULU',
      title: `${s.badge} · ${s.name}`,
      sub: s.area,
      action: () => {
        window.location.hash = '#ekosistem';
        state.activeStream = 'schools';
        document.querySelectorAll('.stream-tab').forEach((t) => {
          t.classList.toggle('is-active', t.dataset.stream === 'schools');
        });
        renderStreamTrack();
      }
    });
  });

  return items;
}

function switchFormTab(tabName) {
  document.querySelectorAll('[data-formtab]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.formtab === tabName);
  });
  document.getElementById('member-application-form').hidden = tabName !== 'member';
  document.getElementById('sponsor-application-form').hidden = tabName !== 'sponsor';
}

function bindGlobalEvents() {
  window.addEventListener('hashchange', handleRoute);

  document.querySelectorAll('[data-home-anchor]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const anchor = a.dataset.homeAnchor;
      if (window.location.hash.startsWith('#/')) {
        e.preventDefault();
        window.location.hash = anchor;
      }
    });
  });

  document.querySelectorAll('[data-ann-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.annFilter = btn.dataset.annFilter;
      document.querySelectorAll('[data-ann-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderAnnouncementsHub();
    });
  });

  document.getElementById('theme-toggle-btn').addEventListener('click', cycleTheme);
  document.getElementById('drawer-theme-btn')?.addEventListener('click', cycleTheme);

  const toggleLanguage = () => {
    state.lang = state.lang === 'tr' ? 'en' : 'tr';
    applyI18n();
    renderAll();
  };
  document.getElementById('lang-toggle-btn').addEventListener('click', toggleLanguage);
  document.getElementById('drawer-lang-btn')?.addEventListener('click', toggleLanguage);

  // Sağ Çekmece Menü
  const drawer = document.getElementById('drawer-backdrop');
  document.getElementById('open-drawer-btn').addEventListener('click', () => {
    drawer.hidden = false;
  });
  document.getElementById('close-drawer-btn').addEventListener('click', () => {
    drawer.hidden = true;
  });
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) drawer.hidden = true;
  });
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.hidden = true;
    });
  });

  document.getElementById('drawer-newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('drawer-newsletter-msg');
    msg.hidden = false;
    msg.style.color = '#9d3731';
    msg.style.fontWeight = '700';
    msg.textContent = 'Bülten kaydınız tamamlandı.';
    e.target.reset();
  });

  // Hero
  document.getElementById('hero-prev-btn').addEventListener('click', () => {
    state.heroIndex = (state.heroIndex - 1 + HERO_TABS.length) % HERO_TABS.length;
    renderHero();
  });
  document.getElementById('hero-next-btn').addEventListener('click', () => {
    state.heroIndex = (state.heroIndex + 1) % HERO_TABS.length;
    renderHero();
  });
  document.querySelectorAll('[data-jump-event]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.activeCategory = 'all';
      state.selectedEventId = chip.dataset.jumpEvent;
      renderEventCategoryTabs();
      renderFeaturedEventSpotlight();
      renderHorizontalEventsDeck();
    });
  });

  // Etkinlik Kartları
  const eventsTrack = document.getElementById('horizontal-events-track');
  document.getElementById('events-track-prev').addEventListener('click', () => {
    eventsTrack.scrollBy({ left: -410, behavior: 'smooth' });
  });
  document.getElementById('events-track-next').addEventListener('click', () => {
    eventsTrack.scrollBy({ left: 410, behavior: 'smooth' });
  });
  eventsTrack.addEventListener('scroll', updateEventsScrollProgress);

  // Konuşmacı Modalı Kapat
  const speakersModal = document.getElementById('speakers-modal');
  document.getElementById('close-speakers-modal-btn').addEventListener('click', () => {
    speakersModal.hidden = true;
  });
  speakersModal.addEventListener('click', (e) => {
    if (e.target === speakersModal) speakersModal.hidden = true;
  });

  // Ekosistem
  document.querySelectorAll('.stream-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeStream = btn.dataset.stream;
      document.querySelectorAll('.stream-tab').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderStreamTrack();
    });
  });
  const streamTrack = document.getElementById('stream-track');
  document.getElementById('stream-prev-btn').addEventListener('click', () => {
    streamTrack.scrollBy({ left: -360, behavior: 'smooth' });
  });
  document.getElementById('stream-next-btn').addEventListener('click', () => {
    streamTrack.scrollBy({ left: 360, behavior: 'smooth' });
  });

  // Sayılarla MYH
  document.getElementById('numbers-prev-btn').addEventListener('click', () => {
    state.statsIndex = (state.statsIndex - 1 + STATS_SLIDES.length) % STATS_SLIDES.length;
    renderNumbers();
  });
  document.getElementById('numbers-next-btn').addEventListener('click', () => {
    state.statsIndex = (state.statsIndex + 1) % STATS_SLIDES.length;
    renderNumbers();
  });

  document.getElementById('open-team-editor-btn').addEventListener('click', () => {
    window.location.hash = '#/panel';
  });

  // Lightbox
  document.getElementById('lb-close-btn').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-modal').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-modal') closeLightbox();
  });
  document.getElementById('lb-prev-btn').addEventListener('click', () => {
    state.lightbox.photoIndex -= 1;
    renderLightbox();
  });
  document.getElementById('lb-next-btn').addEventListener('click', () => {
    state.lightbox.photoIndex += 1;
    renderLightbox();
  });

  // Komut Paleti & Arama (Ctrl+K)
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('global-search-input');
  const searchResults = document.getElementById('global-search-results');

  function renderSearchHits(q = '') {
    const searchIndex = buildSearchIndex();
    const term = q.trim().toLowerCase();
    const matches = term
      ? searchIndex.filter((it) => `${it.title} ${it.sub} ${it.type}`.toLowerCase().includes(term))
      : searchIndex.slice(0, 9);

    if (matches.length === 0) {
      searchResults.innerHTML = `<p style="padding:12px;color:#555;">"${escapeHtml(q)}" için kayıt bulunamadı.</p>`;
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (m, i) => `
          <div class="search-hit" data-hit-idx="${i}">
            <small>${escapeHtml(m.type)}</small>
            <strong>${escapeHtml(m.title)}</strong>
            <span>${escapeHtml(m.sub)}</span>
          </div>
        `
      )
      .join('');

    searchResults.querySelectorAll('[data-hit-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const item = matches[Number(el.dataset.hitIdx)];
        searchModal.hidden = true;
        item.action();
      });
    });
  }

  function openSearchPalette() {
    searchModal.hidden = false;
    renderSearchHits(searchInput.value);
    setTimeout(() => searchInput.focus(), 50);
  }

  document.getElementById('open-search-btn').addEventListener('click', openSearchPalette);
  document.getElementById('drawer-search-btn')?.addEventListener('click', () => {
    drawer.hidden = true;
    openSearchPalette();
  });
  document.getElementById('close-search-btn').addEventListener('click', () => {
    searchModal.hidden = true;
  });
  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) searchModal.hidden = true;
  });
  searchInput.addEventListener('input', () => renderSearchHits(searchInput.value));

  // Ana Sayfa Hızlı Üyelik & Sponsorluk Formları
  document.querySelectorAll('[data-formtab]').forEach((btn) => {
    btn.addEventListener('click', () => switchFormTab(btn.dataset.formtab));
  });
  document.querySelectorAll('[data-select-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchFormTab(btn.dataset.selectTab));
  });

  document.getElementById('member-application-form').addEventListener('submit', (e) => {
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
      studentNo: '-',
      phone: data.phone,
      email: data.email,
      department: data.department,
      grade: data.grade,
      role1: data.committee,
      role2: '',
      notes: `${data.note || ''} ${data.links ? `| Link: ${data.links}` : ''}`.trim()
    };

    recordSubmission(record, false);

    const box = document.getElementById('member-form-result');
    box.hidden = false;
    box.innerHTML = `
      <strong>Başvuru Kaydınız Oluşturuldu (${escapeHtml(refCode)}), ${escapeHtml(data.name)}</strong>
      <p style="margin:6px 0;">Kaydınız yönetim paneli havuzuna eklendi. Dijital üyelik belgenizi indirebilirsiniz:</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
        <button type="button" class="btn-card-primary" id="dl-home-member-pass" style="flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;">
          ${Icons.download}
          <span>Üye Kayıt Belgesini İndir (.PNG)</span>
        </button>
        <a href="https://www.instagram.com/mkumyh/" target="_blank" rel="noopener noreferrer" class="btn-card-lightbox">@mkumyh İletişim ↗</a>
      </div>
    `;
    document.getElementById('dl-home-member-pass').addEventListener('click', () => {
      downloadDigitalPassPng(record);
    });
    e.target.reset();
  });

  document.getElementById('sponsor-application-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = Object.fromEntries(fd.entries());
    const refCode = `MYH-SPN-${Math.floor(100000 + Math.random() * 900000)}`;

    recordSubmission(
      {
        id: refCode,
        createdAt: new Date().toLocaleString('tr-TR'),
        category: 'uyelik',
        targetId: 'sponsorluk',
        targetTitle: `Sponsorluk / Paydaşlık (${data.type})`,
        status: 'Kurumsal Teklif',
        name: `${data.org} — ${data.person}`,
        studentNo: '-',
        phone: '-',
        email: data.email,
        department: data.org,
        grade: data.type,
        role1: data.type,
        role2: '',
        notes: data.msg
      },
      false
    );

    const box = document.getElementById('sponsor-form-result');
    box.hidden = false;
    box.innerHTML = `<strong>Kurumsal iş birliği talebiniz kaydedildi (${escapeHtml(refCode)}).</strong>`;
    e.target.reset();
  });

  // Klavye Kısayolları (Ctrl+K Komut Paleti, Lightbox Ok Tuşları & ESC)
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchPalette();
      return;
    }
    if (e.key === 'Escape') {
      if (state.lightbox.open) closeLightbox();
      searchModal.hidden = true;
      speakersModal.hidden = true;
      drawer.hidden = true;
    }
    if (state.lightbox.open) {
      if (e.key === 'ArrowRight') {
        state.lightbox.photoIndex += 1;
        renderLightbox();
      } else if (e.key === 'ArrowLeft') {
        state.lightbox.photoIndex -= 1;
        renderLightbox();
      }
    }
  });

  const topBtn = document.getElementById('scroll-top-btn');
  window.addEventListener('scroll', () => {
    topBtn.hidden = window.scrollY < 420;
  });
  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function renderAll() {
  renderTopAnnouncementBar();
  renderHero();
  renderAnnouncementsHub();
  renderEventCategoryTabs();
  renderFeaturedEventSpotlight();
  renderHorizontalEventsDeck();
  mountCompetencyWizard(document.getElementById('competency-wizard-mount'));
  renderProjectsBoard();
  renderPillarCards();
  renderStreamTrack();
  renderCommittees();
  renderNumbers();
  renderTeam();
  renderPartnersAndSponsorship();
  renderPressAndVenues();
  renderFaq();
}

/* ==========================================================================
   BAŞLATMA
   ========================================================================== */
applyTheme();
applyI18n();
renderAll();
bindGlobalEvents();
handleRoute();
