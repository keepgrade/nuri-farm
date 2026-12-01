/* 누리 교실 배치도 — 책상 배치, 구역 설명, 레이어 토글 */
(function () {
  'use strict';
  var svg = document.getElementById('fp');
  if (!svg) return;
  var NS = 'http://www.w3.org/2000/svg';
  var mk = function (tag, attrs) { var el = document.createElementNS(NS, tag); for (var k in attrs) el.setAttribute(k, attrs[k]); return el; };

  // 책상 12개 (4줄 × 3열), 학생은 오른쪽 칠판을 바라봄 — 1단위 = 1cm
  var desks = svg.querySelector('.desks');
  var n = 0;
  for (var col = 0; col < 4; col++) {
    for (var row = 0; row < 3; row++) {
      n++;
      var x = 2000 + col * 170, y = 140 + row * 280;
      var g = mk('g', { 'class': 'desk' });
      g.appendChild(mk('rect', { x: x, y: y, width: 70, height: 180, rx: 8 }));
      var seats = n % 2 ? 3 : 2;
      for (var s = 0; s < seats; s++) g.appendChild(mk('circle', { cx: x - 22, cy: y + 30 + s * (120 / Math.max(1, seats - 1)) * (seats === 3 ? 1 : 1), r: 16, 'class': 'seat' }));
      desks.appendChild(g);
    }
  }

  var INFO = {
    wc: ['🚹🚺 남녀 화장실', '미닫이문으로 들어와 왼쪽 끝. 남녀를 나누고 유아용 발판과 종이타월을 둡니다.'],
    sink: ['🚰 손 씻는 곳', '실습 전후 손 씻기 공간. 농촌교육농장 품질인증의 위생 필수 요건이라 입구 동선 가까이에 둡니다. 구급함도 이곳에.'],
    storage: ['📦 자재 창고', '배양토·화분·교보재 키트·IoT 센서 보관. 날카로운 공구는 잠금 보관합니다.'],
    tools: ['🧰 선반·도구 벽', '창고 옆 벽면 전체를 선반으로. 수업별 바구니로 정리해 꺼내 쓰기 쉽게 합니다.'],
    lab: ['🌱 흙 실습 공간', '가운데 넓은 공간. 모둠 작업대 4개(6–8명씩)에서 흙 만들기·화분 DIY를 하고, 아래쪽은 흙·퇴비 배합 구역입니다. 바닥은 방수·청소가 쉬운 마감.'],
    mat: ['🪴 모종삽·화분 선반', '교실과 실습 공간 사이. 모종삽·장갑·앞치마·모종을 두고 실습 시작 전에 나눠 줍니다.'],
    'class': ['🏫 교실 (30명)', '오른쪽 끝 칠판·TV를 바라보는 2–3인용 책상 12개. 이론 수업, 관찰 일지·앱 기록, 발표, 비 오는 날 대체 수업 공간입니다.']
  };
  var info = document.getElementById('fp-info');
  var show = function (key) {
    var d = INFO[key];
    if (!d) return;
    info.innerHTML = '<b>' + d[0] + '</b><p>' + d[1] + '</p>';
    svg.querySelectorAll('.zone').forEach(function (z) { z.classList.toggle('is-on', z.getAttribute('data-zone') === key); });
  };
  svg.querySelectorAll('.zone').forEach(function (z) {
    var key = z.getAttribute('data-zone');
    z.setAttribute('role', 'button');
    z.setAttribute('aria-label', INFO[key] ? INFO[key][0] : key);
    z.addEventListener('mouseenter', function () { show(key); });
    z.addEventListener('focus', function () { show(key); });
    z.addEventListener('click', function () { show(key); });
  });

  document.querySelectorAll('.fp-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on));
      var layer = svg.querySelector('.layer[data-layer="' + b.getAttribute('data-layer') + '"]');
      if (layer) layer.style.display = on ? '' : 'none';
    });
  });
})();
