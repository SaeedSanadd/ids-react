import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '../lib/utils';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [modal, setModal] = useState(null);
  const seq = useRef(0);

  const openModal = useCallback((content, opts = {}) => {
    seq.current += 1;
    setModal({ content, narrow: !!opts.narrow, key: seq.current });
  }, []);
  const closeModal = useCallback(() => setModal(null), []);

  useEffect(() => {
    if (!modal) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = e => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [modal, closeModal]);

  const value = useMemo(() => ({ openModal, closeModal }), [openModal, closeModal]);

  return (
    <ModalContext.Provider value={value}>
      {children}
      {modal && (
        <>
          <div
            className="fixed inset-0 z-90 animate-fade bg-[rgba(7,27,53,.55)] backdrop-blur-[3px]"
            onClick={closeModal}
          />
          <div
            key={modal.key}
            role="dialog"
            aria-modal="true"
            className={cn(
              'fixed top-1/2 left-1/2 z-100 max-h-[min(86vh,760px)] -translate-x-1/2 -translate-y-1/2 animate-pop overflow-y-auto rounded-[18px] bg-white p-6 shadow-pop',
              modal.narrow ? 'w-[min(440px,calc(100vw_-_32px))]' : 'w-[min(560px,calc(100vw_-_32px))]'
            )}
          >
            {modal.content}
          </div>
        </>
      )}
    </ModalContext.Provider>
  );
}

export const useModal = () => useContext(ModalContext);
