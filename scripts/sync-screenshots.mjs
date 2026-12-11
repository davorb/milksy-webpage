import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Copies raw simulator captures from the Milksy app repository into src/assets/screenshots/<locale>/.
// The source uses the app pipeline's layout: English in <source>/iphone and <source>/watch, other
// languages in <source>/<locale>/iphone and <source>/<locale>/watch. See README "Screenshots".
const root = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const sources = args.filter(arg => arg !== '--dry-run');
if (sources.length > 1 || sources.some(arg => arg.startsWith('--'))) {
 throw new Error('Usage: npm run sync:screenshots -- [source-directory] [--dry-run]');
}
const source = sources.length ? path.resolve(sources[0]) : path.resolve(root, '../Milksy/AppStoreScreenshots/source');
// Website name -> capture (device folder / app screenshot scene).
const screens = {
 now: 'iphone/now', 'last-feed': 'iphone/page-feeding', day: 'iphone/day', week: 'iphone/week',
 'family-balance': 'iphone/family-balance', 'page-sleep': 'iphone/page-sleep', menu: 'iphone/menu',
 rewind: 'iphone/rewind-feeding', 'watch-home': 'watch/home', 'watch-sleeping': 'watch/sleeping',
};
const englishOnly = {
 breast: 'iphone/breast', bottle: 'iphone/bottle', 'page-diapers': 'iphone/page-diapers',
 'sleep-running': 'iphone/sleep-running', pumping: 'iphone/page-pumping', milestones: 'iphone/milestones',
 tummy: 'iphone/tummy-time-running', 'watch-nursing': 'watch/nursing',
};
const locales = (await fs.readdir(path.join(root, 'src/assets/screenshots'), { withFileTypes: true }))
 .filter(entry => entry.isDirectory() && entry.name !== 'en').map(entry => entry.name).sort();
const missing = [], plan = [];

async function prepare(locale, names, directory) {
 for (const [screen, capture] of Object.entries(names)) {
  const from = path.join(directory, `${capture}.png`);
  const to = path.join(root, 'src/assets/screenshots', locale, `${screen}.png`);
  const bytes = await fs.readFile(from);
  const metadata = await sharp(bytes).metadata();
  if (metadata.format !== 'png' || !metadata.width || !metadata.height) {
   throw new Error(`Not a valid PNG capture: ${from}`);
  }
  let existing;
  try { existing = await fs.readFile(to); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  plan.push({ locale, screen, to, bytes, changed: !existing?.equals(bytes) });
 }
}

// Validate every set before writing any assets. English is always required.
await prepare('en', { ...screens, ...englishOnly }, source);
for (const locale of locales) {
 const directory = path.join(source, locale);
 try { await fs.access(path.join(directory, 'iphone')); }
 catch (error) {
  if (error.code !== 'ENOENT') throw error;
  missing.push(locale);
  continue;
 }
 await prepare(locale, screens, directory);
}
const changed = plan.filter(item => item.changed);
console.log(`Source: ${source}`);
for (const item of changed) {
 console.log(`${dryRun ? 'Would update' : 'Updating'} ${item.locale}/${item.screen}.png`);
 if (!dryRun) {
  await fs.mkdir(path.dirname(item.to), { recursive: true });
  await fs.writeFile(item.to, item.bytes);
 }
}
console.log(`${dryRun ? 'Would update' : 'Updated'} ${changed.length} captures; ${plan.length - changed.length} already identical.`);
if (missing.length) console.log(`No captures for ${missing.join(', ')}; existing assets and language mappings retained.`);
