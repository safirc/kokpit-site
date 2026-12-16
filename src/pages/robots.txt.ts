import type { APIRoute } from 'astro';

// Search engines may index the site only when ALLOW_INDEXING=true (production).
// Test and preview deployments stay out of search results.
export const GET: APIRoute = () => {
  const allow = process.env.ALLOW_INDEXING === 'true';
  return new Response(`User-agent: *\n${allow ? 'Allow: /' : 'Disallow: /'}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
