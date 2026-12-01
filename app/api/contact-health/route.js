// Can the contact form send mail? Asks Resend, with production's own key,
// whether the sender domain is verified. Read daily by the SEO report runner.
// Exposes no values; the Resend answer is cached for an hour so hitting this
// URL cannot use up the API's rate limit.
export const dynamic = 'force-dynamic';

const reply = (ok, reason) =>
  Response.json(
    { ok, reason },
    { status: ok ? 200 : 503, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } },
  );

export async function GET() {
  const key = process.env.RESEND_API_KEY;
  const domain = (process.env.RESEND_FROM || '').match(/@([^>\s]+)/)?.[1];
  if (!key || !domain) return reply(false, 'not_configured');
  try {
    const res = await fetch('https://api.resend.com/domains', {
      headers: { Authorization: `Bearer ${key}` },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return reply(false, `resend_${res.status}`);
    const { data = [] } = await res.json();
    const found = data.find((d) => d.name === domain);
    return found?.status === 'verified' ? reply(true, 'verified') : reply(false, 'domain_not_verified');
  } catch {
    return reply(false, 'resend_unreachable');
  }
}
