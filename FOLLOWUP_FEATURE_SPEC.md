# 후속 개발 기능 명세서 — 순환기 2 진도 체크표

> 작성일: 2026-06-02  
> 대상 브랜치: `claude/follow-up-reference-doc-MggXi`  
> 현재 앱: 순환기 2 SPA (index.html / app.js / style.css / audio.js)

---

## 목차

1. [학년 입력 기반 자동 세션 설정](#1-학년-입력-기반-자동-세션-설정)
2. [이전 기록 열람 패널](#2-이전-기록-열람-패널)
3. [교시별 족보 드라이브 연결 버튼](#3-교시별-족보-드라이브-연결-버튼)
4. [닉네임으로 타 사용자 정보 조회](#4-닉네임으로-타-사용자-정보-조회)
5. [공통 구현 사항](#5-공통-구현-사항)

---

## 1. 학년 입력 기반 자동 세션 설정

### 기능 요약

앱 첫 진입 시(또는 설정 모달 내) 학년을 선택하면, 해당 학년의 블록별 학기 시간표를 불러와 **오늘 날짜 기준으로 현재 진행 중인 블록과 차시가 자동 세팅**되는 기능.

### 상세 명세

#### 1-1. 학년 선택 UI

- **진입 시점**: 앱을 최초 로드할 때 `localStorage`에 `selectedGrade` 값이 없으면, 기존 퀵팁 배너(`.quick-tip-card`) 위에 학년 선택 카드를 렌더링한다.
- **선택지**: 본과 1학년 / 본과 2학년 / 본과 3학년 / 본과 4학년 (버튼 또는 `<select>` 드롭다운)
- 선택값은 `localStorage.setItem('selectedGrade', value)`로 저장하며, 설정(⚙️) 모달 하단 "학습 환경" 섹션에서 언제든 변경 가능하도록 한다.

#### 1-2. 학기 시간표 데이터 구조

`app.js` 최상단 `LECTURES` 배열 바로 위에 `GRADE_TIMETABLE` 객체를 추가한다:

```js
const GRADE_TIMETABLE = {
  "1": [
    { block: "순환기 1", startDate: "2026-04-07", endDate: "2026-05-29" },
    { block: "순환기 2", startDate: "2026-06-01", endDate: "2026-06-12" },
    // … 블록 추가
  ],
  "2": [ /* 본과 2학년 블록 목록 */ ],
  "3": [ /* 본과 3학년 블록 목록 */ ],
  "4": [ /* 본과 4학년 블록 목록 */ ],
};
```

각 블록 항목 필드:

| 필드 | 타입 | 설명 |
|------|------|------|
| `block` | string | 블록 이름 (예: "순환기 2") |
| `startDate` | "YYYY-MM-DD" | 블록 시작일 |
| `endDate` | "YYYY-MM-DD" | 블록 종료일 |

#### 1-3. 자동 세션 계산 로직

`function resolveSessionFromGrade(grade)` 함수를 `app.js`에 신규 작성:

1. `GRADE_TIMETABLE[grade]`에서 오늘 날짜(`new Date()`)가 `startDate ≤ today ≤ endDate`에 해당하는 블록을 탐색한다.
2. 일치하는 블록을 찾으면:
   - `LECTURES` 배열에서 해당 블록 날짜 범위의 차시만 필터링하여 활성 커리큘럼으로 설정한다.
   - 헤더 제목(`<h1>`)과 `<title>` 태그를 블록명으로 동적 갱신한다.
   - `localStorage.setItem('activeBlock', block)`으로 저장한다.
3. 일치 블록이 없으면(방학·시험 기간):
   - "현재 강의 블록이 없습니다. 시험 또는 방학 기간입니다." 안내 배너를 표시하고 마지막 활성 블록 데이터를 읽기 전용으로 유지한다.

#### 1-4. 날짜 진도 자동 스크롤

세션 설정 직후:
- 오늘 날짜에 해당하는 커리큘럼 아코디언 항목을 자동으로 펼친다 (기존 `openAccordion()` 활용).
- `element.scrollIntoView({ behavior: 'smooth', block: 'start' })`로 해당 섹션으로 스크롤한다.
- 오늘 날짜 차시가 없으면 가장 가까운 미래 수업일 항목을 펼친다.

---

## 2. 이전 기록 열람 패널

### 기능 요약

날짜별 학습 스냅샷을 누적 저장하고, UI에서 달력·타임라인 형태로 과거 세션 기록을 열람할 수 있는 기능.

### 상세 명세

#### 2-1. 스냅샷 저장 구조

`localStorage` 키 `studyHistory`에 아래 구조의 배열을 JSON 문자열로 저장:

```js
// studyHistory: Array<DailySnapshot>
{
  date: "2026-06-02",           // YYYY-MM-DD
  totalXp: 480,                 // 해당일 종료 시 누적 XP
  xpGained: 60,                 // 해당일 획득 XP
  streak: 3,                    // 해당일 스트릭 값
  completedEssential: 8,        // 완료한 필수 항목 수
  totalEssential: 10,           // 전체 필수 항목 수
  reviewCount: 2,               // 누적 강의록 회독 수
  quizCount: 1,                 // 누적 퀴즈 수
  blockName: "순환기 2"          // 활성 블록명
}
```

저장 시점:
- 새벽 4시 롤오버(기존 `checkDayRollover()`) 직전에 당일 스냅샷을 배열 앞에 `unshift`한다.
- 최대 90개 항목(약 3개월)만 유지하고 초과분은 `pop()`으로 제거한다.

#### 2-2. 기록 열람 UI

**진입 방법**: 설정(⚙️) 모달 내 "📂 이전 학습 기록 보기" 버튼 클릭 시 별도 슬라이드업 패널 또는 모달로 표시.

**패널 레이아웃**:

```
[ 📂 이전 학습 기록 ]                             [✕]
──────────────────────────────────────────────────
 2026-06-02  순환기 2     +60 XP  8/10 완료  🔥3
 2026-06-01  순환기 2     +40 XP  5/10 완료  🔥2
 2026-05-29  순환기 1    +120 XP 10/10 완료  🔥1
 …
──────────────────────────────────────────────────
 [더 불러오기]  (10개씩 페이지네이션)
```

각 행 클릭 시 상세 팝오버로 확장:
- 해당일 완료한 개별 강의 차시 목록
- 교시별 완료 여부 체크 아이콘
- 획득 XP 내역 (필수·보너스·회독·퀴즈 분류)

#### 2-3. 구현 위치

- HTML: `settings-modal` `<div>` 내부 `modal-section-divider` 항목으로 추가
- JS: `renderHistoryPanel()` 함수 신규 작성, `open-settings-btn` 클릭 이벤트에서 호출
- CSS: `.history-row`, `.history-detail-popover` 클래스 신규 추가 (기존 `.sync-code-box` 스타일 참조)

---

## 3. 교시별 족보 드라이브 연결 버튼

### 기능 요약

헤더의 기존 구글 드라이브 버튼(단일 폴더 링크)을 **교시별로 분리된 족보 드라이브 폴더**에 연결되도록 개선한다. 버튼 클릭 시 현재 활성 교시(period)에 맞는 드라이브 폴더로 바로 이동한다.

### 상세 명세

#### 3-1. 드라이브 폴더 매핑 데이터

`app.js`에 `DRIVE_LINKS` 상수 추가:

```js
const DRIVE_LINKS = {
  default: "https://drive.google.com/drive/folders/1M1LIAxaTtbW-dmcTGB1RxfelF6TBZqWw",
  byPeriod: {
    1: "https://drive.google.com/drive/folders/[교시1_폴더_ID]",
    2: "https://drive.google.com/drive/folders/[교시2_폴더_ID]",
    3: "https://drive.google.com/drive/folders/[교시3_폴더_ID]",
    4: "https://drive.google.com/drive/folders/[교시4_폴더_ID]",
    5: "https://drive.google.com/drive/folders/[교시5_폴더_ID]",
    6: "https://drive.google.com/drive/folders/[교시6_폴더_ID]",
    7: "https://drive.google.com/drive/folders/[교시7_폴더_ID]",
    8: "https://drive.google.com/drive/folders/[교시8_폴더_ID]",
  }
};
```

> `[교시N_폴더_ID]`는 실제 구글 드라이브 폴더 ID로 교체 필요.

#### 3-2. 헤더 버튼 동작 변경

현재 `index.html` 39번째 줄의 드라이브 `<a>` 태그를 `<button id="drive-btn">` 으로 교체하고, JS에서 클릭 핸들러로 처리:

```js
document.getElementById('drive-btn').addEventListener('click', () => {
  const activePeriod = getCurrentActivePeriod(); // 오늘 현재 교시 반환 함수
  const url = DRIVE_LINKS.byPeriod[activePeriod] ?? DRIVE_LINKS.default;
  window.open(url, '_blank', 'noopener,noreferrer');
});
```

#### 3-3. 교시 드롭다운 선택 (선택적 UX 개선)

버튼에 롱프레스(500ms) 또는 우클릭 시 교시 선택 팝오버를 표시하여 원하는 교시 드라이브 폴더로 직접 이동:

```
[ 드라이브 🗂 ▾ ]
──────────────────
  1교시 족보
  2교시 족보
  3교시 족보
  …
  8교시 족보
──────────────────
  전체 폴더 열기
```

#### 3-4. `getCurrentActivePeriod()` 구현

1. 오늘 날짜(`getAppDate()` 기준)의 `LECTURES` 항목 중 아직 필수 완료가 안 된 첫 번째 차시의 `period`를 반환한다.
2. 모두 완료되었거나 해당 날짜 강의가 없으면 `null`을 반환하고 `DRIVE_LINKS.default`를 사용한다.

---

## 4. 닉네임으로 타 사용자 정보 조회

### 기능 요약

사용자가 닉네임을 설정하면 Supabase에 닉네임과 함께 진도 데이터를 저장하고, 다른 사람의 닉네임을 입력하여 상대방의 공개 학습 현황(레벨, XP, 완료율, 스트릭)을 조회할 수 있는 기능.

### 상세 명세

#### 4-1. Supabase 테이블 스키마 변경

기존 `study_sync` 테이블에 `nickname` 컬럼 추가, 또는 닉네임 전용 공개 테이블 신규 생성:

```sql
-- 닉네임 기반 공개 프로필 테이블 신규 생성 (기존 study_sync와 별도)
create table study_profiles (
  nickname       text primary key,
  sync_code      text not null,           -- 연결된 6자리 동기화 코드
  display_name   text not null,           -- 화면 표시용 이름
  level          int default 1,
  total_xp       int default 0,
  streak         int default 0,
  essential_pct  numeric(5,2) default 0,  -- 필수 완료율 (0~100)
  block_name     text default '',
  updated_at     timestamptz default now()
);

alter table study_profiles enable row level security;
create policy "Public read" on study_profiles for select using (true);
create policy "Owner write" on study_profiles for all
  using (sync_code = current_setting('app.sync_code', true));
```

> 기존 `study_sync` 테이블을 쓰는 사용자가 있으므로 테이블을 분리하여 하위 호환성을 유지한다.

#### 4-2. 닉네임 설정 UI

설정(⚙️) 모달의 "동기화 코드" 섹션 하단에 닉네임 입력 폼 추가:

```html
<div class="form-group">
  <label for="nickname-input">나의 닉네임 (공개 프로필용)</label>
  <input type="text" id="nickname-input" placeholder="예: cardio_master" maxlength="20"
         pattern="[a-zA-Z0-9가-힣_\-]+" title="영문·한글·숫자·_·- 만 허용">
</div>
<button class="btn-primary" id="save-nickname-btn">닉네임 저장 및 프로필 공개</button>
```

저장 시 동작:
1. `localStorage.setItem('userNickname', nickname)` 로컬 저장.
2. Supabase `study_profiles` 테이블에 현재 레벨·XP·스트릭·완료율 upsert.
3. 성공 시 토스트 메시지: "닉네임 [xxx]로 프로필이 공개되었습니다!"

자동 업로드 시점: 기존 `generateSyncCode()` / `pushSyncData()` 실행 시 동시에 `study_profiles` upsert 수행.

#### 4-3. 타 사용자 조회 UI

설정 모달 하단 "👥 친구 진도 조회" 섹션 추가:

```html
<div class="modal-section-divider">👥 친구 진도 조회</div>
<div class="form-group">
  <label for="peer-nickname-input">친구 닉네임 입력</label>
  <input type="text" id="peer-nickname-input" placeholder="친구의 닉네임 입력" maxlength="20">
</div>
<button class="btn-secondary" id="lookup-peer-btn">🔍 조회하기</button>
<div id="peer-profile-result" class="peer-profile-card" style="display:none;">
  <!-- JS 동적 렌더링 -->
</div>
```

조회 결과 카드 레이아웃 (`peer-profile-card`):

```
┌──────────────────────────────────────────────┐
│  👤 cardio_master          순환기 2 진행 중   │
│  ─────────────────────────────────────────── │
│  Lv.5  순환기 전공의 🩺    XP: 1,240         │
│  필수 완료율: ████████░░ 78%                  │
│  연속 스트릭: 🔥 5일                          │
│  마지막 업데이트: 5분 전                       │
└──────────────────────────────────────────────┘
```

#### 4-4. 조회 함수 구현

`async function fetchPeerProfile(nickname)` 신규 작성:

```js
async function fetchPeerProfile(nickname) {
  const url = getSupabaseUrl();   // 기존 함수 재사용
  const key = getSupabaseKey();   // 기존 함수 재사용
  if (!url || !key) {
    showToast('프라이빗 Supabase 설정이 필요합니다.');
    return null;
  }
  const res = await fetch(
    `${url}/rest/v1/study_profiles?nickname=eq.${encodeURIComponent(nickname)}&select=*`,
    { headers: { apikey: key, Authorization: `Bearer ${key}` } }
  );
  const data = await res.json();
  return data[0] ?? null;
}
```

- 닉네임 미존재 시: "해당 닉네임의 사용자를 찾을 수 없습니다." 메시지 표시.
- 네트워크 오류 시: 기존 `showToast()` 함수로 에러 안내.

#### 4-5. 프라이버시 고려 사항

- 조회 가능한 정보: 레벨, XP, 완료율, 스트릭, 블록명, 마지막 업데이트 시각만 공개.
- 개별 차시 체크 내역, 동기화 코드, Supabase 연결 정보는 절대 노출하지 않는다.
- 닉네임 저장 버튼 옆에 "공개 범위 안내" 토글 텍스트를 작게 표시한다.

---

## 5. 공통 구현 사항

### 5-1. 설정 모달 섹션 순서 (최종 권장)

```
[⚙️ 백업 및 기기 간 동기화 설정]
  1. 동기화 코드 박스 (기존 유지)
  2. 동기화 코드 입력/생성/불러오기 (기존 유지)
  3. 닉네임 설정 (신규 — Feature 4)
  4. 프라이빗 Supabase 설정 (기존 유지)
  ─────────────────────────────────
  5. 학습 환경 — 학년 변경 (신규 — Feature 1)
  6. 이전 학습 기록 보기 (신규 — Feature 2)
  7. 친구 진도 조회 (신규 — Feature 4)
  ─────────────────────────────────
  8. 앱 설치 안내 (기존 유지)
  9. 학습 항목 커스텀 설정 (기존 유지)
  10. 데이터 초기화 (기존 유지)
```

### 5-2. localStorage 키 목록 (전체)

| 키 | 용도 | 신규 여부 |
|----|------|-----------|
| `studyData` | 기존 체크·XP·스트릭 | 기존 |
| `syncCode` | 6자리 동기화 코드 | 기존 |
| `supabaseUrl` / `supabaseKey` | Supabase 연결 정보 | 기존 |
| `customEssentialItems` / `customExtraItems` | 커스텀 항목 | 기존 |
| `selectedGrade` | 선택 학년 | **신규** |
| `activeBlock` | 현재 활성 블록명 | **신규** |
| `studyHistory` | 날짜별 스냅샷 배열 (최대 90개) | **신규** |
| `userNickname` | 내 닉네임 | **신규** |

### 5-3. 개발 우선순위 (권장)

| 순서 | 기능 | 이유 |
|------|------|------|
| 1 | Feature 3 — 교시별 드라이브 버튼 | 드라이브 폴더 ID만 확보되면 즉시 구현 가능, 사용 빈도 높음 |
| 2 | Feature 1 — 학년 입력 세션 설정 | 다학년 공유 시 바로 필요한 기능 |
| 3 | Feature 2 — 이전 기록 열람 | 로컬스토리지 기반, Supabase 불필요 |
| 4 | Feature 4 — 닉네임 사용자 조회 | Supabase 테이블 스키마 변경 필요로 최후 작업 권장 |

---

> 이 문서는 향후 구현 시 참고용 명세이며, 실제 드라이브 폴더 ID 및 Supabase 프로젝트 URL·Key는 구현 시점에 직접 기입해야 합니다.
