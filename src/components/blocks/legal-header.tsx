import { SITE } from '@/config/site';
import { cn } from '@/lib/cn';
import { TYPE } from '@/lib/styles';

/** Title and "last updated" line for a legal page. */
export function LegalHeader({ title }: { title: string }) {
  return (
    <header className="mb-8 border-b border-line pb-6">
      <h1 className={cn(TYPE.h1, 'text-[clamp(36px,5vw,56px)]')}>{title}</h1>
      <p className="m-0 text-muted">
        Last updated <time dateTime={SITE.legalUpdatedIso}>{SITE.legalUpdated}</time>
      </p>
    </header>
  );
}
