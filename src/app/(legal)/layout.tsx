import type { ReactNode } from 'react';

import { Container } from '@/components/ui/container';
import { SITE } from '@/config/site';

const PROSE =
  'text-[17px] leading-relaxed text-ink [&_h1]:text-white [&_a]:text-white [&_a]:underline [&_a]:decoration-white/40 [&_a]:underline-offset-[3px] hover:[&_a]:decoration-white [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:text-white [&_li]:mb-2 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-[22px] [&_p]:mb-4 [&_strong]:font-semibold [&_strong]:text-white [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-[22px]';

/** Shared frame for every page in (legal): readable column, prose styles and a contact footer. */
export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <Container size="narrow" className="pt-[clamp(72px,8vw,112px)] pb-[72px]">
      <article className={PROSE}>
        {children}
        <h2>Contact</h2>
        <p>
          Questions? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </article>
    </Container>
  );
}
