export const cn = (...parts) => parts.filter(Boolean).join(' ');

export const ROLE_LABEL = { admin: 'Administrator', user: 'User' };
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const todayISO = () => new Date().toISOString().slice(0, 10);

export function stamp(date = new Date()) {
  let h = date.getHours(); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()} ${h}:${m} ${ap}`;
}

export function clockLine(date = new Date()) {
  let h = date.getHours(); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  return {
    time: `${h}:${String(date.getMinutes()).padStart(2, '0')} ${ap}`,
    date: `${WEEKDAYS[date.getDay()]}, ${MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`
  };
}

export const isoToLabel = iso => {
  const d = new Date(iso + 'T00:00:00');
  return isNaN(d) ? iso : `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
};

export const fmtNum = n => Number(n || 0).toLocaleString();
export const topCounts = (obj, n = 6) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, n);

export function downloadCSV(text, filename) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' }));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}
