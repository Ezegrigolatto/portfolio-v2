'use client';

import { Banner } from './banner';
import { ContactSheet } from './contact-sheet';
import { ControlCenter } from './control-center';
import { Dock } from './dock';
import { LockScreen } from './lock-screen';
import { NavProgress } from './nav-progress';
import { NotificationCenter } from './notification-center';
import { StackSheet } from './stack-sheet';
import { StatusBar } from './status-bar';

/** System UI that floats above every screen. */
export function OSChrome() {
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
