export type NavType = 'app-open' | 'app-close' | 'app-next' | 'app-prev' | 'fade';

/** Transition type for a navigation, so pages know whether an app is opening, closing or switching. */
export function navType(from: string, to: string): NavType {
  if (from === to) return 'fade';
  if (to === '/') return 'app-close';
  if (from === '/' || to.startsWith(`${from}/`)) return 'app-open';
  if (from.startsWith(`${to}/`)) return 'app-close';
  return 'fade';
}
