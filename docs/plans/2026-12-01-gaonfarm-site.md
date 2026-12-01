# 가온팜 데모 웹사이트 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 기획서대로 가온팜 다중 페이지 정적 데모 사이트(홈·소개·프로그램 목록/상세·연구 근거·사례·문의)를 만든다.

**Architecture:** 페이지별 HTML 파일 + 공통 CSS 1개 + 클래식 `<script>` JS 3개(`data.js` 콘텐츠, `lib.js` 순수 로직, `main.js` 화면 동작). 헤더·푸터·플로팅 문의 버튼은 `main.js`가 모든 페이지에 주입한다. 프로그램 상세는 `program.html?id=` 템플릿 하나를 `data.js`로 채운다. `file://`로 열어도 동작해야 하므로 ES 모듈을 쓰지 않는다.

**Tech Stack:** HTML5, CSS(커스텀 속성), 바닐라 JS(ES2020), Pretendard 웹폰트(CDN), 테스트는 Node 24 내장 `node --test`(의존성 없음).

**Spec:** `C:\Users\STS\Desktop\gaonfarm\기획서.md`

## Global Constraints

- 루트: `C:\Users\STS\Desktop\gaonfarm\`. 빌드 도구·npm 패키지 없음.
- JS는 클래식 스크립트. `data.js`·`lib.js`는 파일 끝에 `if (typeof module !== 'undefined') module.exports = …;` 를 둬서 Node 테스트에서 `require` 가능.
- 색 토큰: `--pine #1F4D3A`, `--sprout #4F8A5B`, `--forsythia #F5C518`, `--soil #8B5E3C`, `--cream #FAF6EE`, `--ink #1E1E1C`.
- 서체: Pretendard (`https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css`).
- 반응형 기준 375 / 768 / 1200px, 모바일 우선. 375px에서 가로 스크롤 없음.
- `prefers-reduced-motion: reduce`이면 그라데이션 이동·등장 애니메이션·카운트업을 끈다(최종 상태로 즉시 표시).
- 가온고등학교 로고·교표 사용 금지. 로고는 텍스트 "가온팜" + 자체 새싹 SVG.
- 연구 문구는 "연구에서 ~이 확인된 활동을 바탕으로 설계했습니다" 형식. "치료", "완치", "의학적으로 증명" 금지.
- 임시값: 전화 `031-000-0000`(`tel:0310000000`), 카카오 `https://pf.kakao.com/_GAONFARM/chat`, 주소 "경기도 안성시 (임시)". 임시 콘텐츠(가온고 사례 세부, 후기, 가격)에는 `<span class="tag-temp">임시</span>`.
- 문의 양식은 전송하지 않는다. 검증 통과 시 완료 화면만 표시.
- 이미지: Pixabay 우선, 부족분은 Unsplash/Pexels. 모두 `assets/img/`에 저장, `assets/img/CREDITS.md`에 파일명·출처 URL·작가 기록. 핀터레스트 금지. 각 이미지 가로 1600px 이하, 400KB 이하 권장.
- 커밋 메시지 끝에 `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. 존재하지 않는 `program.html?id=xyz` 또는 id 없음 → 빈 화면이 아니라 "프로그램을 찾을 수 없어요" + [전체 프로그램 보기] 링크. (Task 3 `getProgramById` 테스트 + Task 7 브라우저 확인)
2. 카테고리 × 회차 조합 결과가 0개 → "조건에 맞는 프로그램이 없어요" 빈 상태와 [필터 초기화]. (Task 3 `filterPrograms` 테스트 + Task 7)
3. 문의 양식에 빈 필수값·잘못된 전화번호(`010-12`)·동의 미체크 → 제출되지 않고 해당 칸 아래 오류 문구. 하이픈 없는 `01012345678`은 통과. (Task 3 `validateInquiry` 테스트)
4. `localStorage` 차단(사생활 보호 창, 일부 `file://`) → ♡ 저장·탭 기억이 예외 없이 동작(저장만 안 됨). (Task 5 `safeStorage` 테스트)
5. FAQ 검색어가 공백뿐이거나 대소문자·띄어쓰기 차이 → 공백만이면 전체 표시, 검색은 공백 무시 부분일치. (Task 3 `searchFaq` 테스트)

---

## File Structure

```
gaonfarm/
├─ index.html           홈
├─ about.html           소개 (탭: 인사말/미션·비전/공간/오시는 길)
├─ programs.html        프로그램 목록 (카테고리 바 + 회차 탭)
├─ program.html         프로그램 상세 템플릿 (탭 5개)
├─ research.html        연구 근거 (탭 4개)
├─ cases.html           사례 목록
├─ case-gaon.html       가온고 사례 (탭 4개)
├─ contact.html         문의 (탭: 학교·기관/개인·가족/FAQ)
├─ assets/css/style.css 토큰·기본·컴포넌트·페이지 스타일
├─ assets/js/data.js    PROGRAMS, CATEGORIES, FORMATS, FAQS, RESEARCH, CASES, SITE
├─ assets/js/lib.js     순수 함수 (DOM 없음)
├─ assets/js/main.js    크롬 주입, 탭, 등장 애니메이션, 카운트업, 페이지별 렌더
├─ assets/img/          사진 + CREDITS.md + logo.svg
└─ tests/
   ├─ data.test.js
   ├─ lib.test.js
   └─ site.test.js      링크·이미지 경로·공통 요소 검사
```

## Shared Data Shapes (data.js)

```js
// Program
{ id: 'little-soil', title: '꼬마 흙 놀이터', emoji: '🌱',
  ages: ['infant'],                 // CATEGORIES 키 1개 이상
  school: false,                    // 학교 단체 신청 가능 여부 → '학교 정규과정' 카테고리
  format: 'day',                    // 'day' | 'short4' | 'semester12'
  capacity: '10명 내외', price: '문의', summary: '…한 줄…',
  images: ['assets/img/….jpg', …],  // 정확히 5개
  sessions: [{ no: 1, title: '…', goal: '…', activities: ['…'], materials: ['…'] }],
  safety: ['…'], researchIds: ['ms-12'], reviews: [{ who: '…', text: '…', temp: true }] }

CATEGORIES = { all:'전체', infant:'유아', elementary:'초등', middle:'중등', high:'고등', family:'가족·개인', school:'학교 정규과정' }
FORMATS    = { day:'하루 체험', short4:'4회 단기', semester12:'12회 학기 정규' }
RESEARCH   = [{ id, tab:'garden'|'forest'|'soil', title, summary, subject, level:'국내 실험연구'|'예비연구'|'준실험연구'|'메타분석'|'동물실험', url }]
FAQS       = [{ cat:'프로그램'|'비용'|'안전'|'위치·교통'|'단체', q, a }]   // 5개 분류 × 3–4개
SITE       = { phone:'031-000-0000', tel:'tel:0310000000', kakao:'https://pf.kakao.com/_GAONFARM/chat', address:'경기도 안성시 (임시)', hours:'평일 09:00–18:00' }
```

6개 프로그램(기획서 §7): `little-soil`(유아, day), `my-pot`(초등, day, school), `soil-friends`(초등, short4, school), `adopt-tree`(중등+고등, semester12, school), `forest-pause`(중등+고등, short4, school), `family-farmer`(가족, day). `sessions` 길이는 day=1, short4=4, semester12=12.

연구 5건과 URL은 기획서 §8 그대로. id: `ms-12`, `cortisol-pilot`, `kids-activities-2024`, `forest-meta`, `m-vaccae`.

---

### Task 1: 뼈대, 디자인 토큰, 테스트 환경

**Files:**
- Create: `assets/css/style.css`, `assets/img/logo.svg`, `tests/site.test.js`, `.gitignore`

**Interfaces:**
- Produces: CSS 클래스 `.container`, `.btn`, `.btn--primary`(솔잎), `.btn--accent`(개나리), `.btn--ghost`, `.card`, `.badge`, `.tag-temp`, `.reveal`(등장 전 상태) / `.reveal.is-in`, `.tabs`, `.tabs__list`, `.tabs__tab[aria-selected]`, `.tabs__panel`, `.section`, `.section__title`. 테스트 명령 `node --test tests/`.

- [ ] **Step 1:** `git init` 후 `.gitignore`(`node_modules/`, `.DS_Store`)
- [ ] **Step 2:** `tests/site.test.js`에 `test('style.css defines all color tokens')` — 파일을 읽어 6개 토큰 문자열(`--pine: #1F4D3A` 등)이 모두 있는지 assert.
- [ ] **Step 3:** `node --test tests/` → FAIL (파일 없음)
- [ ] **Step 4:** `style.css` 작성: 토큰, 리셋, Pretendard, 타이포 스케일, 위 컴포넌트 클래스, 둥근 모서리 16–24px, 부드러운 그림자, reduced-motion 블록. `logo.svg`: 새싹 두 잎 단순 도형(솔잎·새순 색).
- [ ] **Step 5:** `node --test tests/` → PASS
- [ ] **Step 6:** Commit `chore: scaffold gaonfarm site with design tokens`

### Task 2: 콘텐츠 데이터

**Files:**
- Create: `assets/js/data.js`, `tests/data.test.js`

**Interfaces:**
- Produces: 전역 `GF_DATA = { SITE, CATEGORIES, FORMATS, PROGRAMS, RESEARCH, FAQS, CASES }` (Node에서는 `module.exports = GF_DATA`). `CASES = [{ id:'gaon', title:'가온고등학교와 함께한 나무 한 그루 프로젝트', school:'가온고등학교', period, students, summary, quote, images, temp:true, href:'case-gaon.html' }]`.

- [ ] **Step 1:** `tests/data.test.js` 테스트:
  - `program ids are unique`
  - `every program ages ⊂ CATEGORIES keys excluding all/school`
  - `sessions length matches format` (day 1, short4 4, semester12 12)
  - `every program has exactly 5 images`
  - `every researchIds entry exists in RESEARCH`
  - `FAQS covers 5 categories with 3-4 each`
  - `no copy contains 치료|완치|의학적으로 증명` (PROGRAMS·RESEARCH·FAQS·CASES 전체 문자열 검사)
- [ ] **Step 2:** 실행 → FAIL
- [ ] **Step 3:** `data.js` 작성. 프로그램 회차 커리큘럼·FAQ 답변·후기 문구는 작성자 재량(기획서 §14). 후기·가온고 세부는 `temp: true`. 이미지 경로는 Task 4에서 내려받을 파일명으로 미리 정함: `assets/img/<program-id>-1.jpg` … `-5.jpg`, 공용 `hero-1.jpg`…`hero-3.jpg`, `about-space-1..3.jpg`, `gaon-1..4.jpg`.
- [ ] **Step 4:** 실행 → PASS
- [ ] **Step 5:** Commit `feat: add program, research, faq content data`

### Task 3: 순수 로직

**Files:**
- Create: `assets/js/lib.js`, `tests/lib.test.js`

**Interfaces:**
- Consumes: `GF_DATA` 형태(Task 2)
- Produces: 전역 `GF_LIB` (Node: `module.exports`)
  - `filterPrograms(programs, { category = 'all', format = 'all' }) -> Program[]` — category `'school'`이면 `p.school === true`, 그 외 `'all'`이 아니면 `p.ages.includes(category)`; format `'all'`이 아니면 `p.format === format`.
  - `getProgramById(programs, id) -> Program | null`
  - `searchFaq(faqs, query, cat = '전체') -> Faq[]` — 공백 제거·소문자화한 query가 비면 분류 필터만; 아니면 q+a의 공백 제거 문자열에 부분일치.
  - `normalizePhone(str) -> string` (숫자만)
  - `validateInquiry(type, values) -> { ok: boolean, errors: { [field]: string } }`
    - type `'org'` 필수: `orgName, contactName, phone, grade, headcount, format, agree`
    - type `'personal'` 필수: `name, phone, childAge, headcount, agree`
    - phone: `normalizePhone` 결과가 `/^0\d{8,10}$/` 아니면 `'연락처를 정확히 입력해 주세요'`
    - headcount: 1 이상 정수 아니면 `'인원을 숫자로 입력해 주세요'`
    - 빈 필수값 `'필수 항목이에요'`, agree false `'개인정보 수집에 동의해 주세요'`
  - `formatCount(n) -> string` (`1200` → `'1,200'`)

- [ ] **Step 1:** 테스트 작성:
  - `filterPrograms all/all returns 6`
  - `filterPrograms middle returns adopt-tree and forest-pause`
  - `filterPrograms high includes adopt-tree` (다중 소속)
  - `filterPrograms school returns only school:true (4개)`
  - `filterPrograms infant + semester12 returns []` (Review Focus 2)
  - `getProgramById unknown -> null`, `getProgramById(undefined) -> null` (Review Focus 1)
  - `searchFaq '   ' returns all`, `searchFaq '주차 ' matches '주차는 가능한가요?'`, `searchFaq with cat '안전' only 안전` (Review Focus 5)
  - `validateInquiry personal empty -> errors for name, phone, childAge, headcount, agree`
  - `validateInquiry phone '010-12' -> phone error`, `'01012345678' -> ok` (Review Focus 3)
  - `validateInquiry org valid -> ok true, errors {}`
- [ ] **Step 2:** 실행 → FAIL
- [ ] **Step 3:** `lib.js` 구현
- [ ] **Step 4:** 실행 → PASS
- [ ] **Step 5:** Commit `feat: add filtering, faq search, inquiry validation`

### Task 4: 데모 이미지 수집

**Files:**
- Create: `assets/img/*.jpg`, `assets/img/CREDITS.md`
- Modify: `tests/site.test.js`

**Interfaces:**
- Consumes: Task 2에서 정한 이미지 파일명 목록
- Produces: 실제 파일 전부. 파일명은 Task 2와 동일해야 함.

- [ ] **Step 1:** 테스트 `every image referenced in data.js exists on disk` 와 `CREDITS.md lists every jpg in assets/img` 추가
- [ ] **Step 2:** 실행 → FAIL
- [ ] **Step 3:** 검색어(아이 흙놀이 / 묘목 심기 / 화분 만들기 / 지렁이·퇴비 / 숲 산책 아이 / 가족 텃밭 / 나뭇가지 공예 / 고등학생 나무 심기 / 농장 전경)로 Pixabay에서 고르고, 없으면 Unsplash·Pexels. 각 파일을 `curl -L -o`로 저장(가로 1600px 이하 버전 URL 사용). 핀터레스트·저작권 불명 이미지 금지. `CREDITS.md`에 `파일명 | 출처 사이트 | 원본 URL | 작가`.
- [ ] **Step 4:** 실행 → PASS. 내려받은 사진 몇 장을 열어 내용이 주제와 맞는지 눈으로 확인.
- [ ] **Step 5:** Commit `chore: add demo photos from free stock sites`

### Task 5: 공통 화면 동작 (main.js)

**Files:**
- Create: `assets/js/main.js`
- Modify: `assets/css/style.css`, `tests/lib.test.js`, `assets/js/lib.js`

**Interfaces:**
- Consumes: `GF_DATA.SITE`, `GF_LIB`
- Produces:
  - `GF_LIB.safeStorage = { get(key, fallback), set(key, value) }` — 모든 접근 try/catch
  - 각 HTML은 `<body data-page="home|about|programs|program|research|cases|case|contact">` 와 빈 `<div id="site-header"></div>`, `<div id="site-footer"></div>` 을 두고, `data.js → lib.js → main.js` 순으로 로드.
  - `main.js`가 하는 일: 헤더(로고, 메뉴 6개, 현재 페이지 표시, [문의하기]), 스크롤 20px 넘으면 `.header.is-scrolled`(반투명 블러+그림자), 모바일 햄버거 메뉴, 푸터, 플로팅 문의 버튼(펼치면 📞 `SITE.tel` / 💬 `SITE.kakao` 새 탭 / ✍️ `contact.html`), 768px 미만 하단 고정 바 [전화][카카오톡][문의하기], `.reveal` 요소 IntersectionObserver 등장, `[data-count]` 카운트업, 모든 `.tabs` 탭 동작(클릭·←/→ 키, `aria-selected`, 밑줄 슬라이드, URL 해시 `#tab-<id>`로 특정 탭 열기), 페이지별 `render<Page>()` 호출 지점.

- [ ] **Step 1:** 테스트 `safeStorage works when localStorage throws` — 전역 `localStorage`를 getter가 throw하는 객체로 바꾼 뒤 `set` 이 예외 없고 `get('x', 'd') === 'd'` (Review Focus 4)
- [ ] **Step 2:** 실행 → FAIL
- [ ] **Step 3:** `safeStorage` 구현 후 `main.js`, 관련 CSS 작성. 탭 마크업 규약:
  ```html
  <div class="tabs" data-tabs="about">
    <div class="tabs__list" role="tablist"><button class="tabs__tab" role="tab" data-tab="greeting">대표 인사말</button>…</div>
    <section class="tabs__panel" role="tabpanel" data-panel="greeting">…</section>…
  </div>
  ```
- [ ] **Step 4:** 실행 → PASS
- [ ] **Step 5:** Commit `feat: shared header, footer, floating contact, tabs, motion`

### Task 6: 홈

**Files:** Create `index.html`; Modify `assets/js/main.js`(`renderHome`), `style.css`

**Interfaces:** Consumes `filterPrograms`, `PROGRAMS`, `CASES`, `FAQS`; 카드 렌더 함수 `programCard(p) -> string`(HTML 문자열)을 main.js에 만들어 Task 7이 재사용.

- [ ] **Step 1:** 기획서 §6-1 순서대로 섹션 구성: 메시 그라데이션 히어로("흙을 만지면, 마음이 숨을 쉽니다", 버튼 [프로그램 둘러보기]→programs.html, [단체 문의]→contact.html#tab-org) / 근거 숫자 3개(카운트업, 각 출처 링크는 research.html) / 카테고리 바 + 카드 4개 / 진행 과정 4단계 / 가온고 사례 / 인사말 미리보기 / FAQ 5개 아코디언.
  - `programCard`: 사진 스와이프(좌우 버튼+점, 터치 스와이프), 연령 뱃지, 회차, 정원, 요약, ♡(`safeStorage` 키 `gf:likes`).
- [ ] **Step 2:** `node --test tests/` → PASS 유지
- [ ] **Step 3:** 브라우저 확인(Browser pane, `file:///C:/Users/STS/Desktop/gaonfarm/index.html`): 1200px·375px 스크린샷, 콘솔 오류 0, 375px에서 가로 스크롤 없음(`document.documentElement.scrollWidth <= innerWidth`).
- [ ] **Step 4:** Commit `feat: home page`

### Task 7: 프로그램 목록 & 상세

**Files:** Create `programs.html`, `program.html`; Modify `main.js`(`renderPrograms`, `renderProgram`), `style.css`

**Interfaces:** Consumes `filterPrograms`, `getProgramById`, `programCard`, `CATEGORIES`, `FORMATS`, `RESEARCH`

- [ ] **Step 1:** 목록: 스크롤 시 고정되는 카테고리 바(이모지 아이콘+라벨, 가로 스크롤, 밑줄 애니메이션) + 회차 탭(전체/하루/4회/12회) + "N개 프로그램" + 카드 그리드(1/2/3열). 선택 상태를 `?cat=&fmt=` 쿼리에 반영(링크 공유 가능). 0개면 빈 상태 + [필터 초기화].
- [ ] **Step 2:** 상세: 1+4 갤러리(클릭 시 전체화면 라이트박스, Esc 닫기), 제목·뱃지, 고정 문의 카드(데스크톱 오른쪽 sticky / 모바일 하단 시트: [카카오톡 문의] [단체 문의]→`contact.html?program=<id>#tab-org`), 탭 5개(소개 / 회차별 커리큘럼 타임라인 / 준비물·안전 / 연구 근거 카드(`researchIds`) / 후기(`임시` 태그)). `document.title`을 `<프로그램명> | 가온팜`으로. id 없음·잘못된 id → 찾을 수 없음 화면.
- [ ] **Step 3:** `node --test tests/` → PASS
- [ ] **Step 4:** 브라우저 확인: `programs.html?cat=high` 에 adopt-tree 표시, `cat=infant&fmt=semester12` 빈 상태, `program.html?id=xyz` 찾을 수 없음, `program.html?id=adopt-tree#tab-curriculum` 커리큘럼 탭 열림, 375px 가로 스크롤 없음, 콘솔 오류 0.
- [ ] **Step 5:** Commit `feat: program list with category filters and detail page`

### Task 8: 소개 · 연구 근거 · 사례

**Files:** Create `about.html`, `research.html`, `cases.html`, `case-gaon.html`; Modify `main.js`, `style.css`

- [ ] **Step 1:** `about.html` 탭: 대표 인사말(기획서 §9 원문 그대로, 대표 사진 자리는 일러스트/자연 사진) / 미션·비전(3가지 가치 카드) / 가온팜 공간(사진 3장) / 오시는 길(`SITE.address`, 지도는 회색 자리표시 박스 + "지도는 공개 시 연결").
- [ ] **Step 2:** `research.html` 탭: 원예활동과 스트레스 / 숲·자연과 회복 / 흙과 미생물 / 참고문헌 전체. 카드에 근거 수준 뱃지(동물실험은 회색 + "아직 사람 대상 연구는 없어요" 문구), 원문 링크 새 탭. 상단 안내문: "연구에서 확인된 활동을 바탕으로 설계했습니다. 개인에 따라 효과는 다를 수 있습니다."
- [ ] **Step 3:** `cases.html` 카드 목록(가온고 1건 + "다음 협업 학교를 기다립니다" 카드→문의). `case-gaon.html` 탭: 배경 / 진행 과정(타임라인) / 결과·소감 / 사진. 페이지 상단에 `임시` 태그와 "실제 내용으로 교체 예정" 안내.
- [ ] **Step 4:** 테스트 `no html page contains 치료|완치|의학적으로 증명`을 `site.test.js`에 추가하고 `node --test tests/` → PASS
- [ ] **Step 5:** 브라우저 확인: 각 페이지 1200·375px, 해시로 탭 열기, 콘솔 오류 0.
- [ ] **Step 6:** Commit `feat: about, research evidence, and case pages`

### Task 9: 문의 페이지

**Files:** Create `contact.html`; Modify `main.js`(`renderContact`), `style.css`

**Interfaces:** Consumes `validateInquiry`, `searchFaq`, `normalizePhone`, `SITE`, `FAQS`, `PROGRAMS`

- [ ] **Step 1:** 탭 3개: 학교·기관 / 개인·가족 / 자주 묻는 질문. 옆(모바일은 위)에 연락 채널 카드: 전화(`tel:`), 카카오톡(새 탭), 운영시간.
- [ ] **Step 2:** 양식 필드는 기획서 §6-6 그대로, 이름은 `validateInquiry`의 필드명과 동일. 희망 회차 select는 `FORMATS`, 관심 프로그램 select는 `PROGRAMS`. `?program=<id>`면 해당 프로그램 미리 선택. 제출 시 `validateInquiry` → 오류는 각 칸 아래 + 첫 오류 칸으로 포커스, 통과 시 양식을 "접수되었습니다. 영업일 1일 내 연락드립니다 (데모: 실제로 전송되지 않습니다)" 완료 카드로 교체 + [다시 작성].
- [ ] **Step 3:** FAQ: 검색창(입력 즉시 `searchFaq`), 분류 칩(전체+5개), 아코디언, 결과 0개면 "찾는 답이 없나요? 카카오톡으로 물어보세요" + 버튼.
- [ ] **Step 4:** `node --test tests/` → PASS
- [ ] **Step 5:** 브라우저 확인: 빈 제출 → 오류 표시, `010-12` 오류, `01012345678`+필수값 → 완료 카드, `contact.html?program=adopt-tree#tab-org` 프로그램 미리 선택, FAQ "주차" 검색 결과.
- [ ] **Step 6:** Commit `feat: contact page with inquiry forms and faq`

### Task 10: 사이트 전체 점검

**Files:** Modify `tests/site.test.js`

- [ ] **Step 1:** 테스트 추가:
  - `every html page has data-page, #site-header, #site-footer and loads data.js, lib.js, main.js in order`
  - `every local href/src in html files points to an existing file` (쿼리·해시 제거 후 검사, `tel:`·`http` 제외)
- [ ] **Step 2:** `node --test tests/` → PASS (실패하면 깨진 링크 수정)
- [ ] **Step 3:** 브라우저로 8개 페이지를 1200px·375px에서 훑기: 콘솔 오류 0, 가로 스크롤 없음, 플로팅 버튼·하단 바 동작. 다크 모드는 대상 아님. reduced-motion 에뮬레이션(`matchMedia` 확인)에서 히어로가 정지 상태.
- [ ] **Step 4:** 이미지 총용량 확인(`assets/img` 30MB 이하), 크면 큰 파일만 다시 작게 내려받기.
- [ ] **Step 5:** Commit `test: site-wide link and structure checks`

### Task 11: Netlify 배포

**Files:** Create `netlify.toml`

**Interfaces:** Consumes 완성된 사이트 전체. 사용자 Netlify 팀: `taeseon-shin`.

- [ ] **Step 1:** `netlify.toml`: `[build] publish = "."`, `docs/`·`tests/`는 배포에서 제외되도록 `.netlifyignore` 대신 배포 폴더를 `dist/`로 복사하는 방식 대신 간단히 `publish = "."` 유지하고 `[[headers]]`로 `assets/*` 캐시 1주. (docs·tests가 공개돼도 민감정보 없음 — 기획서·계획서가 공개 URL로 노출되는 것이 싫으면 사용자에게 확인 후 `dist/` 방식으로 전환)
- [ ] **Step 2:** **배포 전 사용자에게 확인**(공개 게시이므로): 사이트 이름(예: `gaonfarm-demo`), docs 폴더 공개 여부.
- [ ] **Step 3:** 배포: `npx netlify-cli deploy --dir . ` (초안 URL) → 사용자가 확인 후 `--prod`. CLI 로그인은 사용자가 브라우저에서 직접 승인. CLI가 어려우면 Netlify 화면의 폴더 드래그 업로드로 대체.
- [ ] **Step 4:** 배포 URL에서 8개 페이지 열어 콘솔 오류 0, 이미지 로드, `program.html?id=adopt-tree` 동작 확인.
- [ ] **Step 5:** 배포 URL을 `SITE.url`로 `data.js`에 추가하고 각 HTML `<head>`에 OG 태그(`og:title`, `og:description`, `og:image` 절대 URL) 추가 후 재배포 — 카카오톡 링크 미리보기용.
- [ ] **Step 6:** Commit `chore: netlify deploy config and og tags`
