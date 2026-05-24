import { DEFAULT_DASHBOARD_LAYOUT } from '@/mocks/data/dashboards';

const STORAGE_PREFIX = 'app_dashboard_layout';
const INDEX_KEY = 'app_dashboard_index';

function readIndex() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(INDEX_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeIndex(entries) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(INDEX_KEY, JSON.stringify(entries));
}

function upsertIndexEntry(dashboard) {
  const entries = readIndex();
  const meta = {
    id: dashboard.id,
    name: dashboard.name,
    updatedAt: dashboard.updatedAt || new Date().toISOString(),
    widgetCount: dashboard.widgets?.length ?? 0,
  };
  const idx = entries.findIndex((e) => e.id === dashboard.id);
  if (idx >= 0) entries[idx] = meta;
  else entries.push(meta);
  writeIndex(entries);
}

function removeIndexEntry(id) {
  writeIndex(readIndex().filter((e) => e.id !== id));
}

function seedDefaultDashboard() {
  const dashboard = {
    ...DEFAULT_DASHBOARD_LAYOUT,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(`${STORAGE_PREFIX}_${dashboard.id}`, JSON.stringify(dashboard));
  writeIndex([
    {
      id: dashboard.id,
      name: dashboard.name,
      updatedAt: dashboard.updatedAt,
      widgetCount: dashboard.widgets.length,
    },
  ]);
  return dashboard;
}

export function loadDashboardFromStorage(id) {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}_${id}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveDashboardToStorage(dashboard) {
  if (typeof window === 'undefined') return dashboard;
  const saved = {
    ...dashboard,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(`${STORAGE_PREFIX}_${saved.id}`, JSON.stringify(saved));
  upsertIndexEntry(saved);
  return saved;
}

export function listDashboardsFromStorage() {
  if (typeof window === 'undefined') return [];
  let entries = readIndex();
  if (!entries.length) {
    seedDefaultDashboard();
    entries = readIndex();
  }
  return [...entries].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export function deleteDashboardFromStorage(id) {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(`${STORAGE_PREFIX}_${id}`);
  removeIndexEntry(id);
}

export function createDashboardInStorage(name) {
  const dashboard = {
    id: `dash_${Date.now()}`,
    name: name.trim() || 'Untitled dashboard',
    widgets: [],
    updatedAt: new Date().toISOString(),
  };
  return saveDashboardToStorage(dashboard);
}

export function duplicateDashboardInStorage(sourceId, newName) {
  const source = loadDashboardFromStorage(sourceId);
  if (!source) return null;
  const copy = {
    ...source,
    id: `dash_${Date.now()}`,
    name: newName.trim() || `${source.name} (copy)`,
    widgets: source.widgets.map((w, i) => ({
      ...w,
      id: `w${Date.now()}_${i}`,
    })),
    updatedAt: new Date().toISOString(),
  };
  return saveDashboardToStorage(copy);
}

export function getShareableUrl(dashboardId) {
  if (typeof window === 'undefined') return `/dashboard/share/${dashboardId}`;
  return `${window.location.origin}/dashboard/share/${dashboardId}`;
}
