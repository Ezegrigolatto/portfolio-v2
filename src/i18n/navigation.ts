import type { ComponentProps, ForwardRefExoticComponent, RefAttributes } from 'react';
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

const navigation = createNavigation(routing);

export const { redirect, usePathname, useRouter, getPathname } = navigation;

/**
 * next-intl's Link forwards every prop to next/link, which (Next 16.2+) accepts `transitionTypes`
 * for React View Transitions. Its published types don't list it yet, so we widen them here.
 */
export const Link = navigation.Link as ForwardRefExoticComponent<
  Omit<ComponentProps<typeof navigation.Link>, 'ref'> & { transitionTypes?: string[] } & RefAttributes<HTMLAnchorElement>
>;
