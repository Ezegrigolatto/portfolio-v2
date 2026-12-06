'use client';

import { createContext, use, useCallback, useEffect, useMemo, useState } from 'react';

export type Panel = 'notifications' | 'control' | 'contact' | 'stack' | null;

interface OSState {
  panel: Panel;
  openPanel: (panel: Panel) => void;
  closePanel: () => void;
  unlocked: boolean;
  unlock: () => void;
  reducedMotion: boolean;
  setReducedMotion: (value: boolean) => void;
}

const OSContext = createContext<OSState | null>(null);

const UNLOCK_KEY = 'os:unlocked';
const MOTION_KEY = 'os:motion';

function readStorage(store: 'session' | 'local', key: string) {
  try {
    return (store === 'session' ? sessionStorage : localStorage).getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(store: 'session' | 'local', key: string, value: string) {
  try {
    (store === 'session' ? sessionStorage : localStorage).setItem(key, value);
  } catch {
    /* storage unavailable: state just won't persist */
  }
}

export function OSProvider({ children }: { children: React.ReactNode }) {
  const [panel, setPanel] = useState<Panel>(null);
  // false on server and first client render so the lock screen is in the SSR HTML;
  // CSS hides it instantly when <html data-unlocked> is set by the pre-paint script.
  const [unlocked, setUnlocked] = useState(false);
  const [reducedMotion, setReducedMotionState] = useState(false);

  useEffect(() => {
    // The pre-paint script in <head> marks <html data-unlocked> when this session already unlocked.
    setUnlocked(document.documentElement.hasAttribute('data-unlocked'));
    setReducedMotionState(readStorage('local', MOTION_KEY) === 'reduced');
  }, []);

  const unlock = useCallback(() => {
    setUnlocked(true);
    document.documentElement.setAttribute('data-unlocked', '');
    writeStorage('session', UNLOCK_KEY, '1');
  }, []);

  const setReducedMotion = useCallback((value: boolean) => {
    setReducedMotionState(value);
    if (value) document.documentElement.setAttribute('data-motion', 'reduced');
    else document.documentElement.removeAttribute('data-motion');
    writeStorage('local', MOTION_KEY, value ? 'reduced' : 'full');
  }, []);

  const openPanel = useCallback((next: Panel) => setPanel(next), []);
  const closePanel = useCallback(() => setPanel(null), []);

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPanel(null);
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [panel]);

  const value = useMemo(
    () => ({ panel, openPanel, closePanel, unlocked, unlock, reducedMotion, setReducedMotion }),
    [panel, openPanel, closePanel, unlocked, unlock, reducedMotion, setReducedMotion]
  );

  return <OSContext value={value}>{children}</OSContext>;
}

export function useOS() {
  const ctx = use(OSContext);
  if (!ctx) throw new Error('useOS must be used inside <OSProvider>');
  return ctx;
}

/** Inline, render-blocking script: hides the lock screen before first paint on repeat visits. */
export const PRE_PAINT_SCRIPT = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem('${UNLOCK_KEY}'))d.setAttribute('data-unlocked','');if(localStorage.getItem('${MOTION_KEY}')==='reduced')d.setAttribute('data-motion','reduced');}catch(e){}})();`;
