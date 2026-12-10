/** Shared app link. Same page as /open; served from 404.html on static hosts, never prerendered. */
export { default, metadata } from '@/app/open/[[...path]]/page';
export const prerender = false;
