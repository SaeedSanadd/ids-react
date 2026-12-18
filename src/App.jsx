import AuthScreen from './pages/AuthScreen';
import Shell from './Shell';
import { AppProvider, useApp } from './context/AppContext';
import { ModalProvider } from './context/ModalContext';
import { ToastProvider } from './context/ToastContext';

function Root() {
  const { session } = useApp();
  return (
    <>
      {/* The login screen stays mounted (hidden) so it keeps the typed username, like the original. */}
      <AuthScreen hidden={!!session} />
      {session && <Shell />}
    </>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppProvider>
        <ModalProvider>
          <Root />
        </ModalProvider>
      </AppProvider>
    </ToastProvider>
  );
}
