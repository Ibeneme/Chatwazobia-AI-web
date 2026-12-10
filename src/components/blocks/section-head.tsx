import { InlineLink } from '@/components/ui/inline-link';
import { Kicker } from '@/components/ui/kicker';
import { Reveal } from '@/components/ui/reveal';
import { cn } from '@/lib/cn';
import { TYPE } from '@/lib/styles';

/** Kicker + heading, with an optional "see all" link on the right. */
export function SectionHead({ kicker, title, link }: { kicker: string; title: string; link?: { to: string; label: string } }) {
  return (
    <Reveal className="mb-9 flex flex-wrap items-start justify-between gap-5 sm:items-end">
      <div>
        <Kicker>{kicker}</Kicker>
        <h2 className={cn(TYPE.h2, 'mb-0')}>{title}</h2>
      </div>
      {link && <InlineLink to={link.to}>{link.label}</InlineLink>}
    </Reveal>
  );
}
