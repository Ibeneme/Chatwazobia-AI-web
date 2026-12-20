import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { PageEnter, RouteSweep } from '@/components/ui/motion-extras';
import { ScrollProgress } from '@/components/ui/scroll-progress';

/** Root layout: wraps every page, including not-found. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="absolute top-2 -left-[999px] z-60 rounded-[10px] bg-white px-3.5 py-2 text-black focus:left-2">
        Skip to content
      </a>
      <ScrollProgress />
      <RouteSweep />
      <SiteHeader />
      <main id="main" className="relative isolate overflow-x-clip pt-[74px] sm:pt-[78px]">
        <PageEnter>{children}</PageEnter>
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
