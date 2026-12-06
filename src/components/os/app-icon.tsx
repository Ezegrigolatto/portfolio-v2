import { ViewTransition } from 'react';
import { cn } from '@/utils/twMerge';
import { AppGlyph } from './app-glyph';

interface AppIconProps {
  icon: string;
  gradient: [string, string];
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** When set, the icon morphs between pages that share this name. */
  transitionName?: string;
  className?: string;
}

const SIZES = {
  sm: 'size-10 rounded-[12px] [&_svg]:size-5',
  md: 'size-14 rounded-[17px] [&_svg]:size-7 sm:size-[60px] sm:rounded-[18px]',
  lg: 'size-20 rounded-[24px] [&_svg]:size-10',
  xl: 'size-24 rounded-[28px] [&_svg]:size-12 sm:size-28 sm:rounded-[32px] sm:[&_svg]:size-14',
};

/** HarmonyOS-style squircle app icon: gradient body, top light, soft drop shadow. */
export function AppIcon({ icon, gradient, size = 'md', transitionName, className }: AppIconProps) {
  const body = (
    <span
      className={cn(
        'relative grid shrink-0 place-items-center overflow-hidden text-white',
        'shadow-[0_6px_16px_-6px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(255_255_255/0.35)]',
        SIZES[size],
        className
      )}
      style={{ backgroundImage: `linear-gradient(145deg, ${gradient[0]}, ${gradient[1]})` }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent"
      />
      <AppGlyph name={icon} className="relative drop-shadow-[0_1px_1px_rgb(0_0_0/0.25)]" />
    </span>
  );

  if (!transitionName) return body;
  return (
    <ViewTransition name={transitionName} share="morph" default="none">
      {body}
    </ViewTransition>
  );
}
