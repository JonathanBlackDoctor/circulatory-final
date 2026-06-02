# 🩺 순환기 2 공부 진도 체크표 (Study Progress Tracker)

이 웹 애플리케이션은 의과대학 **순환기 2** 블록 강의 일정을 스마트하게 관리하고, 강력한 학습 동기부여를 유도할 수 있도록 설계된 **차분한 파스텔 & 미니멀 테마**의 게이미피케이션 학습 관리기(SPA)입니다.

---

## ✨ 핵심 핵심 기능 요약

1. **새벽 4시 기준 롤오버 (4 AM Deadlines)**: 
   - 의대생의 공부 패턴을 반영하여 강의 당일 완료의 기한을 **익일 새벽 4시**로 판정합니다.
   - 마감 자정 타이머가 실시간 카운트다운을 제공하여 강력한 기한 준수 자극을 줍니다. (마감 3시간 이내 도달 시 심장 박동 모션 연출)

2. **RPG 캐릭터 레벨업 & 칭호**:
   - 필수 단계 완료 및 복습 행동을 할 때마다 경험치(XP)를 획득하여 레벨업합니다.
   - **2배 Same-Day 보너스**: 수업한 당일(새벽 4시 전) 필수 단계를 완료하면 **2배 보너스 XP(+40 XP)**를 획득합니다! 기한이 지난 후 완료 시 기본 XP(+20 XP)만 부여됩니다.
   - **무한 회독 및 퀴즈 성장**: 강의록 회독(+50 XP), 추가 퀴즈 완료(+30 XP)를 통해 무한히 경험치를 추가 획득하여 학위를 높일 수 있습니다. (예과 의대생 🌱 $\rightarrow$ 본과 임상 실습생 🔎 $\rightarrow$ 순환기 전문의 🩺 등)

3. **연속 데일리 스트릭 (Streak)**:
   - 매일 강의 필수 단계를 1개라도 완료하면 따뜻한 스트릭 불꽃이 켜집니다.
   - 하루라도 공부하지 않고 새벽 4시를 넘기면 불꽃이 꺼져 초기화됩니다.

4. **체크완료 파티클 & 사운드 피드백**:
   - 체크박스 클릭 시 클릭 지점에서 예쁜 파스텔톤 컨페티(Confetti) 폭죽이 화려하게 분출됩니다.
   - **Web Audio API**: 외부 오디오 파일 다운로드 문제 없이, 브라우저가 직접 맑고 경쾌한 체크 성공 효과음과 화려한 레벨업 아르페지오 멜로디를 자체 합성하여 재생합니다 (설정에서 음소거 가능).

5. **캘린더 잔디밭 (Heatmap Contribution Map)**:
   - 전체 9개 학습 일정의 필수 진척도(0% ~ 100%)에 따라 깃허브 스타일 파스텔톤 잔디가 심어집니다.
   - 잔디를 클릭하면 해당 날짜의 아코디언이 열리며 즉시 화면 스크롤이 이동합니다.

6. **6자리 동기화 코드 (Cross-Device Sync)**:
   - 모바일과 PC 기기 간 데이터 공유를 6자리 난수 코드 하나로 해결합니다.
   - **프라이빗 Supabase 연동 지원**: 기본 공용 Key-Value 동기화 외에도 설정 탭에서 개인의 무료 Supabase 데이터베이스 URL & Key를 입력하면 완전히 개인 소유의 무제한 무료 보안 클라우드 동기화망을 활용할 수 있습니다.

---

## 🛠️ 기기 간 동기화용 Supabase 테이블 SQL 가이드 (고급 설정 시)

나만의 프라이빗 Supabase 데이터베이스를 사용하려면 [Supabase](https://supabase.com)에서 무료 프로젝트 생성 후 SQL Editor에서 아래 명령어를 실행해 테이블을 만드세요:

```sql
create table study_sync (
  sync_code text primary key,
  study_data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Row Level Security (RLS) 비활성화 또는 Public INSERT/SELECT/UPDATE 권한 허용
alter table study_sync enable row level security;
create policy "Allow public access" on study_sync for all using (true);
```

이후 앱 내 설정(`⚙️`)에서 발급받은 **URL**과 **Anon Key**를 붙여넣으면 끝입니다.

---

## 🚀 로컬 실행 및 배포 방법

### 1. 로컬에서 실행하기
- 이 프로젝트는 순수 HTML + CSS + JS (Zero Build) 애플리케이션입니다.
- 폴더 내의 `index.html` 파일을 크롬 등 브라우저로 더블 클릭해 실행하거나 Live Server Extension 등으로 띄워 즉시 사용할 수 있습니다.

### 2. 웹 배포 방법 (무료 정적 호스팅)
- **Vercel**: GitHub 저장소 연결 또는 CLI를 통해 `vercel` 명령어로 10초 만에 배포 가능.
- **GitHub Pages**: 리포지토리의 Settings > Pages에서 `main` 브랜치를 지정하여 바로 무료 배포 가능.
- **Netlify**: 드래그 앤 드롭 방식으로 폴더 전체를 업로드하여 웹 배포 가능.
