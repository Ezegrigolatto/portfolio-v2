import { Coffee } from 'lucide-react';
import {
  SiAmazonwebservices,
  SiAnthropic,
  SiAwsamplify,
  SiFirebase,
  SiGraphql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSanity,
  SiShadcnui,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from '@icons-pack/react-simple-icons';

const ROW_A = [
  { label: 'Python', Icon: SiPython },
  { label: 'TypeScript', Icon: SiTypescript },
  { label: 'React', Icon: SiReact },
  { label: 'Next.js', Icon: SiNextdotjs },
  { label: 'AWS', Icon: SiAmazonwebservices },
  { label: 'Claude', Icon: SiAnthropic },
  { label: 'OpenAI', Icon: SiOpenai },
  { label: 'Java', Icon: Coffee },
  { label: 'PostgreSQL', Icon: SiPostgresql },
];
const ROW_B = [
  { label: 'Tailwind', Icon: SiTailwindcss },
  { label: 'Node.js', Icon: SiNodedotjs },
  { label: 'Amplify', Icon: SiAwsamplify },
  { label: 'Supabase', Icon: SiSupabase },
  { label: 'shadcn/ui', Icon: SiShadcnui },
  { label: 'GraphQL', Icon: SiGraphql },
  { label: 'Firebase', Icon: SiFirebase },
  { label: 'Sanity', Icon: SiSanity },
  { label: 'Vercel', Icon: SiVercel },
];

function Row({ items, reverse }: { items: typeof ROW_A; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <ul
        className="flex shrink-0 gap-2 pr-2 motion-safe:animate-[marquee_40s_linear_infinite] group-hover/widget:[animation-play-state:paused]"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {loop.map(({ label, Icon }, i) => (
          <li
            key={`${label}-${i}`}
            aria-hidden={i >= items.length}
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-muted px-3 py-1.5 text-[13px] font-medium text-ink-2"
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function StackMarquee() {
  return (
    <div className="flex flex-col gap-2">
      <Row items={ROW_A} />
      <Row items={ROW_B} reverse />
    </div>
  );
}
