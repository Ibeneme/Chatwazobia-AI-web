import { Link } from 'react-router';

import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import type { Metadata } from '@/lib/seo/metadata';
import { TYPE } from '@/lib/styles';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page does not exist.',
  noindex: true,
};

export default function NotFound() {
  return (
    <Container size="narrow" className="flex min-h-[60vh] flex-col items-center justify-center gap-2 py-20 text-center">
      <p className="m-0 font-mono text-sm tracking-[0.08em] text-muted">404</p>
      <h1 className={TYPE.h1}>Page not found</h1>
      <p className={TYPE.lead}>That link doesn’t go anywhere.</p>
      <Link to="/" className={buttonVariants({ className: 'mt-4' })}>
        Go home
      </Link>
    </Container>
  );
}
