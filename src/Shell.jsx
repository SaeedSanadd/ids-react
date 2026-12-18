import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import LogoutModal from './modals/LogoutModal';
import DashboardPage from './pages/DashboardPage';
import RecordsPage from './pages/RecordsPage';
import TrafficPage from './pages/TrafficPage';
import ReportsPage from './pages/ReportsPage';
import UsersPage from './pages/UsersPage';
import SettingsPage from './pages/SettingsPage';
import ProfilePage from './pages/ProfilePage';
import { useApp } from './context/AppContext';
import { useModal } from './context/ModalContext';
import { cn } from './lib/utils';

const PAGES = {
  dashboard: {
    component: DashboardPage,
    title: 'Dataset Dashboard',
    subtitle: ds => (ds.loaded ? 'Overview from the loaded NSL-KDD training dataset.' : 'Loading NSL-KDD dataset…')
  },
  alerts: { component: RecordsPage, title: 'Dataset Records', subtitle: 'Filter and inspect labeled records from train.csv' },
  traffic: { component: TrafficPage, title: 'Dataset Traffic', subtitle: 'Connection attributes aggregated from the dataset.' },
  reports: { component: ReportsPage, title: 'Dataset Reports', subtitle: 'Summary and CSV export based on train.csv' },
  users: { component: UsersPage, title: 'Users', subtitle: 'Manage accounts, roles and access.' },
  settings: { component: SettingsPage, title: 'Settings', subtitle: 'System preferences are stored in this browser.' },
  profile: { component: ProfilePage, title: 'Profile', subtitle: 'Your account details and security options.' }
};

export default function Shell() {
  const { session, dataset } = useApp();
  const { openModal } = useModal();
  const [page, setPage] = useState('dashboard');
  const [navKey, setNavKey] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const workspaceRef = useRef(null);

  // Every navigation re-renders the page from scratch (filters reset), like the original go().
  const go = useCallback(next => {
    setPage(next);
    setNavKey(k => k + 1);
    setSidebarOpen(false);
  }, []);

  useLayoutEffect(() => {
    if (workspaceRef.current) workspaceRef.current.scrollTop = 0;
    window.scrollTo(0, 0);
  }, [navKey]);

  const meta = PAGES[page];
  const Page = meta.component;
  const subtitle = typeof meta.subtitle === 'function' ? meta.subtitle(dataset) : meta.subtitle;

  return (
    <div className="flex min-h-screen">
      <div
        onClick={() => setSidebarOpen(false)}
        className={cn(
          'tablet:fixed tablet:inset-0 tablet:z-55 tablet:bg-[rgba(7,27,53,.5)] tablet:transition-all tablet:duration-250',
          sidebarOpen ? 'tablet:pointer-events-auto tablet:opacity-100' : 'tablet:pointer-events-none tablet:opacity-0'
        )}
      />

      <Sidebar
        session={session}
        page={page}
        open={sidebarOpen}
        badgeCount={dataset.loaded ? dataset.anomaly : 0}
        onNavigate={go}
        onLogout={() => openModal(<LogoutModal />, { narrow: true })}
      />

      <div className="ml-[248px] flex min-w-0 flex-1 flex-col tablet:ml-0">
        <Topbar title={meta.title} subtitle={subtitle} username={session.username} onMenu={() => setSidebarOpen(true)} />

        <main ref={workspaceRef} className="mx-auto w-full max-w-[1460px] flex-1 px-7 py-[26px] tablet:px-4 tablet:py-5">
          <Page key={navKey} go={go} />
        </main>

        <footer className="px-7 pt-4 pb-[22px] text-center text-[11.5px] text-txt-3">
          IDS System — NSL-KDD historical training dataset visualization. This dashboard does not inspect live network traffic.
        </footer>
      </div>
    </div>
  );
}
