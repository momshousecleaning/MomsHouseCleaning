// Old auto-translation folders and spam links from the past WordPress hack are permanently gone
export const config = { matcher: '/((?!assets/).*)' };

const OLD_LANGUAGE_PATH = /^\/(de|tr|sv|zh|pl|pt|fr|fi|es|no|nl)(\/|$)/i;

export default function middleware(request) {
  const { pathname, searchParams } = new URL(request.url);
  const isSpamQuery = pathname === '/' && (searchParams.has('u') || searchParams.has('p'));
  if (OLD_LANGUAGE_PATH.test(pathname) || isSpamQuery) {
    return new Response('410 Gone', {
      status: 410,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }
}
