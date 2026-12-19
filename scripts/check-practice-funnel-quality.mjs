import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const failures = [];

function read(path) {
  return readFileSync(join(root, path), 'utf8');
}

function expect(condition, message) {
  if (!condition) failures.push(message);
}

function expectIncludes(source, value, label) {
  expect(source.includes(value), `${label} is missing ${value}`);
}

const notesPage = read('src/shared/blocks/harmonium/notes-page.tsx');
const tutorialPage = read('src/shared/blocks/harmonium/tutorial-page.tsx');
const blogPage = read('src/app/[locale]/(landing)/blog/page.tsx');
const keyboardPage = read('src/shared/blocks/harmonium/keyboard-page.tsx');
const homePage = read('src/shared/blocks/harmonium/home.tsx');
const layout = read('src/app/layout.tsx');
const organicSearchScript = read('scripts/check-organic-search-growth.mjs');

expectIncludes(notesPage, '/keyboard?practice=alankar', '/harmonium-notes');
expectIncludes(notesPage, 'Practice alankar', '/harmonium-notes');

expectIncludes(tutorialPage, '/keyboard?practice=find-sa', '/tutorial');
expectIncludes(tutorialPage, '/keyboard?practice=riyaz', '/tutorial');
expectIncludes(tutorialPage, 'Set Sa', '/tutorial');

for (const action of [
  '/keyboard?practice=find-sa',
  '/keyboard?practice=riyaz',
  '/keyboard?practice=alankar',
  '/keyboard?practice=raga',
  '/keyboard?practice=bhajan',
]) {
  expectIncludes(blogPage, action, '/blog');
}

const guideIndex = keyboardPage.indexOf('Learning paths');
const loopIndex = keyboardPage.indexOf('data-practice-action="guided-riyaz-loop"');
expect(loopIndex >= 0, '/keyboard is missing guided riyaz loop marker');
expect(
  guideIndex > loopIndex,
  '/keyboard learning links should appear after the guided riyaz loop'
);
expectIncludes(keyboardPage, 'min-h-11', '/keyboard primary controls');
expectIncludes(keyboardPage, 'min-h-10', '/keyboard compact controls');
expectIncludes(homePage, 'min-h-10', 'homepage preview controls');

expect(
  !layout.includes('<link rel="preload" as="image" href="/preview.png" />'),
  'Root layout still preloads /preview.png even when it is not used above the fold'
);

for (const route of ['/harmonium-notes', '/tutorial', '/blog']) {
  expectIncludes(organicSearchScript, route, 'organic search contract');
}

const pdfSheetExists = existsSync(
  join(root, 'public/sheets/harmonium-sargam-notes-cheat-sheet.pdf')
);
expect(pdfSheetExists, 'Missing static Sargam PDF cheat sheet');

const songDetailSource = read('src/app/[locale]/(landing)/songs/[slug]/page.tsx');
expect(
  !songDetailSource.includes('? practice excerpt'),
  'Song detail page still contains broken "? practice excerpt" typo'
);

const analyticsEventsSource = read('src/shared/lib/analytics-events.ts');
for (const eventName of [
  'first_note_played',
  'tanpura_started',
  'song_demo_played',
  'pdf_downloaded',
  'riyaz_exercise_completed',
]) {
  expectIncludes(analyticsEventsSource, eventName, 'analytics events');
}

if (failures.length) {
  console.error('Practice funnel quality contract failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log('Practice funnel quality contract passed.');
