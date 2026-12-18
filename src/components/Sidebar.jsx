import Icon from './Icon';
import { Avatar, IconButton } from './ui';
import { cn, ROLE_LABEL } from '../lib/utils';

const ADMIN_NAV = [
  { sec: 'Overview' },
  { id: 'dashboard', label: 'Dashboard', icon: 'chart' },
  { sec: 'Monitoring' },
  { id: 'alerts', label: 'Alerts', icon: 'alert', badge: true },
  { id: 'traffic', label: 'Network Traffic', icon: 'activity' },
  { sec: 'Management' },
  { id: 'users', label: 'Users', icon: 'users' },
  { id: 'reports', label: 'Reports', icon: 'report' },
  { sec: 'System' },
  { id: 'settings', label: 'Settings', icon: 'gear' }
];
const USER_NAV = [
  { sec: 'Overview' },
  { id: 'dashboard', label: 'Dashboard', icon: 'chart' },
  { sec: 'Monitoring' },
  { id: 'alerts', label: 'Alerts', icon: 'alert', badge: true },
  { sec: 'Account' },
  { id: 'profile', label: 'Profile', icon: 'user' }
];

export function BrandMark() {
  return (
    <span className="inline-flex size-[38px] items-center justify-center rounded-[11px] bg-[linear-gradient(135deg,var(--color-blue),#0B5CD0)] text-white shadow-[0_8px_20px_-6px_rgba(22,119,242,.6)]">
      <Icon name="shield" className="size-5" />
    </span>
  );
}
export const BRAND_NAME = 'font-poppins text-[19px] font-bold tracking-[.2px]';

export default function Sidebar({ session, page, open, badgeCount, onNavigate, onLogout }) {
  const items = session.role === 'admin' ? ADMIN_NAV : USER_NAV;
  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-60 flex w-[248px] flex-col bg-[linear-gradient(180deg,var(--color-navy-2),var(--color-navy)_55%)] text-[#B9C8DE] transition-transform duration-280 tablet:shadow-pop',
        open ? 'tablet:translate-x-0' : 'tablet:-translate-x-[105%]'
      )}
    >
      <div className="flex items-center gap-[11px] border-b border-[rgba(255,255,255,.07)] px-5 pt-5 pb-[18px]">
        <BrandMark />
        <span className={BRAND_NAME}>IDS</span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3.5">
        {items.map((it, i) => it.sec ? (
          <div key={i} className="mx-2.5 mt-3.5 mb-[7px] text-[10.5px] font-bold tracking-[.12em] text-[#5E7396] uppercase">{it.sec}</div>
        ) : (
          <button
            key={i}
            type="button"
            onClick={() => onNavigate(it.id)}
            className={cn(
              'relative mb-[3px] flex w-full items-center gap-[11px] rounded-[11px] px-3 py-[10.5px] text-left text-[13.5px] font-medium transition-all duration-180',
              page === it.id
                ? 'bg-[linear-gradient(90deg,var(--color-blue),#0E63D6)] text-white shadow-[0_10px_22px_-10px_rgba(22,119,242,.8)]'
                : 'text-[#A5B6CE] hover:bg-[rgba(255,255,255,.06)] hover:text-white'
            )}
          >
            <Icon name={it.icon} className="size-[18px] opacity-85" />
            <span>{it.label}</span>
            {it.badge && (
              <span
                className="ml-auto rounded-[20px] bg-crit px-2 py-px text-[10.5px] font-bold text-white"
                style={badgeCount ? undefined : { display: 'none' }}
              >
                {badgeCount || ''}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-2.5 border-t border-[rgba(255,255,255,.07)] px-4 py-3.5">
        <Avatar>{session.username[0]}</Avatar>
        <div className="min-w-0 flex-1">
          <strong className="block truncate text-[13px] text-white">{session.username}</strong>
          <small className="text-[11.5px] text-[#7C90AE]">{ROLE_LABEL[session.role]}</small>
        </div>
        <IconButton tone="sidebar" title="Logout" onClick={onLogout}>
          <span><Icon name="logout" /></span>
        </IconButton>
      </div>
    </aside>
  );
}
