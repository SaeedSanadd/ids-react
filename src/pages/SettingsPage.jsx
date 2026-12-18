import { useRef, useState } from 'react';
import Icon from '../components/Icon';
import { Button, Card, MINI_INPUT, SELECT, StatIcon } from '../components/ui';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { cn, downloadCSV } from '../lib/utils';

const ACC_ICON = {
  blue: 'bg-info-bg text-info',
  green: 'bg-ok-bg text-ok',
  orange: 'bg-warn-bg text-warn'
};

function Accordion({ icon, color, title, sub, children }) {
  const [open, setOpen] = useState(false);
  const [maxHeight, setMaxHeight] = useState(null);
  const bodyRef = useRef(null);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    setMaxHeight(next ? `${bodyRef.current.scrollHeight}px` : '0');
  };

  return (
    <div className="mb-3 overflow-hidden rounded-[13px] border border-line bg-white transition-shadow duration-200 hover:shadow-card">
      <button type="button" onClick={toggle} className="flex w-full items-center gap-[13px] px-[18px] py-[15px] text-left">
        <span className={cn('inline-flex size-[38px] flex-none items-center justify-center rounded-[11px]', ACC_ICON[color])}>
          <Icon name={icon} className="size-[18px]" />
        </span>
        <div>
          <strong className="block text-[14px]">{title}</strong>
          <small className="text-[12px] text-txt-2">{sub}</small>
        </div>
        <span className={cn('ml-auto text-txt-3 transition-transform duration-250', open && 'rotate-180')}>
          <Icon name="chevron" />
        </span>
      </button>
      <div
        ref={bodyRef}
        className="max-h-0 overflow-hidden transition-[max-height] duration-300"
        style={maxHeight == null ? undefined : { maxHeight }}
      >
        <div className="border-t border-line-soft px-[18px] pt-1 pb-[18px]">{children}</div>
      </div>
    </div>
  );
}

function SetRow({ title, sub, children }) {
  return (
    <div className="flex flex-wrap items-center gap-3.5 border-b border-line-soft py-[13px] last:border-b-0">
      <div className="min-w-[200px] flex-1">
        <strong className="block text-[13.5px]">{title}</strong>
        <small className="text-[12px] text-txt-2">{sub}</small>
      </div>
      {children}
    </div>
  );
}

function Switch({ checked, onChange }) {
  return (
    <label className="relative h-6 w-11 flex-none cursor-pointer">
      <input type="checkbox" className="peer absolute opacity-0" checked={checked} onChange={e => onChange(e.target.checked)} />
      <span className="absolute inset-0 rounded-[20px] bg-[#CBD7E5] transition-all duration-200 after:absolute after:top-[3px] after:left-[3px] after:size-[18px] after:rounded-full after:bg-white after:shadow-[0_1px_4px_rgba(0,0,0,.25)] after:transition-all after:duration-200 peer-checked:bg-blue peer-checked:after:left-[23px]" />
    </label>
  );
}

export default function SettingsPage() {
  const { settings, saveSettings, users } = useApp();
  const toast = useToast();
  const [form, setForm] = useState(() => ({
    engineOn: !!settings.engineOn,
    blockIp: !!settings.blockIp,
    sensitivity: settings.sensitivity || 55,
    logLevel: settings.logLevel,
    interface: settings.interface,
    pollInterval: String(settings.pollInterval),
    backupDay: !!settings.backupDay
  }));
  const set = (key, value) => setForm(f => ({ ...f, [key]: value }));

  const save = () => {
    saveSettings({
      engineOn: form.engineOn,
      blockIp: form.blockIp,
      sensitivity: +form.sensitivity,
      logLevel: form.logLevel,
      interface: form.interface.trim() || 'eth0',
      pollInterval: +form.pollInterval,
      backupDay: form.backupDay
    });
    toast('Settings saved successfully.', 'success');
  };

  const exportUsers = () => {
    const rows = [['id', 'username', 'email', 'role', 'status'], ...users.map(u => [u.id, u.username, u.email, u.role, u.status])]
      .map(r => r.join(','));
    downloadCSV(rows.join('\n'), 'ids-users-export.csv');
    toast('User data exported.', 'success');
  };

  return (
    <div className="max-w-[820px]">
      <Accordion icon="server" color="blue" title="IDS Engine Settings" sub="Detection engine behaviour">
        <SetRow title="Enable detection engine" sub="Master switch for simulated analysis">
          <Switch checked={form.engineOn} onChange={v => set('engineOn', v)} />
        </SetRow>
        <SetRow title="Auto-block offending IPs" sub="Block sources automatically (simulated)">
          <Switch checked={form.blockIp} onChange={v => set('blockIp', v)} />
        </SetRow>
        <SetRow title="Detection sensitivity" sub="Higher values flag more traffic">
          <div className="flex min-w-[220px] items-center gap-3">
            <input
              type="range" min="10" max="100" step="5"
              className="h-1 flex-1 accent-blue"
              value={form.sensitivity}
              onChange={e => set('sensitivity', e.target.value)}
            />
            <span className="min-w-[52px] text-right text-[13px] font-bold text-blue">{form.sensitivity}%</span>
          </div>
        </SetRow>
        <SetRow title="Log level" sub="Amount of detail written to the log">
          <select className={SELECT} value={form.logLevel} onChange={e => set('logLevel', e.target.value)}>
            <option value="basic">basic</option>
            <option value="detailed">detailed</option>
            <option value="verbose">verbose</option>
          </select>
        </SetRow>
      </Accordion>

      <Accordion icon="globe" color="green" title="Network Configuration" sub="Monitored interface settings">
        <SetRow title="Monitored interface" sub="Interface the IDS listens on">
          <input className={MINI_INPUT} value={form.interface} onChange={e => set('interface', e.target.value)} />
        </SetRow>
        <SetRow title="Statistics refresh interval" sub="Seconds between live updates">
          <select className={SELECT} value={form.pollInterval} onChange={e => set('pollInterval', e.target.value)}>
            <option value="2">2s</option>
            <option value="5">5s</option>
            <option value="10">10s</option>
          </select>
        </SetRow>
      </Accordion>

      <Accordion icon="db" color="orange" title="Database Backup" sub="Export and backup simulated data">
        <SetRow title="Automatic weekly backup" sub="Backup snapshot stored locally (simulated)">
          <Switch checked={form.backupDay} onChange={v => set('backupDay', v)} />
        </SetRow>
        <SetRow title="Export data" sub="Download users and alerts as CSV">
          <Button variant="outline" size="sm" icon="download" onClick={exportUsers}>Export CSV</Button>
        </SetRow>
      </Accordion>

      <Card soft>
        <div className="flex items-center gap-3">
          <StatIcon color="blue" icon="save" />
          <div className="flex-1">
            <strong>Apply changes</strong>
            <div className="text-[12.5px] text-txt-2">Settings persist in this browser via localStorage.</div>
          </div>
          <Button icon="save" onClick={save}>Save Settings</Button>
        </div>
      </Card>
    </div>
  );
}
