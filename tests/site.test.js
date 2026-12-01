const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const PAGES = ['index.html', 'about.html', 'vision.html', 'app.html', 'programs.html', 'program.html', 'edutech.html', 'research.html', 'cases.html', 'case-gaon.html', 'contact.html'];

test('no html page contains 치료|완치|의학적으로 증명', () => {
  for (const p of PAGES) assert.ok(!/치료|완치|의학적으로 증명/.test(read(p)), p);
});

test('every html page has data-page, #site-header, #site-footer and loads data.js, lib.js, main.js in order', () => {
  for (const p of PAGES) {
    const h = read(p);
    assert.match(h, /<body[^>]*data-page="[a-z]+"/, p);
    assert.ok(h.includes('id="site-header"') && h.includes('id="site-footer"'), p);
    const a = h.indexOf('assets/js/data.js'), b = h.indexOf('assets/js/lib.js'), c = h.indexOf('assets/js/main.js');
    assert.ok(a > 0 && a < b && b < c, `${p} script order`);
    assert.ok(h.includes('name="viewport"'), `${p} viewport`);
  }
});

test('every local href/src in html files points to an existing file', () => {
  const nav = read('assets/js/main.js').match(/'([a-z-]+\.html)'/g).map((s) => s.slice(1, -1));
  for (const p of PAGES) {
    const refs = [...read(p).matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
    for (const r of refs.concat(nav)) {
      if (/^(https?:|tel:|mailto:|#|data:)/.test(r)) continue;
      const file = r.split(/[?#]/)[0];
      if (!file) continue;
      assert.ok(fs.existsSync(path.join(ROOT, file)), `${p}: broken ${r}`);
    }
  }
  for (const f of nav) assert.ok(PAGES.includes(f), `nav ${f} not in page list`);
});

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

test('vision page covers 6th-industry model, 4 strategies, roadmap; nav links it', () => {
  const h = read('vision.html');
  for (const s of ['6차 산업', '교육 콘텐츠', '교육생 양성', '앱 개발', '보고서 자동화', '연혁', '2027 로드맵', '1분기', '4분기']) assert.ok(h.includes(s), `vision missing ${s}`);
  assert.ok(read('assets/js/main.js').includes("'vision.html'"), 'nav missing vision');
});

test('about page lists CTO 신태선 with main career', () => {
  const h = read('about.html');
  for (const s of ['CTO', '신태선', '드림에이스', 'HL클레무브', '가비아', '네이버파이낸셜']) assert.ok(h.includes(s), `about missing ${s}`);
});

test('app mockup page has 4 persona tabs, is labeled 시안, and is linked from vision and edutech', () => {
  const h = read('app.html');
  for (const t of ['student', 'teacher', 'parent', 'farm']) assert.ok(h.includes(`data-tab="${t}"`), `missing tab ${t}`);
  assert.ok(h.includes('시안'), 'not labeled 시안');
  assert.ok(h.includes('id="mood-picker"') && h.includes('id="report-gen"'), 'missing interactive demos');
  assert.ok(read('vision.html').includes('app.html'), 'vision does not link app');
  assert.ok(read('edutech.html').includes('app.html'), 'edutech does not link app');
});
