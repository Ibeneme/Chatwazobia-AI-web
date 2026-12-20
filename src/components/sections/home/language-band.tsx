import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';

import { LanguageMarquee } from '@/components/blocks/language-marquee';
import { chipVariants } from '@/components/ui/chip';
import { Container } from '@/components/ui/container';
import { SPOTLIGHT_LANGUAGES } from '@/data/languages';
import { TYPE } from '@/lib/styles';

const REVERSED = [...SPOTLIGHT_LANGUAGES].reverse();

/** Two rows of language chips scrolling in opposite directions. */
export function LanguageBand() {
  return (
    <section aria-label="Languages" className="group/marquee overflow-hidden border-y border-line bg-[#070707] py-7">
      <LanguageMarquee items={SPOTLIGHT_LANGUAGES} />
      <LanguageMarquee items={REVERSED} reverse className="mt-2.5" />
      <Container className="mt-[22px] flex flex-wrap items-center justify-between gap-4 text-sm">
        <span className={TYPE.muted}>Two-way translation across 300+ languages and dialects, from Igbo to Zulu.</span>
        <Link className={chipVariants({ variant: 'strong' })} to="/languages">
          See all languages
          <ArrowUpRight size={15} aria-hidden />
        </Link>
      </Container>
    </section>
  );
}
