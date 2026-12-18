import { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon';
import { BrandMark, BRAND_NAME } from '../components/Sidebar';
import { Button, LABEL, WRAP_INPUT } from '../components/ui';
import ForgotPasswordModal from '../modals/ForgotPasswordModal';
import { useApp } from '../context/AppContext';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import { cn, ROLE_LABEL } from '../lib/utils';
import { getRemembered } from '../lib/storage';

const POINTS = [
  ['pulse', 'Real-time packet analysis'],
  ['bell', 'Instant threat alerts'],
  ['chart', 'Full traffic visibility']
];
const TABS = [['admin', 'shield', 'Admin'], ['user', 'user', 'User']];

function ShieldArt() {
  return (
    <div className="relative z-1 m-auto w-[210px] flex-[0] pt-[34px] pb-[26px] tablet:w-[150px] tablet:pt-6 tablet:pb-[18px]">
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="block h-auto w-full animate-float drop-shadow-[0_24px_44px_rgba(22,119,242,.35)]">
        <path d="M32 3 L55 12 V28 C55 43.5 45.5 55.2 32 61 C18.5 55.2 9 43.5 9 28 V12 Z" stroke="#4D9CF7" strokeWidth="1.6" fill="rgba(22,119,242,0.10)" />
        <path d="M32 9 L50 16 V28 C50 40.8 42.3 50.6 32 55.6 C21.7 50.6 14 40.8 14 28 V16 Z" stroke="#7FB6FA" strokeWidth="1.2" fill="rgba(22,119,242,0.14)" />
        <path d="M32 15 L45 20.5 V28 C45 38 39.2 45.9 32 50 C24.8 45.9 19 38 19 28 V20.5 Z" fill="url(#sg1)" stroke="#9DC7FC" strokeWidth="1.1" />
        <path d="M26.5 31.5 L30.5 35.5 L38 26.5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="sg1" x1="19" y1="15" x2="45" y2="50" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1677F2" stopOpacity="0.95" />
            <stop offset="1" stopColor="#0B4FB8" stopOpacity="0.95" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute top-1/2 left-1/2 size-[230px] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-dashed border-[rgba(111,168,248,.4)] after:absolute after:-top-1 after:left-1/2 after:size-[7px] after:rounded-full after:bg-[#6FA8F8] after:shadow-[0_0_12px_#6FA8F8] tablet:size-[170px]" />
      <div className="absolute top-1/2 left-1/2 size-[300px] -translate-x-1/2 -translate-y-1/2 animate-orbit-reverse rounded-full border border-dashed border-[rgba(111,168,248,.4)] after:absolute after:-top-1 after:left-1/2 after:size-[7px] after:rounded-full after:bg-[#6FA8F8] after:shadow-[0_0_12px_#6FA8F8] tablet:hidden" />
    </div>
  );
}

export default function AuthScreen({ hidden }) {
  const { users, login } = useApp();
  const { openModal } = useModal();
  const toast = useToast();

  const [tab, setTab] = useState('admin');
  const [username, setUsername] = useState(() => getRemembered() || '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(() => !!getRemembered());
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const pwRef = useRef(null);

  // Coming back to the login screen (logout) clears the password and the error.
  useEffect(() => {
    if (!hidden) { setPassword(''); setError(''); }
  }, [hidden]);

  const submit = e => {
    e.preventDefault();
    const u = username.trim(), p = password;
    if (!u || !p) {
      setError(!u && !p ? 'Please enter your username and password.' : (!u ? 'Username is required.' : 'Password is required.'));
      return;
    }
    const rec = users.find(x => x.username.toLowerCase() === u.toLowerCase() && x.password === p);
    if (!rec) { setError('Invalid username or password. Please try again.'); return; }
    if (tab !== rec.role) {
      setError(`This account is registered as ${ROLE_LABEL[rec.role]}. Use the ${ROLE_LABEL[rec.role]} tab.`);
      return;
    }
    if (rec.status !== 'Active') { setError('This account is suspended. Contact an administrator.'); return; }
    setError('');
    login(rec, remember);
    toast(`Welcome back, ${rec.username}!`, 'success');
  };

  return (
    <div className={cn('min-h-screen tablet:flex-col', hidden ? 'hidden' : 'flex')}>
      {/* ---------- left: brand panel ---------- */}
      <div className="relative flex flex-[1.1] flex-col overflow-hidden bg-[radial-gradient(1100px_700px_at_15%_10%,#12315B_0%,var(--color-navy-2)_45%,var(--color-navy)_100%)] px-14 py-12 text-white before:pointer-events-none before:absolute before:inset-0 before:auth-grid tablet:flex-none tablet:px-[26px] tablet:py-[34px]">
        <div className="relative z-1 flex items-center gap-3">
          <BrandMark />
          <span className={BRAND_NAME}>IDS</span>
        </div>
        <ShieldArt />
        <h1 className="relative z-1 text-center font-poppins text-[length:clamp(24px,3vw,34px)] font-bold tracking-[.3px]">
          Detect • Analyze • Protect
        </h1>
        <p className="relative z-1 mx-auto mt-3 max-w-[460px] text-center text-[14.5px] text-[#A9BCD9]">
          Secure your network with intelligent intrusion detection and real-time monitoring.
        </p>
        <ul className="relative z-1 mt-[26px] flex flex-wrap justify-center gap-[26px] pb-2 tablet:gap-3.5">
          {POINTS.map(([icon, text]) => (
            <li key={text} className="flex items-center gap-2 text-[13px] font-medium text-[#C6D5EC]">
              <span className="inline-flex size-7 items-center justify-center rounded-[9px] bg-[rgba(22,119,242,.18)] text-[#8FBCFA]">
                <Icon name={icon} className="size-[15px]" />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- right: login card ---------- */}
      <div className="flex flex-1 items-center justify-center px-6 py-10">
        <div className="w-[min(420px,100%)] animate-rise rounded-[20px] border border-line bg-card px-[34px] pt-9 pb-[30px] shadow-pop mobile:px-[22px] mobile:pt-7 mobile:pb-6">
          <div className="mb-5 text-center">
            <span className="mx-auto mb-3 inline-flex size-[46px] items-center justify-center rounded-[14px] bg-[linear-gradient(135deg,var(--color-blue),#0A4FB5)] text-white shadow-[0_10px_22px_-8px_rgba(22,119,242,.65)]">
              <Icon name="shield" className="size-6" />
            </span>
            <h2 className="font-poppins text-[21px] font-bold">Welcome back</h2>
            <p className="mt-[3px] text-[13px] text-txt-2">Sign in to the IDS console</p>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-xl bg-bg p-[5px]">
            {TABS.map(([id, icon, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => { setTab(id); setError(''); }}
                className={cn(
                  'flex items-center justify-center gap-[7px] rounded-[9px] p-[9px] font-semibold transition-all duration-200',
                  tab === id ? 'bg-white text-blue shadow-[0_2px_8px_rgba(7,27,53,.1)]' : 'text-txt-2'
                )}
              >
                <span><Icon name={icon} className="size-[15px]" /></span>
                {label}
              </button>
            ))}
          </div>

          <form noValidate onSubmit={submit}>
            <div className="mb-[15px]">
              <label htmlFor="loginUsername" className={LABEL}>Username</label>
              <div className="relative flex items-center">
                <span className="pointer-events-none absolute left-3 text-txt-3"><Icon name="user" className="size-4" /></span>
                <input
                  id="loginUsername"
                  type="text"
                  placeholder="Enter your username"
                  autoComplete="username"
                  className={WRAP_INPUT}
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                />
              </div>
            </div>
            <div className="mb-[15px]">
              <label htmlFor="loginPassword" className={LABEL}>Password</label>
              <div className="relative flex items-center">
                <span className="pointer-events-none absolute left-3 text-txt-3"><Icon name="lock" className="size-4" /></span>
                <input
                  ref={pwRef}
                  id="loginPassword"
                  type={showPw ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className={WRAP_INPUT}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  aria-label="Show or hide password"
                  onClick={() => { setShowPw(v => !v); pwRef.current?.focus(); }}
                  className="absolute right-1.5 flex size-[30px] items-center justify-center rounded-lg text-txt-3 hover:bg-blue-l hover:text-blue"
                >
                  <span><Icon name={showPw ? 'eyeOff' : 'eye'} className="size-4" /></span>
                </button>
              </div>
            </div>

            <div className="mt-1 mb-4 flex items-center justify-between text-[13px]">
              <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-txt-2">
                <input
                  type="checkbox"
                  className="peer absolute w-0 opacity-0"
                  checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                />
                <span className="inline-flex size-[17px] flex-none items-center justify-center rounded-[5px] border-[1.5px] border-[#C3D0E0] transition-all duration-150 after:-mt-0.5 after:h-[5px] after:w-[9px] after:scale-0 after:-rotate-45 after:border-2 after:border-t-0 after:border-r-0 after:border-white after:transition-all after:duration-150 peer-checked:border-blue peer-checked:bg-blue peer-checked:after:scale-100" />
                Remember me
              </label>
              <a
                href="#"
                className="font-semibold text-blue"
                onClick={e => { e.preventDefault(); openModal(<ForgotPasswordModal />, { narrow: true }); }}
              >
                Forgot password?
              </a>
            </div>

            <div
              hidden={!error}
              className="mb-3.5 flex items-center gap-2 rounded-[10px] border border-[#F6CFCF] bg-crit-bg px-3 py-2.5 text-[13px] font-medium text-crit"
            >
              {error}
            </div>
            <Button type="submit" size="block">Login</Button>
            <p className="mt-3.5 text-center text-[12px] text-txt-3">
              Demo — Admin: admin / admin123 &nbsp;·&nbsp; User: ahmed / user123
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
