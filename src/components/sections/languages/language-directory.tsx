import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Globe, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';

import { PageHead } from '@/components/blocks/page-head';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { LANGUAGES, slugOf } from '@/data/languages';
import { cn } from '@/lib/cn';
import { EASE, SOFT_SPRING, SPRING } from '@/lib/motion';
import { trackPointer } from '@/lib/pointer';
import { SPOTLIGHT, TYPE } from '@/lib/styles';

const TILE =
  'group/tile flex items-center justify-between rounded-[14px] border border-line bg-panel px-[18px] py-4 text-white no-underline transition-[border-color,background-color,translate,scale] duration-300 ease-spring *:relative *:z-1 hover:-translate-y-0.5 hover:border-line-strong hover:bg-panel-2 active:scale-98';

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
  const firstPaint = useRef(true);

  useEffect(() => {
    const id = setTimeout(() => {
      firstPaint.current = false;
    }, 1200);
    return () => clearTimeout(id);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (lang) => lang.name.toLowerCase().includes(q) || lang.nativeName.toLowerCase().includes(q) || lang.code.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <>
      <PageHead
        kicker={
          <>
            <Globe size={14} aria-hidden /> Directory
          </>
        }
        title={<>{LANGUAGES.length} languages</>}
        lead="Chat and call between any two of them."
      >
        <SearchBox query={query} onChange={setQuery} />
        <p className={cn(TYPE.mono, 'mt-3 ml-1.5 text-muted')} aria-live="polite">
          {query ? `${filtered.length} of ${LANGUAGES.length} match “${query.trim()}”` : `Showing all ${LANGUAGES.length}`}
        </p>
      </PageHead>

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
