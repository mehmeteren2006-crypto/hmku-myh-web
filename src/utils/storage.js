import { CLUB_EVENTS } from '../data/eventsData.js';
import { INITIAL_TEAM_SLOTS } from '../data/teamData.js';
import {
  INITIAL_MANAGEMENT_RECRUITMENT,
  INITIAL_EVENT_REGISTRATIONS,
  INITIAL_ANNOUNCEMENTS
} from '../data/announcementsData.js';
import { INITIAL_PROJECT_TEAMS } from '../data/projectsData.js';

const KEYS = {
  EVENTS: 'hmku_myh_events_v3',
  TEAM: 'hmku_myh_team_preview',
  MGMT_RECRUITMENT: 'hmku_myh_mgmt_recruitment_v1',
  EVENT_REGS: 'hmku_myh_event_registrations_v1',
  ANNOUNCEMENTS: 'hmku_myh_announcements_v1',
  PROJECTS: 'hmku_myh_projects_v1',
  SUBMISSIONS: 'hmku_myh_submissions_v1',
  ADMIN_SETTINGS: 'hmku_myh_admin_settings_v1'
};

function safeLoad(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed !== null && parsed !== undefined) return parsed;
    }
  } catch (_) {}
  return structuredClone(fallback);
}

function safeSave(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.error('LocalStorage kayıt hatası:', err);
    return false;
  }
}

export const Store = {
  KEYS,
  loadEvents: () => safeLoad(KEYS.EVENTS, CLUB_EVENTS),
  saveEvents: (list) => safeSave(KEYS.EVENTS, list),
  resetEvents: () => {
    localStorage.removeItem(KEYS.EVENTS);
    return structuredClone(CLUB_EVENTS);
  },

  loadTeam: () => safeLoad(KEYS.TEAM, INITIAL_TEAM_SLOTS),
  saveTeam: (list) => safeSave(KEYS.TEAM, list),
  resetTeam: () => {
    localStorage.removeItem(KEYS.TEAM);
    return structuredClone(INITIAL_TEAM_SLOTS);
  },

  loadMgmtRecruitment: () => safeLoad(KEYS.MGMT_RECRUITMENT, INITIAL_MANAGEMENT_RECRUITMENT),
  saveMgmtRecruitment: (obj) => safeSave(KEYS.MGMT_RECRUITMENT, obj),

  loadEventRegistrations: () => safeLoad(KEYS.EVENT_REGS, INITIAL_EVENT_REGISTRATIONS),
  saveEventRegistrations: (list) => safeSave(KEYS.EVENT_REGS, list),

  loadAnnouncements: () => safeLoad(KEYS.ANNOUNCEMENTS, INITIAL_ANNOUNCEMENTS),
  saveAnnouncements: (list) => safeSave(KEYS.ANNOUNCEMENTS, list),

  loadProjects: () => safeLoad(KEYS.PROJECTS, INITIAL_PROJECT_TEAMS),
  saveProjects: (list) => safeSave(KEYS.PROJECTS, list),
  resetProjects: () => {
    localStorage.removeItem(KEYS.PROJECTS);
    return structuredClone(INITIAL_PROJECT_TEAMS);
  },

  loadSubmissions: () => safeLoad(KEYS.SUBMISSIONS, []),
  saveSubmissions: (list) => safeSave(KEYS.SUBMISSIONS, list),

  loadAdminSettings: () =>
    safeLoad(KEYS.ADMIN_SETTINGS, {
      webhookUrl: '',
      adminPin: ''
    }),
  saveAdminSettings: (cfg) => safeSave(KEYS.ADMIN_SETTINGS, cfg),

  exportFullBackup: () => ({
    exportedAt: new Date().toISOString(),
    platform: 'HMKU-MYH-Web',
    events: Store.loadEvents(),
    team: Store.loadTeam(),
    mgmtRecruitment: Store.loadMgmtRecruitment(),
    eventRegistrations: Store.loadEventRegistrations(),
    announcements: Store.loadAnnouncements(),
    projects: Store.loadProjects(),
    submissions: Store.loadSubmissions()
  }),

  importFullBackup: (bundle) => {
    if (!bundle || typeof bundle !== 'object') return false;
    if (Array.isArray(bundle.events)) Store.saveEvents(bundle.events);
    if (Array.isArray(bundle.team)) Store.saveTeam(bundle.team);
    if (bundle.mgmtRecruitment) Store.saveMgmtRecruitment(bundle.mgmtRecruitment);
    if (Array.isArray(bundle.eventRegistrations)) Store.saveEventRegistrations(bundle.eventRegistrations);
    if (Array.isArray(bundle.announcements)) Store.saveAnnouncements(bundle.announcements);
    if (Array.isArray(bundle.projects)) Store.saveProjects(bundle.projects);
    if (Array.isArray(bundle.submissions)) Store.saveSubmissions(bundle.submissions);
    return true;
  }
};

export function compressImageFile(file, maxWidth = 1280, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Dosya okunamadı'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Görsel çözümlenemedi'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function downloadCsv(filename, headers, rows) {
  const escapeCsv = (val) => {
    const s = String(val ?? '').replace(/"/g, '""');
    return `"${s}"`;
  };
  const csvLines = [
    headers.map(escapeCsv).join(';'),
    ...rows.map((row) => row.map(escapeCsv).join(';'))
  ];
  const bom = '\uFEFF';
  const blob = new Blob([bom + csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function downloadTextFile(filename, content, mime = 'application/javascript;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
