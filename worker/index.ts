const NEWSLETTER_PATHS = new Set(['/api/newsletter', '/api/newsletter/']);

const ALLOWED_REGIONS = [
  'All Florida',
  'Central Florida',
  'North Florida & First Coast',
  'Tampa Bay & Gulf Coast',
  'South Florida',
  'Panhandle',
] as const;

type NewsletterRegion = (typeof ALLOWED_REGIONS)[number];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_SOURCE_LENGTH = 64;
const MAX_BODY_BYTES = 8_192;

interface NewsletterPayload {
  email?: unknown;
  region?: unknown;
  source?: unknown;
  company?: unknown;
  website?: unknown;
}

function json(data: unknown, status = 200): Response {
  return Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}

function isAllowedRegion(value: string): value is NewsletterRegion {
  return (ALLOWED_REGIONS as readonly string[]).includes(value);
}

function normalizeEmail(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const email = value.trim().toLowerCase();
  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return null;
  }
  return email;
}

function normalizeRegion(value: unknown): NewsletterRegion {
  if (typeof value !== 'string') return 'All Florida';
  const region = value.trim();
  return isAllowedRegion(region) ? region : 'All Florida';
}

function normalizeSource(value: unknown): string {
  if (typeof value !== 'string') return 'newsroom';
  const source = value.trim().slice(0, MAX_SOURCE_LENGTH);
  return source || 'newsroom';
}

function honeypotFilled(payload: NewsletterPayload): boolean {
  const traps = [payload.company, payload.website];
  return traps.some((value) => typeof value === 'string' && value.trim().length > 0);
}

async function readPayload(request: Request): Promise<NewsletterPayload | null> {
  const contentType = request.headers.get('content-type') ?? '';
  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return null;
  }

  try {
    if (contentType.includes('application/json')) {
      return (await request.json()) as NewsletterPayload;
    }

    if (
      contentType.includes('application/x-www-form-urlencoded') ||
      contentType.includes('multipart/form-data')
    ) {
      const form = await request.formData();
      return {
        email: form.get('email'),
        region: form.get('region'),
        source: form.get('source'),
        company: form.get('company'),
        website: form.get('website'),
      };
    }
  } catch {
    return null;
  }

  return null;
}

async function handleNewsletter(request: Request, env: Env): Promise<Response> {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        Allow: 'POST, OPTIONS',
        'Cache-Control': 'no-store',
      },
    });
  }

  if (request.method !== 'POST') {
    return json(
      { ok: false, error: 'Use POST to join the monthly list.' },
      405,
    );
  }

  const payload = await readPayload(request);
  if (!payload) {
    return json(
      { ok: false, error: 'Send a valid email address to subscribe.' },
      400,
    );
  }

  if (honeypotFilled(payload)) {
    return json({
      ok: true,
      alreadySubscribed: false,
      message: 'You are on the monthly list. Watch for the next Florida Market Dispatch.',
    });
  }

  const email = normalizeEmail(payload.email);
  if (!email) {
    return json(
      { ok: false, error: 'Enter a valid email address.' },
      400,
    );
  }

  const region = normalizeRegion(payload.region);
  const source = normalizeSource(payload.source);

  try {
    const existing = await env.NEWSLETTER_DB.prepare(
      'SELECT email FROM newsletter_subscribers WHERE email = ?',
    )
      .bind(email)
      .first<{ email: string }>();

    await env.NEWSLETTER_DB.prepare(
      `INSERT INTO newsletter_subscribers (email, region, source)
       VALUES (?, ?, ?)
       ON CONFLICT(email) DO UPDATE SET region = excluded.region`,
    )
      .bind(email, region, source)
      .run();

    if (existing) {
      return json({
        ok: true,
        alreadySubscribed: true,
        message:
          "You're already on the monthly list — we updated your region preference!",
      });
    }

    return json({
      ok: true,
      alreadySubscribed: false,
      message:
        'You are on the monthly list. The next Florida Market Dispatch will include verified openings, seasonal fairs, and weekend guides.',
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error(
      JSON.stringify({
        message: 'newsletter subscribe failed',
        error: message,
      }),
    );
    return json(
      {
        ok: false,
        error: 'The newsroom could not save that signup. Please try again.',
      },
      500,
    );
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (NEWSLETTER_PATHS.has(url.pathname)) {
      return handleNewsletter(request, env);
    }

    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return json({ ok: false, error: 'Not found.' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
