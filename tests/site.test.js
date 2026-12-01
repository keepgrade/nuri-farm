const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

test('style.css defines all color tokens', () => {
  const css = read('assets/css/style.css');
  for (const t of [
    '--pine: #1F4D3A', '--sprout: #4F8A5B', '--forsythia: #F5C518',
    '--soil: #8B5E3C', '--cream: #FAF6EE', '--ink: #1E1E1C',
  ]) assert.ok(css.includes(t), `missing ${t}`);
});
