import type { FAQ } from './site';
import { PRICE } from './site';
// Each competitor source carries the date it was last read. Recheck a source before changing its date.
export const updatedOn = '2026-12-11';
export const updatedLabel = '11 December 2026';
const checkedLabels = { '2026-10-03': '3 October 2026', '2026-12-10': '10 December 2026' } as const;
type Checked = keyof typeof checkedLabels;
const source = (label: string, url: string, checked: Checked) => ({ label, url, checked, checkedLabel: checkedLabels[checked] });
export const sources = {
 naraFaq: source('Nara Baby — official app FAQ (price, trial, export)', 'https://nara.com/pages/nara-baby-app-faqs', '2026-12-10'),
 nara: source('Nara Baby — US App Store listing', 'https://apps.apple.com/us/app/nara-baby-pregnancy-tracker/id1444639029', '2026-12-10'),
 // Google Play pages could not be read on 10 December 2026, so these two keep their earlier date.
 naraAndroid: source('Nara Baby — Google Play listing', 'https://play.google.com/store/apps/details?id=com.naraorganics.nara&hl=en_US', '2026-10-03'),
 huckleberry: source('Huckleberry — US App Store listing', 'https://apps.apple.com/us/app/huckleberry-baby-tracker/id1169136078', '2026-12-10'),
 huckleberryPricing: source('Huckleberry — official pricing and sharing FAQ', 'https://huckleberrycare.com/pricing', '2026-12-10'),
 huckleberryAndroid: source('Huckleberry — Google Play listing', 'https://play.google.com/store/apps/details?id=com.huckleberry_labs.app&hl=en_US', '2026-10-03'),
 babyTracker: source('Baby Tracker by Nighp — US App Store listing', 'https://apps.apple.com/us/app/baby-tracker-newborn-log/id779656557', '2026-12-10'),
 nighp: source('Nighp — official product overview', 'https://nighp.com/', '2026-12-10'),
};
export type SourceId = keyof typeof sources;
export type AppId = 'milksy' | 'nara' | 'huckleberry' | 'babyTracker';
export const appNames: Record<AppId, string> = { milksy: 'Milksy', nara: 'Nara Baby', huckleberry: 'Huckleberry', babyTracker: 'Baby Tracker (Nighp)' };
export const allApps: AppId[] = ['milksy', 'nara', 'huckleberry', 'babyTracker'];
export type Criterion = { label: string; values: Record<AppId, string>; subjective?: boolean };
export const criteria: Criterion[] = [
 { label: 'Feeding tracking', values: { milksy: 'Bottles, nursing, pumping and a milk stash', nara: 'Bottles, nursing, pumping and solids', huckleberry: 'Feeding and pumping logs', babyTracker: 'Bottles, nursing, pumping and solids' } },
 { label: 'Breastfeeding', values: { milksy: 'Left/right timer; pause and switch sides', nara: 'Left/right timer and last side', huckleberry: 'Timer for both sides', babyTracker: 'Nursing timer and last side' } },
 { label: 'Bottle tracking', values: { milksy: 'Amount in ml or oz, milk type and time', nara: 'Amount and time', huckleberry: 'Bottle feeding logs', babyTracker: 'Formula and expressed milk logs' } },
 { label: 'Diaper tracking', values: { milksy: 'Wet, dirty or dry', nara: 'Wet, dirty or dry; rash logging', huckleberry: 'Diaper change logs', babyTracker: 'Wet, dirty or mixed' } },
 { label: 'Sleep tracking', values: { milksy: 'Sleep timer with pause and sleep patterns; nap and bedtime predictions with Milksy Pro', nara: 'Sleep timer and graphs', huckleberry: 'Sleep logs; paid sleep guidance', babyTracker: 'Sleep timer; optional paid timing cues' } },
 { label: 'Growth tracking', values: { milksy: 'No weight, height or head-size charts', nara: 'Weight, height and head size', huckleberry: 'Growth and weight tracking', babyTracker: 'Measurements and WHO growth charts' } },
 { label: 'Trends / statistics', values: { milksy: 'Patterns per category over 24 hours, 7 or 30 days; weekly Rewind', nara: 'Activity trends and sleep graphs', huckleberry: 'Basic reports free; enhanced reports paid', babyTracker: 'Charts and daily / weekly / monthly reports' } },
 { label: 'Partner / caregiver support', values: { milksy: 'Private iCloud family invitations; Family balance shows how care is split', nara: 'Caregiver invitations', huckleberry: 'Caregivers sign into the same account', babyTracker: 'Multiple devices in a sync group' } },
 { label: 'Sync', values: { milksy: 'Apple CloudKit; both parents need iCloud', nara: 'Across caregivers and devices', huckleberry: 'Automatic device sync via shared login', babyTracker: 'Device sync; verify current setup in app' } },
 { label: 'Logging controls', values: { milksy: 'Plus menu, timers, Apple Watch app with a watch-face complication, Lock Screen and Home Screen widgets, Live Activities and Siri shortcuts, all free.', nara: 'Timers; Apple Watch and Siri; hide unused activity types', huckleberry: 'One-touch tracking. Apple Watch, widgets, live lock screen updates and AI logging need Plus or Premium.', babyTracker: 'Timers, Siri Shortcuts and Quick Log on supported devices' } },
 { label: 'Platforms', values: { milksy: 'iPhone, iPad and Apple Watch; iOS / iPadOS 18+', nara: 'iPhone, Apple Watch and Android', huckleberry: 'iPhone, iPad and Android; Apple Watch with a paid plan', babyTracker: 'iPhone, iPad, Apple Watch and Android' } },
 { label: 'Pricing', values: { milksy: PRICE, nara: '$9.99 per month or $99.99 once for lifetime, after a 7-day trial. One payment covers every invited caregiver.', huckleberry: 'Free logging. Website: Plus $5.74/mo; Premium $9.99/mo, each billed yearly.', babyTracker: 'Free core logging. US listing: remove ads $4.99; Plus $5.99/mo or $49.99/yr.' } },
 { label: 'Ads', values: { milksy: 'No in-app ads', nara: 'No ads, according to Nara’s FAQ', huckleberry: 'Not confirmed from reviewed sources', babyTracker: 'Advertising listed; paid ad removal available' } },
 { label: 'Account requirements', values: { milksy: 'No separate Milksy login; iCloud for sharing', nara: 'Each invited caregiver creates a Nara account', huckleberry: 'Huckleberry account; shared login for caregivers', babyTracker: 'Current login requirements not confirmed' } },
 { label: 'Ease of logging', subjective: true, values: { milksy: 'Designed for short entries from one Plus button', nara: 'Adjustable activity list may suit a wider routine', huckleberry: 'More logging methods if you choose Plus', babyTracker: 'Many shortcuts alongside detailed records' } },
 { label: 'Overall complexity', subjective: true, values: { milksy: 'Focused daily log', nara: 'Broader baby and parent journal', huckleberry: 'Logger plus optional guidance tools', babyTracker: 'Detailed logger, charts and optional cues' } },
];
export interface Comparison {
 slug: string; competitor: Exclude<AppId, 'milksy'>; title: string; description: string;
 angle: string; summary: string; screen: 'day' | 'breast' | 'week'; alt: string;
 visualHeading: string; visualText: string; sources: SourceId[];
 sections: { heading: string; paragraphs: string[]; steps?: string[]; after?: string[]; sourceIds?: SourceId[] }[];
 choices: { heading: string; text: string }[]; faqs: FAQ[];
 relatedFeatures: { slug: string; label: string }[];
 /** Put the written sections above the screenshot and table, for pages that answer a question first. */
 answersFirst?: boolean;
}
export const comparisons: Comparison[] = [
 {
 slug: 'milksy-vs-nara-baby', competitor: 'nara', title: 'Nara Baby Alternative for Two Parents: Milksy vs Nara Baby',
 description: 'Is Nara Baby free? It now needs a paid plan after a 7-day trial. See what happens to your data, how to export it, and whether Milksy suits two parents on iPhone.',
 angle: 'A Nara Baby alternative for two parents', answersFirst: true,
 summary: 'Nara Baby now needs a paid plan: after a 7-day trial you have to subscribe or buy lifetime access to keep logging. Your records stay readable and you can export them. Milksy is a shared baby log for two parents, and both of you need Apple devices. It covers feeds, sleep and diapers, and leaves out growth charts and Android.',
 screen: 'day', alt: 'Milksy All activity showing one day with sleep, feeds, diapers and other entries on a shared timeline',
 visualHeading: 'Start with the daily view', visualText: 'This is Milksy’s actual day view. Nara lets you hide activities you do not use, so a broader feature list does not automatically mean a busier day. Look at both interfaces before choosing.',
 sources: ['naraFaq', 'nara', 'naraAndroid'],
 sections: [
 { heading: 'Is Nara Baby still free?', paragraphs: ['No. Nara’s FAQ describes it as a paid app with two plans: $9.99 per month, or $99.99 once for lifetime access. It also mentions occasional promotions for qualifying users.', 'New families get a 7-day trial with full access. It starts when you log your first entry and needs no card. One payment covers everyone you have invited, so a couple pays once, not twice. Apple Watch is included and the app has no ads.', 'For a family using Nara today, the practical change is this: without a plan, the app becomes read-only.'], sourceIds: ['naraFaq'] },
 { heading: 'What happens to my Nara data?', paragraphs: ['Nothing is deleted. Nara’s FAQ says that without a plan you can still view and export everything you logged. You cannot add new entries until you subscribe.', 'So there is no rush. Your history stays where it is while you decide.'], sourceIds: ['naraFaq'] },
 { heading: 'How to export your Nara Baby data', paragraphs: ['Nara exports one child at a time as a CSV file, which opens in Excel or Numbers. Export works without a plan.'], steps: ['Open the main Activity screen.', 'Tap the avatar next to your child’s name.', 'Tap Export Data.'], after: ['Save the file somewhere you will find it again, such as iCloud Drive. Milksy cannot import a Nara file. Your history stays in that file and in Nara, and in Milksy you start from today.'], sourceIds: ['naraFaq'] },
 { heading: 'Is Milksy a good Nara Baby alternative for us?', paragraphs: ['It can be, if three things are true: there are two of you sharing the care, you both have an iPhone or iPad, and what you mostly want to know is what happened last, and when.', 'Milksy keeps one shared log through iCloud. There is no Milksy account to create and there are no ads. Either of you can log from an Apple Watch or a Home Screen widget, and Family balance shows how the feeds, diapers and nights are split between you.', PRICE, 'It is not a good replacement if you rely on what Nara does beyond the daily log. That is the next section.'] },
 { heading: 'When Nara Baby is the better choice', paragraphs: ['If one of you has an Android phone, stay with Nara or pick another app. Milksy has no Android version, so it cannot be your shared log.', 'Nara records weight, height and head size, and has pregnancy and postpartum tracking for the parent. Milksy has no growth charts and no parent journal.', 'And if Nara already works for your family, paying may simply be the easier path. $99.99 once covers every caregiver you invite and any children you add later, and your history stays in one place.'], sourceIds: ['naraFaq', 'nara', 'naraAndroid'] },
 { heading: 'Try Milksy without losing anything', paragraphs: ['You do not have to choose on day one. Export your Nara data first. Then install Milksy on both phones, make sure you are both signed in to iCloud, and invite your partner from Family settings.', 'Log one feed and one diaper each. If your partner’s entries show up on your phone and it feels right, carry on. If not, Nara still has everything.'] },
 ],
 choices: [
 { heading: 'Two parents, both on iPhone, one simple shared log', text: 'Try Milksy. Export your Nara data first so you keep your history.' },
 { heading: 'One of you uses Android', text: 'Stay with Nara or choose another cross-platform tracker. Milksy is for Apple devices only.' },
 { heading: 'You want growth records or a pregnancy and postpartum journal', text: 'Nara is the better match. Milksy does not have them.' },
 ],
 faqs: [
 { question: 'Is Nara Baby free?', answer: 'No. Nara’s FAQ lists $9.99 per month or $99.99 once for lifetime access, after a 7-day trial that needs no card. Without a plan you can view and export your data but not add entries. Checked on 10 December 2026.' },
 { question: 'What happens to my Nara Baby data if I don’t pay?', answer: 'It stays saved. Nara’s FAQ says you can still view and export everything you logged. You cannot add new entries until you subscribe.' },
 { question: 'How do I export my data from Nara Baby?', answer: 'On the main Activity screen, tap the avatar next to your child’s name, then tap Export Data. Nara saves a CSV file for that child.' },
 { question: 'Is Milksy a good Nara Baby alternative?', answer: 'For two parents on Apple devices who want a shared log of feeds, sleep and diapers, yes. Not if one of you uses Android, or if you need growth charts or pregnancy and postpartum tracking.' },
 { question: 'Can I import my Nara history into Milksy?', answer: 'No. Milksy has no Nara import. Keep your exported CSV file as your record and start logging in Milksy from today.' },
 { question: 'Is Milksy free?', answer: PRICE },
 ], relatedFeatures: [{ slug: 'baby-tracker-for-couples', label: 'iCloud sharing for two parents' }, { slug: 'baby-feeding-tracker', label: 'Milksy’s feeding log' }, { slug: 'apple-watch-baby-tracker', label: 'Milksy on Apple Watch' }],
 },
 {
 slug: 'milksy-vs-huckleberry', competitor: 'huckleberry', title: 'Milksy vs Huckleberry: Daily Tracking or Sleep Guidance?',
 description: 'Milksy or Huckleberry? Compare everyday tracking, shared logs, paid sleep tools and which plan includes Apple Watch and widgets. A practical guide for two parents.',
 angle: 'A record of the day, or help planning the next nap?',
 summary: 'Huckleberry is the stronger fit if you want sleep predictions and guidance, with those tools in paid memberships. Its basic tracker is free, but its Apple Watch app and widgets need a paid plan. Milksy is a shared log for two parents, and both of you need Apple devices. It may suit you if you want to log the day together, with the Apple Watch app and widgets included for free. Nap and bedtime predictions are in Milksy Pro, an optional purchase, and there is no coaching or sleep plans.',
 screen: 'week', alt: 'Milksy All activity showing seven days of sleep and feeds on a 24-hour axis',
 visualHeading: 'Looking back at what happened', visualText: 'Milksy’s 7-day view summarizes your saved records. Huckleberry combines tracking with optional planning and guidance tools. Decide whether you want a history, guidance, or both.',
 sources: ['huckleberry', 'huckleberryPricing', 'huckleberryAndroid'],
 sections: [
 { heading: 'The key difference: a prediction or a sleep programme?', paragraphs: ['Milksy’s feeding and diaper patterns describe intervals in your recent logs. For sleep, Milksy Pro adds Smart sleep prediction: the next nap and bedtime, estimated from wake windows for your baby’s age and adjusted to your own sleep logs. It is an estimate, not a sleep coaching service.', 'Huckleberry offers SweetSpot nap and bedtime predictions in Plus, alongside guidance tools. Premium adds personalized sleep plans. If guidance on sleep is why you are choosing an app, those are substantive differences.'] },
 { heading: 'Where Huckleberry is better', paragraphs: ['Huckleberry has a free logging tier, and paid tools for parents who want more help with routines. It also supports Android and growth tracking, so it covers needs that Milksy does not.', 'A Huckleberry alternative should not be presented as an equivalent sleep service just because it has a sleep timer and a prediction. We have not compared Milksy’s prediction with SweetSpot, and Milksy has no personalized sleep plans.'] },
 { heading: 'Apple Watch and widgets need a paid Huckleberry plan', paragraphs: ['Huckleberry’s pricing page puts Apple Watch, widgets, live lock screen updates and AI logging in one row. That row is included in Plus and Premium, and not in the free tier. On iPhone, Plus is $11.99 per month or $68.99 per year, which is the $5.74 per month the pricing page shows.', 'Milksy’s Apple Watch app, its watch-face complication, its Lock Screen and Home Screen widgets and its Live Activities are free. They do not need Milksy Pro. Only the predicted next sleep shown in the widgets is part of Pro.'], sourceIds: ['huckleberryPricing', 'huckleberry'] },
 { heading: 'Where Milksy may fit better', paragraphs: ['If you already know you want a record rather than guidance, Milksy’s focus may appeal. Now shows the time since the last feed, diaper and sleep, each category has its own patterns, and one Plus button enters the next event.', 'Milksy uses separate parents’ iCloud accounts joined by an invitation. Huckleberry’s official sharing instructions have caregivers sign into the same account. Choose the setup that you are comfortable maintaining. Neither approach proves an advantage in sync speed.'] },
 { heading: 'Compare free tracking with the right paid tier', paragraphs: ['Huckleberry’s free tier includes logging, basic reports and device sync. Do not buy a sleep membership simply to get a shared baby log if those free tools already do the job.', 'The pricing page displays Plus at $5.74 per month and Premium at $9.99 per month when billed yearly. Those are annual-billing equivalents. The US App Store listing shows $11.99 and $14.99 for the month-to-month versions. Regional prices and checkout terms can differ. Start with the features you need, then check the matching tier.', PRICE], sourceIds: ['huckleberryPricing', 'huckleberry'] },
 ],
 choices: [
 { heading: 'Sleep guidance is your main concern', text: 'Look at Huckleberry’s paid sleep tools and their age requirements.' },
 { heading: 'Two parents on iPhone who mainly want feeds and handovers', text: 'Try Milksy’s shared log and Apple Watch app. Huckleberry’s free tier is also a reasonable option if you do not need its Watch app.' },
 { heading: 'One parent uses Android, or you need growth logs', text: 'Huckleberry meets those requirements; Milksy does not.' },
 ],
 faqs: [
 { question: 'Does Milksy have a SweetSpot equivalent?', answer: 'Partly. Smart sleep prediction, part of Milksy Pro, estimates the next nap and bedtime from your baby’s age and your sleep logs. We have not compared it with SweetSpot, and Milksy does not offer personalized sleep plans or coaching.' },
 { question: 'Do I need Huckleberry Plus to share tracking?', answer: 'No. Huckleberry’s official pricing page includes multi-device sync in its free tier. Caregivers share the same account login.' },
 { question: 'Is Huckleberry’s Apple Watch app free?', answer: 'No. Huckleberry’s pricing page lists Apple Watch, widgets and live lock screen updates under Plus and Premium, not under the free tier. Checked on 10 December 2026.' },
 { question: 'Does Milksy have widgets?', answer: 'Yes. Milksy has a Lock Screen widget and small and medium Home Screen widgets showing the last feed, diaper and sleep. The medium one has Wet, Dirty and Sleep buttons. It also has an Apple Watch complication and Live Activities for breastfeeding, sleep, tummy time and feed reminders. All of these are free.' },
 { question: 'Is Milksy free?', answer: PRICE },
 { question: 'Is Milksy a simpler Huckleberry alternative?', answer: 'It may feel simpler if you want a focused Now screen without guidance tools. That is a preference, not a measured speed advantage. Huckleberry’s free tracker may also cover your everyday needs.' },
 ], relatedFeatures: [{ slug: 'baby-sleep-tracker', label: 'Sleep tracking and nap predictions' }, { slug: 'baby-feeding-tracker', label: 'Feeding logs and descriptive patterns' }, { slug: 'baby-tracker-for-couples', label: 'Sharing a log with your partner' }],
 },
 {
 slug: 'milksy-vs-baby-tracker', competitor: 'babyTracker', title: 'Milksy vs Baby Tracker by Nighp: Focus or Detailed Records?',
 description: 'Compare Milksy with Baby Tracker by Nighp for feeding, growth charts, reports, ads and sharing. Choose the level of detail your family actually needs.',
 angle: 'Which details will you want to keep?',
 summary: 'Baby Tracker by Nighp is a better match for detailed growth records and PDF reports, with free core logging and paid options. Milksy may suit parents who want a focused daily log and iCloud sharing on iPhone, iPad and Apple Watch. Both are practical loggers; choose by the records and devices you need.',
 screen: 'breast', alt: 'Milksy breastfeeding logger with left and right nursing timer controls',
 visualHeading: 'Try the task you do most', visualText: 'Here is Milksy’s nursing timer. Baby Tracker also has a nursing timer and shortcuts. Start with a real feed, an edited entry and a handover rather than deciding from a feature count.',
 sources: ['babyTracker', 'nighp'],
 sections: [
 { heading: 'Which Baby Tracker are we comparing?', paragraphs: ['This page is about Baby Tracker – Newborn Log by Nighp Software, the app linked in our sources. Several apps use similar names; their pricing and features are not interchangeable.', 'The meaningful choice here is a focused care timeline versus a wider record with growth charts, reports and optional timing cues. Both apps cover the everyday logging basics.'] },
 { heading: 'Where Baby Tracker is better', paragraphs: ['Baby Tracker includes measurements with WHO growth charts and PDF reports. If those records are part of your routine, it offers functionality Milksy does not. It also has Android availability.', 'Its current iOS listing describes optional What’s Next timing cues and a Plus subscription. Milksy’s nap and bedtime predictions are part of Milksy Pro; its feeding and diaper patterns describe your recent logs rather than predict. Check device requirements and the actual purchase screen before choosing those extras.'] },
 { heading: 'Where Milksy may fit better', paragraphs: ['Milksy starts from the time since the last feed, diaper and sleep, with bottle amounts and nursing durations kept distinct. It may be a better fit if you mostly look up the previous feed, record a diaper and hand over to your partner.', 'Milksy has no in-app ads. Baby Tracker’s listing declares advertising and offers paid ad removal. That is a practical difference if you want to avoid ads, rather than a reason to dismiss its free logger.'] },
 { heading: 'Check sharing and purchases separately', paragraphs: ['Baby Tracker supports multiple devices and sync groups. Its older public FAQ describes a previous sync setup, so we are not treating those steps as current instructions or assuming its current account requirements. Test the sharing flow on the actual devices your family uses.', 'The US listing shows a $4.99 Remove Ads purchase and Plus at $5.99 monthly or $49.99 yearly. The current description says core tracking remains free and existing purchases continue to work. Check the in-app offer for what each purchase unlocks; a paid timing tool is a different choice from simply removing ads.'] },
 ],
 choices: [
 { heading: 'You need growth charts or printable records', text: 'Choose Baby Tracker for its measurement charts and PDF reports.' },
 { heading: 'You want a focused log on two Apple devices', text: 'Consider Milksy’s Now screen and iCloud family invitation.' },
 { heading: 'You need Android or want a free core logger', text: 'Baby Tracker is worth trying. Check the edition and sharing setup you will use.' },
 ],
 faqs: [
 { question: 'Which Baby Tracker app is this?', answer: 'Baby Tracker – Newborn Log by Nighp Software, US App Store ID 779656557. This comparison does not cover other apps with similar names.' },
 { question: 'Does Milksy have growth charts or PDF reports?', answer: 'Milksy does not have weight, height or head-size growth charts, or Baby Tracker’s PDF reporting workflow. Milksy supports its own backup export and restore.' },
 { question: 'Does Baby Tracker require a subscription?', answer: 'Its current iOS description says core tracking is free and existing purchases remain valid. Plus is a subscription for additional features. The US listing also includes a Remove Ads purchase; check the current in-app terms.' },
 ], relatedFeatures: [{ slug: 'bottle-feeding-tracker', label: 'Milksy’s bottle log' }, { slug: 'breastfeeding-tracker', label: 'Nursing timer and editing' }, { slug: 'baby-tracker-for-couples', label: 'iCloud family sharing' }],
 },
];
