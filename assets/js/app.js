/* 누리팜 앱 시안 — 휴대폰 안 화면 전환과 인터랙션 (main.js의 마음 날씨·리포트와 별개) */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wait = function (ms) { return reduce ? 0 : ms; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function toast(phone, msg) {
    var box = $('[data-toast-box]', phone);
    if (!box) return;
    box.textContent = msg;
    box.hidden = false;
    clearTimeout(box._t);
    box._t = setTimeout(function () { box.hidden = true; }, 2200);
  }

  /* ---------- 휴대폰 안 화면 전환 ---------- */
  $$('.phone[data-app]').forEach(function (phone) {
    var screens = $$('.scr', phone);
    var tabs = $$('.app-tabbar [data-go]', phone);
    var box = $('.screens', phone);
    function go(name) {
      screens.forEach(function (s) {
        var on = s.getAttribute('data-screen') === name;
        s.hidden = !on;
        if (on) {
          s.classList.remove('scr--in');
          void s.offsetWidth;
          s.classList.add('scr--in');
          if (box) box.scrollTop = 0;
        }
      });
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-go') === name;
        t.classList.toggle('on', on);
        if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
      });
      phone.dispatchEvent(new CustomEvent('screen', { detail: name }));
    }
    phone._go = go;
    tabs.forEach(function (t) { t.addEventListener('click', function () { go(t.getAttribute('data-go')); }); });
    $$('[data-go-inline]', phone).forEach(function (b) { b.addEventListener('click', function () { go(b.getAttribute('data-go-inline')); }); });
    $$('[data-toast]', phone).forEach(function (b) { b.addEventListener('click', function () { toast(phone, b.getAttribute('data-toast')); }); });
    if (tabs[0]) go(tabs[0].getAttribute('data-go'));
  });

  /* ---------- 학생: 스플래시 ---------- */
  var student = $('.phone[data-app="student"]');
  if (student) {
    var splash = $('[data-splash]', student);
    var start = $('[data-start]', student);
    if (splash && start) start.addEventListener('click', function () {
      splash.classList.add('splash--out');
      setTimeout(function () { splash.hidden = true; }, wait(450));
    });

    /* 할 일 체크 → 진행률 링 */
    var todos = $$('[data-todo]', student), ring = $('[data-ring]', student), ringText = $('[data-ring-text]', student), done = $('[data-todo-done]', student);
    var updateTodo = function () {
      var n = todos.filter(function (t) { return t.checked; }).length;
      ring.style.setProperty('--p', Math.round(n / todos.length * 100));
      ringText.textContent = n + '/' + todos.length;
      done.hidden = n !== todos.length;
    };
    todos.forEach(function (t) { t.addEventListener('change', updateTodo); });
    if (ring) updateTodo();

    /* AI 관찰 일지: 촬영 → 스캔 → 결과 */
    var shoot = $('[data-shoot]', student), snap = $('[data-snap]', student), result = $('[data-ai-result]', student), hint = $('[data-snap-hint]', student);
    if (shoot) shoot.addEventListener('click', function () {
      shoot.disabled = true;
      result.hidden = true;
      snap.classList.add('snap--scanning');
      hint.textContent = '🤖 잎을 세고 색을 살피는 중…';
      setTimeout(function () {
        snap.classList.remove('snap--scanning');
        hint.textContent = '✅ 분석 완료';
        result.hidden = false;
        result.classList.remove('pop-in'); void result.offsetWidth; result.classList.add('pop-in');
        shoot.disabled = false;
        shoot.textContent = '🔄 다시 촬영하기';
      }, wait(1600));
    });

    /* 성장 그래프: 화면에 들어올 때 자라나기 */
    var bars = $$('[data-grow] i', student);
    student.addEventListener('screen', function (e) {
      if (e.detail !== 'tree') return;
      bars.forEach(function (b) { b.style.setProperty('--h', '0%'); });
      void student.offsetWidth;
      bars.forEach(function (b, i) { setTimeout(function () { b.style.setProperty('--h', b.getAttribute('data-h') + '%'); }, 30 + wait(i * 90)); });
    });
  }

  /* ---------- 선생님: QR 출석 시뮬레이션 ---------- */
  var teacher = $('.phone[data-app="teacher"]');
  if (teacher) {
    var qr = $('[data-qr]', teacher), chip = $('[data-att-chip]', teacher), title = $('[data-att-title]', teacher);
    var late = $$('[data-late]', teacher);
    if (qr) qr.addEventListener('click', function () {
      qr.disabled = true;
      var count = 28;
      late.forEach(function (row, i) {
        setTimeout(function () {
          count += 1;
          var c = $('[data-late-chip]', row);
          c.textContent = '출석 ✓';
          c.classList.remove('chip-sm--warn');
          row.classList.add('stu--in');
          chip.textContent = count + '/30';
          title.textContent = count === 30 ? '🎉 전원 출석' : '미출석 ' + (30 - count) + '명';
          if (count === 30) { qr.textContent = '✅ 모두 출석했어요'; toast(teacher, '30명 출석 기록 완료'); }
        }, wait(700 * (i + 1)));
      });
    });
  }

  /* ---------- 학부모: 예약 ---------- */
  var parent = $('.phone[data-app="parent"]');
  if (parent) {
    var dates = $$('[data-cal] button', parent), label = $('[data-date-label]', parent), sum = $('[data-book-sum]', parent);
    var peopleN = $('[data-people-n]', parent), sheet = $('[data-sheet]', parent), sheetText = $('[data-sheet-text]', parent);
    var state = { date: '5월 8일 (토)', slot: '10:00 – 13:00', people: 3 };
    var render = function () {
      label.textContent = state.date;
      peopleN.textContent = state.people;
      sum.textContent = state.date.replace(/ \(.\)/, '') + ' ' + state.slot.split(' ')[0] + ' · ' + state.people + '명';
    };
    dates.forEach(function (d) {
      d.addEventListener('click', function () {
        dates.forEach(function (x) { x.setAttribute('aria-pressed', String(x === d)); });
        state.date = d.getAttribute('data-date');
        render();
      });
    });
    $$('input[name="slot"]', parent).forEach(function (r) { r.addEventListener('change', function () { state.slot = r.value; render(); }); });
    $$('[data-people]', parent).forEach(function (b) {
      b.addEventListener('click', function () {
        state.people = Math.min(8, Math.max(1, state.people + Number(b.getAttribute('data-people'))));
        render();
      });
    });
    var book = $('[data-book]', parent), close = $('[data-sheet-close]', parent);
    if (book) book.addEventListener('click', function () {
      sheetText.textContent = state.date + ' ' + state.slot + ' · 가족 ' + state.people + '명';
      sheet.hidden = false;
      sheet.classList.remove('sheet--in'); void sheet.offsetWidth; sheet.classList.add('sheet--in');
      close.focus();
    });
    if (close) close.addEventListener('click', function () { sheet.hidden = true; book.focus(); });
    render();
  }

  /* ---------- 농장: 자동 관수 · 예약 승인 ---------- */
  var farm = $('.phone[data-app="farm"]');
  if (farm) {
    var water = $('[data-water]', farm), val = $('[data-b-val]', farm), status = $('[data-b-status]', farm), meter = $('[data-b-meter]', farm);
    var timer = null;
    var setStatus = function (cls, text) { status.className = cls; status.textContent = text; };
    var reset = function () {
      clearInterval(timer);
      val.textContent = '22'; meter.style.setProperty('--v', '22%');
      setStatus('warn', '물 필요');
      water.setAttribute('aria-pressed', 'false');
      water.textContent = '💧 하우스 B 자동 관수 켜기';
    };
    if (water) water.addEventListener('click', function () {
      if (water.getAttribute('aria-pressed') === 'true') { reset(); return; }
      water.setAttribute('aria-pressed', 'true');
      water.textContent = '⏹ 관수 끄기';
      setStatus('run', '관수 중');
      var v = 22;
      var step = function () {
        v += 1;
        val.textContent = v; meter.style.setProperty('--v', v + '%');
        if (v >= 40) {
          clearInterval(timer);
          setStatus('ok', '정상');
          water.textContent = '✅ 관수 완료 · 다시 켜려면 누르기';
          toast(farm, '하우스 B 수분 40% · 정상');
        }
      };
      if (reduce) { v = 39; step(); } else timer = setInterval(step, 120);
    });
    $$('[data-approve]', farm).forEach(function (b) {
      b.addEventListener('click', function () {
        var on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', String(on));
        b.textContent = on ? '승인됨 ✓' : '승인';
        if (on) toast(farm, '예약을 승인하고 안내 문자를 보냈어요');
      });
    });
  }
})();
