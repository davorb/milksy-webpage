# Milksy website

Static Astro + TypeScript website for https://milksy.app. Static HTML and CSS with PostHog website analytics and a small scroll-motion script (see Motion). No remote fonts or UI frameworks.

## Run and deploy

Use Node.js 22.12+ (Node 24 LTS recommended).

```sh
npm ci
ASTRO_TELEMETRY_DISABLED=1 npm run dev
ASTRO_TELEMETRY_DISABLED=1 npm run build
npm run preview
```

Upload `dist/` to a static host. Configure the host to serve directory indexes and `404.html` for missing pages. Set the custom domain to `milksy.app`, enable HTTPS, and redirect alternate domains to it. No server runtime or secrets are required. The domain is already configured; an alternate origin can be built with `SITE_URL=https://example.com npm run build`. Root-path hosting is intentional. Subpath deployments need additional base-path work.

`npm run build` runs TypeScript/Astro diagnostics, generates the site, and verifies metadata, JSON-LD syntax, canonical URLs, sitemap, robots rules, internal links, App Store links, draft exclusion, and the presence of the analytics entry script and absence of banner controls. `npm run verify` repeats the generated-output checks.

## Pages

- `/`
- `/baby-feeding-tracker/`
- `/breastfeeding-tracker/`
- `/bottle-feeding-tracker/`
- `/pumping-tracker/`
- `/diaper-tracker/`
- `/baby-tracker-for-couples/`
- `/baby-sleep-tracker/`
- `/tummy-time-tracker/`
- `/apple-watch-baby-tracker/`
- `/about/`
- `/privacy/`
- `/blog/`
- `404.html`

Astro outputs trailing slashes. Normal static hosts resolve the requested non-trailing-slash URLs to the same directory pages.

## Articles

Add Markdown in `src/content/blog/`:

```yaml
---
title: "A useful feature announcement"
description: "A concise, unique summary."
publishedAt: 2026-10-03
draft: false
---
```

The filename becomes `/blog/filename/`. Nested filenames are supported. Draft and future-dated articles are excluded from HTML, RSS, and sitemap. Rebuild after publication dates arrive. The only included article is an unpublished format example; no filler is published. Articles are rendered statically and included automatically in `/rss.xml` and `/sitemap.xml`.

## Design and evidence

Tokens translated from `Milksy/Milksy/Design.swift`: feeding blue `#1f61d1`, nursing lilac `#8c4db8`, canvas `#f2f7ff`, 24px glass corners, native system typography. Website text uses dark ink and solid backgrounds where readability matters. No fake device shells or generated app UI.

Original app icon and raw simulator captures come from the sibling Milksy repository. Source files remain in `src/assets/` (`screenshots/<locale>/`); Astro generates responsive AVIF/WebP screenshots with PNG fallbacks at build time. Hero images are eager, other screenshots lazy. Icon/social exports can be regenerated with `node scripts/prepare-assets.mjs`. The social card contains the confirmed domain; update its text if changing domain.

Feature copy was rechecked on 11 December 2026 against the app repository’s `main` (commit `fcb7c35`, version 2.1 build 16): `README.md`, `AGENTS.md`, `SleepPredictionCard.swift`, `ProViews.swift`, `MilksyIntents.swift`, `FamilyView.swift` and the string catalog. It now describes Now, the category pages and All activity (the old Today, Trends and timeline wording is gone), bottle milk types, millilitres or ounces, sleep pause and resume, the pumping timer and milk stash, the Lock Screen and Home Screen widgets, Live Activities for breastfeeding, sleep and tummy time, iPhone Siri shortcuts, inviting more than one family member, and Milksy Pro. On `main` only Smart sleep prediction, its summary on Now and in the widgets, and sleep reminders need Pro; everything else is free, one purchase covers the family, and installs from before Pro keep it for free. The site states no Pro prices because they are set in RevenueCat and App Store Connect, not in the repository. The site describes version 2.1: deploy it when 2.1 is live on the App Store. Public sharing copy describes the implementation; this website work does not certify two-device Production sync.

The site states iOS/iPadOS 18 and watchOS 11 minimums, taken from the Xcode project’s deployment targets on 27 November 2026 (the live App Store listing was last inspected on 3 October 2026, when it said 26.5). The privacy page links the policy already published at https://appland.info/app/33309/privacy-policy rather than inventing legal terms. That policy has generic collection/retention clauses while the listing states Data Not Collected; the owner should reconcile the published policy with the app’s actual practices separately. No policy terms were changed.

Apple’s official badge is stored locally, unmodified, at `public/app-store-badge.svg`. Badge artwork source: https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/en-us?releaseDate=1464739200. Guidelines: https://developer.apple.com/app-store/marketing/guidelines/.

Astro content collection reference: https://docs.astro.build/en/guides/content-collections/.

## Screenshots

`npm run sync:screenshots -- [source-directory] [--dry-run]` copies raw captures into `src/assets/screenshots/<locale>/`. The source uses the app pipeline’s layout (`iphone/` and `watch/` for English, `<locale>/iphone/` and `<locale>/watch/` otherwise) and defaults to `../Milksy/AppStoreScreenshots/source`. The mapping from website name to app screenshot scene is at the top of `scripts/sync-screenshots.mjs`.

The homepage uses ten captures per language: `now`, `page-feeding` (stored as `last-feed`), `day`, `week`, `family-balance`, `page-sleep`, `page-diapers`, `rewind-feeding` and the Watch `home` and `sleeping` scenes. The English feature and comparison pages add `breast`, `bottle`, `sleep-running`, `page-pumping` (stored as `pumping`), `tummy-time-running` (stored as `tummy`), `milestones` and the Watch `nursing` scene. The current set was captured on 11 December 2026 from the app’s `main` (commit `fcb7c35`) on iPhone 18 Pro Max (iOS 27.2) and Apple Watch Series 12 (46mm) with the app’s demo data, in all ten languages. The demo has Milksy Pro unlocked, so the Sleep and Now screens show Smart sleep prediction. The app’s `capture.sh` failed with “No usable frame” on this setup (the cause was not established; the background is still in a headless simulator), so these captures were taken with a fixed wait after launch (launch with `--demo --screenshots` and `SIMCTL_CHILD_MILKSY_SCREENSHOT_SCENE`, wait four seconds, `simctl io screenshot`). `tummy-time-running` and the Watch scenes use the real clock, so their times differ from the 18:41 status bar. The site icon, favicon, touch icon and social card were regenerated from the app’s new icon on the same day (`src/assets/icon.png` has the rounded corners baked in; `public/apple-touch-icon.png` is the square original).

## Motion

`src/scripts/motion.ts` is bundled with the analytics entry script and runs on every page. It does nothing when the visitor has Reduce Motion on, and without JavaScript the pages are the plain static pages. It adds `.motion-on` to `<html>` and:

- sets `--p` (0 to 1, the element’s progress through the viewport) on the homepage phones, the showcase panels and the feature-page screenshots. The CSS at the end of `global.css` turns it into parallax and into a soft diagonal light sweep over each phone screen (`.device picture:after`, `soft-light`). The sweep is a web effect that stands in for the app’s moving light rays; it is not a capture.
- fades in sections as they scroll into view (`.reveal`). Only elements that start below the fold are hidden, so nothing visible on arrival flashes.
- plays one frame sequence from scroll: the homepage’s centre phone starts as the Now screenshot and, as it scrolls up the viewport, the blue flood ripples out of the + button into the open menu. `AppScreenshot`’s `sequence` prop names it; the frames are `public/seq/menu/<locale>/00.webp` to `25.webp` (480 px wide, about 400 kB per language, loaded when the phone nears the viewport, skipped with Save-Data). `scripts/verify.mjs` checks that every homepage has all its frames.

The outer four hero phones also rise in on load with a CSS animation (no script needed, off with Reduce Motion).

The flood frames are real captures of the app’s `menu-ripple` scene from `main` (commit `fcb7c35`), recorded on 11 and 12 December 2026 with `simctl io recordVideo` on an iPhone 18 Pro Max simulator, with the simulator’s slow animations on (`notifyutil -s com.apple.UIKit.SimulatorSlowMotionAnimationState 1`, then `-p`) so the half-second ripple spans enough frames. The scene closes itself after three seconds, before the slowed animation finishes, so the last four frames blend the last captured frame into the static open-menu capture. The demo’s sleep prediction depends on the real time of capture, so the sequence’s first frame reads “Bedtime around 20:30” where the static `now` capture under it reads 19:30. The app’s background rays could not be captured as frames: without a visible Simulator window the Metal view renders one still frame, also with `MILKSY_DEMO_TILT` and `MILKSY_DEMO_MOTION=sweep`.

## Homepage

The homepage is written in Davor’s first person: why he built Milksy, the apps the family tried first (Nara Baby and Huckleberry), and the moments the app is for. The names Davor, Maria and Oliver are real. The quote attributed to Maria was drafted for the page: have her confirm or replace it (`quote` in each locale file) before deploying. The price line (`price` in each locale file) sits under both download buttons and in the FAQ; the English line is exported as `PRICE` from `src/data/site.ts` for the comparison and feature pages. The price line names Milksy Pro without a price. The nine non-English versions of the price line, the FAQ answer after it, and the strings changed for version 2.1 (`sleepText`, `pumpTitle`, `pumpText`, `essentialsText`, `faq2a`, `faq5a`) were machine-drafted on 11 December 2026 using the app’s own translations of its feature names, and need a native read. Phone screenshots sit in a plain CSS bezel (`.device`); it is a border, not a device render.

## Search discovery

Unique titles/descriptions, canonical URLs, Open Graph and X cards, a 1200×630 social image, favicon, Apple touch icon, Smart App Banner, visible FAQ answers, MobileApplication/SoftwareApplication and WebSite JSON-LD, plus FAQPage and BlogPosting where applicable. Milksy’s price is stated once (see Homepage). No invented ratings, reviews or user numbers.

`robots.txt` allows regular search crawlers and explicitly allows OAI-SearchBot. GPTBot is blocked independently. Discovery and indexing remain search-engine decisions; structured data does not guarantee enhanced search results.

## Localized homepages

The homepage is available in the app's 10 languages: English, Swedish, German, Spanish, French, Italian, Dutch, Japanese, Brazilian Portuguese and Croatian. The Bosnian and Serbian homepages were removed in November 2026 after the app dropped those languages; `/bs/` and `/sr-Latn/` no longer exist. English remains at `/`. Other homepages use `/sv/`, `/de/`, `/es/`, `/fr/`, `/it/`, `/nl/`, `/ja/`, `/pt-BR/` and `/hr/`.

`src/components/HomePage.astro` renders every homepage from complete, typed JSON dictionaries in `src/data/locales/`. `src/data/localization.ts` defines the supported locales, native language names, home URLs, Open Graph locale identifiers, badge paths and FAQ mapping. The shared layout localizes navigation, footer, accessible labels. Each homepage has translated titles, descriptions, image descriptions, FAQs and structured data. Translation text was checked for consistency with the existing feature claims; independent native-speaker review has not been performed. The homepage screenshots (Now, Feeding, All activity for a day and for 7 days, Family balance, Sleep, Diapers, Rewind and two Apple Watch screens) use the matching simulator captures for Swedish, German, Spanish, French, Italian, Dutch, Japanese, Brazilian Portuguese and Croatian. The shared social-card artwork remains English.

Feature pages, comparisons, articles, About and Privacy remain English. Links to these pages on translated homepages include a translated “in English” note. The language switcher appears throughout the site and links to each language’s homepage; it does not imply that the current feature or comparison page has a translation. It uses a native HTML disclosure and ordinary links, with no JavaScript or automatic redirects.

Every homepage has its own canonical URL and the complete reciprocal `hreflang` set, including itself and an English `x-default`. The sitemap lists all localized homepages and includes the same alternate-language relationships. Untranslated pages have no alternate-page declarations. Original English routes and the GitHub Pages deployment path are preserved.

Apple’s unmodified localized App Store badges are stored in `public/badges/`. Their source is `https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/LOCALE?releaseDate=1464739200`, using `sv-se`, `de-de`, `es-es`, `fr-fr`, `it-it`, `nl-nl`, `ja-jp`, `pt-br` and `hr-hr`. Do not edit Apple’s artwork to translate it. Source and usage rules: https://developer.apple.com/app-store/marketing/guidelines/.

To update copy, edit the corresponding JSON dictionary. Keep all keys present, including accessible labels and FAQ answers. English homepage line breaks are represented by `\n` in heading strings. To add a language, add a complete dictionary, import it into the typed registry, add its native name and Open Graph locale identifier, and provide an official badge or document its fallback. Routing, alternate links and sitemap entries derive from the registry. Before expanding supported languages, compare the registry with the app’s current string catalog and Xcode `knownRegions`.

The production build verifier checks translation completeness, document languages, canonical URLs, reciprocal homepage alternates, sitemap relationships, badges, screenshot language selection, localized FAQ schema, existing internal links and metadata. Browser validation on 3 October 2026 covered all 12 homepages at 320, 390, 768 and 1440px: no horizontal overflow or broken eager images; switching languages and opening FAQs worked with JavaScript disabled. Keyboard switching, localized consent controls, and consent persistence between languages also passed. Screenshots and the report are under ignored `qa/localized-*` and `qa/localization-browser-checks.json`. These are local checks, not confirmation of deployment or search indexing.

## Analytics

PostHog JavaScript SDK uses EU Cloud project 292911 and its public write-only project token from `src/scripts/analytics.ts`. The shared layout loads standard PostHog analytics automatically in production without a request banner. Development mode does not send analytics. Local production previews send analytics.

Events: Standard PostHog page views, page engagement and automatic interaction capture, plus `app_store_clicked` for links with `data-cta="app-store"` (page path and link label). Uses PostHog’s recommended `2026-05-30` defaults. Session recording and surveys are disabled. No identify calls are made. PostHog uses local storage to recognise repeat visits. Initialization clears any former SDK opt-out. Without JavaScript the website works and analytics remain disabled. The website section of `/privacy/` explains this integration; the application's published policy is unchanged.

After deploying, check PostHog Live events for a page view and an App Store click without interacting with a banner. Visitors who block analytics will not appear. SDK/configuration reference: https://posthog.com/docs/libraries/js.

## Validation on 3 October 2026

Production build: 0 diagnostics. Generated-output checks passed for 10 HTML pages, 9 sitemap URLs and 23 App Store links, with zero client JS. All 9 public routes checked at 320, 390, 768 and 1440px with JavaScript disabled: no overflow or broken eager images; native FAQ interaction works. Automated axe WCAG A/AA checks reported zero violations across those routes. Local mobile Lighthouse audits for the homepage and couples page scored 100 for performance, accessibility, best practices and SEO. These are local lab results, not guarantees of production hosting performance or a substitute for assistive-technology/device testing.

Local QA screenshots and reports are kept under ignored `qa/`. No website deployment was performed.

## GitHub Pages setup

The included `.github/workflows/pages.yml` builds and verifies the site with Node 24, uploads only `dist/`, and deploys pushes to `main`. It also supports manual runs. No repository secrets are needed.

1. Register `milksy.app` if you do not already own it.
2. Create an empty GitHub repository named `milksy-webpage`. Use Public for GitHub Free; private repository Pages requires an eligible paid plan. Do not initialize it with a README or gitignore.
3. From this folder, run `git init -b main`, `git add .`, and `git commit -m "Build Milksy website"`. Then add the new GitHub repository as `origin` using its URL, and push with `git push -u origin main`.
4. In repository Settings → Pages, choose GitHub Actions under Build and deployment → Source.
5. In the same Pages settings, set Custom domain to `milksy.app` and save it before changing DNS. Custom Actions workflows do not require a CNAME file in the repository.
6. In the DNS provider for `milksy.app`, add four A records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`. Replace conflicting web/parking records for `@`; retain email MX/TXT records. Optionally add a `www` CNAME pointing to `YOUR-USERNAME.github.io` (no repository name); GitHub redirects www to the configured apex domain.
7. In Actions, open Deploy Milksy to GitHub Pages and choose Run workflow for main if the initial run failed before Pages was enabled. Check both build and deploy finish successfully.
8. Once the Pages DNS check passes and the certificate is ready, enable Enforce HTTPS. DNS propagation and certificate availability may take up to 24 hours.
9. Check `https://milksy.app/`, a feature page, `/sitemap.xml`, and `/robots.txt`. The project is configured for the custom-domain root, so its styles and links are intended for `milksy.app`, not the temporary github.io repository subpath.

Future updates: commit changes and push to `main`; the workflow rebuilds and deploys automatically.

GitHub references: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages and https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site.

## Comparison pages

- `/compare/`
- `/compare/milksy-vs-nara-baby/`
- `/compare/milksy-vs-huckleberry/`
- `/compare/milksy-vs-baby-tracker/`

The comparison hub and individual pages are static Astro output. `src/data/comparisons.ts` contains the app identifiers, common criteria, official source links, review date and individually written narratives. `ComparisonTable.astro` shares factual criteria, while each comparison has its own summary, sections, parent scenarios and FAQ. The same semantic table becomes labeled criterion cards below 680px; no client JavaScript is required for comparisons or FAQ interactions. Real Milksy screenshots use the existing responsive AVIF/WebP pipeline. Competitor visuals are linked to their official store screenshots rather than reproduced or invented.

To add a competitor, extend `AppId`, `appNames`, `allApps`, the criteria values, `sources` and `comparisons`. The detail route, hub links and sitemap derive from these records. Add any new App Store URL to the narrow allowlist in `scripts/verify.mjs`. Recheck all existing prices and relevant source facts, then update `reviewedOn` and `reviewedLabel`. Do not update the review date merely because a build ran. Narrative sections should address that app's actual trade-offs rather than replace names in another comparison.

Each comparison has unique title/description, canonical and social metadata, a visible reviewed date, FAQPage and BreadcrumbList JSON-LD. The hub uses CollectionPage with an ItemList of comparison links; details use WebPage with source citations and software subjects. No ratings, review scores, prices in structured offers, or rich-result eligibility promises are added.

### Research notes — 3 October 2026

Official references are linked visibly on each page and centrally in `src/data/comparisons.ts`. The comparisons disclose that Milksy publishes them. Logging ease and complexity are editorial assessments; no measured speed or reliability comparison is claimed. Milksy's implementation and listing copy were checked locally for tracking, sharing, storage, ads and feature scope.

- Nara's US iOS listing shows monthly $9.99 and lifetime $69.99 purchases. Its Android description still says free and ad-free. This discrepancy is disclosed. **Manual check:** exact current paywall, trial, lifetime eligibility, any retained free access, and current advertising experience. No effective subscription-change date is claimed.
- Huckleberry's official pricing page shows a free tracker and annual-billing equivalents of $5.74/month for Plus and $9.99/month for Premium. Annual equivalents are labeled explicitly. It documents same-account caregiver sharing. **Manual check:** local checkout totals, monthly billing offers, and ads; no confirmed ad-free claim is made.
- Baby Tracker means Nighp's app, US iOS ID 779656557. Its current listing describes free core tracking, advertising, Remove Ads $4.99, Plus monthly $5.99 and yearly $49.99, with optional What’s Next cues and existing purchases remaining valid. **Manual check:** exact current account/sync setup, Android entitlements and purchase unlocks. The older public FAQ is not used as current sync instructions.
- Regional pricing and feature parity should be checked on the actual caregiver devices. Store listings confirm availability, not that every feature or purchase behaves identically across platforms.
- Milksy's live store price could not be independently confirmed, so the table links users to the current listing rather than inventing a price. No competitor import is promised.

Run `npm run build` to check all HTML, unique metadata, internal links, JSON-LD and sitemap coverage. Browser QA results and mobile/desktop screenshots are saved under `qa/compare-*` and `qa/comparison-browser-checks.json`. Local browser timing is diagnostic only; it is not field Core Web Vitals evidence.

### Refresh app screenshots

Run `npm run sync:screenshots` to refresh the website from the sibling iOS project's `AppStoreScreenshots/source/`. It copies six English captures (`today`, `timeline`, `trends`, `breast`, `bottle`, `diapers`) from `source/iphone/` into `src/assets/`, and three homepage captures (`today`, `timeline`, `trends`) per available language from `source/LOCALE/iphone/` into `src/assets/screenshots/LOCALE/`. It validates every available set before writing, copies PNGs unchanged, and skips identical files. Missing localized directories retain existing assets; missing English captures or incomplete available sets stop the import. App Store campaign compositions are not used.

```sh
npm run sync:screenshots -- --dry-run
npm run sync:screenshots
npm run build
```

For another checkout, use `npm run sync:screenshots -- /absolute/path/to/AppStoreScreenshots/source` (optionally with `--dry-run`). Default paths are resolved relative to the script, so direct invocation also works from another directory. `npm run import:screenshots` remains a compatible alias. Sync is an explicit refresh, not a background watcher or part of the production build, which does not require the Xcode checkout.

To regenerate captures first, run `MILKSY_LOCALES="en sv de es fr it nl ja pt-BR hr" bash AppStoreScreenshots/scripts/generate.sh` from the Milksy project root, then run the website sync command. Generation requires Xcode, the configured simulators and the screenshot pipeline's Python dependencies; see the iOS project's `AppStoreScreenshots/USAGE.md`.

`AppScreenshot.astro` selects these assets using the homepage locale and produces responsive AVIF/WebP images with PNG fallbacks through Astro's image pipeline. Missing mapped captures fail the build. The screenshot language map is `screenshotLocales` in `src/data/localization.ts`.
