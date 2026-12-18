import { createContext, useCallback, useContext, useRef, useState } from 'react';
import Icon from '../components/Icon';
import { cn } from '../lib/utils';

const ToastContext = createContext(() => {});

const TOAST_STYLE = {
  success: ['bg-ok-bg text-ok', 'check'],
  error: ['bg-crit-bg text-crit', 'alert'],
  info: ['bg-info-bg text-info', 'info'],
  warn: ['bg-warn-bg text-warn-txt', 'warnTri']
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const seq = useRef(0);

  const toast = useCallback((msg, type = 'info') => {
    const id = ++seq.current;
    setToasts(list => [...list, { id, msg, type, leaving: false }]);
    setTimeout(() => {
      setToasts(list => list.map(t => (t.id === id ? { ...t, leaving: true } : t)));
      setTimeout(() => setToasts(list => list.filter(t => t.id !== id)), 320);
    }, 3400);
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {/* Toasts float in the top-right corner, above everything (modals included). */}
      <div className="pointer-events-none fixed top-5 right-5 z-200 flex max-w-[calc(100vw_-_40px)] flex-col items-end gap-2.5">

        {toasts.map(t => {
          const [colors, icon] = TOAST_STYLE[t.type] || TOAST_STYLE.info;
          return (
            <div
              key={t.id}
              className={cn(
                'flex animate-toast items-center gap-2.5 rounded-xl border border-[rgba(0,0,0,.06)] px-4 py-3 text-[13px] font-semibold shadow-[0_12px_30px_-12px_rgba(7,27,53,.3)]',
                colors,
                t.leaving && '-translate-y-2 opacity-0 transition-[opacity,translate] duration-300'
              )}
            >
              <Icon name={icon} />
              <span>{t.msg}</span>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
