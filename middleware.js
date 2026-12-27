// Passcode for the whole site, photos included. Set PASSCODE in the hosting settings.
export const config = { matcher: '/:path*' };
export default function middleware(request) {
  const [, b64] = (request.headers.get('authorization') || '').split(' ');
  const pass = b64 ? atob(b64).split(':').slice(1).join(':') : '';
  if (process.env.PASSCODE && pass === process.env.PASSCODE) return;
  return new Response('Passcode needed', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="family"' } });
}
