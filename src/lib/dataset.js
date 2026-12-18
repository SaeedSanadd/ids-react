/* NSL-KDD dataset loading. Put train.csv in the public/ folder. */

export const EMPTY_DATASET = {
  loaded: false, rows: [], total: 0, normal: 0, anomaly: 0, protocols: {}, services: {}, error: null
};

export function parseIDSCSV(csv) {
  const lines = csv.replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean);
  const headers = lines.shift().split(',').map(x => x.trim());
  const ix = Object.fromEntries(headers.map((h, i) => [h, i]));
  const required = ['protocol_type', 'service', 'flag', 'src_bytes', 'dst_bytes', 'duration', 'class'];
  const missing = required.filter(k => ix[k] == null);
  if (missing.length) throw new Error('Missing CSV columns: ' + missing.join(', '));

  const rows = [], protocols = {}, services = {};
  let normal = 0, anomaly = 0;
  for (const line of lines) {
    const c = line.split(',');
    const label = String(c[ix.class] || '').trim().toLowerCase();
    if (!label) continue;
    const r = {
      id: rows.length + 1,
      protocol: String(c[ix.protocol_type] || 'unknown').trim(),
      service: String(c[ix.service] || 'unknown').trim(),
      flag: String(c[ix.flag] || '—').trim(),
      srcBytes: Number(c[ix.src_bytes]) || 0,
      dstBytes: Number(c[ix.dst_bytes]) || 0,
      duration: Number(c[ix.duration]) || 0,
      rawClass: label,
      type: label === 'normal' ? 'Normal' : 'Anomaly'
    };
    rows.push(r);
    if (r.type === 'Normal') normal++; else anomaly++;
    protocols[r.protocol] = (protocols[r.protocol] || 0) + 1;
    services[r.service] = (services[r.service] || 0) + 1;
  }
  return { loaded: true, rows, total: rows.length, normal, anomaly, protocols, services, error: null };
}

let pending = null;

/* Loads the CSV once per page load (React StrictMode mounts effects twice in dev). */
export function loadDataset() {
  if (!pending) {
    pending = (async () => {
      const response = await fetch(`${import.meta.env.BASE_URL}train.csv`);
      if (!response.ok) throw new Error(`train.csv returned HTTP ${response.status}`);
      if ((response.headers.get('content-type') || '').includes('text/html')) {
        throw new Error('train.csv was not found in the public folder.');
      }
      const data = parseIDSCSV(await response.text());
      console.info(`Loaded ${data.total} NSL-KDD records`);
      return data;
    })().catch(err => {
      console.error('Dataset load failed:', err);
      throw err;
    });
  }
  return pending;
}
