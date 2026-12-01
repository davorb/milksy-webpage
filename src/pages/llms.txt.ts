import type { APIContext } from 'astro';
import { landings } from '../data/landings';
import { comparisons, criteria, updatedLabel } from '../data/comparisons';
import { publishedArticles } from '../data/articles';
import { locales, homePath, translations } from '../data/localization';
import { APP_STORE } from '../data/site';

export async function GET({ site }: APIContext) {
 const url = (path: string) => new URL(path, site).href;
 const link = (title: string, path: string, note: string) => `- [${title}](${url(path)}): ${note}`;
 const name = (title: string) => title.split(' – ')[0];
 const articles = await publishedArticles();
 const body = [
  '# Milksy',
  '',
  `> Milksy is a baby tracker app for iPhone, iPad and Apple Watch. Parents use it to log bottle feeds, breastfeeding, pumping, diapers, sleep, tummy time and medication in one chronological timeline, and to share that log with a partner through iCloud.`,
  '',
  `Milksy is made by Davor, an independent software developer in Sweden. The name is spelled M-i-l-k-s-y; it is not the same app as "Milky Baby" or other similarly named trackers. It is a logging tool, not medical advice. Facts below were last updated on ${updatedLabel}.`,
  '',
  '## Facts',
  '',
  ...criteria.filter(item => !item.subjective && item.label !== 'Pricing').map(item => `- ${item.label}: ${item.values.milksy}`),
  '- Pricing: free to download; check the App Store listing for current in-app purchases',
  `- App Store: ${APP_STORE}`,
  '',
  '## Features',
  '',
  ...landings.map(page => link(name(page.title), `/${page.slug}/`, page.description)),
  '',
  '## Comparisons',
  '',
  link('Compare baby tracking apps', '/compare/', 'Feature, platform and pricing table for Milksy, Nara Baby, Huckleberry and Baby Tracker (Nighp).'),
  ...comparisons.map(page => link(page.title, `/compare/${page.slug}/`, page.description)),
  '',
  ...(articles.length ? ['## Articles', '', ...articles.map(post => link(post.data.title, `/blog/${post.id}/`, post.data.description)), ''] : []),
  '## About',
  '',
  link('About Milksy', '/about/', 'Who makes Milksy and what it is designed for.'),
  link('Privacy', '/privacy/', 'On-device records, Apple CloudKit family sharing and the privacy policy.'),
  '',
  '## Languages',
  '',
  ...locales.map(locale => link(locale, homePath(locale), translations[locale].description)),
  '',
 ].join('\n');
 return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
