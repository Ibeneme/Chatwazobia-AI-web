import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Globe, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';

import { LanguagePhone } from '@/components/showcases/app/language-phone';
import { buttonVariants } from '@/components/ui/button';
import { CONTAINER } from '@/components/ui/container';
import { KICKER } from '@/components/ui/kicker';
import { ScrollTilt, WipeText } from '@/components/ui/motion-extras';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { LANGUAGES, REGIONS, slugOf } from '@/data/languages';
import { cn } from '@/lib/cn';
import { EASE, fadeUp, SOFT_SPRING, SPRING, staggerContainer } from '@/lib/motion';
import { trackPointer } from '@/lib/pointer';
import { SPOTLIGHT, TYPE } from '@/lib/styles';

const TILE =
  'group/tile flex items-center justify-between rounded-[18px] border border-line bg-panel px-[18px] py-4 text-white no-underline transition-[border-color,background-color,translate,scale] duration-300 ease-spring *:relative *:z-1 hover:-translate-y-0.5 hover:border-signal/60 hover:bg-panel-2 active:scale-98';

function SearchBox({ query, onChange }: { query: string; onChange: (value: string) => void }) {
  return (
    <div className="mt-[26px] flex max-w-[460px] items-center gap-2.5 rounded-full border border-line bg-panel py-3 pr-3 pl-[18px] text-muted transition-colors duration-300 focus-within:border-white/60 focus-within:bg-panel-2 focus-within:text-white hover:border-line-strong">
      <Search size={18} aria-hidden />
      <input
        type="search"
        value={query}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search languages (e.g. Yoruba, Swahili, French)..."
        aria-label="Search supported languages"
        className="w-full border-none bg-transparent text-white outline-none placeholder:text-neutral-500 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      <AnimatePresence>
        {query && (
          <motion.button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="grid size-[26px] shrink-0 cursor-pointer place-items-center rounded-full bg-panel-3 text-white transition-colors hover:bg-[#3a3a3a]"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={SPRING}
          >
            <X size={14} aria-hidden />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Page head with search, and the filterable grid of every language. */
export function LanguageDirectory() {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('all');
  const firstPaint = useRef(true);

  useEffect(() => {
    const id = setTimeout(() => {
      firstPaint.current = false;
    }, 1200);
    return () => clearTimeout(id);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const codes = REGIONS.find((item) => item.id === region)?.codes ?? [];
    const inRegion = codes.length
      ? codes.map((code) => LANGUAGES.find((lang) => lang.code === code)).filter((lang): lang is (typeof LANGUAGES)[number] => Boolean(lang))
      : LANGUAGES;
    if (!q) return inRegion;
    return inRegion.filter(
      (lang) => lang.name.toLowerCase().includes(q) || lang.nativeName.toLowerCase().includes(q) || lang.code.toLowerCase().includes(q),
    );
  }, [query, region]);

  return (
    <>
      <section className={cn(CONTAINER.wide, 'relative grid grid-cols-1 items-center gap-10 pt-[clamp(56px,7vw,100px)] pb-6 lg:grid-cols-[1.15fr_0.85fr]')}>
        <div aria-hidden className="pointer-events-none absolute -inset-x-[10%] -top-10 -z-1 h-[520px] bg-[radial-gradient(ellipse_40%_60%_at_80%_30%,#14d16322,transparent_70%)]" />
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.span variants={fadeUp} className={KICKER}>
            <Globe size={14} aria-hidden /> Translate to
          </motion.span>
          <h1 className={cn(TYPE.h1, 'mt-1')}>
            <WipeText text="300+ languages and dialects." delay={0.1} />
          </h1>
          <motion.p variants={fadeUp} className={TYPE.lead}>
            Chat and call between any two of them. Pick a region and its languages come first, just like the app. Here are the most used.
          </motion.p>
          <motion.div variants={fadeUp}>
            <SearchBox query={query} onChange={setQuery} />
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by region">
              {REGIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={region === item.id}
                  onClick={() => setRegion(item.id)}
                  className={cn(
                    'relative cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors duration-300',
                    region === item.id ? 'border-white text-black' : 'border-line bg-panel text-white hover:border-line-strong',
                  )}
                >
                  {region === item.id ? <motion.span layoutId="region-pill" className="absolute inset-0 -z-0 rounded-full bg-white" transition={SPRING} /> : null}
                  <span className="relative">{item.label}</span>
                </button>
              ))}
            </div>
            <p className={cn(TYPE.mono, 'mt-3 ml-1.5 text-muted')} aria-live="polite">
              {query ? `${filtered.length} match “${query.trim()}”` : `Showing ${filtered.length} languages`}
            </p>
          </motion.div>
        </motion.div>
        <ScrollTilt className="hidden lg:block">
          <LanguagePhone />
        </ScrollTilt>
      </section>

      <Section spacing="tight">
        <Container>
          <motion.ul layout className="relative m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout" initial>
              {filtered.map((language, i) => (
                <motion.li
                  key={language.code}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.45, ease: EASE, delay: firstPaint.current ? Math.min(i, 20) * 0.03 : 0 },
                  }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
                  transition={{ layout: SOFT_SPRING }}
                >
                  <Link to={`/languages/${slugOf(language)}`} onPointerMove={trackPointer} className={cn(SPOTLIGHT, TILE)}>
                    <div>
                      <strong className="block text-[15px] font-semibold">{language.name}</strong>
                      <span lang={language.code} className="text-[13px] text-muted">
                        {language.nativeName}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={16}
                      aria-hidden
                      className="text-muted transition-[translate,color] duration-300 group-hover/tile:translate-x-[3px] group-hover/tile:-translate-y-[3px] group-hover/tile:text-white"
                    />
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>

          <AnimatePresence>
            {filtered.length === 0 && (
              <motion.div
                className="flex flex-col items-center gap-2 rounded-[20px] border border-dashed border-line-strong px-5 py-14 text-center text-muted"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <Search size={22} aria-hidden />
                <strong className="text-lg font-semibold text-white">No language matches “{query.trim()}”</strong>
                <span>Try the English or native name, or the language code.</span>
                <button type="button" className={buttonVariants({ variant: 'ghost', className: 'mt-3' })} onClick={() => setQuery('')}>
                  Clear search
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </Section>
    </>
  );
}
