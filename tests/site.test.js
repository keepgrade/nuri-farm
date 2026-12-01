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

test('about page has a TEAM tab with CEO and CTO; greeting tab has no CTO; no separate team nav', () => {
  const about = read('about.html');
  assert.ok(about.includes('data-tab="team"'), 'missing TEAM tab');
  const s0 = about.indexOf('data-panel="team"');
  const panel = about.slice(s0, about.indexOf('data-panel="mission"'));
  for (const s of ['CTO', '신태선', '신재준', '드림에이스', 'HL클레무브', '가비아', '네이버파이낸셜', '국민대학교']) assert.ok(panel.includes(s), `TEAM tab missing ${s}`);
  const greeting = about.slice(about.indexOf('data-panel="greeting"'), s0);
  assert.ok(!greeting.includes('신태선'), 'CTO still in greeting tab');
  assert.ok(!read('assets/js/main.js').includes("'team.html'"), 'team.html still in nav');
  assert.ok(!fs.existsSync(path.join(ROOT, 'team.html')), 'team.html should be removed');
});

test('app mockup page has 4 persona tabs, is labeled 시안, and is linked from vision and edutech', () => {
  const h = read('app.html');
  for (const t of ['student', 'teacher', 'parent', 'farm']) assert.ok(h.includes(`data-tab="${t}"`), `missing tab ${t}`);
  assert.ok(h.includes('시안'), 'not labeled 시안');
  assert.ok(h.includes('id="mood-picker"') && h.includes('id="report-gen"'), 'missing interactive demos');
  assert.ok(read('vision.html').includes('app.html'), 'vision does not link app');
  assert.ok(read('edutech.html').includes('app.html'), 'edutech does not link app');
});

test('vision page has a funding & support schedule with at least 8 external links', () => {
  const h = read('vision.html');
  const start = h.indexOf('id="funding"');
  assert.ok(start > 0, 'missing funding section');
  const sec = h.slice(start, h.indexOf('</section>', start));
  const links = (sec.match(/href="https?:\/\//g) || []).length;
  assert.ok(links >= 8, 'only ' + links + ' links');
  for (const s of ['청년농업인 영농정착지원', '청년 소규모 스마트팜', '스마트팜 ICT', '데이터 기반 스마트농업', '모두의 창업', '예비창업패키지', '농촌교육농장', '치유농업', '6차산업', '투자']) assert.ok(sec.includes(s), 'funding missing ' + s);
});

test('every page has Open Graph tags with absolute image URL for KakaoTalk previews', () => {
  for (const p of PAGES) {
    const h = read(p);
    assert.match(h, /<meta property="og:title" content="[^"]+">/, p + ' og:title');
    assert.match(h, /<meta property="og:description" content="[^"]+">/, p + ' og:description');
    assert.match(h, /<meta property="og:image" content="https:\/\/keepgrade\.github\.io\/gaon-farm\/assets\/img\/[^"]+">/, p + ' og:image');
  }
});

test('vision page has revenue plan, unified vision statement, and MOU plan marked as planned', () => {
  const h = read('vision.html');
  assert.ok(h.includes('id="revenue"'), 'missing revenue section');
  for (const y of ['2027', '2028', '2029', '2030']) assert.ok(h.includes('rev-' + y), 'missing revenue year ' + y);
  assert.ok(h.includes('손끝으로 세상을 느끼며 자라는 아이들') && read('about.html').includes('손끝으로 세상을 느끼며 자라는 아이들'), 'vision statement not unified');
  assert.ok(h.includes('id="mou"') && h.includes('성균관대학교') && h.includes('한경국립대학교') && h.includes('추진'), 'MOU section missing or not marked as planned');
});

test('CTO photo is used in TEAM tab and credited', () => {
  assert.ok(read('about.html').includes('assets/img/cto.webp'), 'CTO photo not used');
  assert.ok(fs.existsSync(path.join(ROOT, 'assets/img/cto.webp')), 'cto.webp missing');
});

test('vision page follows PSS (problem / solution / scale-up) with per-student pricing, expansion, YouTube', () => {
  const h = read('vision.html');
  const p = h.indexOf('id="problem"'), s = h.indexOf('id="solution"'), u = h.indexOf('id="scaleup"');
  assert.ok(p > 0 && s > p && u > s, 'PSS order wrong: ' + [p, s, u].join(','));
  assert.ok(h.includes('id="per-student"'), 'missing per-student pricing');
  for (const k of ['교육 자료', '식물', 'IoT 센서', '앱']) assert.ok(h.slice(h.indexOf('id="per-student"')).includes(k), 'pricing missing ' + k);
  assert.ok(h.includes('id="expansion"'), 'missing expansion section');
  assert.ok(h.includes('유튜브'), 'missing YouTube');
  assert.ok(h.indexOf('id="expansion"') < h.indexOf('id="roadmap-title"'), 'roadmap should follow expansion');
});

test('floor plan is shown inside about > space tab with all zones and a sliding door', () => {
  const h = read('about.html');
  const panel = h.slice(h.indexOf('data-panel="space"'), h.indexOf('data-panel="location"'));
  for (const z of ['wc', 'sink', 'storage', 'tools', 'lab', 'mat', 'class']) assert.ok(panel.includes('data-zone="' + z + '"'), 'missing zone ' + z);
  assert.ok(panel.includes('미닫이문'), 'missing door');
  assert.ok(h.includes('assets/js/floorplan.js') && h.includes('assets/css/floorplan.css'), 'floorplan assets not loaded');
  assert.ok(!fs.existsSync(path.join(ROOT, 'floorplan.html')), 'separate floorplan page should be removed');
});

test('app prototype loads app.js, shows the logo inside mockups, and has a splash screen', () => {
  const h = read('app.html');
  const a = h.indexOf('assets/js/app.js'), m = h.indexOf('assets/js/main.js');
  assert.ok(a > m && m > 0, 'app.js must load after main.js');
  const mocks = h.slice(h.indexOf('data-tabs="app"'), h.indexOf('section--pine'));
  assert.ok((mocks.match(/logo\.svg/g) || []).length >= 4, 'logo missing in mockups');
  assert.ok(h.includes('data-splash'), 'missing splash screen');
  assert.ok(fs.existsSync(path.join(ROOT, 'assets/js/app.js')), 'app.js missing');
});

test('vision page has urgency (why now + D-day) and expanded product lineup in revenue plan', () => {
  const h = read('vision.html');
  assert.ok(h.includes('id="why-now"'), 'missing why-now section');
  assert.ok(/data-dday="\d{4}-\d{2}-\d{2}"/.test(h), 'missing D-day target');
  assert.ok(h.indexOf('id="solution"') < h.indexOf('id="why-now"') && h.indexOf('id="why-now"') < h.indexOf('id="scaleup"'), 'why-now should come after solution and before scale-up');
  const rev = h.slice(h.indexOf('id="revenue"'), h.indexOf('id="expansion"'));
  for (const k of ['방학 캠프', '내 나무 멤버십', '기업·기관', '1인 주말', '파트너 농장', '3만 원']) assert.ok(rev.includes(k), 'revenue missing ' + k);
});

test('vision page readability: summary, sticky section nav with valid anchors, collapsible detail tables', () => {
  const h = read('vision.html');
  assert.ok(h.includes('id="summary"'), 'missing summary');
  const nav = h.slice(h.indexOf('class="vnav"'), h.indexOf('</nav>', h.indexOf('class="vnav"')));
  const anchors = [...nav.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  assert.ok(anchors.length >= 8, 'vnav too short: ' + anchors.length);
  for (const a of anchors) assert.ok(h.includes('id="' + a + '"'), 'vnav anchor missing target #' + a);
  assert.ok((h.match(/<details class="more"/g) || []).length >= 2, 'detail tables not collapsible');
});

test('MOU section lists 단국대 and 한경국립대 with 교사양성과정 linkage and 치유농업사 2급 hiring', () => {
  const h = read('vision.html');
  const m = h.slice(h.indexOf('id="mou"'), h.indexOf('<!-- 연혁 -->'));
  for (const k of ['단국대학교', '한경국립대학교', '치유농업사 양성', '치유농업사 2급', '시니어', '강의할 곳', '자격 취득']) assert.ok(m.includes(k), 'MOU missing ' + k);
});

test('each problem row has a claim, so-what, and answer link to a valid section', () => {
  const h = read('vision.html');
  const rows = h.match(/<li class="problem-row reveal">[\s\S]*?<\/li>/g) || [];
  assert.strictEqual(rows.length, 5);
  for (const r of rows) {
    assert.ok(r.includes('class="sowhat"') && r.includes('class="answer"'), 'row missing so-what/answer');
    const href = (r.match(/class="answer" href="#([^"]+)"/) || [])[1];
    assert.ok(href && h.includes('id="' + href + '"'), 'answer link target missing: ' + href);
  }
  assert.ok(h.includes('problem-conclusion'), 'missing conclusion');
});

test('vision readability: problem rows show one key stat and fold evidence; sections have takeaways', () => {
  const h = read('vision.html');
  const rows = h.match(/<li class="problem-row reveal">[\s\S]*?<\/li>/g) || [];
  for (const r of rows) {
    const visible = r.slice(0, r.indexOf('<details class="evidence-more"'));
    assert.strictEqual((visible.match(/class="problem__stat"/g) || []).length, 1, 'more than one visible stat');
    assert.ok(r.includes('<details class="evidence-more"'), 'evidence not folded');
  }
  assert.ok((h.match(/class="takeaway"/g) || []).length >= 8, 'missing takeaways');
});
