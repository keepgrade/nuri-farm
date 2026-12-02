/* 누리팜에듀텍 순수 로직 — DOM에 의존하지 않음 (Node 테스트 가능) */
var GF_LIB = (function () {
  function filterPrograms(programs, opts) {
    var category = (opts && opts.category) || 'all';
    var format = (opts && opts.format) || 'all';
    var season = (opts && opts.season) || 'all';
    return programs.filter(function (p) {
      if (category === 'school') { if (!p.school) return false; }
      else if (category !== 'all' && p.ages.indexOf(category) === -1) return false;
      if (format !== 'all' && p.format !== format) return false;
      if (season !== 'all' && p.seasons && p.seasons.indexOf(season) === -1) return false;
      return true;
    });
  }

  function getProgramById(programs, id) {
    if (!id) return null;
    for (var i = 0; i < programs.length; i++) if (programs[i].id === id) return programs[i];
    return null;
  }

  var squash = function (s) { return String(s || '').replace(/\s+/g, '').toLowerCase(); };

  function searchFaq(faqs, query, cat) {
    var q = squash(query);
    var c = cat || '전체';
    return faqs.filter(function (f) {
      if (c !== '전체' && f.cat !== c) return false;
      if (!q) return true;
      return squash(f.q + f.a).indexOf(q) !== -1;
    });
  }

  function normalizePhone(str) { return String(str || '').replace(/\D/g, ''); }

  var REQUIRED = {
    org: ['orgName', 'contactName', 'phone', 'grade', 'headcount', 'format', 'agree'],
    personal: ['name', 'phone', 'childAge', 'headcount', 'agree'],
  };

  function validateInquiry(type, values) {
    var v = values || {};
    var errors = {};
    (REQUIRED[type] || []).forEach(function (field) {
      var val = v[field];
      if (field === 'agree') {
        if (val !== true) errors.agree = '개인정보 수집에 동의해 주세요';
        return;
      }
      if (val === undefined || val === null || String(val).trim() === '') { errors[field] = '필수 항목이에요'; return; }
      if (field === 'phone' && !/^0\d{8,10}$/.test(normalizePhone(val))) errors.phone = '연락처를 정확히 입력해 주세요';
      if (field === 'headcount' && !/^[1-9]\d*$/.test(String(val).trim())) errors.headcount = '인원을 숫자로 입력해 주세요';
    });
    return { ok: Object.keys(errors).length === 0, errors: errors };
  }

  function formatCount(n) { return Number(n).toLocaleString('en-US'); }

  var safeStorage = {
    get: function (key, fallback) {
      try {
        var raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* 저장 불가 환경: 무시 */ }
    },
  };

  return { safeStorage: safeStorage, filterPrograms: filterPrograms, getProgramById: getProgramById, searchFaq: searchFaq, normalizePhone: normalizePhone, validateInquiry: validateInquiry, formatCount: formatCount };
})();

if (typeof module !== 'undefined') module.exports = GF_LIB;
