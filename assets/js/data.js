/* 누리팜에듀텍 콘텐츠 데이터 — 데모용. temp:true 항목은 실제 내용으로 교체 예정 */
var GF_DATA = (function () {
  var img = function (name) { return 'assets/img/' + name + '.jpg'; };
  var gallery = function (id) { return [1, 2, 3, 4, 5].map(function (n) { return img(id + '-' + n); }); };

  var SITE = {
    name: '누리팜에듀텍',
    phone: '010-9780-7601',
    tel: 'tel:01097807601',
    kakao: 'https://pf.kakao.com/_NURIFARM/chat',
    address: '경기도 안성시 샛터길 87',
    hours: '평일 09:00–18:00 · 주말 체험 운영',
    email: 'hello@gaonfarm.example',
    ceo: '신재준',
  };

  var CATEGORIES = {
    all: '전체', infant: '유아', elementary: '초등', middle: '중등', high: '고등', family: '가족·개인', school: '학교 정규과정',
  };
  var CATEGORY_ICONS = {
    all: '🌳', infant: '🧸', elementary: '🎒', middle: '📗', high: '🎓', family: '👨‍👩‍👧', school: '🏫',
  };
  var FORMATS = { day: '하루 체험', short4: '4회 단기', semester12: '12회 학기 정규' };

  var RESEARCH = [
    {
      id: 'ms-12', tab: 'garden', level: '국내 실험연구',
      title: '원예활동이 중학생의 스트레스와 학업 동기에 미치는 영향',
      subject: '경상북도 남자 중학생 · 12회기 · 실험군/대조군',
      summary: '12회기 원예활동 후 가정·학업·교사·주변 환경으로부터 받는 스트레스가 대조군보다 유의하게 낮아졌고, 학업 동기는 높아졌습니다.',
      url: 'https://koreascience.kr/article/JAKO201303840305014.pdf',
    },
    {
      id: 'cortisol-pilot', tab: 'garden', level: '예비연구',
      title: '원예 관련 활동과 초등학생의 스트레스 호르몬 변화',
      subject: '정서·행동 문제가 있는 초등학생 20명 · 무작위 배정',
      summary: '세 가지 원예 관련 활동 모두 활동 전보다 스트레스 호르몬(코르티솔)을 낮추었고, 스트레스 점수도 줄었습니다. 표본이 작은 예비연구입니다.',
      url: 'https://eepro.naaee.org/research/eeresearch/pilot-study-horticulture-related-activities-significantly-reduce-stress-and',
    },
    {
      id: 'kids-activities-2024', tab: 'garden', level: '준실험연구',
      title: '어떤 원예활동이 아이들의 스트레스 회복에 더 효과적일까?',
      subject: '9–12세 초등학생 48명 · 심전도·뇌파 측정 · Frontiers in Psychology (2024)',
      summary: '살아 있는 식물이나 자연 재료를 직접 만지는, 아이들이 매력을 느끼는 활동일수록 스트레스 회복 효과가 컸습니다.',
      url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11050040/',
    },
    {
      id: 'forest-meta', tab: 'forest', level: '메타분석',
      title: '숲 체험과 스트레스 호르몬 — 메타분석',
      subject: '여러 연구를 종합 (2019, 2022) · 주로 성인 대상',
      summary: '숲에서 시간을 보낸 그룹은 도시 그룹보다 침 속 코르티솔이 낮았고, 20분 이상 머무른 프로그램에서 효과가 더 컸습니다.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36612777/',
      extraUrl: 'https://pubmed.ncbi.nlm.nih.gov/31001682/',
    },
    {
      id: 'm-vaccae', tab: 'soil', level: '동물실험',
      title: '흙 속 미생물(M. vaccae)과 스트레스 회복력',
      subject: '쥐 실험 · 미국 콜로라도대 연구팀 (2016~)',
      summary: '흙에 사는 박테리아가 쥐의 스트레스 대처 행동을 개선했다는 흥미로운 결과입니다. 아직 사람을 대상으로 확인된 연구는 없습니다.',
      url: 'https://www.colorado.edu/today/2016/05/16/immunization-bacteria-promotes-stress-resilience-coping-behaviors-mice-cu-boulder-study',
    },
  ];

  RESEARCH.push(
    {
      id: 'school-garden-academic', tab: 'learning', level: '체계적 문헌고찰',
      title: '학교 텃밭 활동과 학업 성취',
      subject: '1990–2010년 연구 48편 종합 · Review of Educational Research (2013)',
      summary: '학교 텃밭 활동은 학업 성취에 대체로 긍정적인 영향을 보였고, 그중 과학 과목에서 효과가 가장 컸으며 수학·언어가 뒤를 이었습니다. 연구 설계의 엄밀성은 더 보완이 필요하다고 지적했습니다.',
      url: 'https://journals.sagepub.com/doi/10.3102/0034654313475824',
    },
    {
      id: 'active-learning', tab: 'learning', level: '메타분석',
      title: '듣기만 하는 수업 vs 직접 참여하는 수업',
      subject: '연구 225편 종합 · 대학 과학·공학·수학 수업 · PNAS (2014)',
      summary: '학생이 직접 참여하는 능동 학습에서 시험 성적이 약 0.5 표준편차 높았고, 낙제율은 강의식 33.8%에서 능동 학습 21.8%로 낮았습니다. 대학 수업 대상 연구이지만, “몸으로 참여할 때 더 잘 배운다”는 원리를 보여 줍니다.',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4060654/',
    },
    {
      id: 'garden-veg', tab: 'learning', level: '메타분석',
      title: '직접 기른 채소는 더 잘 먹는다',
      subject: '학령기 아동 대상 연구 종합 · HortTechnology (2012)',
      summary: '텃밭에서 직접 기르는 활동은 아이들의 채소 섭취를 늘렸지만, 교실에서 영양 지식만 가르친 프로그램의 효과는 미미했습니다. 아는 것보다 해 본 경험이 행동을 바꾼다는 결과입니다.',
      url: 'https://doi.org/10.21273/HORTTECH.22.4.430',
    },
    {
      id: 'green-attention', tab: 'forest', level: '대규모 관찰연구',
      title: '초록 공간과 아이들의 주의집중',
      subject: '미국 아동 약 12,000명 추적 데이터(ABCD) · 미국 워싱턴대 (2026)',
      summary: '사는 곳 가까이에 녹지가 많을수록 아이들이 객관적인 주의력 검사에서 더 좋은 결과를 보였습니다. 녹지에 있으면서 SNS를 하면 회복 효과가 약해진다는 점도 함께 보고했습니다.',
      url: 'https://source.washu.edu/?p=734665',
    },
    {
      id: 'rda-carefarm', tab: 'carefarm', level: '국내 실증 (전후 비교)',
      title: '농촌진흥청 치유농업 프로그램 실증',
      subject: '위기 청소년·스트레스 고위험 대학생 · 각 12회 식물·텃밭 활동 · 농촌진흥청',
      summary: '위기 청소년 대상 12회 식물 활동 후 우울 점수가 39.2% 줄고 학교 적응력이 높아졌습니다. 스트레스 고위험 대학생 대상 12회 텃밭 프로그램 후에는 스트레스 점수가 48.9% 낮아졌습니다. 대조군 없는 전후 비교라 일반화에는 주의가 필요합니다.',
      url: 'https://m.korea.kr/briefing/pressReleaseView.do?newsId=156532935',
      extraUrl: 'https://m.korea.kr/briefing/pressReleaseView.do?newsId=156564607',
    }
  );

  /* 흙·나무 연구 확장 (2026-12 확인) */
  RESEARCH.push.apply(RESEARCH, [
    {
      "id": "soil-daycare-2020",
      "tab": "soil",
      "level": "준실험연구",
      "title": "어린이집 마당에 숲 흙을 깔았더니 — 피부 미생물과 면역 지표의 변화",
      "subject": "핀란드 어린이집 10곳 · 3–5세 75명 · 28일 · Science Advances (2020)",
      "summary": "마당에 숲 바닥 흙과 잔디를 깔고 28일간 놀게 하자 아이들의 피부 미생물 다양성이 늘고, 면역 조절과 관련된 혈액 지표(IL-10, 조절 T세포 등)가 높아졌습니다. 연구진은 예비적인 결과라고 밝혔습니다.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7556828/"
    },
    {
      "id": "soil-daycare-2021",
      "tab": "soil",
      "level": "준실험연구",
      "title": "2년간의 “생물다양성 마당”과 도시 아이들의 미생물",
      "subject": "핀란드 도시 어린이집 · 2년 추적 · Environment International (2021)",
      "summary": "흙과 식물이 풍부한 마당에서 2년을 보낸 아이들은 일반 어린이집 아이들보다 피부의 유익한 미생물이 많고, 잠재적 병원성 세균의 비율은 낮았습니다.",
      "url": "https://doi.org/10.1016/j.envint.2021.106811"
    },
    {
      "id": "biodiversity-2012",
      "tab": "soil",
      "level": "관찰연구",
      "title": "자연과 멀어질수록 면역 균형도 약해진다 — 생물다양성 가설",
      "subject": "핀란드 청소년 무작위 표본 · PNAS (2012)",
      "summary": "알레르기 체질이 있는 청소년은 집 주변 자연의 생물다양성과 피부 미생물 다양성이 모두 낮았습니다. 흙·식물과의 접촉 감소가 면역 조절에 불리할 수 있다는 ‘생물다양성 가설’의 핵심 근거입니다.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3361383/"
    },
    {
      "id": "amish-2016",
      "tab": "soil",
      "level": "관찰연구",
      "title": "흙과 가축 곁에서 자란 아이들 — 아미시와 후터라이트 비교",
      "subject": "미국 농촌 아동 60명 · 동물실험 병행 · New England Journal of Medicine (2016)",
      "summary": "유전 배경이 비슷해도 전통 농사를 짓는 아미시 아이들의 천식 유병률은 후터라이트 아이들의 약 4분의 1이었습니다. 아미시 집 먼지에는 미생물 성분이 6.8배 많았고, 이 먼지는 쥐 실험에서 알레르기성 기도 반응을 억제했습니다.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5137793/"
    },
    {
      "id": "farm-microbe-2011",
      "tab": "soil",
      "level": "관찰연구",
      "title": "다양한 농장 미생물에 노출된 아이일수록 천식 위험이 낮았다",
      "subject": "유럽 농촌 아동 대규모 연구 2건(PARSIFAL·GABRIELA) · NEJM (2011)",
      "summary": "농장에서 자란 아이들은 더 다양한 환경 미생물에 노출되어 있었고, 노출된 미생물이 다양할수록 천식 위험이 낮았습니다.",
      "url": "https://doi.org/10.1056/NEJMoa1007302"
    },
    {
      "id": "farm-early-2001",
      "tab": "soil",
      "level": "관찰연구",
      "title": "어릴수록, 오래 자연과 닿을수록 — 농장 노출 시기와 알레르기",
      "subject": "오스트리아·독일·스위스 6–13세 2,618명 · The Lancet (2001)",
      "summary": "1세 이전부터 축사·농장 환경에 노출된 아이들은 늦게 노출된 아이들보다 천식(1% 대 11%)과 알레르기가 적었고, 5세까지 노출이 이어진 경우 가장 낮았습니다. 일찍, 꾸준히 자연과 닿는 경험이 중요하다는 근거입니다.",
      "url": "https://doi.org/10.1016/S0140-6736(01)06252-3"
    },
    {
      "id": "play-grow-2020",
      "tab": "soil",
      "level": "무작위대조연구",
      "title": "10주 자연 놀이 — 자연 연결감은 높아지고, 짜증은 줄었다",
      "subject": "홍콩 2–5세 54가족 · 주 1회 10주 · Scientific Reports (2020)",
      "summary": "공원에서 흙·식물과 노는 10주 프로그램 뒤 아이들의 자연 연결감이 유의하게 높아지고, 부모가 보고한 스트레스(화내는 빈도)가 줄었습니다. 장내 미생물 변화도 관찰됐지만 기전은 더 확인이 필요합니다.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7738543/"
    },
    {
      "id": "kr-soil-play-2009",
      "tab": "soil",
      "level": "국내 실험연구",
      "title": "흙놀이가 유아의 자연친화적 태도와 감성에 미치는 영향",
      "subject": "만 5세 유아 50명 · 실험·통제집단 · 아동학회지 (2009) · 소규모 연구",
      "summary": "흙놀이 프로그램에 참여한 유아는 통제집단보다 자연친화적 태도와 정서지능이 더 많이 향상됐습니다.",
      "url": "https://koreascience.kr/article/JAKO200927964151502.page"
    },
    {
      "id": "dk-green-2019",
      "tab": "forest",
      "level": "대규모 관찰연구",
      "title": "어린 시절 초록이 많을수록 이후 정신건강 위험이 낮았다",
      "subject": "덴마크 약 100만 명 · 출생–10세 거주지 녹지 · PNAS (2019)",
      "summary": "어린 시절 녹지가 가장 적은 곳에서 자란 사람은 가장 많은 곳에서 자란 사람보다 이후 정신질환 위험이 최대 55% 높았습니다. 소득·도시화 등을 보정해도 유지됐으나, 관련성 연구로 인과를 뜻하지는 않습니다.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6421415/"
    },
    {
      "id": "woodland-2021",
      "tab": "forest",
      "level": "대규모 관찰연구",
      "title": "잔디밭이 아니라 “숲”이었다 — 런던 청소년 3,568명 추적",
      "subject": "런던 31개 학교 9–15세 · 종단 코호트 · Nature Sustainability (2021)",
      "summary": "일상에서 숲(나무)에 더 많이 노출된 청소년은 인지 발달 점수가 높고, 2년 뒤 정서·행동 문제 위험이 16% 낮았습니다. 잔디밭 같은 초지에서는 이런 관련성이 나타나지 않았습니다.",
      "url": "https://www.imperial.ac.uk/news/226853/living-near-woodlands-good-children-young/"
    },
    {
      "id": "adhd-green-2004",
      "tab": "forest",
      "level": "관찰연구",
      "title": "같은 활동도 초록 야외에서 하면 — ADHD 아동 전국 조사",
      "subject": "미국 ADHD 아동 부모 보고 · American Journal of Public Health (2004)",
      "summary": "같은 활동이라도 나무와 풀이 있는 야외에서 했을 때 실내나 인공 야외보다 ADHD 증상이 더 줄었다고 부모들이 평가했습니다. 나이·성별·소득·지역과 관계없이 같은 경향이었습니다.",
      "url": "https://doi.org/10.2105/AJPH.94.9.1580"
    },
    {
      "id": "park-walk-2009",
      "tab": "forest",
      "level": "통제실험",
      "title": "20분 공원 산책 뒤 집중력이 더 좋았다",
      "subject": "ADHD 7–12세 17명 · 공원·도심·주택가 산책 비교 · Journal of Attention Disorders (2009)",
      "summary": "같은 아이가 세 곳을 무작위 순서로 걸었을 때, 공원 산책 뒤 집중력 검사 점수가 다른 두 곳보다 유의하게 높았습니다. 소규모 단기 실험입니다.",
      "url": "https://doi.org/10.1177/1087054708323000"
    },
    {
      "id": "school-green-2015",
      "tab": "forest",
      "level": "대규모 관찰연구",
      "title": "학교 안 녹지가 많을수록 작업기억이 더 자랐다",
      "subject": "바르셀로나 36개 초등학교 7–10세 2,593명 · 12개월 · PNAS (2015)",
      "summary": "학교 안팎에 녹지가 많을수록 1년 동안 작업기억이 더 많이 향상되고 부주의는 더 많이 줄었습니다. 학교 가까운 자연 공간의 가치를 보여 줍니다.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4491800/"
    },
    {
      "id": "nature-ece-2022",
      "tab": "forest",
      "level": "체계적 문헌고찰",
      "title": "숲유치원 등 자연 기반 유아교육과 발달",
      "subject": "자연 기반 유아교육 연구 종합 · IJERPH (2022)",
      "summary": "자기조절, 사회성, 사회정서 발달, 자연 친밀감과 긍정적 관련이 보고됐습니다. 다만 근거의 확실성은 낮게 평가됐고 주의력 결과는 일관되지 않았습니다.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9142068/"
    },
    {
      "id": "nature-play-2020",
      "tab": "forest",
      "level": "체계적 문헌고찰",
      "title": "자유로운 자연 놀이와 2–12세 아동의 발달",
      "subject": "연구 16편 종합 · PLoS ONE (2020)",
      "summary": "자연 놀이는 신체활동과 상상놀이 같은 인지적 놀이 행동에 일관되게 긍정적이었습니다. 연구마다 정의와 질이 달라 더 엄밀한 연구가 필요하다고 지적했습니다.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7018039/"
    },
    {
      "id": "kr-teen-forest-2015",
      "tab": "forest",
      "level": "국내 실험연구",
      "title": "산림 체험 프로그램과 청소년의 우울·불안",
      "subject": "서울 14–19세 47명 · 사전·사후 비교 · 한국산림과학회지 (2015) · 소규모 연구",
      "summary": "프로그램 후 우울감과 불안감이 유의하게 낮아지고 자신감 점수가 높아졌습니다. 대조군이 없는 사전·사후 비교입니다.",
      "url": "https://koreascience.kr/article/JAKO201516351715431.page?lang=ko"
    },
    {
      "id": "kr-probation-forest-2021",
      "tab": "forest",
      "level": "준실험연구",
      "title": "1박 2일 숲 프로그램과 위기 청소년의 심리·자율신경",
      "subject": "국내 15–20세 보호관찰 청소년 50명 · 숲 33 / 강의실 17 · IJERPH (2021)",
      "summary": "숲 프로그램 참가군은 강의실 프로그램 대조군보다 심리적 안녕감이 개선됐고, 심박변이도에서 부교감신경 활성이 높아지는 등 자율신경 균형이 좋아졌습니다.",
      "url": "https://www.mdpi.com/1660-4601/18/10/5467"
    },
    {
      "id": "kr-hs-forest-2019",
      "tab": "forest",
      "level": "국내 실험연구",
      "title": "도시숲·학교숲 체험과 고등학생의 학업 스트레스",
      "subject": "경기 화성 고등학생 26명 · 주 1회 2시간 × 5회 · 한국환경생태학회지 (2019) · 소규모 연구",
      "summary": "도시숲 체험 집단은 심리적 안녕감이 유의하게 높아지고 학업 스트레스가 유의하게 낮아졌습니다. 학교숲 집단도 같은 방향이었지만 유의하지는 않았습니다.",
      "url": "https://db.koreascholar.com/Article/Detail/373146"
    },
    {
      "id": "kr-kinder-forest-2019",
      "tab": "forest",
      "level": "국내 실험연구",
      "title": "숲 놀이 후 유치원생의 코티솔이 낮아지고 긍정 어휘가 늘었다",
      "subject": "만 4–5세 36명 · 실험 19 / 통제 17 · 인간식물환경학회지 (2019) · 소규모 연구",
      "summary": "숲 놀이에 참여한 아이들은 긍정 정서 어휘가 늘고 부정 어휘가 줄었으며, 침 속 스트레스 호르몬(코티솔)도 유의하게 낮아졌습니다. 통제집단은 변화가 유의하지 않았습니다.",
      "url": "https://koreascience.kr/article/JAKO201923636428408.page?lang=ko"
    },
    {
      "id": "kr-school-forest-2019",
      "tab": "forest",
      "level": "국내 실증 (전후 비교)",
      "title": "학교숲을 만든 뒤 초등학생에게 생긴 변화",
      "subject": "서울 초등학교 6학년 · 학교숲 조성 전후 · 국립산림과학원 · 한국산림과학회지 (2019)",
      "summary": "학교 안에 숲을 조성한 뒤 아이들의 환경 감수성과 숲에 대한 태도가 좋아지고, 신체적 공격성과 불안은 줄었습니다.",
      "url": "https://koreascience.kr/article/JAKO201910163509144.page?lang=ko"
    },
    {
      "id": "nature-learning-2019",
      "tab": "learning",
      "level": "통합적 문헌고찰",
      "title": "자연 속 수업은 학습을 돕는가 — 인과 근거 종합",
      "subject": "관련 연구 종합 · Frontiers in Psychology (2019)",
      "summary": "자연 기반 수업이 전통 수업보다 학업 성과가 좋다는 근거가 실험연구를 포함해 쌓이고 있으며, 끈기·문제해결·자연에 대한 정서적 연결에도 긍정적이라고 정리했습니다.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6401598/"
    }
  ]);

  /* 원예·농업 트렌드 */
  var TRENDS = [
    {
      icon: '🏡', title: '치유농업의 제도화', figure: '2021 · 치유농업법 시행',
      summary: '「치유농업 연구개발 및 육성에 관한 법률」이 시행되며 치유농업사 국가자격이 생겼고, 2025년에는 우수 치유농업시설 인증제가 처음 도입됐습니다. 농업이 ‘먹거리 생산’을 넘어 마음 건강 서비스로 확장되고 있습니다.',
      url: 'https://www.rda.go.kr/webzine/2021/04/sub1-4.html',
    },
    {
      icon: '🪴', title: '반려식물의 시대', figure: '100억 → 1조 원',
      summary: '가정용 식물재배기 시장은 2019년 약 100억 원에서 2025년 약 1조 원 규모로 커질 전망입니다. 경기도는 2025–2029 반려식물 활성화 기본계획을 세우고 반려식물 교육을 운영하고 있습니다.',
      url: 'https://nongup.gg.go.kr/wp-content/uploads/sites/2/2025/01/2025년-경기도-반려식물-활성화-및-산업-지원시행계획.pdf',
    },
    {
      icon: '🤖', title: '스마트농업 인재 양성', figure: '2025–2029 · 국가 기본계획',
      summary: '정부는 제1차 스마트농업 육성 기본계획을 세우고 스마트농업관리사 자격 도입과 전문 교육기관 지정을 추진하고 있습니다. 데이터와 센서로 농사짓는 역량이 미래 진로가 되고 있습니다.',
      url: 'https://www.mafra.go.kr/bbs/home/792/572703/artclView.do',
    },
    {
      icon: '🌍', title: '웰빙을 위한 원예', figure: '실내식물 시장 연 4.4% 성장',
      summary: '세계 실내식물 시장은 2021년 61억 달러에서 2029년 86억 달러로 성장할 전망입니다. 해외 원예 단체들도 식물을 집과 학교, 일터의 웰빙 요소로 주목하고 있습니다.',
      url: 'https://phsonline.org/for-gardeners/gardeners-blog/2025-gardening-trends',
    },
  ];

  /* 몸으로 배우는 바이오팜 학습 콘셉트 */
  var LEARNING = {
    steps: [
      { icon: '👀', title: '관찰하기', desc: '흙 속 생물, 뿌리, 잎의 변화를 돋보기와 눈으로 직접 봅니다.' },
      { icon: '🙌', title: '만지고 기르기', desc: '흙을 배합하고, 씨앗과 묘목을 심고, 물과 햇빛을 조절합니다.' },
      { icon: '📊', title: '기록하고 분석하기', desc: '관찰 일지와 센서 데이터로 변화를 기록하고 이유를 찾습니다.' },
      { icon: '🗣️', title: '나누고 돌아보기', desc: '발표와 마음 기록으로 배운 것과 달라진 나를 정리합니다.' },
    ],
    areas: [
      { icon: '🟫', title: '토양 과학', desc: '흙의 구성, 배수와 통기, 좋은 흙의 조건', programs: ['my-pot', 'little-soil'] },
      { icon: '🦠', title: '흙 속 미생물·바이오', desc: '분해자와 미생물, 퇴비가 만들어지는 생명 순환', programs: ['soil-friends'] },
      { icon: '🌱', title: '식물 생장', desc: '광합성, 뿌리와 잎의 역할, 생장 조건 실험', programs: ['adopt-tree', 'ai-garden'] },
      { icon: '♻️', title: '생태와 지속가능성', desc: '숲 생태계, 탄소와 나무, 지속가능한 농업', programs: ['forest-pause', 'family-farmer'] },
    ],
  };

  var s = function (no, title, goal, activities, materials) {
    return { no: no, title: title, goal: goal, activities: activities, materials: materials || [] };
  };

  var PROGRAMS = [
    {
      id: 'little-soil', title: '꼬마 흙 놀이터', emoji: '🌱',
      ages: ['infant'], school: false, format: 'day',
      capacity: '10명 내외 (보호자 동반)', duration: '90분', price: '문의',
      summary: '말랑말랑 흙을 만지고, 씨앗을 심고, 나뭇잎으로 도장을 찍으며 오감으로 자연을 만나요.',
      intro: '도시의 유아들은 흙을 만질 기회가 거의 없습니다. 꼬마 흙 놀이터는 안전하게 소독된 부드러운 흙과 자연물로 아이들이 마음껏 만지고, 꾹꾹 누르고, 심어 보는 감각 놀이 프로그램입니다. 정해진 정답 없이 아이의 속도에 맞춰 진행합니다.',
      images: gallery('little-soil'),
      sessions: [
        s(1, '흙이랑 친해지는 날', '흙의 촉감과 냄새를 편안하게 경험해요', ['맨손 흙 촉감 놀이', '강낭콩 씨앗 심기', '나뭇잎·솔방울 자연물 도장', '내 화분 이름표 만들기'], ['앞치마', '여벌 옷']),
      ],
      safety: ['유아용으로 소독·체질한 배양토만 사용합니다', '활동 후 손 씻기 시간을 충분히 둡니다', '보호자 1인 동반을 원칙으로 합니다', '날카로운 도구는 사용하지 않습니다'],
      researchIds: ['kids-activities-2024', 'm-vaccae'],
      reviews: [{ who: '6세 아이 보호자', text: '집에서는 흙 묻는 걸 싫어하던 아이가 제일 먼저 손을 넣더라고요. 돌아오는 차에서 자기 콩 이야기만 했어요.', temp: true }],
    },
    {
      id: 'my-pot', title: '나만의 화분 DIY', emoji: '🪴',
      ages: ['elementary'], school: true, format: 'day',
      capacity: '최대 30명 (학급 단위)', duration: '2시간', price: '문의',
      summary: '흙을 직접 배합해 배양토를 만들고, 허브·다육 화분을 꾸며 집으로 가져가요.',
      intro: '흙은 그냥 흙이 아니에요. 마사토, 펄라이트, 퇴비를 섞어 식물이 좋아하는 흙을 직접 만들어 보고, 내가 고른 식물을 심어 화분을 꾸밉니다. 관찰 일지를 함께 가져가 집에서도 식물을 돌볼 수 있도록 합니다.',
      images: gallery('my-pot'),
      sessions: [
        s(1, '흙 레시피로 나만의 화분 만들기', '흙의 재료를 알고, 식물을 돌보는 책임감을 느껴요', ['흙 재료 관찰하고 배합하기', '허브·다육 중 하나 골라 심기', '화분 꾸미기', '2주 관찰 일지 작성법 배우기'], ['개인 화분(제공)', '관찰 일지(제공)']),
      ],
      safety: ['장갑과 앞치마를 제공합니다', '알레르기가 있는 식물은 사전 안내 후 제외합니다', '교사 1인당 학생 15명 이하로 운영합니다'],
      researchIds: ['kids-activities-2024', 'cortisol-pilot'],
      reviews: [{ who: '초등 4학년 담임교사', text: '평소 산만하던 아이들이 흙 배합할 때는 정말 조용히 집중하더라고요. 교실 창가가 화분으로 가득해졌어요.', temp: true }],
    },
    {
      id: 'soil-friends', title: '흙 속 작은 친구들', emoji: '🐛',
      ages: ['elementary'], school: true, format: 'short4',
      capacity: '20–30명', duration: '회당 2시간 · 4회', price: '문의',
      summary: '지렁이 상자와 퇴비 만들기로 흙이 살아 있다는 걸 눈으로 확인하는 4주 탐구 과정.',
      intro: '음식물 찌꺼기가 어떻게 흙이 될까요? 지렁이 상자를 만들고 4주 동안 변화를 관찰하며, 흙 속 생물과 순환을 배우는 탐구형 프로그램입니다. 마지막 주에는 직접 만든 퇴비로 모종을 심습니다.',
      images: gallery('soil-friends'),
      sessions: [
        s(1, '흙 탐정 출동', '흙 속 생물을 찾아보고 호기심을 키워요', ['돋보기로 흙 관찰', '흙 속 생물 도감 만들기'], ['돋보기(제공)']),
        s(2, '지렁이 호텔 짓기', '분해자의 역할을 알아요', ['지렁이 상자 만들기', '먹이 주기 규칙 정하기'], ['지렁이 상자 재료(제공)']),
        s(3, '퇴비가 되는 시간', '변화를 기록하고 기다림을 배워요', ['2주 변화 관찰·기록', '퇴비 냄새·온도 비교'], []),
        s(4, '우리가 만든 흙에 심기', '순환의 의미를 몸으로 느껴요', ['직접 만든 퇴비로 모종 심기', '탐구 발표회'], ['모종(제공)']),
      ],
      safety: ['살아 있는 생물을 존중하는 규칙을 먼저 함께 정합니다', '활동 후 손 씻기를 지도합니다', '지렁이 상자는 수업 후 농장에서 관리합니다'],
      researchIds: ['kids-activities-2024', 'm-vaccae'],
      reviews: [{ who: '초등 5학년 학생', text: '지렁이가 무서웠는데 이제는 우리 반 지렁이 이름까지 다 알아요!', temp: true }],
    },
    {
      id: 'adopt-tree', title: '나무 한 그루 입양하기', emoji: '🌲',
      ages: ['middle', 'high'], school: true, format: 'semester12',
      capacity: '학급 단위 (20–35명)', duration: '회당 2시간 · 12회 (한 학기)', price: '문의',
      summary: '한 학기 동안 나만의 묘목을 심고 돌보며, 기록하고, 발표하는 학교 정규 과정.',
      intro: '학생 한 명이 묘목 한 그루를 입양해 한 학기 동안 책임지고 돌봅니다. 심기, 가지치기, 관찰 기록, 숲 걷기, 마음 기록을 이어 가며 스스로를 돌보는 경험으로 확장합니다. 12회기 구성은 원예활동이 중학생의 스트레스를 낮춘 국내 연구의 회기 수를 참고해 설계했습니다.',
      images: gallery('adopt-tree'),
      sessions: [
        s(1, '오리엔테이션 · 나무와 첫 만남', '프로그램 목표를 알고 나무를 고른다', ['수종 소개', '입양 신청서 쓰기'], []),
        s(2, '묘목 심기', '나무를 심는 방법을 익힌다', ['구덩이 파기·흙 고르기', '묘목 심고 물 주기'], ['작업용 장갑(제공)']),
        s(3, '이름표와 첫 기록', '관찰 기록 습관을 만든다', ['나무 이름 짓기', '나무 일지 첫 장 쓰기'], ['나무 일지(제공)']),
        s(4, '흙을 살리는 법', '토양과 뿌리의 관계를 이해한다', ['멀칭·퇴비 주기', '흙 상태 비교'], []),
        s(5, '숲 걷기 I', '자연 속에서 쉬는 법을 연습한다', ['20분 이상 천천히 숲 걷기', '오감 관찰'], ['편한 신발']),
        s(6, '나무 돌보기 · 가지 다듬기', '돌봄의 기술을 익힌다', ['가지치기 시범·실습', '병해충 관찰'], []),
        s(7, '나무로 만드는 작은 물건', '자연 재료로 손작업을 한다', ['나뭇가지 공예', '나무 컵받침 만들기'], []),
        s(8, '마음 기록', '나무와 나를 비교하며 마음을 돌아본다', ['나무에게 쓰는 편지', '마음 날씨 기록'], []),
        s(9, '숲 걷기 II', '혼자만의 쉼 시간을 갖는다', ['침묵 숲 걷기', '자연물 만다라'], []),
        s(10, '함께 가꾸는 숲', '협동의 경험을 쌓는다', ['모둠별 주변 정원 가꾸기'], []),
        s(11, '발표 준비', '한 학기의 변화를 정리한다', ['사진·일지로 발표 자료 만들기'], []),
        s(12, '나무 이야기 발표회', '성취를 나누고 마무리한다', ['나무 이야기 발표', '수료증·나무 사진 카드 전달'], []),
      ],
      safety: ['삽·전정가위 등 도구는 시범 후 짝 활동으로만 사용합니다', '야외 활동 전 날씨·진드기 안전 교육을 합니다', '여름철에는 그늘 휴식과 물 마시기 시간을 지정합니다', '응급 처치 키트와 비상 연락망을 갖춥니다'],
      researchIds: ['ms-12', 'school-garden-academic', 'forest-meta', 'kids-activities-2024'],
      reviews: [{ who: '가온고등학교 2학년 학생', text: '시험 기간에도 나무 보러 가는 시간이 제일 기다려졌어요. 내 나무에 새잎 난 날 사진을 아직도 갖고 있어요.', temp: true }],
    },
    {
      id: 'ai-garden', title: 'AI 스마트 텃밭 탐구', emoji: '🤖',
      ages: ['middle', 'high'], school: true, format: 'short4',
      capacity: '20–30명 (태블릿 2인 1대)', duration: '회당 2시간 · 4회', price: '문의',
      summary: '흙 센서와 AI 식물 인식으로 텃밭을 데이터로 관찰하고, 직접 길러 보는 에듀테크 융합 과정.',
      intro: '손으로 흙을 만지는 경험에 에듀테크를 더했습니다. 학생들은 토양 수분·온도 센서를 직접 꽂아 데이터를 모으고, AI 식물 인식 앱으로 잎 상태를 관찰하며, 데이터에 따라 물 주기와 돌봄 계획을 세웁니다. 화면만 보는 수업이 아니라, 화면에서 본 것을 다시 흙에서 확인하는 순환 구조로 설계했습니다. 정보·과학 교과와 연계할 수 있습니다.',
      images: gallery('ai-garden'),
      sessions: [
        s(1, '흙 센서 설치하기', '흙의 상태를 숫자로 읽는 법을 배운다', ['모둠별 텃밭 상자 만들기', '토양 수분·온도 센서 꽂기', '실시간 대시보드 연결'], ['태블릿(제공)', '센서 키트(제공)']),
        s(2, 'AI로 식물 관찰하기', '관찰 기록을 데이터로 남긴다', ['AI 식물 인식 앱으로 잎 사진 찍기', '성장 기록 카드 자동 생성', '손으로 그린 관찰 일지와 비교'], []),
        s(3, '데이터로 돌봄 계획 세우기', '근거를 갖고 결정한다', ['센서 데이터 그래프 읽기', '물 주기·햇빛 실험 설계', '모둠 토론'], []),
        s(4, '우리 텃밭 데이터 발표회', '배운 것을 나누고 성찰한다', ['수확과 성장 비교', '데이터 스토리 발표', '나의 마음 변화 돌아보기'], []),
      ],
      safety: ['전자 기기는 방수 케이스에 넣어 사용합니다', '학생 사진·데이터는 수업 목적 외에 쓰지 않으며 학기 후 삭제합니다', '화면 사용 시간은 회당 30분 이내로 제한하고 나머지는 흙 활동으로 채웁니다'],
      researchIds: ['active-learning', 'school-garden-academic', 'kids-activities-2024'],
      reviews: [{ who: '중학교 정보 교사', text: '코딩 수업보다 아이들이 훨씬 몰입했어요. 데이터가 진짜 내 식물 이야기라서 그런 것 같아요.', temp: true }],
    },
    {
      id: 'forest-pause', title: '숲 속 마음 쉼표', emoji: '🧘',
      ages: ['middle', 'high'], school: true, format: 'short4',
      capacity: '15–25명', duration: '회당 2시간 · 4회', price: '문의',
      summary: '20분 이상 천천히 숲을 걷고, 감각을 깨우고, 마음을 기록하는 청소년 쉼 프로그램.',
      intro: '시험과 경쟁에 지친 청소년을 위한 4회 과정입니다. 휴대폰을 잠시 내려놓고 숲을 천천히 걷고, 흙과 나무를 만지며, 지금의 마음을 기록합니다. 숲에 20분 이상 머물 때 스트레스 호르몬이 더 크게 낮아졌다는 연구를 바탕으로 매 회 충분한 숲 시간을 둡니다.',
      images: gallery('forest-pause'),
      sessions: [
        s(1, '느리게 걷기', '숲에서 속도를 늦추는 경험', ['휴대폰 보관함에 맡기기', '30분 천천히 걷기', '오늘의 소리 3개 적기'], ['편한 신발', '물']),
        s(2, '감각 깨우기', '오감으로 자연을 느낀다', ['눈 감고 나무껍질 만지기', '흙 냄새 맡기', '자연물 스케치'], []),
        s(3, '손으로 쉬기', '손작업으로 생각을 내려놓는다', ['흙 반죽으로 작은 화분 빚기', '이끼 테라리움'], []),
        s(4, '나에게 쓰는 편지', '쉼을 일상으로 가져간다', ['숲 명상 걷기', '3개월 뒤 나에게 편지 쓰기'], []),
      ],
      safety: ['코스는 경사가 완만한 산책로만 사용합니다', '진드기 예방 복장을 안내합니다', '참여를 원하지 않는 활동은 언제든 쉬어도 됩니다'],
      researchIds: ['forest-meta', 'rda-carefarm', 'green-attention', 'ms-12'],
      reviews: [{ who: '중학교 상담교사', text: '말이 없던 학생이 마지막 날 편지를 읽어 주겠다고 해서 모두 놀랐어요.', temp: true }],
    },
    {
      id: 'family-farmer', title: '가족 주말 농부', emoji: '🧺',
      ages: ['family'], school: false, format: 'day',
      capacity: '8가족 내외', duration: '3시간', price: '문의',
      summary: '온 가족이 텃밭에서 수확하고, 나뭇가지 공예를 하고, 함께 화분을 만들어요.',
      intro: '주말 하루, 가족이 함께 농부가 됩니다. 제철 작물을 수확하고, 나뭇가지와 솔방울로 작은 공예품을 만들고, 가족 화분 하나를 함께 완성합니다. 연령이 다른 형제자매도 함께 참여할 수 있습니다.',
      images: gallery('family-farmer'),
      sessions: [
        s(1, '우리 가족 농부의 하루', '가족이 함께 몸으로 자연을 경험한다', ['제철 텃밭 수확', '나뭇가지·솔방울 공예', '가족 화분 함께 만들기', '수확물 나눠 담기'], ['장화 또는 운동화', '모자']),
      ],
      safety: ['영유아 동반 시 별도 놀이 공간을 운영합니다', '농기구는 보호자와 함께 사용합니다', '우천 시 비닐하우스·실내 교육장 프로그램으로 대체합니다'],
      researchIds: ['garden-veg', 'kids-activities-2024', 'forest-meta'],
      reviews: [{ who: '초등 2학년·5세 남매 가족', text: '아이들보다 저희 부부가 더 힐링하고 왔어요. 수확한 상추로 저녁까지 해 먹었습니다.', temp: true }],
    },
  ];

  /* 학교생활기록부 연계 — 학교 교육계획에 따라 운영될 때 담당 교사가 기재 여부와 내용을 결정합니다.
     누리팜에듀텍은 기재 근거가 되는 활동 기록과 산출물을 제공합니다. */
  var RECORDS = {
    'my-pot': {
      areas: ['창의적 체험활동 · 자율·자치활동', '창의적 체험활동 · 동아리활동'],
      subjects: ['과학 (식물의 구조와 기능)', '실과 (생활 속 식물 가꾸기)'],
      sample: '흙의 구성 재료를 관찰하고 배합 비율을 달리해 식물에 알맞은 배양토를 직접 만듦. 2주간 관찰 일지를 꾸준히 기록하며 식물을 돌보는 책임감을 보임.',
      outputs: ['배양토 배합 기록지', '2주 관찰 일지', '활동 사진'],
    },
    'soil-friends': {
      areas: ['창의적 체험활동 · 동아리활동', '창의적 체험활동 · 자율·자치활동'],
      subjects: ['과학 (생태계와 분해자)', '실과 (환경과 지속가능한 생활)'],
      sample: '지렁이 상자를 만들어 4주간 음식물이 퇴비로 바뀌는 과정을 관찰·기록함. 분해자의 역할을 탐구하고 직접 만든 퇴비로 모종을 심어 물질 순환을 설명하는 발표를 함.',
      outputs: ['4주 탐구 기록지', '흙 속 생물 도감', '탐구 발표 자료'],
    },
    'adopt-tree': {
      areas: ['창의적 체험활동 · 자율·자치활동', '창의적 체험활동 · 진로활동', '자유학기 · 주제선택'],
      subjects: ['통합과학·생명과학 (식물 생장과 환경)', '국어 (성찰적 글쓰기·발표)', '환경'],
      sample: '한 학기 동안 묘목을 입양해 심기·가지치기·관찰 기록을 12회에 걸쳐 수행함. 생장 변화를 사진과 일지로 정리한 “나무 이야기” 발표에서 생명을 돌보는 과정에서 느낀 책임감과 자기 성찰을 구체적으로 표현함.',
      outputs: ['12회 나무 일지 (포트폴리오)', '나무 이야기 발표 자료', '활동 확인서', '학급 활동 리포트'],
    },
    'ai-garden': {
      areas: ['창의적 체험활동 · 동아리활동', '창의적 체험활동 · 진로활동 (스마트농업·데이터)'],
      subjects: ['정보 (데이터 수집과 분석)', '과학 (식물 생장 조건)', '기술·가정'],
      sample: '토양 수분·온도 센서로 텃밭 데이터를 수집하고 그래프로 분석해 물 주기 계획을 세움. AI 식물 인식 결과와 직접 관찰한 내용을 비교하며 데이터의 한계를 토론하고, 모둠 데이터 스토리 발표를 주도함.',
      outputs: ['센서 데이터 분석 보고서', 'AI 관찰 기록 카드', '데이터 스토리 발표 자료'],
    },
    'forest-pause': {
      areas: ['창의적 체험활동 · 자율·자치활동', '자유학기 · 주제선택'],
      subjects: ['체육 (건강 관리)', '국어 (성찰적 글쓰기)', '보건'],
      sample: '4회에 걸친 숲 체험에서 감각 관찰과 마음 기록 활동에 성실히 참여함. 스스로 스트레스를 다루는 방법을 탐색하고, 미래의 자신에게 쓰는 편지를 통해 성찰한 내용을 진솔하게 표현함.',
      outputs: ['숲 감각 관찰지', '마음 기록장', '활동 확인서'],
    },
  };

  var FAQS = [
    { cat: '프로그램', q: '아이 연령에 맞는 프로그램은 어떻게 고르나요?', a: '프로그램 페이지 상단에서 유아·초등·중등·고등·가족 카테고리를 고르면 연령에 맞는 프로그램만 보여 드려요. 잘 모르겠다면 카카오톡으로 아이 나이만 알려 주셔도 추천해 드립니다.' },
    { cat: '프로그램', q: '흙이나 벌레를 무서워하는 아이도 참여할 수 있나요?', a: '물론이에요. 모든 활동은 아이가 원하는 만큼만 참여하고, 장갑을 끼고 시작해도 괜찮습니다. 대부분의 아이들이 10분 안에 맨손으로 흙을 만지기 시작해요.' },
    { cat: '프로그램', q: '비가 오면 어떻게 되나요?', a: '비닐하우스 실습장과 실내 교육장(누리 교실)에서 진행할 수 있도록 우천 프로그램을 따로 준비해 두었습니다. 기상 특보가 있을 때만 일정을 조정합니다.' },
    { cat: '프로그램', q: '완성한 화분이나 작품은 가져갈 수 있나요?', a: '네, 화분·공예품은 모두 가져가실 수 있어요. 나무 입양 프로그램의 나무는 농장에서 계속 자라며, 사진 카드로 성장 소식을 전해 드립니다.' },
    { cat: '비용', q: '참가비는 얼마인가요?', a: '프로그램과 인원, 회차에 따라 달라집니다. 문의를 남겨 주시면 맞춤 견적을 보내 드려요. (데모 사이트: 실제 가격은 추후 안내)' },
    { cat: '비용', q: '재료비가 따로 있나요?', a: '기본 재료(흙, 화분, 모종, 도구)는 참가비에 포함되어 있습니다. 개인 준비물은 프로그램 상세의 준비물 탭에서 확인해 주세요.' },
    { cat: '비용', q: '학교 예산(교육청 지원 등)으로 결제할 수 있나요?', a: '네, 학교·기관은 계약서와 견적서, 세금계산서 발행이 가능합니다. 단체 문의 시 필요한 서류를 함께 알려 주세요.' },
    { cat: '안전', q: '흙은 안전한가요?', a: '아이들이 만지는 흙은 소독·체질한 배양토와 농장에서 관리하는 흙만 사용합니다. 활동 후에는 손 씻기 시간을 충분히 둡니다.' },
    { cat: '안전', q: '보험에 가입되어 있나요?', a: '모든 체험 프로그램은 체험활동 배상책임보험에 가입되어 운영됩니다. (데모 사이트: 실제 보험 정보는 추후 기재)' },
    { cat: '안전', q: '알레르기가 있는 아이는 어떻게 하나요?', a: '신청서에 알레르기 정보를 적어 주시면 해당 식물·재료를 빼고 대체 활동을 준비합니다.' },
    { cat: '위치·교통', q: '농장은 어디에 있나요?', a: '경기도 안성시 샛터길 87에 있습니다. 소개 페이지의 "찾아오시는 길"에서 지도를 확인하실 수 있고, 예약 확정 시 길 안내를 문자로도 보내 드립니다.' },
    { cat: '위치·교통', q: '주차는 가능한가요?', a: '농장 입구에 승용차 20대, 대형버스 3대를 주차할 수 있는 공간이 있습니다.' },
    { cat: '위치·교통', q: '대중교통으로 갈 수 있나요?', a: '가까운 버스 정류장에서 도보 10분 거리입니다. 단체는 학교 버스 이용을 권장드려요.' },
    { cat: '단체', q: '학교 수업 시간에 맞춰 진행할 수 있나요?', a: '네, 학교 시간표에 맞춰 블록 수업(2시간) 단위로 설계합니다. 12회 학기 정규 과정은 창의적 체험활동·자유학기 프로그램으로 운영할 수 있습니다.' },
    { cat: '단체', q: '선생님이 학교로 와서 수업할 수도 있나요?', a: '일부 프로그램(나만의 화분 DIY 등)은 학교로 찾아가는 출장 수업이 가능합니다. 단체 문의에 "출장 희망"이라고 적어 주세요.' },
    { cat: '단체', q: '학교생활기록부(생기부)에 기록할 수 있나요?', a: '학교 교육계획에 따라 창의적 체험활동·자유학기·교과 연계 수업으로 운영하면, 담당 선생님이 활동 내용을 기재하실 수 있습니다. 기재 여부와 문구는 선생님이 결정하며, 누리팜에듀텍은 근거 자료(회차별 활동 기록, 학생 포트폴리오, 활동 확인서, 학급 리포트)를 제공해 드립니다. 개인적으로 참여한 교외 체험은 생기부 기재 대상이 아닙니다.' },
    { cat: '단체', q: '최대 몇 명까지 참여할 수 있나요?', a: '한 번에 최대 35명(한 학급)까지 권장합니다. 그 이상은 반을 나누어 동시에 운영하거나 날짜를 나눠 진행합니다.' },
  ];

  var CASES = [
    {
      id: 'gaon', temp: true, href: 'case-gaon.html',
      title: '가온고등학교와 함께한 "나무 한 그루 입양하기"',
      school: '가온고등학교', period: '2026년 1학기 (임시)', students: '2학년 32명 (임시)', sessions: '12회',
      program: 'adopt-tree',
      summary: '시험과 진로 고민으로 지친 고등학생들이 한 학기 동안 각자의 나무를 심고 돌보며, 스스로를 돌보는 시간을 가졌습니다.',
      quote: '처음엔 그냥 나무였는데, 학기 끝날 때쯤엔 내 나무가 나를 기다리고 있는 것 같았어요.',
      quoteBy: '가온고등학교 2학년 학생 (임시)',
      images: [img('gaon-1'), img('gaon-2'), img('gaon-3'), img('gaon-4')],
    },
  ];

  /* 에듀테크 × AI — 데모용 콘셉트 (실제 서비스는 도입 예정) */
  var EDUTECH = [
    {
      id: 'ai-journal', icon: '📸', title: 'AI 성장 관찰 일지',
      desc: '내 식물·나무 사진을 찍으면 AI가 잎의 색과 크기 변화를 정리해 성장 카드로 만들어 줘요. 손으로 쓴 관찰 일지와 함께 남겨 비교합니다.',
      programs: ['adopt-tree', 'my-pot', 'ai-garden'],
    },
    {
      id: 'soil-sensor', icon: '📡', title: 'IoT 흙 센서 대시보드',
      desc: '토양 수분·온도 센서 데이터를 태블릿 대시보드로 실시간 확인해요. "언제 물을 줘야 할까?"를 감이 아닌 데이터로 판단합니다.',
      programs: ['ai-garden', 'soil-friends'],
    },
    {
      id: 'mind-weather', icon: '🌤️', title: '마음 날씨 기록',
      desc: '활동 전후로 오늘의 마음을 날씨 아이콘으로 기록해요. AI가 한 학기 동안의 변화를 그래프로 보여 주어 아이 스스로 쉼의 효과를 돌아볼 수 있어요.',
      programs: ['adopt-tree', 'forest-pause'],
    },
    {
      id: 'teacher-report', icon: '📊', title: '학교용 활동 리포트',
      desc: '참여도, 활동 기록, 마음 날씨 요약을 학급 단위 리포트로 제공해요. 창의적 체험활동·자유학기 기록에 활용할 수 있습니다. (개인 정보는 익명 처리)',
      programs: ['adopt-tree', 'forest-pause', 'ai-garden'],
    },
  ];

  PROGRAMS.forEach(function (p) { if (RECORDS[p.id]) p.record = RECORDS[p.id]; });

  /* 해외 사례 (공식 사이트 확인: 2026-12) */
  var OVERSEAS = [
    {
      "id": "norway-ipt",
      "flag": "🇳🇴",
      "country": "노르웨이",
      "gov": true,
      "name": "Inn på tunet (농장마당으로)",
      "model": "국가 인증을 받은 농장이 학교·복지 서비스를 제공하고, 지자체가 학급 단위 교육 프로그램이나 학생 맞춤 교육을 구매합니다.",
      "stats": [
        "인증 농장 약 425곳 (2026.1)",
        "2012년부터 국가 인증제 운영",
        "국가 전략 2026–2036 (농식품부)"
      ],
      "lesson": "“교육과정 연계 + 국가 인증 + 지자체 구매” 구조. 누리팜 수업을 교과 성취기준에 맞추고 인증을 받아 교육청·시가 구매하도록 만듭니다.",
      "url": "https://www.landbruksdirektoratet.no/nb/jordbruk/inn-pa-tunet",
      "extra": {
        "label": "초등 시범사업 평가 보고서 (2023)",
        "url": "https://ruralis.no/wp-content/uploads/2024/06/nf-rapport-09-2023-inn-pa-tunet-sluttrapport-24-januar-2024.pdf"
      }
    },
    {
      "id": "uk-gcf",
      "flag": "🇬🇧",
      "country": "영국",
      "gov": true,
      "name": "Growing Care Farming (케어팜 확대사업)",
      "model": "학교·대안교육기관·지역 보건의가 아동을 농장으로 의뢰하는 “케어팜”을, 정부의 아동·자연 프로그램(1,000만 파운드) 예산으로 키웠습니다.",
      "stats": [
        "영국 케어팜 약 400곳",
        "교육부 재원 · 환경식품농무부 지원 · Natural England 운영",
        "2019–2022 사업 · 에식스대 평가"
      ],
      "lesson": "정부 사업 안에 “농장 교육 이용 정원”을 정량 목표로 넣고, 행동강령 기반 품질 기준으로 의뢰 기관의 신뢰를 얻습니다.",
      "url": "https://www.farmgarden.org.uk/care-farming",
      "extra": {
        "label": "에식스대 평가 보고서 (2022)",
        "url": "https://www.farmgarden.org.uk/sites/farmgarden.org.uk/files/gcf_insight_report_final_0.pdf"
      }
    },
    {
      "id": "nl-zorg",
      "flag": "🇳🇱",
      "country": "네덜란드",
      "gov": false,
      "name": "Onderwijs-zorgboerderijen (교육형 케어팜)",
      "model": "학교를 떠나 집에 머물던 아이들이 농장에서 공부와 정서 회복을 함께하며 학교로 돌아갈 준비를 합니다. 협회가 품질 마크를 운영합니다.",
      "stats": [
        "교육형 케어팜 50곳 이상",
        "학업 중단 학생 평균 약 400명 수용",
        "9가지 핵심 가치 품질 기준 (2022)"
      ],
      "lesson": "학교 적응이 어려운 학생을 명확한 대상으로 잡으면 Wee센터·대안교육 위탁기관으로 연결될 수 있습니다.",
      "url": "https://www.zorgboeren.nl/onderwijs-zorgboerderijen"
    },
    {
      "id": "at-sab",
      "flag": "🇦🇹",
      "country": "오스트리아",
      "gov": true,
      "name": "Schule am Bauernhof (농장 위의 학교)",
      "model": "교육을 받은 농업인이 “세미나 농부” 강사가 되어 자기 농장에서 직접 체험 수업을 합니다. 농업 예산(EU 공동농업정책)으로 운영됩니다.",
      "stats": [
        "참여 농장 약 400곳",
        "25년간 정부 지원",
        "연방 농업부 지원 · 2025 정책 자료"
      ],
      "lesson": "농업인을 교육 강사로 양성·인증하는 구조. 누리팜의 시니어·치유농업사 강사 양성 모델과 같은 방향입니다.",
      "url": "https://www.schuleambauernhof.at/"
    },
    {
      "id": "jp-nagano",
      "flag": "🇯🇵",
      "country": "일본",
      "gov": true,
      "name": "信州やまほいく (나가노현 자연보육 인증)",
      "model": "현이 24개 기준으로 자연보육 단체를 인증하고(주 15시간 이상 특화형 · 주 5시간 이상 보급형), 보육료 경감과 단체 보조금을 지원합니다.",
      "stats": [
        "인증 단체 324곳 (2026.10)",
        "인증과 보조금 연계",
        "전국 지자체 네트워크 128곳 (2024)"
      ],
      "lesson": "“주당 자연체험 시간”으로 등급을 나누는 지자체 인증 + 보조금. 경기도·안성시에 제안할 수 있는 조례 모델입니다.",
      "url": "https://www.pref.nagano.lg.jp/kodomo-katei/kyoiku/kodomo/shisaku/shizenhoiku-ninteiseido.html"
    },
    {
      "id": "us-foodcorps",
      "flag": "🇺🇸",
      "country": "미국",
      "gov": true,
      "name": "FoodCorps (푸드코어)",
      "model": "정부 봉사단(AmeriCorps) 단원이 1년간 학교에 머물며 텃밭·요리 수업을 하고, 학교는 서비스 이용료를 냅니다.",
      "stats": [
        "학생 528,943명 · 수업 19,776회 (2023–24)",
        "220개 학교·교육구 · 학교 텃밭 218곳",
        "학교 담당자 만족도 98%"
      ],
      "lesson": "“정부 일자리 재원(강사 인건비) + 학교 이용료” 구조. 노인일자리 사업으로 시니어 강사를 고용하는 누리팜 모델과 같습니다.",
      "url": "https://foodcorps.org/2024-annual-report/"
    },
    {
      "id": "uk-fsa",
      "flag": "🇬🇧",
      "country": "영국",
      "gov": false,
      "name": "Forest School (숲학교)",
      "model": "같은 아이들이 오랜 기간 정기적으로 숲에서 배우고, 자격을 갖춘 실천가가 매 회기 관찰·계획·검토를 반복합니다.",
      "stats": [
        "회당 2시간 이상",
        "1년 24주(두 계절) 또는 2년간 각 12주",
        "일회성 체험은 숲학교로 인정하지 않음"
      ],
      "lesson": "“정기형 · 같은 그룹 · 회기별 관찰 기록”이라는 기준이 누리팜 12회 정규 과정과 AI 관찰 일지의 근거가 됩니다.",
      "url": "https://forestschoolassociation.org/what-is-forest-school/"
    },
    {
      "id": "uk-rhs",
      "flag": "🇬🇧",
      "country": "영국",
      "gov": false,
      "name": "RHS Campaign for School Gardening",
      "model": "왕립원예협회가 학교에 무료 원예 교육 자료와 연수를 제공하고, 5단계 학교 정원 인증으로 성장을 인정합니다.",
      "stats": [
        "학교·단체 30,800곳 이상",
        "누적 어린이 210만 명",
        "5단계 학교 인증"
      ],
      "lesson": "단계형 인증 배지는 학생·학교의 기록을 남기는 누리팜 앱과 바로 연결되고, 학교가 다시 참여하게 만듭니다.",
      "url": "https://www.rhs.org.uk/education-learning/school-gardening"
    },
    {
      "id": "us-esy",
      "flag": "🇺🇸",
      "country": "미국",
      "gov": false,
      "name": "The Edible Schoolyard Project",
      "model": "공립 중학교 한 곳에서 텃밭·주방 수업을 교과와 통합해 검증한 뒤, 교육과정과 교사 연수를 전 세계로 보급했습니다.",
      "stats": [
        "1995년 버클리 공립중학교에서 시작",
        "전 세계 프로그램 5,800곳 이상",
        "75개국 네트워크"
      ],
      "lesson": "시범학교 한 곳에서 검증한 커리큘럼을 연수·네트워크로 확산. 가온고 → 경기 남부 → 전국 파트너 농장 확장 전략과 같습니다.",
      "url": "https://edibleschoolyard.org/network"
    },
    {
      "id": "uk-ffcc",
      "flag": "🇬🇧",
      "country": "영국",
      "gov": false,
      "name": "Farms for City Children",
      "model": "도시 학교 학급이 실제 농장에서 5일간 머물며 농장 일을 함께합니다. 동화작가 마이클 모퍼고 부부가 1976년 시작했습니다.",
      "stats": [
        "2024/25년 3,553명 참여",
        "누적 10만 명 이상",
        "농장 3곳 운영"
      ],
      "lesson": "숙박형 집중 프로그램과 창업자 이야기가 기부·후원을 만듭니다. 방학 캠프 상품으로 응용할 수 있습니다.",
      "url": "https://farmsforcitychildren.org/about-us/"
    }
  ];

  return { OVERSEAS: OVERSEAS, TRENDS: TRENDS, LEARNING: LEARNING, EDUTECH: EDUTECH, SITE: SITE, CATEGORIES: CATEGORIES, CATEGORY_ICONS: CATEGORY_ICONS, FORMATS: FORMATS, PROGRAMS: PROGRAMS, RESEARCH: RESEARCH, FAQS: FAQS, CASES: CASES };
})();

if (typeof module !== 'undefined') module.exports = GF_DATA;
