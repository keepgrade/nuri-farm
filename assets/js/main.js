/* 누리팜에듀텍 화면 동작 — 공통 크롬 + 페이지별 렌더 */
(function () {
  'use strict';
  var D = window.GF_DATA, L = window.GF_LIB, SITE = D.SITE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page = document.body.getAttribute('data-page');
  var params = new URLSearchParams(location.search);
  var TEMP = '<span class="tag-temp">임시</span>';

  /* ---------- 공통 크롬 ---------- */
  var NAV = [
    ['about.html', '소개', ['about']],
    ['vision.html', '비전·전략', ['vision']],
    ['programs.html', '프로그램', ['programs', 'program']],
    ['edutech.html', '에듀테크·AI', ['edutech']],
    ['research.html', '연구 근거', ['research']],
    ['cases.html', '협업 사례', ['cases', 'case']],
    ['contact.html', '문의', ['contact']],
  ];
  var LOGO = '<a class="logo" href="index.html" aria-label="누리팜에듀텍 홈"><img src="assets/img/logo.svg" alt="" width="30" height="30">누리팜<small class="logo__sub">에듀텍</small></a>';

  function renderChrome() {
    var links = NAV.map(function (n) {
      var cur = n[2].indexOf(page) !== -1 ? ' aria-current="page"' : '';
      return '<a href="' + n[0] + '"' + cur + '>' + n[1] + '</a>';
    }).join('');
    var header = $('#site-header');
    if (header) {
      header.outerHTML =
        '<header class="header' + (page === 'home' ? ' header--dark' : ' is-solid') + '" id="top">' +
        '<div class="container header__inner">' + LOGO +
        '<nav class="nav" aria-label="주 메뉴">' + links + '</nav>' +
        '<a class="btn btn--primary btn--sm header__cta" href="contact.html">문의하기</a>' +
        '<button class="menu-btn" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mobile-menu"><span></span></button>' +
        '</div></header>' +
        '<nav class="mobile-menu" id="mobile-menu" aria-label="모바일 메뉴"><a href="index.html">홈</a>' + links +
        '<a class="btn btn--primary btn--block" href="contact.html">문의하기</a></nav>';
    }
    var footer = $('#site-footer');
    if (footer) {
      footer.outerHTML =
        '<footer class="footer"><div class="container"><div class="footer__grid">' +
        '<div>' + LOGO + '<p>아이들이 흙을 만지고 나무를 돌보며<br>스스로 숨 고를 수 있는 곳, 농업법인 누리팜에듀텍입니다.</p>' +
        '<p>대표 ' + esc(SITE.ceo) + ' · ' + esc(SITE.address) + '<br>사업자등록번호 000-00-00000 ' + TEMP + '</p></div>' +
        '<div><h4>바로가기</h4><ul>' + NAV.map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + '</a></li>'; }).join('') + '</ul></div>' +
        '<div><h4>문의</h4><ul><li><a href="' + SITE.tel + '">📞 ' + esc(SITE.phone) + '</a></li>' +
        '<li><a href="' + SITE.kakao + '" target="_blank" rel="noopener">💬 카카오톡 채널</a></li>' +
        '<li>' + esc(SITE.hours) + '</li></ul></div>' +
        '</div><div class="footer__bottom">© 2026 누리팜에듀텍. 데모 사이트입니다 — 사진: Pixabay (자세한 출처는 assets/img/CREDITS.md)</div></div></footer>';
    }
    // 플로팅 문의 버튼 (데스크톱) + 하단 바 (모바일)
    var fab = document.createElement('div');
    fab.className = 'fab';
    fab.innerHTML =
      '<div class="fab__items" id="fab-items">' +
      '<a class="fab__item" href="' + SITE.tel + '">📞 전화 걸기</a>' +
      '<a class="fab__item fab__item--kakao" href="' + SITE.kakao + '" target="_blank" rel="noopener">💬 카카오톡 문의</a>' +
      '<a class="fab__item" href="contact.html">✍️ 문의 남기기</a></div>' +
      '<span class="fab__label">궁금한 점이 있으신가요?</span>' +
      '<button class="fab__main" type="button" aria-label="문의 메뉴 열기" aria-expanded="false" aria-controls="fab-items">💬</button>';
    document.body.appendChild(fab);
    var bar = document.createElement('nav');
    bar.className = 'mobile-bar';
    bar.setAttribute('aria-label', '빠른 문의');
    bar.innerHTML =
      '<a href="' + SITE.tel + '">📞 전화</a>' +
      '<a class="kakao" href="' + SITE.kakao + '" target="_blank" rel="noopener">💬 카톡</a>' +
      '<a class="primary" href="contact.html">✍️ 문의하기</a>';
    document.body.appendChild(bar);

    var fabBtn = $('.fab__main');
    fabBtn.addEventListener('click', function () {
      var open = fab.classList.toggle('is-open');
      fabBtn.setAttribute('aria-expanded', String(open));
      fabBtn.setAttribute('aria-label', open ? '문의 메뉴 닫기' : '문의 메뉴 열기');
    });
    document.addEventListener('click', function (e) { if (!fab.contains(e.target)) { fab.classList.remove('is-open'); fabBtn.setAttribute('aria-expanded', 'false'); } });

    var menuBtn = $('.menu-btn');
    if (menuBtn) menuBtn.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      fab.classList.remove('is-open');
      if (document.body.classList.contains('menu-open')) menuBtn.click();
    });

    var hdr = $('.header');
    var onScroll = function () { hdr.classList.toggle('is-scrolled', window.scrollY > 20); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 탭 ---------- */
  function initTabs(root) {
    $$('.tabs', root).forEach(function (tabs) {
      var list = $('.tabs__list', tabs);
      if (!list) return;
      var btns = $$('.tabs__tab', list);
      var ink = document.createElement('span');
      ink.className = 'tabs__ink';
      list.appendChild(ink);
      btns.forEach(function (b) {
        var id = b.getAttribute('data-tab');
        b.id = b.id || 'tab-btn-' + id;
        var panel = $('[data-panel="' + id + '"]', tabs);
        if (panel) { panel.id = panel.id || 'tab-' + id; b.setAttribute('aria-controls', panel.id); panel.setAttribute('aria-labelledby', b.id); }
      });
      var moveInk = function (b) { ink.style.width = b.offsetWidth + 'px'; ink.style.transform = 'translateX(' + b.offsetLeft + 'px)'; };
      var select = function (id, focus) {
        btns.forEach(function (b) {
          var on = b.getAttribute('data-tab') === id;
          b.setAttribute('aria-selected', String(on));
          b.tabIndex = on ? 0 : -1;
          if (on) { moveInk(b); if (focus) b.focus(); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
        });
        $$('.tabs__panel', tabs).forEach(function (p) { if (p.parentElement.closest('.tabs') === tabs) p.hidden = p.getAttribute('data-panel') !== id; });
        tabs.dispatchEvent(new CustomEvent('tabchange', { detail: id }));
      };
      tabs._select = select;
      btns.forEach(function (b, i) {
        b.addEventListener('click', function () {
          select(b.getAttribute('data-tab'));
          history.replaceState(null, '', location.pathname + location.search + '#tab-' + b.getAttribute('data-tab'));
        });
        b.addEventListener('keydown', function (e) {
          var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
          if (!n) return;
          e.preventDefault();
          var next = btns[(i + n + btns.length) % btns.length];
          select(next.getAttribute('data-tab'), true);
        });
      });
      var fromHash = function () {
        var m = location.hash.match(/^#tab-(.+)$/);
        var hit = m && btns.filter(function (b) { return b.getAttribute('data-tab') === m[1]; })[0];
        return hit ? hit.getAttribute('data-tab') : null;
      };
      var initial = fromHash() || btns[0].getAttribute('data-tab');
      select(initial);
      if (fromHash()) setTimeout(function () { tabs.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); }, 50);
      window.addEventListener('hashchange', function () { var h = fromHash(); if (h) select(h); });
      window.addEventListener('resize', function () { var cur = btns.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0]; if (cur) moveInk(cur); });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { var cur = btns.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0]; if (cur) moveInk(cur); });
    });
  }

  /* ---------- 등장 애니메이션 · 카운트업 ---------- */
  function countUp(el) {
    var target = Number(el.getAttribute('data-count'));
    if (reduceMotion) { el.textContent = L.formatCount(target); return; }
    var start = null, dur = 1400;
    var step = function (t) {
      if (!start) start = t;
      var k = Math.min(1, (t - start) / dur);
      el.textContent = L.formatCount(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function initReveal(root) {
    var els = $$('.reveal:not(.is-in)', root);
    var counts = $$('[data-count]', root);
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('is-in'); });
      counts.forEach(countUp);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) { io.observe(e); });
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counts.forEach(function (c) { cio.observe(c); });
  }

  /* ---------- 프로그램 카드 ---------- */
  var likes = L.safeStorage.get('gf:likes', []);
  if (!Array.isArray(likes)) likes = [];
  var ageLabel = function (p) { return p.ages.map(function (a) { return D.CATEGORIES[a]; }).join('·'); };

  function seasonTag(p) {
    if (!p.seasons) return '';
    return '<div class="season-tag">🗓 ' + p.seasons.map(function (s) { return D.SEASONS[s]; }).join('·') + ' 한정 프로그램</div>';
  }
  function teacherBox() {
    return '<div class="teacher-box"><h3>🧑‍🏫 선생님 안심 운영</h3><ul>' + D.TEACHER.map(function (t) { return '<li><b>' + t.icon + ' ' + esc(t.title) + '</b><span>' + esc(t.desc) + '</span></li>'; }).join('') + '</ul></div>';
  }
  function videoBox(p) {
    return '<div class="ai-video"><div class="ai-video__screen" aria-hidden="true"><span>▶</span><small>AI 강의 영상 · 3–5분</small></div><div><h3>🎬 수업 미리보기 영상 <span class="tag-temp">제작 예정</span></h3>' +
      '<p>「' + esc(p.title) + '」 수업 흐름, 안전 약속, 준비물을 AI로 만든 짧은 강의 영상으로 미리 보여 드려요. 수업 전 교실에서 틀어 주시면 사전 지도가 끝나고, 수업 후에는 복습 영상으로 쓸 수 있습니다.</p>' +
      '<p class="ai-video__note">※ AI로 제작한 영상임을 표시하며, 실제 강사·농장 촬영본과 함께 제공합니다.</p></div></div>';
  }
  function programCard(p, i) {
    var liked = likes.indexOf(p.id) !== -1;
    return '<article class="pcard reveal" data-delay="' + ((i || 0) % 4) + '" data-id="' + p.id + '">' +
      '<div class="pcard__media" data-slide="0">' +
      '<a href="program.html?id=' + p.id + '" aria-label="' + esc(p.title) + ' 자세히 보기"><div class="pcard__track">' +
      p.images.map(function (src, k) { return '<img src="' + src + '" alt="' + esc(p.title) + ' 사진 ' + (k + 1) + '" loading="lazy" decoding="async">'; }).join('') +
      '</div></a>' +
      '<span class="badge pcard__badge">' + p.emoji + ' ' + esc(ageLabel(p)) + '</span>' +
      '<button class="pcard__like" type="button" aria-label="관심 프로그램 저장" aria-pressed="' + liked + '">' + (liked ? '♥' : '♡') + '</button>' +
      '<button class="pcard__nav pcard__nav--prev" type="button" aria-label="이전 사진">‹</button>' +
      '<button class="pcard__nav pcard__nav--next" type="button" aria-label="다음 사진">›</button>' +
      '<div class="pcard__dots" aria-hidden="true">' + p.images.map(function (_, k) { return '<i' + (k === 0 ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' +
      '</div>' +
      '<a class="pcard__info" href="program.html?id=' + p.id + '">' +
      '<div class="pcard__title"><span>' + esc(p.title) + '</span>' + (p.school ? '<span class="badge badge--yellow">🏫 학교</span>' : '') + '</div>' + seasonTag(p) +
      '<p class="pcard__meta">' + esc(D.FORMATS[p.format]) + ' · ' + esc(p.capacity) + '</p>' +
      '<p class="pcard__summary">' + esc(p.summary) + '</p></a></article>';
  }

  function initCards(root) {
    $$('.pcard', root).forEach(function (card) {
      if (card._ready) return;
      card._ready = true;
      var media = $('.pcard__media', card), track = $('.pcard__track', card), dots = $$('.pcard__dots i', card);
      var n = dots.length, cur = 0;
      var go = function (k) {
        cur = (k + n) % n;
        track.style.transform = 'translateX(' + (-100 * cur) + '%)';
        dots.forEach(function (d, j) { d.classList.toggle('on', j === cur); });
      };
      $('.pcard__nav--prev', card).addEventListener('click', function (e) { e.preventDefault(); go(cur - 1); });
      $('.pcard__nav--next', card).addEventListener('click', function (e) { e.preventDefault(); go(cur + 1); });
      var x0 = null, moved = false;
      media.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; moved = false; }, { passive: true });
      media.addEventListener('touchmove', function (e) { if (x0 !== null && Math.abs(e.touches[0].clientX - x0) > 10) moved = true; }, { passive: true });
      media.addEventListener('touchend', function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
        x0 = null;
      });
      $('a', media).addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } });
      var like = $('.pcard__like', card);
      like.addEventListener('click', function (e) {
        e.preventDefault();
        var id = card.getAttribute('data-id');
        var on = likes.indexOf(id) === -1;
        likes = on ? likes.concat(id) : likes.filter(function (x) { return x !== id; });
        L.safeStorage.set('gf:likes', likes);
        like.setAttribute('aria-pressed', String(on));
        like.textContent = on ? '♥' : '♡';
      });
    });
  }

  /* ---------- 라이트박스 ---------- */
  function openLightbox(images, start, title) {
    var lb = $('.lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.className = 'lightbox';
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = '<img alt=""><button class="lightbox__close" type="button" aria-label="닫기">✕</button>' +
        '<button class="lightbox__prev" type="button" aria-label="이전 사진">‹</button><button class="lightbox__next" type="button" aria-label="다음 사진">›</button><div class="lightbox__count"></div>';
      document.body.appendChild(lb);
    }
    var i = start, img = $('img', lb), count = $('.lightbox__count', lb), last = document.activeElement;
    var show = function () { img.src = images[i]; img.alt = title + ' 사진 ' + (i + 1); count.textContent = (i + 1) + ' / ' + images.length; };
    var close = function () { lb.classList.remove('is-open'); document.removeEventListener('keydown', key); document.body.style.overflow = ''; if (last) last.focus(); };
    var key = function (e) {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') { i = (i + 1) % images.length; show(); }
      if (e.key === 'ArrowLeft') { i = (i - 1 + images.length) % images.length; show(); }
    };
    $('.lightbox__close', lb).onclick = close;
    $('.lightbox__prev', lb).onclick = function () { i = (i - 1 + images.length) % images.length; show(); };
    $('.lightbox__next', lb).onclick = function () { i = (i + 1) % images.length; show(); };
    lb.onclick = function (e) { if (e.target === lb) close(); };
    var x0 = null;
    lb.ontouchstart = function (e) { x0 = e.touches[0].clientX; };
    lb.ontouchend = function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { i = (i + (dx < 0 ? 1 : -1) + images.length) % images.length; show(); } x0 = null; };
    document.addEventListener('keydown', key);
    show();
    document.body.style.overflow = 'hidden';
    lb.classList.add('is-open');
    $('.lightbox__close', lb).focus();
  }

  /* ---------- 공용 조각 ---------- */
  function researchCard(r) {
    var animal = r.level === '동물실험';
    return '<article class="evidence reveal' + (animal ? ' evidence--animal' : '') + '">' +
      '<div><span class="badge ' + (animal ? 'badge--gray' : (r.level === '예비연구' || r.level.indexOf('전후 비교') !== -1) ? 'badge--yellow' : '') + '">' + esc(r.level) + '</span></div>' +
      '<h3>' + esc(r.title) + '</h3><div class="evidence__subject">' + esc(r.subject) + '</div>' +
      (animal ? '<div class="evidence__warn">🐭 동물실험 결과입니다. 아직 사람을 대상으로 확인된 연구는 없어요.</div>' : '') +
      '<p>' + esc(r.summary) + '</p>' +
      '<a class="evidence__link" href="' + r.url + '" target="_blank" rel="noopener">원문 보기 ↗</a></article>';
  }
  function trendCard(t, i) {
    return '<article class="trend reveal" data-delay="' + ((i || 0) % 4) + '"><div class="trend__ico" aria-hidden="true">' + t.icon + '</div>' +
      '<div class="trend__fig">' + esc(t.figure) + '</div><h3>' + esc(t.title) + '</h3><p>' + esc(t.summary) + '</p>' +
      '<a class="evidence__link" href="' + t.url + '" target="_blank" rel="noopener">출처 보기 ↗</a></article>';
  }
  function learnArea(a, i) {
    var progs = a.programs.map(function (id) { var p = L.getProgramById(D.PROGRAMS, id); return p ? '<a class="badge" href="program.html?id=' + id + '">' + p.emoji + ' ' + esc(p.title) + '</a>' : ''; }).join(' ');
    return '<article class="tech reveal" data-delay="' + ((i || 0) % 4) + '"><div class="tech__ico" aria-hidden="true">' + a.icon + '</div><h3>' + esc(a.title) + '</h3><p>' + esc(a.desc) + '</p><div class="tech__progs">' + progs + '</div></article>';
  }
  function recordPanel(p) {
    var r = p.record;
    if (!r) return '';
    var li = function (arr) { return arr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join(''); };
    return '<section class="tabs__panel" role="tabpanel" data-panel="record" hidden>' +
      '<div class="disclaimer">📝 학교 교육계획에 따라 운영하면 담당 선생님이 학교생활기록부에 기재하실 수 있도록 근거 자료를 제공합니다. 기재 여부와 문구는 선생님이 결정합니다.</div>' +
      '<div class="record-grid">' +
      '<div class="record-box"><h4>🏫 연계 영역</h4><ul class="list-check">' + li(r.areas) + '</ul></div>' +
      '<div class="record-box"><h4>📚 교과 세특 연계</h4><ul class="list-check">' + li(r.subjects) + '</ul></div>' +
      '</div>' +
      '<div class="record-sample"><div class="record-sample__head"><span>✍️ 기재 예시 문구</span><button class="btn btn--ghost btn--sm" type="button" data-copy>복사</button></div><p data-sample>' + esc(r.sample) + '</p><small>참고용 예시입니다. 실제 기재는 학생 개인의 활동 관찰을 바탕으로 선생님이 작성합니다.</small></div>' +
      '<h4 style="margin-top:28px">📦 누리팜에듀텍이 제공하는 근거 자료</h4><ul class="list-check">' + li(r.outputs) + '</ul>' +
      '<a class="btn btn--primary" href="contact.html?program=' + p.id + '#tab-org">🏫 학교 연계 운영 문의</a>' +
      '</section>';
  }
  function techCard(t, i) {
    var progs = t.programs.map(function (id) { var p = L.getProgramById(D.PROGRAMS, id); return p ? '<a class="badge" href="program.html?id=' + id + '">' + p.emoji + ' ' + esc(p.title) + '</a>' : ''; }).join(' ');
    return '<article class="tech reveal" data-delay="' + ((i || 0) % 4) + '"><div class="tech__ico" aria-hidden="true">' + t.icon + '</div>' +
      '<h3>' + esc(t.title) + '</h3><p>' + esc(t.desc) + '</p><div class="tech__progs">' + progs + '</div></article>';
  }
  function faqItem(f) {
    return '<details><summary><span class="cat">' + esc(f.cat) + '</span>' + esc(f.q) + '</summary><div class="faq__a">' + esc(f.a) + '</div></details>';
  }
  function catButtons(keys, active) {
    return keys.map(function (k) {
      return '<button class="catbar__item" type="button" data-cat="' + k + '" aria-pressed="' + (k === active) + '"><span class="ico" aria-hidden="true">' + D.CATEGORY_ICONS[k] + '</span>' + D.CATEGORIES[k] + '</button>';
    }).join('');
  }

  /* ---------- 페이지: 홈 ---------- */
  function renderHome() {
    var bar = $('#home-cats'), grid = $('#home-programs'), more = $('#home-more');
    var keys = ['all', 'infant', 'elementary', 'middle', 'high', 'family'];
    var draw = function (cat) {
      bar.innerHTML = catButtons(keys, cat);
      var list = L.filterPrograms(D.PROGRAMS, { category: cat }).slice(0, 4);
      grid.innerHTML = list.map(programCard).join('');
      more.href = 'programs.html' + (cat === 'all' ? '' : '?cat=' + cat);
      initCards(grid);
      initReveal(grid);
    };
    bar.addEventListener('click', function (e) { var b = e.target.closest('[data-cat]'); if (b) draw(b.getAttribute('data-cat')); });
    draw('all');
    var c = D.CASES[0];
    $('#home-case-img').src = c.images[0];
    var steps = $('#learn-steps'), areas = $('#learn-areas');
    if (steps) steps.innerHTML = D.LEARNING.steps.map(function (s, i) {
      return '<div class="step reveal" data-delay="' + i + '"><div class="step__no">' + s.icon + ' STEP 0' + (i + 1) + '</div><h3>' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></div>';
    }).join('');
    if (areas) areas.innerHTML = D.LEARNING.areas.map(learnArea).join('');
    var tech = $('#home-tech');
    if (tech) tech.innerHTML = D.EDUTECH.map(techCard).join('');
    $('#home-faq').innerHTML = D.FAQS.filter(function (_, i) { return [0, 4, 7, 11, 13].indexOf(i) !== -1; }).map(faqItem).join('');
  }

  /* ---------- 페이지: 프로그램 목록 ---------- */
  function renderPrograms() {
    var state = {
      category: Object.prototype.hasOwnProperty.call(D.CATEGORIES, params.get('cat')) ? params.get('cat') : 'all',
      format: Object.prototype.hasOwnProperty.call(D.FORMATS, params.get('fmt')) ? params.get('fmt') : 'all',
      season: Object.prototype.hasOwnProperty.call(D.SEASONS, params.get('season')) ? params.get('season') : 'all',
    };
    var bar = $('#cat-list'), seg = $('#fmt-seg'), sseg = $('#season-seg'), grid = $('#program-grid'), count = $('#result-count');
    var keys = Object.keys(D.CATEGORIES);
    var draw = function () {
      bar.innerHTML = catButtons(keys, state.category);
      $$('button', seg).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-fmt') === state.format)); });
      if (sseg) $$('button', sseg).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-season') === state.season)); });
      var list = L.filterPrograms(D.PROGRAMS, state);
      count.textContent = list.length + '개 프로그램';
      grid.innerHTML = list.length ? list.map(programCard).join('') :
        '<div class="empty" style="grid-column:1/-1"><div class="ico">🌾</div><h3>조건에 맞는 프로그램이 없어요</h3><p>다른 연령이나 회차를 골라 보거나, 원하는 프로그램을 문의해 주세요. 맞춤으로 설계해 드립니다.</p>' +
        '<button class="btn btn--primary" type="button" id="reset-filter">필터 초기화</button></div>';
      initCards(grid);
      initReveal(grid);
      var q = new URLSearchParams();
      if (state.category !== 'all') q.set('cat', state.category);
      if (state.format !== 'all') q.set('fmt', state.format);
      if (state.season !== 'all') q.set('season', state.season);
      history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
      var active = $('[aria-pressed="true"]', bar);
      if (active) active.scrollIntoView({ block: 'nearest', inline: 'center' });
    };
    bar.addEventListener('click', function (e) { var b = e.target.closest('[data-cat]'); if (b) { state.category = b.getAttribute('data-cat'); draw(); } });
    seg.addEventListener('click', function (e) { var b = e.target.closest('[data-fmt]'); if (b) { state.format = b.getAttribute('data-fmt'); draw(); } });
    if (sseg) sseg.addEventListener('click', function (e) { var b = e.target.closest('[data-season]'); if (b) { state.season = b.getAttribute('data-season'); draw(); } });
    $$('[data-goto-season]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); state.season = a.getAttribute('data-goto-season'); state.category = 'all'; state.format = 'all'; draw(); grid.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); });
    var tb = $('#teacher-principles');
    if (tb) tb.innerHTML = D.TEACHER.map(function (t, i) { return '<div class="value reveal" data-delay="' + (i % 3) + '"><div style="font-size:1.6rem">' + t.icon + '</div><h3>' + esc(t.title) + '</h3><p>' + esc(t.desc) + '</p></div>'; }).join('');
    grid.addEventListener('click', function (e) { if (e.target.id === 'reset-filter') { state.category = 'all'; state.format = 'all'; state.season = 'all'; draw(); } });
    draw();
  }

  /* ---------- 페이지: 프로그램 상세 ---------- */
  function renderProgram() {
    var p = L.getProgramById(D.PROGRAMS, params.get('id'));
    var main = $('#program-main');
    if (!p) {
      document.title = '프로그램을 찾을 수 없어요 | 누리팜에듀텍';
      main.innerHTML = '<div class="notfound container"><div class="ico">🍂</div><h1>프로그램을 찾을 수 없어요</h1><p>주소가 바뀌었거나 종료된 프로그램일 수 있어요.</p><a class="btn btn--primary" href="programs.html">전체 프로그램 보기 <span class="arrow">→</span></a></div>';
      document.body.classList.remove('detail-page');
      var relSec = $('[aria-labelledby="related-title"]');
      if (relSec) relSec.hidden = true;
      return;
    }
    document.title = p.title + ' | 누리팜에듀텍';
    var research = p.researchIds.map(function (id) { return D.RESEARCH.filter(function (r) { return r.id === id; })[0]; });
    main.innerHTML =
      '<div class="detail container">' +
      '<nav class="crumbs" aria-label="현재 위치"><a href="index.html">홈</a> › <a href="programs.html">프로그램</a> › ' + esc(p.title) + '</nav>' +
      '<div class="detail__head"><h1>' + p.emoji + ' ' + esc(p.title) + '</h1>' +
      '<div class="detail__badges"><span class="badge">' + esc(ageLabel(p)) + '</span><span class="badge badge--soil">' + esc(D.FORMATS[p.format]) + '</span>' +
      (p.school ? '<span class="badge badge--yellow">🏫 학교 단체 가능</span>' : '') + '<span class="badge badge--gray">⏱ ' + esc(p.duration) + '</span>' + (p.seasons ? '<span class="badge badge--soil">🗓 ' + p.seasons.map(function (s) { return D.SEASONS[s]; }).join('·') + ' 한정</span>' : '') + '<span class="badge">🛡 ' + esc(D.INTENSITY[p.intensity] || '') + '</span></div></div>' +
      '<div class="gallery">' + p.images.map(function (src, i) {
        return '<button type="button" class="' + (i === 0 ? 'gallery__first' : '') + '" data-i="' + i + '" aria-label="사진 ' + (i + 1) + ' 크게 보기"><img src="' + src + '" alt="' + esc(p.title) + ' 사진 ' + (i + 1) + '"' + (i ? ' loading="lazy"' : '') + '>' +
          (i === 0 ? '<span class="gallery__all">📷 사진 ' + p.images.length + '장 모두 보기</span>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="detail__layout"><div>' +
      '<p class="section__lead" style="margin-bottom:32px">' + esc(p.summary) + '</p>' +
      '<div class="tabs" data-tabs="program"><div class="tabs__list" role="tablist" aria-label="프로그램 정보">' +
      '<button class="tabs__tab" role="tab" data-tab="intro">프로그램 소개</button>' +
      '<button class="tabs__tab" role="tab" data-tab="curriculum">회차별 커리큘럼</button>' +
      '<button class="tabs__tab" role="tab" data-tab="safety">안전·선생님 안내</button>' +
      (p.record ? '<button class="tabs__tab" role="tab" data-tab="record">📝 생기부 연계</button>' : '') +
      '<button class="tabs__tab" role="tab" data-tab="evidence">연구 근거</button>' +
      '<button class="tabs__tab" role="tab" data-tab="reviews">후기</button></div>' +
      '<section class="tabs__panel" role="tabpanel" data-panel="intro"><p style="font-size:1.05rem">' + esc(p.intro) + '</p>' +
      '<div class="facts"><div class="fact"><span>대상</span><strong>' + esc(ageLabel(p)) + '</strong></div><div class="fact"><span>회차</span><strong>' + esc(D.FORMATS[p.format]) + '</strong></div>' +
      '<div class="fact"><span>정원</span><strong>' + esc(p.capacity) + '</strong></div><div class="fact"><span>시간</span><strong>' + esc(p.duration) + '</strong></div>' +
      '<div class="fact"><span>운영 시기</span><strong>' + (p.seasons ? p.seasons.map(function (s) { return D.SEASONS[s]; }).join('·') : '연중') + '</strong></div><div class="fact"><span>활동 강도</span><strong>' + esc(D.INTENSITY[p.intensity] || '') + '</strong></div></div>' + videoBox(p) +
      (function () {
        var ts = D.EDUTECH.filter(function (t) { return t.programs.indexOf(p.id) !== -1; });
        return ts.length ? '<h3 style="margin-top:32px">함께 쓰는 에듀테크·AI</h3><div class="tech-mini">' + ts.map(function (t) { return '<a href="edutech.html#tab-' + t.id + '"><span aria-hidden="true">' + t.icon + '</span>' + esc(t.title) + '</a>'; }).join('') + '</div>' : '';
      })() + '</section>' +
      '<section class="tabs__panel" role="tabpanel" data-panel="curriculum" hidden><div class="timeline">' + p.sessions.map(function (s) {
        return '<div class="timeline__item"><h4><small>' + s.no + '회차</small>' + esc(s.title) + '</h4><p>🎯 ' + esc(s.goal) + '</p><ul>' + s.activities.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div></section>' +
      '<section class="tabs__panel" role="tabpanel" data-panel="safety" hidden>' + teacherBox() + '<h3>준비물</h3><ul class="list-check">' +
      (function () { var m = []; p.sessions.forEach(function (s) { s.materials.forEach(function (x) { if (m.indexOf(x) === -1) m.push(x); }); }); return (m.length ? m : ['별도 준비물 없음 (모든 재료 제공)']).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join(''); })() +
      '</ul><h3>안전 수칙</h3><ul class="list-check">' + p.safety.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>' +
      recordPanel(p) +
      '<section class="tabs__panel" role="tabpanel" data-panel="evidence" hidden><div class="disclaimer">🌿 연구에서 효과가 확인된 활동을 바탕으로 설계했습니다. 개인에 따라 효과는 다를 수 있습니다.</div><div class="grid" style="grid-template-columns:1fr">' + research.map(researchCard).join('') + '</div><p style="margin-top:20px"><a class="btn btn--ghost btn--sm" href="research.html">연구 근거 전체 보기 →</a></p></section>' +
      '<section class="tabs__panel" role="tabpanel" data-panel="reviews" hidden><div class="grid" style="grid-template-columns:1fr">' + p.reviews.map(function (r) {
        return '<blockquote class="review"><p>“' + esc(r.text) + '”</p><cite>— ' + esc(r.who) + (r.temp ? TEMP : '') + '</cite></blockquote>';
      }).join('') + '</div></section>' +
      '</div></div>' +
      '<aside class="booking" aria-label="문의하기">' +
      '<div class="booking__price">' + esc(p.price) + ' <span style="font-size:.9rem;font-weight:600;color:var(--muted)">/ 맞춤 견적</span>' + TEMP + '</div>' +
      '<dl><dt>대상</dt><dd>' + esc(ageLabel(p)) + '</dd><dt>회차</dt><dd>' + esc(D.FORMATS[p.format]) + '</dd><dt>정원</dt><dd>' + esc(p.capacity) + '</dd><dt>시간</dt><dd>' + esc(p.duration) + '</dd></dl>' +
      '<a class="btn btn--kakao btn--block" href="' + SITE.kakao + '" target="_blank" rel="noopener">💬 카카오톡 문의</a>' +
      '<a class="btn btn--primary btn--block" href="contact.html?program=' + p.id + '#tab-' + (p.school ? 'org' : 'personal') + '">' + (p.school ? '🏫 단체 문의하기' : '✍️ 체험 문의하기') + '</a>' +
      '<a class="btn btn--ghost btn--block" href="' + SITE.tel + '">📞 ' + esc(SITE.phone) + '</a>' +
      '<p class="booking__note">문의 후 영업일 1일 이내 연락드려요</p>' +
      '<div class="booking__bar"><div><strong>' + esc(p.title) + '</strong><span>' + esc(D.FORMATS[p.format]) + ' · 견적 문의</span></div><div class="btns">' +
      '<a class="btn btn--kakao btn--sm" href="' + SITE.kakao + '" target="_blank" rel="noopener" aria-label="카카오톡 문의">💬</a>' +
      '<a class="btn btn--primary btn--sm" href="contact.html?program=' + p.id + '#tab-' + (p.school ? 'org' : 'personal') + '">문의하기</a></div></div>' +
      '</aside></div></div>';
    var copyBtn = $('[data-copy]', main);
    if (copyBtn) copyBtn.addEventListener('click', function () {
      var text = $('[data-sample]', main).textContent;
      var done = function () { copyBtn.textContent = '복사됨 ✓'; setTimeout(function () { copyBtn.textContent = '복사'; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () {});
    });
    $$('.gallery button', main).forEach(function (b) { b.addEventListener('click', function () { openLightbox(p.images, Number(b.getAttribute('data-i')), p.title); }); });
    var related = L.filterPrograms(D.PROGRAMS, {}).filter(function (x) { return x.id !== p.id && x.ages.some(function (a) { return p.ages.indexOf(a) !== -1; }); });
    if (!related.length) related = D.PROGRAMS.filter(function (x) { return x.id !== p.id; });
    var rel = $('#related');
    if (rel) { rel.innerHTML = related.slice(0, 3).map(programCard).join(''); initCards(rel); }
  }

  /* ---------- 페이지: 에듀테크 ---------- */
  function renderEdutech() {
    var grid = $('#tech-grid');
    if (grid) grid.innerHTML = D.EDUTECH.map(techCard).join('');
    // 데모 대시보드: 흙 수분 값이 천천히 변하는 시연
    var gauge = $('#demo-moisture'), val = $('#demo-moisture-val'), tip = $('#demo-tip');
    if (!gauge) return;
    var m = 38;
    var tick = function () {
      m = Math.max(18, Math.min(72, m + (Math.random() * 8 - 4.5)));
      gauge.style.setProperty('--v', Math.round(m));
      val.textContent = Math.round(m) + '%';
      tip.textContent = m < 30 ? '💧 흙이 말랐어요. 오늘 물을 주세요!' : m > 60 ? '🌧️ 충분히 촉촉해요. 물 주기는 내일로!' : '🌱 딱 좋은 상태예요. 잎을 관찰해 볼까요?';
    };
    tick();
    if (!reduceMotion) setInterval(tick, 2200);
    $$('.mood-bar').forEach(function (b, i) { setTimeout(function () { b.style.height = b.getAttribute('data-h') + '%'; }, reduceMotion ? 0 : 300 + i * 120); });
  }

  /* ---------- 페이지: 연구 근거 ---------- */
  function renderResearch() {
    ['garden', 'forest', 'soil', 'learning', 'carefarm'].forEach(function (t) {
      var el = $('#research-' + t);
      if (el) el.innerHTML = D.RESEARCH.filter(function (r) { return r.tab === t; }).map(researchCard).join('');
    });
    var tr = $('#research-trends');
    if (tr) tr.innerHTML = D.TRENDS.map(trendCard).join('');
    var refs = $('#research-refs');
    if (refs) {
      var GROUPS = [['garden', '🪴 원예활동과 스트레스'], ['forest', '🌲 나무·숲과 회복'], ['soil', '🐛 흙과 미생물·면역'], ['learning', '🙌 몸으로 배우기'], ['carefarm', '🏡 치유농업']];
      var n = 0;
      var refItem = function (r) {
        n++;
        return '<li value="' + n + '"><strong>' + esc(r.title) + '</strong> <span class="badge ' + (r.level === '동물실험' ? 'badge--gray' : '') + '">' + esc(r.level) + '</span><br><span style="color:var(--muted)">' + esc(r.subject) + '</span><br>' +
          '<a href="' + r.url + '" target="_blank" rel="noopener">' + r.url + '</a>' + (r.extraUrl ? '<br><a href="' + r.extraUrl + '" target="_blank" rel="noopener">' + r.extraUrl + '</a>' : '') + '</li>';
      };
      var html = GROUPS.map(function (g) {
        var items = D.RESEARCH.filter(function (r) { return r.tab === g[0]; });
        return '<li class="refs__group" aria-hidden="true">' + g[1] + ' <small>' + items.length + '편</small></li>' + items.map(refItem).join('');
      }).join('');
      if (D.OVERSEAS) html += '<li class="refs__group" aria-hidden="true">🌍 해외 사례 출처 <small>' + D.OVERSEAS.length + '곳</small></li>' + D.OVERSEAS.map(function (c) {
        n++;
        return '<li value="' + n + '"><strong>' + esc(c.name) + '</strong> <span class="badge">' + esc(c.country) + '</span><br><a href="' + c.url + '" target="_blank" rel="noopener">' + c.url + '</a>' + (c.extra ? '<br><a href="' + c.extra.url + '" target="_blank" rel="noopener">' + esc(c.extra.label) + '</a>' : '') + '</li>';
      }).join('');
      html += '<li class="refs__group" aria-hidden="true">📈 원예·농업 트렌드 출처 <small>' + D.TRENDS.length + '건</small></li>' + D.TRENDS.map(function (t) {
        n++;
        return '<li value="' + n + '"><strong>' + esc(t.title) + '</strong> <span style="color:var(--muted)">' + esc(t.figure) + '</span><br><a href="' + t.url + '" target="_blank" rel="noopener">' + t.url + '</a></li>';
      }).join('');
      refs.innerHTML = html;
    }
    var cnt = $('#research-count');
    if (cnt) cnt.textContent = D.RESEARCH.length;
  }

  /* ---------- 페이지: 문의 ---------- */
  function renderContact() {
    var selects = $$('select[name="program"]');
    selects.forEach(function (sel) {
      sel.insertAdjacentHTML('beforeend', D.PROGRAMS.map(function (p) { return '<option value="' + p.id + '">' + p.emoji + ' ' + esc(p.title) + '</option>'; }).join(''));
      var want = params.get('program');
      if (L.getProgramById(D.PROGRAMS, want)) sel.value = want;
    });
    $$('select[name="format"]').forEach(function (sel) {
      sel.insertAdjacentHTML('beforeend', Object.keys(D.FORMATS).map(function (k) { return '<option value="' + k + '">' + D.FORMATS[k] + '</option>'; }).join('') + '<option value="custom">잘 모르겠어요 · 상담 후 결정</option>');
      var p = L.getProgramById(D.PROGRAMS, params.get('program'));
      if (p) sel.value = p.format;
    });

    $$('form[data-inquiry]').forEach(function (form) {
      var type = form.getAttribute('data-inquiry');
      var original = form.innerHTML;
      var bind = function () {
        $$('input, select, textarea', form).forEach(function (el) {
          var clear = function () { var f = el.closest('.field') || el.closest('.agree'); if (f) f.classList.remove('has-error'); el.removeAttribute('aria-invalid'); };
          el.addEventListener('input', clear);
          el.addEventListener('change', clear);
        });
        var phone = $('input[name="phone"]', form);
        if (phone) phone.addEventListener('blur', function () {
          var d = L.normalizePhone(phone.value);
          if (/^01\d{8,9}$/.test(d)) phone.value = d.replace(/^(\d{3})(\d{3,4})(\d{4})$/, '$1-$2-$3');
        });
      };
      bind();
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var values = {};
        $$('input, select, textarea', form).forEach(function (el) { if (el.name) values[el.name] = el.type === 'checkbox' ? el.checked : el.value; });
        var r = L.validateInquiry(type, values);
        $$('.field, .agree', form).forEach(function (f) { f.classList.remove('has-error'); });
        $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
        if (!r.ok) {
          var first = null;
          Object.keys(r.errors).forEach(function (name) {
            var el = form.elements[name];
            if (!el) return;
            var wrap = el.closest('.field') || el.closest('.agree');
            wrap.classList.add('has-error');
            var msg = $('.field__error', wrap);
            if (msg) msg.textContent = r.errors[name];
            el.setAttribute('aria-invalid', 'true');
            if (!first) first = el;
          });
          if (first) { first.focus({ preventScroll: true }); first.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }); }
          return;
        }
        form.innerHTML = '<div class="done" role="status"><div class="ico">🌱</div><h3>문의가 접수되었습니다</h3><p>영업일 1일 이내에 ' + esc(values.phone) + '로 연락드릴게요.<br>급하신 경우 카카오톡이나 전화로 문의해 주세요.</p>' +
          '<small>데모 사이트: 실제로 전송되지 않습니다</small><p style="margin-top:24px"><button class="btn btn--ghost" type="button" data-again>다시 작성하기</button></p></div>';
        $('[data-again]', form).addEventListener('click', function () { form.innerHTML = original; bind(); renderContactSelectsAgain(form); });
        form.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      });
    });
    function renderContactSelectsAgain(form) {
      $$('select[name="program"]', form).forEach(function (sel) { if (sel.options.length < 2) sel.insertAdjacentHTML('beforeend', D.PROGRAMS.map(function (p) { return '<option value="' + p.id + '">' + p.emoji + ' ' + esc(p.title) + '</option>'; }).join('')); });
      $$('select[name="format"]', form).forEach(function (sel) { if (sel.options.length < 2) sel.insertAdjacentHTML('beforeend', Object.keys(D.FORMATS).map(function (k) { return '<option value="' + k + '">' + D.FORMATS[k] + '</option>'; }).join('') + '<option value="custom">잘 모르겠어요 · 상담 후 결정</option>'); });
    }

    // FAQ
    var input = $('#faq-search'), chips = $('#faq-chips'), list = $('#faq-list');
    if (input) {
      var cat = '전체';
      var cats = ['전체', '프로그램', '비용', '안전', '위치·교통', '단체'];
      var draw = function () {
        chips.innerHTML = cats.map(function (c) { return '<button class="chip" type="button" aria-pressed="' + (c === cat) + '" data-c="' + c + '">' + c + '</button>'; }).join('');
        var r = L.searchFaq(D.FAQS, input.value, cat);
        list.innerHTML = r.length ? r.map(faqItem).join('') :
          '<div class="empty"><div class="ico">🤔</div><h3>찾는 답이 없나요?</h3><p>카카오톡으로 물어보시면 바로 답해 드릴게요.</p><a class="btn btn--kakao" href="' + SITE.kakao + '" target="_blank" rel="noopener">💬 카카오톡으로 물어보기</a></div>';
      };
      input.addEventListener('input', draw);
      chips.addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (b) { cat = b.getAttribute('data-c'); draw(); } });
      draw();
    }
  }

  /* ---------- 공통: 연락처 바인딩 ---------- */
  function bindSiteValues() {
    $$('[data-site]').forEach(function (el) {
      var k = el.getAttribute('data-site');
      if (k === 'tel') el.href = SITE.tel;
      else if (k === 'kakao') { el.href = SITE.kakao; el.target = '_blank'; el.rel = 'noopener'; }
      else el.textContent = SITE[k];
    });
  }

  /* ---------- 페이지: 앱 시안 ---------- */
  function renderApp() {
    var picker = $('#mood-picker'), msg = $('#mood-msg');
    var replies = { '맑음': '좋은 하루네! 오늘 푸름이도 햇빛을 듬뿍 받았어 ☀️', '조금 흐림': '괜찮아, 흙을 만지다 보면 조금씩 맑아질 거야 ⛅', '흐림': '오늘은 천천히 숲길을 걸어 볼까? ☁️', '비': '힘든 날이구나. 선생님께 이야기해도 괜찮아 🌧️', '천둥': '마음이 많이 복잡하구나. 잠깐 쉬어 가자. 선생님이 곁에 있어 ⛈️' };
    if (picker) picker.addEventListener('click', function (e) {
      var b = e.target.closest('[data-mood]');
      if (!b) return;
      $$('button', picker).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      msg.textContent = replies[b.getAttribute('data-mood')];
    });
    var gen = $('#report-gen'), out = $('#report-out');
    if (gen) gen.addEventListener('click', function () {
      gen.disabled = true;
      out.innerHTML = '<div class="gen"><i></i> 8회차 기록 412건을 정리하는 중…</div>';
      setTimeout(function () {
        out.innerHTML = '<h5>🧾 2학년 3반 학급 리포트 (1–8회차)</h5>' +
          '<p><b>참여:</b> 평균 출석 96%, 관찰 일지 27/30명 제출.</p>' +
          '<p><b>성장:</b> 학급 나무 30그루 중 28그루 새잎 확인, 평균 키 +3.8cm.</p>' +
          '<p><b>마음 날씨:</b> ‘맑음’ 비율이 첫 회 31%에서 8회차 58%로 늘었습니다.</p>' +
          '<p><b>눈에 띄는 활동:</b> 6회차 가지 다듬기에서 모둠별 역할 분담이 잘 이루어짐.</p>' +
          '<p><b>보완 필요:</b> 관찰 일지 미제출 3명 — 다음 회차 시작 전 5분 작성 시간 권장.</p>' +
          '<span class="tag-ai">🤖 AI 초안 · 선생님 검토 후 PDF로 내려받기</span>';
        gen.disabled = false;
        gen.textContent = '🔄 다시 만들기';
      }, reduceMotion ? 0 : 1400);
    });
  }

  /* ---------- 목차 바: 지금 읽는 섹션 표시 ---------- */
  function initSectionNav() {
    var nav = $('.vnav');
    if (!nav || !('IntersectionObserver' in window)) return;
    var links = $$('a[href^="#"]', nav);
    var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    var setActive = function (id) {
      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('is-active', on);
        if (on) a.scrollIntoView({ block: 'nearest', inline: 'center' });
      });
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(function (t) { if (t) io.observe(t); });
  }

  /* ---------- D-day (data-dday="YYYY-MM-DD") ---------- */
  function renderDday() {
    $$('[data-dday]').forEach(function (el) {
      var p = el.getAttribute('data-dday').split('-').map(Number);
      var target = new Date(p[0], p[1] - 1, p[2]);
      var now = new Date(); now.setHours(0, 0, 0, 0);
      var d = Math.round((target - now) / 86400000);
      el.textContent = d > 0 ? 'D-' + d : d === 0 ? 'D-DAY' : 'D+' + (-d);
    });
  }

  /* ---------- 시작 ---------- */
  renderChrome();
  bindSiteValues();
  renderDday();
  initSectionNav();
  /* ---------- 페이지: 협업 사례 (해외 사례) ---------- */
  function renderCases() {
    var el = $('#overseas-list');
    if (!el || !D.OVERSEAS) return;
    el.innerHTML = D.OVERSEAS.map(function (c, i) {
      return '<article class="ov reveal" data-delay="' + (i % 3) + '">' +
        '<div class="ov__top"><span class="ov__country">' + esc(c.country) + '</span>' + (c.gov ? '<span class="badge">정부 연계</span>' : '') + '</div>' +
        '<h3>' + esc(c.name) + '</h3><p class="ov__model">' + esc(c.model) + '</p>' +
        '<ul class="ov__stats">' + c.stats.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
        '<div class="ov__lesson"><span>누리팜 적용</span><p>' + esc(c.lesson) + '</p></div>' +
        '<div class="ov__links"><a class="evidence__link" href="' + c.url + '" target="_blank" rel="noopener">공식 사이트 ↗</a>' +
        (c.extra ? '<a class="evidence__link" href="' + c.extra.url + '" target="_blank" rel="noopener">' + esc(c.extra.label) + ' ↗</a>' : '') + '</div></article>';
    }).join('');
  }

  var PAGES = { cases: renderCases, app: renderApp, edutech: renderEdutech, home: renderHome, programs: renderPrograms, program: renderProgram, research: renderResearch, contact: renderContact };
  if (PAGES[page]) PAGES[page]();
  initTabs(document);
  initCards(document);
  initReveal(document);
  window.GF_UI = { programCard: programCard, openLightbox: openLightbox };
})();
