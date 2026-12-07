// Regenerate after changing song phrases: node scripts/generate-song-sheets.cjs
// Python dependency: python -m pip install reportlab
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
function loadSource(relative) {
  const filename = path.join(root, relative);
  const code = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const exports = {};
  new Function('exports', code)(exports);
  return exports;
}
const { HARMONIUM_SONGS } = loadSource(
  'src/shared/blocks/harmonium/songs-data.ts'
);
const { NOTE_KEYS } = loadSource('src/shared/blocks/harmonium/constants.ts');
const slugs = [
  'kesariya',
  'channa-mereya',
  'kabira',
  'tum-hi-ho',
  'hanuman-chalisa',
];
const result = spawnSync(
  'python',
  [path.join(__dirname, 'generate-song-sheets.py')],
  {
    cwd: root,
    input: JSON.stringify({
      songs: HARMONIUM_SONGS.filter((s) => slugs.includes(s.slug)),
      notes: NOTE_KEYS,
    }),
    encoding: 'utf8',
    stdio: ['pipe', 'inherit', 'inherit'],
  }
);
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
