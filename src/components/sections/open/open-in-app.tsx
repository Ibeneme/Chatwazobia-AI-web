import { CalendarClock, Copy, Laptop, MessageCircle, Phone, UserRound, Users, Video } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router';

import { StoreButtons } from '@/components/blocks/store-buttons';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SITE } from '@/config/site';
import { TYPE } from '@/lib/styles';

/** chatwazobia://<path> for a shared link such as /chat/<id> or /open/<any app path>. */
export function appLinkFor(pathname: string, search = ''): string {
  return `${SITE.scheme}://${appPathFor(pathname)}${cleanSearch(search)}`;
}

function appPathFor(pathname: string): string {
  const path = pathname
    .replace(/^\/open\/?/, '/')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '');
  return path
    .split('/')
    .filter(Boolean)
    .map((part) => encodeURIComponent(decodeURIComponent(part)))
    .join('/');
}

/** The query without our own "tried" marker. */
function cleanSearch(search: string): string {
  const params = new URLSearchParams(search);
  params.delete('tried');
  const rest = params.toString();
  return rest ? `?${rest}` : '';
}

/**
 * Chrome on Android opens an installed app from an intent link, and otherwise comes back to this
 * page (marked "tried" so it doesn't loop) instead of a store that doesn't list the app yet.
 */
function androidIntentFor(pathname: string, search: string): string {
  const back = `${SITE.url}${pathname}${cleanSearch(search) ? `${cleanSearch(search)}&` : '?'}tried=1`;
  return `intent://${appPathFor(pathname)}${cleanSearch(search)}#Intent;scheme=${SITE.scheme};package=${SITE.androidPackage};S.browser_fallback_url=${encodeURIComponent(back)};end`;
}

type Invite =
  | { kind: 'group'; code: string }
  | { kind: 'call'; code: string }
  | { kind: 'chat' }
  | { kind: 'profile' }
  | { kind: 'other' };

function inviteOf(pathname: string): Invite {
  const path = pathname.replace(/^\/open/, '');
  const group = path.match(/^\/join\/([A-Za-z0-9_-]+)/);
  if (group) return { kind: 'group', code: group[1]! };
  const call = path.match(/^\/invite\/call\/([A-Za-z0-9_-]+)/);
  if (call) return { kind: 'call', code: call[1]! };
  if (/^\/chat\//.test(path)) return { kind: 'chat' };
  if (/^\/user\//.test(path)) return { kind: 'profile' };
  return { kind: 'other' };
}

interface GroupPreview {
  name: string;
  description: string;
  avatarUrl: string | null;
  memberCount: number;
  needsApproval: boolean;
}

interface CallPreview {
  type: string;
  at: string;
  organizerName: string;
  open: boolean;
}

/** Loads what a group or call invite is for, from the server's public preview. */
function usePreview<T>(path: string | null): { data: T | null; missing: boolean } {
  const [state, setState] = useState<{ data: T | null; missing: boolean }>({ data: null, missing: false });
  useEffect(() => {
    if (!path || !SITE.apiUrl) return undefined;
    const controller = new AbortController();
    fetch(`${SITE.apiUrl}${path}`, { signal: controller.signal })
      .then(async (response) => {
        const body = (await response.json()) as { success: boolean; data: T | null };
        setState(body.success && body.data ? { data: body.data, missing: false } : { data: null, missing: true });
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [path]);
  return state;
}

function Badge({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-sm text-muted">
      {icon}
      {children}
    </span>
  );
}

/**
 * Where shared links land. On a phone it tries to open the same screen in the app; on a laptop it
 * says to open the link on the phone. Group and call invites say what they are for.
 */
export function OpenInApp() {
  const { pathname, search } = useLocation();
  const link = appLinkFor(pathname, search);
  const invite = inviteOf(pathname);
  const [device, setDevice] = useState<'android' | 'ios' | 'computer' | null>(null);
  const [copied, setCopied] = useState(false);
  const group = usePreview<GroupPreview>(invite.kind === 'group' ? `/api/public/invites/group/${invite.code}` : null);
  const call = usePreview<CallPreview>(invite.kind === 'call' ? `/api/public/invites/call/${invite.code}` : null);
  const openHref = device === 'android' ? androidIntentFor(pathname, search) : link;

  useEffect(() => {
    const agent = navigator.userAgent;
    const kind = /android/i.test(agent) ? 'android' : /iphone|ipad|ipod/i.test(agent) ? 'ios' : 'computer';
    setDevice(kind);
    // Back from a try that found no app: stay on the page.
    if (kind === 'computer' || new URLSearchParams(search).has('tried')) return;
    window.location.href = kind === 'android' ? androidIntentFor(pathname, search) : link;
  }, [link, pathname, search]);

  const copy = () => {
    const shareUrl = `${SITE.url}${pathname}${cleanSearch(search)}`;
    void navigator.clipboard?.writeText(shareUrl).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  };

  let badge: ReactNode = null;
  let title = `Open in ${SITE.name}`;
  let lead = 'This link opens in the app.';
  let photo: string | null = null;

  if (invite.kind === 'group') {
    badge = <Badge icon={<Users size={15} aria-hidden />}>{group.data?.needsApproval ? 'Request to join a group' : 'Invitation to join a group'}</Badge>;
    if (group.missing) {
      title = 'This invite link doesn’t work';
      lead = 'The link was reset or the group no longer exists. Ask for a new link.';
    } else {
      title = group.data ? `Join ${group.data.name}` : 'You’re invited to a group';
      photo = group.data?.avatarUrl ?? null;
      lead = group.data
        ? `${group.data.memberCount} ${group.data.memberCount === 1 ? 'member' : 'members'}${group.data.needsApproval ? ' · Admins approve new members, so opening this link sends them a request to join.' : ' · Open the link in the app to join.'}`
        : 'Open the link in the app to see the group and join.';
    }
  } else if (invite.kind === 'call') {
    const video = call.data?.type === 'video';
    badge = <Badge icon={video ? <Video size={15} aria-hidden /> : <Phone size={15} aria-hidden />}>{video ? 'Invitation to a video call' : 'Invitation to a call'}</Badge>;
    if (call.missing || (call.data && !call.data.open)) {
      title = 'This call invite doesn’t work';
      lead = 'The call was cancelled, has passed, or someone already took the invitation.';
    } else if (call.data) {
      title = `${call.data.organizerName || 'Someone'} invited you to a call`;
      lead = new Date(call.data.at).toLocaleString(undefined, { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' });
    } else {
      title = 'You’re invited to a call';
    }
  } else if (invite.kind === 'chat') {
    badge = <Badge icon={<MessageCircle size={15} aria-hidden />}>A chat</Badge>;
  } else if (invite.kind === 'profile') {
    badge = <Badge icon={<UserRound size={15} aria-hidden />}>A profile</Badge>;
  }

  return (
    <Container size="narrow" className="flex min-h-[70vh] flex-col items-center justify-center gap-3 py-20 text-center">
      {photo ? (
        <img src={photo} alt="" width={88} height={88} className="mb-3 size-22 rounded-full object-cover" />
      ) : (
        <img src="/images/logo.png" alt="" width={72} height={72} className="mb-3" />
      )}
      {badge}
      <h1 className={TYPE.h1}>{title}</h1>
      <p className={`${TYPE.lead} max-w-md`}>{lead}</p>

      {device === 'computer' ? (
        <div className="mt-4 flex w-full max-w-md flex-col items-center gap-3 rounded-3xl border border-line bg-panel p-6">
          <Laptop size={22} aria-hidden className="text-muted" />
          <p className="text-[15px] text-white">Open this link on your phone where {SITE.shortName} is installed.</p>
          <button type="button" onClick={copy} className={buttonVariants({ variant: 'ghost', className: 'gap-2' })}>
            <Copy size={16} aria-hidden />
            {copied ? 'Link copied' : 'Copy link'}
          </button>
        </div>
      ) : (
        <a className={buttonVariants({ className: 'mt-4' })} href={openHref}>
          Open the app
        </a>
      )}

      <div className="mt-8 flex flex-col items-center gap-1">
        <span className="inline-flex items-center gap-2 text-sm text-muted">
          <CalendarClock size={15} aria-hidden />
          The {SITE.shortName} mobile apps are coming soon
        </span>
        <StoreButtons align="center" />
      </div>
    </Container>
  );
}
