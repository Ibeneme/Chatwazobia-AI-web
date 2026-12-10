import { motion } from 'framer-motion';
import { ArrowUpRight, Captions, Languages, MessageCircle } from 'lucide-react';
import { Link } from 'react-router';

import { PageHead } from '@/components/blocks/page-head';
import { StoreButtons } from '@/components/blocks/store-buttons';
import { chipVariants } from '@/components/ui/chip';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';
import { LANGUAGES, slugOf, type Language } from '@/data/languages';
import { cn } from '@/lib/cn';
import { cardItem, staggerContainer } from '@/lib/motion';
import { trackPointer } from '@/lib/pointer';
import { LAYOUT, SPOTLIGHT, TYPE } from '@/lib/styles';

const CARD =
  'group/card flex flex-col gap-2.5 rounded-[20px] border border-line bg-panel p-[26px] transition-[border-color,background-color,translate] duration-500 ease-spring *:relative *:z-1 hover:-translate-y-1 hover:border-line-strong hover:bg-panel-2';
const ICON =
  'mb-1.5 inline-flex size-[46px] items-center justify-center rounded-xl border border-line bg-bg text-white transition-[background-color,color,border-color,scale,rotate] duration-500 ease-spring group-hover/card:-rotate-6 group-hover/card:scale-106 group-hover/card:border-white group-hover/card:bg-white group-hover/card:text-bg';

export function LanguageHero({ language }: { language: Language }) {
  return (
    <PageHead
      kicker={<span lang={language.code}>{language.nativeName}</span>}
      title={<>Chat and call in {language.name}.</>}
      lead={
        <>
          Write or speak {language.name}. The other person reads and hears their own language, and their replies come back in{' '}
          {language.name}.
        </>
      }
    >
      <div className="mt-[26px] flex flex-col gap-2">
        <StoreButtons />
      </div>
    </PageHead>
  );
}

export function LanguageCapabilities({ language }: { language: Language }) {
  const cards = [
    { icon: MessageCircle, title: 'Messages', text: `Every chat message translated to and from ${language.name}.` },
    { icon: Captions, title: 'Call captions', text: `Live captions in ${language.name} during voice and video calls.` },
    { icon: Languages, title: 'Aunty Sabi', text: `Ask the AI assistant anything and get answers in ${language.name}.` },
  ];

  return (
    <Section>
      <Container>
        <motion.div className={LAYOUT.grid3} variants={staggerContainer} initial="hidden" animate="visible">
          {cards.map(({ icon: Icon, title, text }) => (
            <motion.article key={title} variants={cardItem} onPointerMove={trackPointer} className={cn(SPOTLIGHT, CARD)}>
              <span className={ICON}>
                <Icon size={20} aria-hidden />
              </span>
              <h2 className="m-0 text-xl">{title}</h2>
              <p className={cn(TYPE.muted, 'm-0')}>{text}</p>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}

/** Links to other language pages. Starts with the languages after this one, so every page links somewhere different. */
export function LanguagePairs({ language }: { language: Language }) {
  const index = LANGUAGES.findIndex((item) => item.code === language.code);
  const others = [...LANGUAGES.slice(index + 1), ...LANGUAGES.slice(0, index)].slice(0, 12);

  return (
    <Section tone="subtle">
      <Container>
        <Reveal>
          <h2 className="mb-[18px] text-2xl">Also translate {language.name} with</h2>
        </Reveal>
        <motion.div
          className="flex flex-wrap gap-2.5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {others.map((other) => (
            <motion.span key={other.code} variants={cardItem} className="inline-flex">
              <Link className={chipVariants()} to={`/languages/${slugOf(other)}`}>
                {other.name}
              </Link>
            </motion.span>
          ))}
          <motion.span variants={cardItem} className="inline-flex">
            <Link className={chipVariants({ variant: 'strong' })} to="/languages">
              All languages <ArrowUpRight size={15} aria-hidden />
            </Link>
          </motion.span>
        </motion.div>
      </Container>
    </Section>
  );
}
