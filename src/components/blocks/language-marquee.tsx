import { Link } from 'react-router';

import { chipVariants } from '@/components/ui/chip';
import { slugOf, type Language } from '@/data/languages';
import { cn } from '@/lib/cn';

/**
 * Endless row of language chips. Pauses while its `group/marquee` ancestor is hovered or focused.
 * The list is drawn twice for a seamless loop; the copy is hidden from screen readers and the tab order.
 */
export function LanguageMarquee({ items, reverse = false, className }: { items: Language[]; reverse?: boolean; className?: string }) {
  return (
    <div className={cn('overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]', className)}>
      <div
        className={cn(
          'flex w-max *:mr-2.5 group-focus-within/marquee:[animation-play-state:paused] group-hover/marquee:[animation-play-state:paused]',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
        )}
      >
        {[0, 1].map((copy) =>
          items.map((language) => (
            <Link
              key={`${copy}-${language.code}`}
              className={chipVariants()}
              to={`/languages/${slugOf(language)}`}
              aria-hidden={copy === 1 ? true : undefined}
              tabIndex={copy === 1 ? -1 : undefined}
            >
              <span lang={language.code}>{language.nativeName}</span>
              <span className="text-xs text-muted transition-colors group-hover/chip:text-white">{language.name}</span>
            </Link>
          )),
        )}
      </div>
    </div>
  );
}
