import {
  AppWindow,
  AudioWaveform,
  Bot,
  ChartColumnBig,
  ChartLine,
  Factory,
  Globe,
  HardHat,
  MessageCircle,
  Newspaper,
  Plane,
  QrCode,
  Rocket,
  ScanFace,
  Sparkles,
  Store,
  Truck,
  Users,
  Music,
  type LucideIcon,
} from 'lucide-react';

const GLYPHS: Record<string, LucideIcon> = {
  truck: Truck,
  'scan-face': ScanFace,
  bot: Bot,
  'hard-hat': HardHat,
  'message-circle': MessageCircle,
  store: Store,
  plane: Plane,
  rocket: Rocket,
  'audio-waveform': AudioWaveform,
  newspaper: Newspaper,
  globe: Globe,
  users: Users,
  'qr-code': QrCode,
  factory: Factory,
  'line-chart': ChartLine,
  'bar-chart-3': ChartColumnBig,
  sparkles: Sparkles,
  music: Music,
};

export function AppGlyph({ name, className }: { name: string; className?: string }) {
  const Icon = GLYPHS[name] ?? AppWindow;
  return <Icon className={className} strokeWidth={1.9} aria-hidden />;
}
