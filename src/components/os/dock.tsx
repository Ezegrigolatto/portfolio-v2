'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'motion/react';
import { FileText, House, LayoutGrid, Mail, UserRound, type LucideIcon } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { LINKS } from '@/data/profile';
import { cn } from '@/utils/twMerge';
import { useOS } from './os-provider';
import { navType } from './nav';

type Item = {
  key: 'home' | 'projects' | 'about' | 'contact';
  href?: '/' | '/projects' | '/about-me';
  icon: LucideIcon;
  gradient: string;
};

const ITEMS: Item[] = [
  { key: 'home', href: '/', icon: House, gradient: 'linear-gradient(145deg,#6b7280,#374151)' },
  { key: 'projects', href: '/projects', icon: LayoutGrid, gradient: 'linear-gradient(145deg,#2f7bff,#0a3fd6)' },
  { key: 'about', href: '/about-me', icon: UserRound, gradient: 'linear-gradient(145deg,#ff9f1a,#ff5e1a)' },
  { key: 'contact', icon: Mail, gradient: 'linear-gradient(145deg,#38d26b,#0e9f4a)' },
];

function isActive(pathname: string, href?: string) {
  if (!href) return false;
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DockIcon({ item, active }: { item: Item; active: boolean }) {
  const Icon = item.icon;
  return (
    <span className="relative flex flex-col items-center">
      <motion.span
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: 'spring', bounce: 0.35, duration: 0.35 }}
        className="relative grid size-12 place-items-center rounded-[15px] text-white shadow-[0_6px_14px_-6px_rgb(0_0_0/0.5),inset_0_1px_0_rgb(255_255_255/0.3)] sm:size-[52px] sm:rounded-[16px]"
        style={{ backgroundImage: item.gradient }}
      >
        <Icon className="size-6" strokeWidth={2} aria-hidden />
      </motion.span>
      <span
        className={cn(
          'absolute -bottom-2 size-1 rounded-full bg-ink transition-all duration-300',
          active ? 'opacity-80' : 'scale-0 opacity-0'
        )}
      />
    </span>
  );
}

export function Dock() {
  const t = useTranslations('Nav');
  const tc = useTranslations('Control');
  const pathname = usePathname();
  const { openPanel, panel } = useOS();

  return (
    <nav
      aria-label="Dock"
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(env(safe-area-inset-bottom),12px)] transition-[opacity,transform] duration-300',
        panel && 'pointer-events-none translate-y-4 opacity-0'
      )}
    >
      <motion.ul
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', bounce: 0.25, duration: 0.7, delay: 0.15 }}
        className="glass flex items-center gap-3 rounded-[26px] px-3 py-2.5 sm:gap-4 sm:px-4"
      >
        {ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          const label = t(item.key);
          return (
            <li key={item.key} className="group relative">
              {item.href ? (
                <Link
                  href={item.href}
                  aria-label={label}
                  aria-current={active ? 'page' : undefined}
                  transitionTypes={[navType(pathname, item.href)]}
                  className="block rounded-[16px]"
                >
                  <DockIcon item={item} active={active} />
                </Link>
              ) : (
                <button
                  type="button"
                  aria-label={label}
                  onClick={() => openPanel('contact')}
                  className="block rounded-[16px]"
                >
                  <DockIcon item={item} active={panel === 'contact'} />
                </button>
              )}
              <span className="glass-strong pointer-events-none absolute -top-10 left-1/2 hidden -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 sm:block">
                {label}
              </span>
            </li>
          );
        })}
        <li aria-hidden className="mx-0.5 hidden h-9 w-px bg-ink/15 sm:block" />
        <li className="group relative hidden sm:block">
          <a
            href={LINKS.cv}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={tc('cv')}
            className="block rounded-[16px]"
          >
            <DockIcon
              item={{ key: 'contact', icon: FileText, gradient: 'linear-gradient(145deg,#f43f5e,#be123c)' }}
              active={false}
            />
          </a>
          <span className="glass-strong pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
            {tc('cv')}
          </span>
        </li>
      </motion.ul>
    </nav>
  );
}
