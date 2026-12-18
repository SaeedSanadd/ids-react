import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { stamp } from '../lib/utils';
import {
  loadUsers, saveUsers, loadSettings, saveSettings,
  loadSavedSession, saveSession, setRemembered
} from '../lib/storage';
import { EMPTY_DATASET, loadDataset } from '../lib/dataset';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [initial] = useState(() => {
    const users = loadUsers();
    return { users, settings: loadSettings(), session: loadSavedSession(users) };
  });
  const [users, setUsers] = useState(initial.users);
  const [settings, setSettings] = useState(initial.settings);
  const [session, setSession] = useState(initial.session);
  const [dataset, setDataset] = useState(EMPTY_DATASET);

  useEffect(() => { saveUsers(users); }, [users]);
  useEffect(() => { saveSession(session); }, [session]);

  useEffect(() => {
    let alive = true;
    loadDataset().then(
      data => { if (alive) setDataset(data); },
      err => { if (alive) setDataset(prev => ({ ...prev, error: err.message })); }
    );
    return () => { alive = false; };
  }, []);

  const updateSettings = useCallback(next => {
    setSettings(next);
    saveSettings(next);
  }, []);

  const login = useCallback((rec, remember) => {
    setUsers(list => list.map(u => (u.id === rec.id ? { ...u, lastLogin: stamp() } : u)));
    setRemembered(remember ? rec.username : null);
    setSession({ username: rec.username, role: rec.role, at: Date.now() });
  }, []);

  const logout = useCallback(() => {
    setSession(null);
    window.scrollTo(0, 0);
  }, []);

  const value = useMemo(() => ({
    users, setUsers, settings, saveSettings: updateSettings,
    session, setSession, login, logout, dataset
  }), [users, settings, updateSettings, session, login, logout, dataset]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
