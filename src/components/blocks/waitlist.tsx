import { useId, useState, type FormEvent } from 'react';

import { buttonVariants } from '@/components/ui/button';
import { SITE } from '@/config/site';
import { cn } from '@/lib/cn';

type Status = 'idle' | 'sending' | 'done' | 'already' | 'error';

const NOTE = 'mt-2 mb-0 w-full text-sm text-muted';

/** "Get notified" email form, saved to the ChatWazobia server's waitlist. Hidden when no API is set. */
export function Waitlist({ align = 'start' }: { align?: 'start' | 'center' }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const inputId = useId();
  if (!SITE.apiUrl) return null;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch(`${SITE.apiUrl}/api/waitlist/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const body = (await response.json().catch(() => ({}))) as { success?: boolean };
      if (response.status === 201) setStatus('done');
      else if (response.ok && body.success === false) setStatus('already');
      else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <p role="status" className={cn(NOTE, align === 'center' && 'text-center')}>
        You’re on the list. We’ll email you on launch day.
      </p>
    );
  }

  return (
    <form
      className={cn('mt-2.5 flex w-full max-w-[440px] flex-wrap gap-2', align === 'center' && 'mx-auto justify-center')}
      onSubmit={submit}
    >
      <label className="sr-only" htmlFor={inputId}>
        Email address
      </label>
      <input
        id={inputId}
        type="email"
        required
        autoComplete="email"
        placeholder="Your email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="flex-[1_1_220px] rounded-full border border-line bg-panel px-5 py-[13px] text-white transition-colors duration-200 placeholder:text-neutral-500 hover:border-line-strong focus:border-white/60 focus:bg-panel-2 focus:outline-none"
      />
      <button type="submit" disabled={status === 'sending'} className={buttonVariants({ className: 'py-[13px]' })}>
        {status === 'sending' ? 'Sending…' : 'Get notified'}
      </button>
      <p role="status" aria-live="polite" className={cn(NOTE, (status === 'idle' || status === 'sending') && 'sr-only')}>
        {status === 'already' ? 'You’re already on the list.' : status === 'error' ? 'That didn’t go through. Please try again.' : ''}
      </p>
    </form>
  );
}
