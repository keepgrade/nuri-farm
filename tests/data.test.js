const test = require('node:test');
const assert = require('node:assert');
const D = require('../assets/js/data.js');

test('program ids are unique', () => {
  const ids = D.PROGRAMS.map((p) => p.id);
  assert.strictEqual(new Set(ids).size, ids.length);
  assert.strictEqual(ids.length, 17);
});

test('every program ages ⊂ CATEGORIES keys excluding all/school', () => {
  const allowed = Object.keys(D.CATEGORIES).filter((k) => k !== 'all' && k !== 'school');
  for (const p of D.PROGRAMS) {
    assert.ok(p.ages.length >= 1, p.id);
    for (const a of p.ages) assert.ok(allowed.includes(a), `${p.id}: ${a}`);
  }
});

test('sessions length matches format', () => {
  const n = { day: 1, short4: 4, semester12: 12 };
  for (const p of D.PROGRAMS) assert.strictEqual(p.sessions.length, n[p.format], p.id);
});

test('every program has exactly 5 images', () => {
  for (const p of D.PROGRAMS) assert.strictEqual(p.images.length, 5, p.id);
});

test('every researchIds entry exists in RESEARCH', () => {
  const ids = new Set(D.RESEARCH.map((r) => r.id));
  for (const p of D.PROGRAMS) for (const r of p.researchIds) assert.ok(ids.has(r), `${p.id}: ${r}`);
});

test('FAQS covers 5 categories with 3-4 each', () => {
  const counts = {};
  for (const f of D.FAQS) counts[f.cat] = (counts[f.cat] || 0) + 1;
  assert.deepStrictEqual(Object.keys(counts).sort(), ['단체', '비용', '안전', '위치·교통', '프로그램'].sort());
  for (const [c, n] of Object.entries(counts)) assert.ok(n >= 3 && n <= 4, `${c}: ${n}`);
});

test('no copy contains 치료|완치|의학적으로 증명', () => {
  const s = JSON.stringify([D.PROGRAMS, D.RESEARCH, D.FAQS, D.CASES, D.EDUTECH, D.TRENDS, D.LEARNING]);
  assert.ok(!/치료|완치|의학적으로 증명/.test(s), s.match(/.{20}(치료|완치|의학적으로 증명).{20}/)?.[0]);
});

test('EDUTECH lists 5 features each linked to existing programs', () => {
  assert.strictEqual(D.EDUTECH.length, 5);
  const ids = new Set(D.PROGRAMS.map((p) => p.id));
  for (const t of D.EDUTECH) {
    assert.ok(t.id && t.title && t.desc && t.icon, t.id);
    for (const p of t.programs) assert.ok(ids.has(p), `${t.id}: ${p}`);
  }
});

test('ai-garden program is a 4-session school course for middle/high', () => {
  const p = D.PROGRAMS.find((x) => x.id === 'ai-garden');
  assert.ok(p);
  assert.deepStrictEqual(p.ages, ['middle', 'high']);
  assert.strictEqual(p.format, 'short4');
  assert.strictEqual(p.school, true);
});

test('every school program has a record (생기부 연계) with areas, subjects, sample, outputs', () => {
  for (const p of D.PROGRAMS.filter((x) => x.school)) {
    const r = p.record;
    assert.ok(r, `${p.id} missing record`);
    assert.ok(r.areas.length >= 1 && r.subjects.length >= 1 && r.outputs.length >= 1, p.id);
    assert.ok(r.sample.length > 40, `${p.id} sample too short`);
  }
});

test('record copy never promises guaranteed entry or admissions', () => {
  const s = JSON.stringify(D.PROGRAMS.map((p) => p.record || {}));
  assert.ok(!/보장|무조건|입시에 유리|합격/.test(s), s.match(/.{15}(보장|무조건|입시에 유리|합격).{15}/)?.[0]);
});

test('RESEARCH has 30+ studies, valid tabs, https sources, unique ids', () => {
  const tabs = ['garden', 'forest', 'soil', 'learning', 'carefarm'];
  assert.ok(D.RESEARCH.length >= 30, String(D.RESEARCH.length));
  assert.strictEqual(new Set(D.RESEARCH.map((r) => r.id)).size, D.RESEARCH.length);
  for (const r of D.RESEARCH) {
    assert.ok(tabs.includes(r.tab), `${r.id}: ${r.tab}`);
    assert.match(r.url, /^https:\/\//, r.id);
    assert.ok(r.level && r.subject && r.summary, r.id);
  }
  for (const t of tabs) assert.ok(D.RESEARCH.some((r) => r.tab === t), `empty tab ${t}`);
});

test('TRENDS lists 4 trends each with a figure and https source', () => {
  assert.strictEqual(D.TRENDS.length, 4);
  for (const t of D.TRENDS) {
    assert.ok(t.title && t.summary && t.figure && t.icon, t.title);
    assert.match(t.url, /^https:\/\//, t.title);
  }
});

test('LEARNING concept has 4 steps and 4 bio-farm knowledge areas linked to programs', () => {
  assert.strictEqual(D.LEARNING.steps.length, 4);
  assert.strictEqual(D.LEARNING.areas.length, 4);
  const ids = new Set(D.PROGRAMS.map((p) => p.id));
  for (const a of D.LEARNING.areas) for (const p of a.programs) assert.ok(ids.has(p), `${a.title}: ${p}`);
});

test('OVERSEAS cases have https sources and lessons', () => {
  assert.ok(D.OVERSEAS.length >= 8);
  for (const c of D.OVERSEAS) {
    assert.match(c.url, /^https:\/\//, c.id);
    assert.ok(c.name && c.country && c.model && c.lesson && c.stats.length >= 2, c.id);
  }
});

test('every program has intensity 1-2 (안전·차분 원칙) and valid seasons', () => {
  for (const p of D.PROGRAMS) {
    assert.ok([1, 2].includes(p.intensity), p.id);
    if (p.seasons) for (const s of p.seasons) assert.ok(D.SEASONS[s], `${p.id}: ${s}`);
  }
  assert.ok(D.TEACHER.length >= 5);
});
