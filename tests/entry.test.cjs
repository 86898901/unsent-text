const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { join } = require('node:path');

function run(t) {
  const root = mkdtempSync(join(__dirname, 'run-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dir = join(root, 'output');
  const stdout = execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    encoding: 'utf8',
    env: { ...process.env, OUTPUT_DIR: dir },
  });
  return { stdout, entry: readFileSync(join(dir, 'entry.txt'), 'utf8') };
}

test('entry.txt contains exactly one complete sentence', (t) => {
  const { entry } = run(t);
  const sentences = new Intl.Segmenter('en', { granularity: 'sentence' });
  assert.equal([...sentences.segment(entry)].length, 1);
  assert.match(entry, /^[A-Z][^.!?]*[.!?]$/);
});

test('the file is one line and stdout prints it exactly once', (t) => {
  const { entry, stdout } = run(t);
  assert.doesNotMatch(entry, /[\r\n\u2028\u2029]/);
  assert.equal(stdout, entry + '\n');
});
