/** Shared game links such as /games/ayo/<id>. Same page as /open; never prerendered. */
export { default, metadata } from '@/app/open/[[...path]]/page';
export const prerender = false;
