const test = require('node:test');
const assert = require('node:assert');
const D = require('../assets/js/data.js');
const L = require('../assets/js/lib.js');

const ids = (arr) => arr.map((p) => p.id).sort();

test('filterPrograms all/all returns 17', () => {
  assert.strictEqual(L.filterPrograms(D.PROGRAMS, {}).length, 17);
});
test('filterPrograms middle returns middle-school programs', () => {
  assert.deepStrictEqual(ids(L.filterPrograms(D.PROGRAMS, { category: 'middle' })), ['adopt-tree', 'ai-garden', 'forest-pause', 'smartfarm-basic', 'tomato-data', 'wood-craft']);
});
test('filterPrograms high includes adopt-tree', () => {
  assert.ok(ids(L.filterPrograms(D.PROGRAMS, { category: 'high' })).includes('adopt-tree'));
});
test('filterPrograms school returns only school:true (15개)', () => {
  const r = L.filterPrograms(D.PROGRAMS, { category: 'school' });
  assert.strictEqual(r.length, 15);
  assert.ok(r.every((p) => p.school));
});
test('filterPrograms infant + semester12 returns []', () => {
  assert.deepStrictEqual(L.filterPrograms(D.PROGRAMS, { category: 'infant', format: 'semester12' }), []);
});
test('filterPrograms unknown category returns []', () => {
  assert.deepStrictEqual(L.filterPrograms(D.PROGRAMS, { category: 'zzz' }), []);
});

test('getProgramById unknown -> null', () => {
  assert.strictEqual(L.getProgramById(D.PROGRAMS, 'xyz'), null);
  assert.strictEqual(L.getProgramById(D.PROGRAMS, undefined), null);
  assert.strictEqual(L.getProgramById(D.PROGRAMS, 'adopt-tree').id, 'adopt-tree');
});

test("searchFaq '   ' returns all", () => {
  assert.strictEqual(L.searchFaq(D.FAQS, '   ').length, D.FAQS.length);
});
test("searchFaq '주차 ' matches '주차는 가능한가요?'", () => {
  assert.ok(L.searchFaq(D.FAQS, '주차 ').some((f) => f.q === '주차는 가능한가요?'));
});
test('searchFaq ignores spaces in query and text', () => {
  assert.ok(L.searchFaq(D.FAQS, '주 차는가능').some((f) => f.q === '주차는 가능한가요?'));
});
test("searchFaq with cat '안전' only 안전", () => {
  const r = L.searchFaq(D.FAQS, '', '안전');
  assert.ok(r.length > 0 && r.every((f) => f.cat === '안전'));
});

test('validateInquiry personal empty -> errors for name, phone, childAge, headcount, agree', () => {
  const r = L.validateInquiry('personal', {});
  assert.strictEqual(r.ok, false);
  assert.deepStrictEqual(Object.keys(r.errors).sort(), ['agree', 'childAge', 'headcount', 'name', 'phone']);
  assert.strictEqual(r.errors.name, '필수 항목이에요');
  assert.strictEqual(r.errors.agree, '개인정보 수집에 동의해 주세요');
});
test("validateInquiry phone '010-12' -> phone error, '01012345678' ok", () => {
  const base = { name: '김가온', childAge: '7세', headcount: '2', agree: true };
  assert.strictEqual(L.validateInquiry('personal', { ...base, phone: '010-12' }).errors.phone, '연락처를 정확히 입력해 주세요');
  assert.strictEqual(L.validateInquiry('personal', { ...base, phone: '01012345678' }).ok, true);
  assert.strictEqual(L.validateInquiry('personal', { ...base, phone: '031-000-0000' }).ok, true);
});
test('validateInquiry headcount must be positive integer', () => {
  const base = { name: '김가온', childAge: '7세', phone: '01012345678', agree: true };
  assert.strictEqual(L.validateInquiry('personal', { ...base, headcount: '0' }).errors.headcount, '인원을 숫자로 입력해 주세요');
  assert.strictEqual(L.validateInquiry('personal', { ...base, headcount: '두명' }).errors.headcount, '인원을 숫자로 입력해 주세요');
});
test('validateInquiry org valid -> ok true, errors {}', () => {
  const r = L.validateInquiry('org', { orgName: '가온고', contactName: '신선생', phone: '010-1234-5678', grade: '고2', headcount: '32', format: 'semester12', agree: true });
  assert.deepStrictEqual(r, { ok: true, errors: {} });
});
test('validateInquiry treats whitespace-only as empty', () => {
  assert.strictEqual(L.validateInquiry('personal', { name: '   ' }).errors.name, '필수 항목이에요');
});

test('safeStorage works when localStorage throws', () => {
  const desc = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('blocked'); } });
  try {
    assert.doesNotThrow(() => L.safeStorage.set('x', [1]));
    assert.strictEqual(L.safeStorage.get('x', 'd'), 'd');
  } finally {
    if (desc) Object.defineProperty(globalThis, 'localStorage', desc); else delete globalThis.localStorage;
  }
});

test('safeStorage round-trips JSON when storage works', () => {
  const mem = {};
  const desc = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = v; } } });
  try {
    L.safeStorage.set('likes', ['a']);
    assert.deepStrictEqual(L.safeStorage.get('likes', []), ['a']);
  } finally {
    if (desc) Object.defineProperty(globalThis, 'localStorage', desc); else delete globalThis.localStorage;
  }
});

test('formatCount', () => {
  assert.strictEqual(L.formatCount(1200), '1,200');
  assert.strictEqual(L.formatCount(12), '12');
});
test('filterPrograms season keeps year-round + that season only', () => {
  const r = L.filterPrograms(D.PROGRAMS, { season: 'winter' });
  assert.ok(r.some((p) => p.id === 'ice-sled'));
  assert.ok(!r.some((p) => p.id === 'chestnut'));
  assert.ok(r.every((p) => !p.seasons || p.seasons.includes('winter')));
});
