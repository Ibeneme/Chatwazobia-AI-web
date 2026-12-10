import { Play, Smartphone } from 'lucide-react';
import type { ReactNode } from 'react';

import { SITE } from '@/config/site';
import { cn } from '@/lib/cn';

const STORE =
  'inline-flex min-w-[190px] items-center gap-3 rounded-2xl border border-line bg-panel py-2.5 pr-5 pl-4 text-white no-underline transition-[border-color,background-color,translate,scale] duration-300 ease-spring max-sm:flex-[1_1_100%]';

function StoreButton({ store, url, icon }: { store: string; url: string; icon: ReactNode }) {
  const label = (
    <>
      {icon}
      <span className="flex flex-col text-left leading-[1.2]">
        <small className="text-xs text-muted">{url ? 'Download on' : 'Coming soon to'}</small>
        <strong className="text-[17px] font-semibold">{store}</strong>
      </span>
    </>
  );
  return url ? (
    <a
      className={cn(STORE, 'hover:-translate-y-0.5 hover:border-line-strong hover:bg-panel-2 active:scale-98')}
      href={url}
      rel="noopener"
      target="_blank"
    >
      {label}
    </a>
  ) : (
    <span className={cn(STORE, 'cursor-default')} aria-label={`${store}: coming soon`}>
      {label}
    </span>
  );
}

/** App Store and Google Play buttons. Each says "Coming soon" until its store link is set. */
export function StoreButtons({ align = 'start' }: { align?: 'start' | 'center' }) {
  return (
    <div className={cn('mt-4 mb-1.5 flex flex-wrap gap-3', align === 'center' && 'justify-center')}>
      <StoreButton store="App Store" url={SITE.appStoreUrl} icon={<Smartphone size={22} aria-hidden />} />
      <StoreButton store="Google Play" url={SITE.playStoreUrl} icon={<Play size={22} aria-hidden />} />
    </div>
  );
}
