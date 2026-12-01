const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

test('every image referenced in data.js exists on disk', () => {
  const D = require('../assets/js/data.js');
  const imgs = [...D.PROGRAMS.flatMap((p) => p.images), ...D.CASES.flatMap((c) => c.images)];
  for (const i of imgs) assert.ok(fs.existsSync(path.join(ROOT, i)), `missing ${i}`);
});

test('CREDITS.md lists every image in assets/img', () => {
  const credits = read('assets/img/CREDITS.md');
  for (const f of fs.readdirSync(path.join(ROOT, 'assets/img'))) {
    if (/\.(jpg|webp)$/.test(f)) assert.ok(credits.includes(f), `no credit for ${f}`);
  }
});

test('style.css defines all color tokens', () => {
  const css = read('assets/css/style.css');
  for (const t of [
    '--pine: #1F4D3A', '--sprout: #4F8A5B', '--forsythia: #F5C518',
    '--soil: #8B5E3C', '--cream: #FAF6EE', '--ink: #1E1E1C',
  ]) assert.ok(css.includes(t), `missing ${t}`);
});
