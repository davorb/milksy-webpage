import type { APIContext } from 'astro';
export function GET({ site }: APIContext) { return new Response(`User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml',site).href}\n`, { headers:{'Content-Type':'text/plain'} }); }
