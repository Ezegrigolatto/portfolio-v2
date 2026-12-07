'use client';

import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { Banner } from './banner';
import { Dock } from './dock';
import { LockScreen } from './lock-screen';
import { NavProgress } from './nav-progress';
import { useOS } from './os-provider';
import { StatusBar } from './status-bar';

// Panels start closed, so their code (and Formspree, brand icons…) stays out of the first load.
const loadNotifications = () => import('./notification-center').then((m) => m.NotificationCenter);
const loadControl = () => import('./control-center').then((m) => m.ControlCenter);
const loadContact = () => import('./contact-sheet').then((m) => m.ContactSheet);
const loadStack = () => import('./stack-sheet').then((m) => m.StackSheet);

const NotificationCenter = dynamic(loadNotifications, { ssr: false });
const ControlCenter = dynamic(loadControl, { ssr: false });
const ContactSheet = dynamic(loadContact, { ssr: false });
const StackSheet = dynamic(loadStack, { ssr: false });

/** System UI that floats above every screen. */
export function OSChrome() {
  const { unlocked } = useOS();

  // warm the panels once the page is idle, so the first open is instant
  useEffect(() => {
    if (!unlocked) return;
    const preload = () => {
      loadNotifications();
      loadControl();
      loadContact();
      loadStack();
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(preload, 2000);
    return () => clearTimeout(t);
  }, [unlocked]);

  return (
    <>
      <StatusBar />
      <NavProgress />
      <Dock />
      <Banner />
      <NotificationCenter />
      <ControlCenter />
      <ContactSheet />
      <StackSheet />
      <LockScreen />
    </>
  );
}
