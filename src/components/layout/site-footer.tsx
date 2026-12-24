import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { Link } from 'react-router';

import { BrandMark } from '@/components/ui/brand-mark';
import { buttonVariants } from '@/components/ui/button';
import { CONTAINER } from '@/components/ui/container';
import { KICKER } from '@/components/ui/kicker';
import { GreetingMorph } from '@/components/ui/greeting-morph';
import { LiveDot } from '@/components/ui/live-dot';
import { SITE } from '@/config/site';
import { FOOTER_NAV, type NavLinkItem } from '@/data/navigation';
import { cn } from '@/lib/cn';
import { EASE } from '@/lib/motion';

const LINK =
  'group/fl inline-flex w-fit items-center gap-1 rounded-full border border-transparent px-0 py-0.5 text-[15px] text-muted no-underline transition-colors duration-200 hover:text-white';
const LINK_LABEL = 'transition-[translate] duration-300 group-hover/fl:translate-x-0.5';
const LINK_ICON =
  '-translate-x-1.5 translate-y-1 opacity-0 transition-[opacity,translate] duration-300 group-hover/fl:translate-x-0.5 group-hover/fl:translate-y-0 group-hover/fl:opacity-100';

function FooterLink({ link }: { link: NavLinkItem }) {
  const content = (
    <>
      <span className={LINK_LABEL}>{link.label}</span>
      <ArrowUpRight size={13} aria-hidden className={LINK_ICON} />
    </>
  );
  return link.href ? (
    <a href={link.href} className={LINK}>
      {content}
    </a>
  ) : (
    <Link to={link.to ?? '/'} className={LINK}>
      {content}
    </Link>
  );
}

function FooterCallout() {
  return (
    <motion.div
      className="relative mb-12 flex flex-wrap items-end justify-between gap-8 overflow-hidden rounded-[32px] border border-line bg-[radial-gradient(ellipse_70%_90%_at_100%_100%,#14d1631f,transparent_60%),#0a0a0a] p-[clamp(24px,4vw,48px)]"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <div>
        <span className={cn(KICKER, 'mb-0 gap-2.5')}>
          <LiveDot />
          Coming soon to iPhone &amp; Android
        </span>
        <p className="mt-5 mb-2 text-[clamp(18px,2vw,22px)]">
          <GreetingMorph />
        </p>
        <p className="mt-0 mb-0 text-[clamp(32px,4.6vw,58px)] leading-[1.02] font-semibold tracking-[-0.035em]">
          Talk to anyone.
          <span className="block text-[#8C8C8C]">In any language.</span>
        </p>
      </div>
      <div className="flex flex-col items-start gap-3.5 sm:items-end">
        <Link to="/download" className={buttonVariants()}>
          Get the app
          <ArrowUpRight size={17} aria-hidden />
        </Link>
        <a
          href={`mailto:${SITE.email}`}
          className="inline-flex items-center gap-2 text-[15px] text-muted no-underline transition-colors hover:text-white"
        >
          <Mail size={15} aria-hidden />
          {SITE.email}
        </a>
      </div>
    </motion.div>
  );
}

function Wordmark() {
  return (
    <div
      aria-hidden
      className="pointer-events-none mt-[clamp(48px,7vw,88px)] flex justify-center overflow-hidden text-[clamp(56px,14vw,210px)] leading-[0.85] font-bold tracking-[-0.06em] select-none"
    >
      {SITE.shortName.split('').map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          className="inline-block bg-linear-to-b from-white/14 to-white/[0.01] to-85% bg-clip-text pb-[0.04em] text-transparent"
          initial={{ y: '100%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: i * 0.045, ease: EASE }}
        >
          {ch}
        </motion.span>
      ))}
    </div>
  );
}

export function SiteFooter() {
  const reduce = useReducedMotion();
  const toTop = () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });

  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line bg-[radial-gradient(ellipse_60%_45%_at_50%_100%,#14d16314,transparent_70%)] pt-[clamp(56px,7vw,88px)]">
      <div className={CONTAINER.wide}>
        <FooterCallout />

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="group/brand inline-flex items-center gap-2.5 text-lg font-semibold tracking-[-0.02em] no-underline">
              <BrandMark />
              <span>{SITE.name}</span>
            </Link>
            <p className="mt-3.5 max-w-[260px] leading-relaxed text-muted">{SITE.tagline}</p>
          </div>

          {FOOTER_NAV.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-2.5">
              <h2 className="mb-2 text-xs font-medium tracking-[0.08em] text-white uppercase">{column.title}</h2>
              {column.links.map((link) => (
                <FooterLink key={link.label} link={link} />
              ))}
            </nav>
          ))}
        </div>
      </div>

      <Wordmark />

      <div
        className={cn(
          CONTAINER.wide,
          'flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 pb-28 text-sm text-muted lg:pb-7',
        )}
      >
        <span>
          © {new Date().getFullYear()} {SITE.name}
        </span>
        <span>
          Built by{' '}
          <a
            href="https://www.boringthinkers.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white no-underline hover:underline"
          >
            Boring Thinkers
          </a>
        </span>
        <button
          type="button"
          onClick={toTop}
          className="group/top inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line px-3.5 py-[7px] text-[13px] text-muted transition-colors duration-200 hover:border-line-strong hover:bg-panel hover:text-white"
        >
          Back to top
          <ArrowUp size={14} aria-hidden className="transition-[translate] duration-300 ease-spring group-hover/top:-translate-y-[3px]" />
        </button>
      </div>
    </footer>
  );
}
