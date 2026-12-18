import { stamp } from './utils';

/* Same localStorage keys as the original, so existing browser data carries over. */
export const USERS_KEY = 'ids_users';
export const SET_KEY = 'ids_settings';
export const SESS_KEY = 'ids_session';
export const REM_KEY = 'ids_remember';

export const DEFAULT_SETTINGS = {
  engineOn: true, blockIp: true, logLevel: 'detailed',
  interface: 'eth0', pollInterval: 5, backupDay: 1
};

function readJSON(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
}

export function seedUsers() {
  const ago = h => stamp(new Date(Date.now() - h * 36e5));
  return [
    { id: 1, username: 'admin', email: 'admin@idsystem.com', role: 'admin', status: 'Active', joined: '2025-01-12', lastLogin: ago(4), password: 'admin123' },
    { id: 2, username: 'ahmed', email: 'ahmed@idsystem.com', role: 'user', status: 'Active', joined: '2025-02-03', lastLogin: ago(26), password: 'user123' },
    { id: 3, username: 'sara', email: 'sara@idsystem.com', role: 'user', status: 'Active', joined: '2025-03-18', lastLogin: ago(50), password: 'sara123' },
    { id: 4, username: 'mohamed', email: 'mohamed@idsystem.com', role: 'user', status: 'Suspended', joined: '2025-05-07', lastLogin: ago(74), password: 'moha123' },
    { id: 5, username: 'ali', email: 'ali@idsystem.com', role: 'user', status: 'Active', joined: '2025-06-21', lastLogin: ago(97), password: 'ali123' }
  ];
}

export const loadUsers = () => readJSON(USERS_KEY) || seedUsers();
export const saveUsers = users => localStorage.setItem(USERS_KEY, JSON.stringify(users));

export const loadSettings = () => ({ ...DEFAULT_SETTINGS, ...(readJSON(SET_KEY) || {}) });
export const saveSettings = settings => localStorage.setItem(SET_KEY, JSON.stringify(settings));

export function loadSavedSession(users) {
  const saved = readJSON(SESS_KEY);
  return saved && saved.username && users.some(u => u.username === saved.username) ? saved : null;
}
export function saveSession(session) {
  if (session) localStorage.setItem(SESS_KEY, JSON.stringify(session));
  else localStorage.removeItem(SESS_KEY);
}

export const getRemembered = () => localStorage.getItem(REM_KEY);
export function setRemembered(username) {
  if (username) localStorage.setItem(REM_KEY, username);
  else localStorage.removeItem(REM_KEY);
}
