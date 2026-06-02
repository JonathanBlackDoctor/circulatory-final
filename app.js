/**
 * 순환기 2 공부 진도 체크표 핵심 비즈니스 로직 (app.js)
 * 게이미피케이션(XP, 레벨, 스트릭), 당일 보너스 계산(4AM), 통계 산출, 컨페티 연출, 클라우드 동기화 포함
 */

// ==========================================================================
// 1. 전체 교육 과정 강의 데이터 (총 40차시 수록)
// ==========================================================================
const LECTURES = [
  // 6월 1일 (5개 차시)
  { id: "0601-1", date: "2026-06-01", period: 1, title: "혈관질환 1", professor: "조원현" },
  { id: "0601-2", date: "2026-06-01", period: 2, title: "혈관질환 2", professor: "조원현" },
  { id: "0601-3", date: "2026-06-01", period: 3, title: "부정맥약물", professor: "장정희" },
  { id: "0601-4", date: "2026-06-01", period: 4, title: "피드백", professor: "이희정(내과)" },
  { id: "0601-8", date: "2026-06-01", period: 8, title: "대동맥질환", professor: "조윤경" },

  // 6월 2일 (6개 차시)
  { id: "0602-1", date: "2026-06-02", period: 1, title: "혈관질환 3", professor: "조원현" },
  { id: "0602-2", date: "2026-06-02", period: 2, title: "혈관질환 4", professor: "조원현" },
  { id: "0602-5", date: "2026-06-02", period: 5, title: "허혈성 심질환", professor: "황일선" },
  { id: "0602-6", date: "2026-06-02", period: 6, title: "대동맥류 및 박리의 병리를 설명할 수 있고, 말초혈관질환을 나열할 수 있다.", professor: "황일선" },
  { id: "0602-7", date: "2026-06-02", period: 7, title: "대동맥판막 질환", professor: "김형섭" },
  { id: "0602-8", date: "2026-06-02", period: 8, title: "승모판막 질환", professor: "김형섭" },

  // 6월 4일 (9개 차시)
  { id: "0604-1", date: "2026-06-04", period: 1, title: "심부전 1", professor: "이철현" },
  { id: "0604-2", date: "2026-06-04", period: 2, title: "심부전 2", professor: "이철현" },
  { id: "0604-3", date: "2026-06-04", period: 3, title: "심장종양", professor: "김인철" },
  { id: "0604-4", date: "2026-06-04", period: 4, title: "심장이식", professor: "김인철" },
  { id: "0604-5", date: "2026-06-04", period: 5, title: "고혈압 1", professor: "윤혁준" },
  { id: "0604-6", date: "2026-06-04", period: 6, title: "고혈압 2", professor: "윤혁준" },
  { id: "0604-7", date: "2026-06-04", period: 7, title: "안정형 협심증 1", professor: "윤혁준" },
  { id: "0604-8", date: "2026-06-04", period: 8, title: "안정형 협심증 2", professor: "윤혁준" },

  // 6월 5일 (3개 차시)
  { id: "0605-1", date: "2026-06-05", period: 1, title: "급성관상동맥증후군 1", professor: "남창욱" },
  { id: "0605-2", date: "2026-06-05", period: 2, title: "급성관상동맥증후군 2", professor: "남창욱" },
  { id: "0605-3", date: "2026-06-05", period: 3, title: "급성관상동맥증후군 3", professor: "남창욱" },

  // 6월 8일 (2개 차시)
  { id: "0608-3", date: "2026-06-08", period: 3, title: "심근질환과 폐성심 1", professor: "이희정(내과)" },
  { id: "0608-4", date: "2026-06-08", period: 4, title: "심근질환과 폐성심 2", professor: "이희정(내과)" },

  // 6월 9일 (3개 차시)
  { id: "0609-2", date: "2026-06-09", period: 2, title: "협심증약물", professor: "이성용" },
  { id: "0609-3", date: "2026-06-09", period: 3, title: "고혈압약물", professor: "이성용" },
  { id: "0609-6", date: "2026-06-09", period: 6, title: "심낭질환", professor: "이희정(내과)" },

  // 6월 10일 (8개 차시)
  { id: "0610-1", date: "2026-06-10", period: 1, title: "소아심장질환", professor: "최희정" },
  { id: "0610-2", date: "2026-06-10", period: 2, title: "선천성 심혈관 질환 1", professor: "최희정" },
  { id: "0610-3", date: "2026-06-10", period: 3, title: "선천성 심혈관 질환 2", professor: "최희정" },
  { id: "0610-4", date: "2026-06-10", period: 4, title: "선천성 심혈관 질환 3", professor: "최희정" },
  { id: "0610-5", date: "2026-06-10", period: 5, title: "구조적 심질환 중재술 1", professor: "이철현" },
  { id: "0610-6", date: "2026-06-10", period: 6, title: "구조적 심질환 중재술 2", professor: "이철현" },
  { id: "0610-7", date: "2026-06-10", period: 7, title: "관상동맥질환 및 심낭질환의 수술", professor: "송경섭" },

  // 6월 11일 (4개 차시)
  { id: "0611-1", date: "2026-06-11", period: 1, title: "대동맥질환 심장 종양의 수술", professor: "김윤석" },
  { id: "0611-2", date: "2026-06-11", period: 2, title: "심부전약물", professor: "장정희" },
  { id: "0611-3", date: "2026-06-11", period: 3, title: "고지혈증 약물", professor: "장정희" },
  { id: "0611-4", date: "2026-06-11", period: 4, title: "판막질환의 수술", professor: "장우성" },

  // 6월 12일 (2개 차시)
  { id: "0612-1", date: "2026-06-12", period: 1, title: "선천성 심혈관질환의 수술 1", professor: "장우성" },
  { id: "0612-2", date: "2026-06-12", period: 2, title: "선천성 심혈관질환의 수술 2", professor: "장우성" }
];

// 필수 5단계 상수
const ESSENTIAL_KEYS = ['readOverview', 'scanJokbo', 'flashcard', 'easyQuiz', 'solveJokbo'];
const KEY_LABELS = {
  readOverview: '개요 읽기',
  scanJokbo: '족보 훑기',
  flashcard: '플래시카드',
  easyQuiz: '쉬운 퀴즈',
  solveJokbo: '족보 풀기'
};

// ==========================================================================
// 2. 글로벌 상태 및 로컬 스토리지 초기화
// ==========================================================================
let state = {
  completedEssentials: {}, // { lectureId: { stepKey: timestamp/true } }
  extraReviews: {},       // { lectureId: count }
  extraQuizzes: {},       // { lectureId: count }
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: '',     // 스트릭 계산용 마지막 활동 날짜 (YYYY-MM-DD)
  customSupabase: { url: '', key: '' },
  syncCode: ''
};

// 퍼블릭 KVDB 버킷 세팅 (동기화용)
const PUBLIC_KVDB_URL = 'https://kvdb.io/K9m8N2x4p6Q8vW2z/';

// 로컬 스토리지 키
const LOCAL_STORAGE_KEY = 'study_tracker_state_v1';

function loadState() {
  const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (saved) {
    try {
      state = JSON.parse(saved);
    } catch (e) {
      console.error("데이터 로드 오류, 상태 초기화", e);
    }
  }

  // 필수 체크 항목 디폴트값 및 호환성 처리
  if (!state.essentialItems) {
    state.essentialItems = [
      { id: 'readOverview', label: '개요 읽기', xpSameDay: 40, xpLate: 20 },
      { id: 'scanJokbo', label: '족보 훑기', xpSameDay: 40, xpLate: 20 },
      { id: 'flashcard', label: '플래시카드', xpSameDay: 40, xpLate: 20 },
      { id: 'easyQuiz', label: '쉬운 퀴즈', xpSameDay: 40, xpLate: 20 },
      { id: 'solveJokbo', label: '족보 풀기', xpSameDay: 40, xpLate: 20 }
    ];
  }

  // 무한 추가 항목 디폴트값 및 호환성 처리
  if (!state.extraItems) {
    state.extraItems = [
      { id: 'review', label: '강의록 회독', xp: 50 },
      { id: 'quiz', label: '추가 퀴즈', xp: 30 }
    ];
  }

  // 추가 항목 값 디폴트 및 마이그레이션 처리
  if (!state.extraValues) {
    state.extraValues = {};
    LECTURES.forEach(lec => {
      const revCount = state.extraReviews?.[lec.id] || 0;
      const qzCount = state.extraQuizzes?.[lec.id] || 0;
      if (revCount > 0 || qzCount > 0) {
        state.extraValues[lec.id] = {};
        if (revCount > 0) state.extraValues[lec.id]['review'] = revCount;
        if (qzCount > 0) state.extraValues[lec.id]['quiz'] = qzCount;
      }
    });
  }

  // 레벨 계산 보장
  calculateLevel();
}

function saveState() {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
}

// ==========================================================================
// 3. 4AM 자정 룰 및 데드라인 시간 계산 로직
// ==========================================================================
/**
 * 4AM 룰에 따른 현재 '학습적 기준 날짜' 구하기
 * 새벽 4시 이전이면 전날을 활성일로 간주
 */
function getAcademicDate(dateObj = new Date()) {
  const d = new Date(dateObj);
  const hour = d.getHours();
  if (hour < 4) {
    d.setDate(d.getDate() - 1);
  }
  return formatDateString(d);
}

function formatDateString(d) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * 특정 강의 날짜의 데드라인 타임스탬프 구하기
 * 데드라인은 강의 당일의 다음날 새벽 4시
 * 예: 6월 1일 강의 -> 6월 2일 04:00:00
 */
function getDeadlineTime(lectureDateStr) {
  const parts = lectureDateStr.split('-');
  const year = parseInt(parts[0]);
  const month = parseInt(parts[1]) - 1;
  const day = parseInt(parts[2]);

  // 다음날 설정
  const deadline = new Date(year, month, day + 1, 4, 0, 0, 0);
  return deadline.getTime();
}

/**
 * 당일 완료(Same-Day) 여부 체크
 * 강의 날짜 기준 익일 새벽 4시 이전에 완료했는지 판단
 */
function isSameDayCompletion(lectureDateStr, completionTimeStr) {
  if (!completionTimeStr) return false;
  const compTime = new Date(completionTimeStr).getTime();
  const deadline = getDeadlineTime(lectureDateStr);
  return compTime <= deadline;
}

// ==========================================================================
// 4. 경험치(XP), 레벨 및 스트릭 계산 엔진
// ==========================================================================
const XP_SAME_DAY = 40;     // 당일 완료 XP (보너스 2배 적용)
const XP_LATE = 20;         // 지각 완료 XP (기본)
const XP_EXTRA_REVIEW = 50; // 강의록 회독 XP
const XP_EXTRA_QUIZ = 30;   // 추가 퀴즈 XP
const XP_PER_LEVEL = 200;   // 1 레벨업에 필요한 XP (동기부여 극대화를 위해 1000에서 200으로 전격 인하!)

function calculateTotalXP() {
  let totalXP = 0;

  // 1. 필수 단계 XP
  LECTURES.forEach(lec => {
    const completions = state.completedEssentials[lec.id] || {};
    state.essentialItems.forEach(item => {
      const completedTime = completions[item.id];
      if (completedTime) {
        if (isSameDayCompletion(lec.date, completedTime)) {
          totalXP += (item.xpSameDay !== undefined ? item.xpSameDay : 40);
        } else {
          totalXP += (item.xpLate !== undefined ? item.xpLate : 20);
        }
      }
    });

    // 2. 추가 항목 XP
    state.extraItems.forEach(item => {
      const count = state.extraValues[lec.id]?.[item.id] || 0;
      totalXP += count * (item.xp !== undefined ? item.xp : 0);
    });
  });

  state.xp = totalXP;
}

function calculateLevel() {
  calculateTotalXP();
  const newLevel = Math.floor(state.xp / XP_PER_LEVEL) + 1;
  if (newLevel > state.level) {
    state.level = newLevel;
    triggerLevelUpEffect();
  } else {
    state.level = newLevel;
  }
}

function triggerLevelUpEffect() {
  // 1. 레벨업 차임벨 재생
  if (window.studyAudio) window.studyAudio.playLevelUp();

  // 2. 모달/토스트 연출
  const toast = document.getElementById('level-up-toast');
  if (toast) {
    document.getElementById('toast-level-num').innerText = state.level;
    document.getElementById('toast-title-num').innerText = getLevelTitle(state.level);
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }

  // 3. 화면 가득 사방에서 폭죽 연출
  triggerConfettiExplosion(5);
}

function getLevelTitle(lvl) {
  if (lvl >= 20) return "순환기학과 교수 🩺";
  if (lvl >= 17) return "순환기 펠로우 (전임의) 🥼";
  if (lvl >= 13) return "순환기 레지던트 (전공의) 📋";
  if (lvl >= 9) return "순환기 인턴 🏥";
  if (lvl >= 5) return "본과 임상 실습생 🔎";
  if (lvl >= 2) return "본과 의대생 📖";
  return "예과 의대생 🌱";
}

/**
 * 스트릭(Streak) 점화 로직
 * 매일 필수 5단계 중 1개 항목 이상이라도 체크하면 연속으로 활성화
 */
function updateStreak() {
  const academicToday = getAcademicDate(); // 4AM 기준 오늘
  
  // 전체 완료 기록 중 체크 완료된 고유 '완료 작동 실제 날짜(4AM 보정)' 세트 생성
  const activeDays = new Set();
  
  LECTURES.forEach(lec => {
    const completions = state.completedEssentials[lec.id] || {};
    state.essentialItems.forEach(item => {
      const completedTime = completions[item.id];
      if (completedTime) {
        // 실제 작동한 시각을 4AM 보정하여 학술적 날짜로 변환
        const activeDay = getAcademicDate(new Date(completedTime));
        activeDays.add(activeDay);
      }
    });
  });

  const sortedDays = Array.from(activeDays).sort((a, b) => new Date(a) - new Date(b));
  
  if (sortedDays.length === 0) {
    state.streak = 0;
    return;
  }

  // 연속성 계산
  let currentStreak = 0;
  let tempStreak = 0;
  let prevDate = null;

  for (let i = 0; i < sortedDays.length; i++) {
    const curDate = new Date(sortedDays[i]);
    if (prevDate === null) {
      tempStreak = 1;
    } else {
      const diffTime = Math.abs(curDate - prevDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        tempStreak++;
      } else if (diffDays > 1) {
        // 연속이 끊김
        tempStreak = 1;
      }
    }
    prevDate = curDate;
  }

  // 오늘 또는 어제 날짜가 마지막 성과에 포함되는지 확인 (불꽃 유지 조건)
  const todayDate = new Date(academicToday);
  const yesterdayDate = new Date(todayDate);
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  
  const yesterdayStr = formatDateString(yesterdayDate);
  
  const hasToday = activeDays.has(academicToday);
  const hasYesterday = activeDays.has(yesterdayStr);

  if (hasToday || hasYesterday) {
    state.streak = tempStreak;
  } else {
    state.streak = 0; // 연속 끊김
  }

  // 마지막 작동일 갱신
  state.lastActiveDate = academicToday;
}

// ==========================================================================
// 5. 캔버스 파티클(폭죽 - Confetti) 연출 효과
// ==========================================================================
let confettiParticles = [];
let canvas, ctxConfetti;

function initConfetti() {
  canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  ctxConfetti = canvas.getContext('2d');
  resizeConfettiCanvas();
  window.addEventListener('resize', resizeConfettiCanvas);
}

function resizeConfettiCanvas() {
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
}

class ConfettiParticle {
  constructor(x, y, isExplosion = false) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 8 + 4;
    // 파스텔 톤 색상 세트
    const colors = ['#FFC2D1', '#FFE5EC', '#E8E3F5', '#E2F5E9', '#E1F0F7', '#FFE8CC'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
    
    if (isExplosion) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - Math.random() * 3;
    } else {
      this.vx = Math.random() * 4 - 2;
      this.vy = Math.random() * -5 - 3;
    }
    
    this.gravity = 0.2;
    this.alpha = 1;
    this.decay = Math.random() * 0.02 + 0.015;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += this.gravity;
    this.alpha -= this.decay;
  }

  draw() {
    ctxConfetti.save();
    ctxConfetti.globalAlpha = this.alpha;
    ctxConfetti.fillStyle = this.color;
    ctxConfetti.beginPath();
    ctxConfetti.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctxConfetti.fill();
    ctxConfetti.restore();
  }
}

function animateConfetti() {
  if (!ctxConfetti) return;
  ctxConfetti.clearRect(0, 0, canvas.width, canvas.height);
  
  confettiParticles = confettiParticles.filter(p => {
    p.update();
    p.draw();
    return p.alpha > 0;
  });
  
  requestAnimationFrame(animateConfetti);
}

// 클릭 지점에서 작은 폭죽 터뜨리기
function triggerCheckConfetti(x, y) {
  for (let i = 0; i < 20; i++) {
    confettiParticles.push(new ConfettiParticle(x, y, true));
  }
}

// 레벨업 시 대형 연쇄 폭죽 터뜨리기
function triggerConfettiExplosion(explosionsLeft = 3) {
  if (explosionsLeft <= 0) return;
  
  const rx = Math.random() * window.innerWidth;
  const ry = Math.random() * (window.innerHeight * 0.6) + (window.innerHeight * 0.2);
  
  for (let i = 0; i < 60; i++) {
    confettiParticles.push(new ConfettiParticle(rx, ry, true));
  }

  setTimeout(() => {
    triggerConfettiExplosion(explosionsLeft - 1);
  }, 350);
}

// ==========================================================================
// 6. 데이터 병합 & 클라우드/Supabase 연동 동기화 엔진
// ==========================================================================
/**
 * 6자리 난수 동기화 코드 생성
 */
function generateRandomSyncCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 오인 방지 문자 제외(I, O, 0, 1)
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

/**
 * 두 디바이스 진도 데이터 지능적 병합 (데이터 유실 방지)
 * - 두 데이터 중 완료된 항목은 모두 합집합으로 완료 유지.
 * - 완료 타임스탬프는 더 이른 시각(더 강력한 보너스 획득 기회) 또는 최신 완료 시각을 취합.
 * - 무한 회독과 무한 퀴즈 수는 최대값을 취합.
 */
function mergeProgressStates(local, remote) {
  const merged = { ...local };

  // 1. 필수 완료 합치기
  const allLecIds = new Set([
    ...Object.keys(local.completedEssentials || {}),
    ...Object.keys(remote.completedEssentials || {})
  ]);

  merged.completedEssentials = {};
  allLecIds.forEach(id => {
    const localLec = (local.completedEssentials && local.completedEssentials[id]) || {};
    const remoteLec = (remote.completedEssentials && remote.completedEssentials[id]) || {};
    
    merged.completedEssentials[id] = {};
    
    const allSteps = new Set([...Object.keys(localLec), ...Object.keys(remoteLec)]);
    allSteps.forEach(step => {
      const valL = localLec[step];
      const valR = remoteLec[step];
      
      if (valL && valR) {
        // 둘 다 완료된 경우, 완료일이 더 빠르거나 유효한 날짜 선택
        const timeL = new Date(valL).getTime();
        const timeR = new Date(valR).getTime();
        merged.completedEssentials[id][step] = timeL < timeR ? valL : valR;
      } else {
        merged.completedEssentials[id][step] = valL || valR;
      }
    });
  });

  // 2. 동적 추가 항목 값 합치기 (최댓값 적용)
  const allExtraLecIds = new Set([
    ...Object.keys(local.extraValues || {}),
    ...Object.keys(remote.extraValues || {})
  ]);
  merged.extraValues = {};
  allExtraLecIds.forEach(lecId => {
    merged.extraValues[lecId] = {};
    const localLec = local.extraValues?.[lecId] || {};
    const remoteLec = remote.extraValues?.[lecId] || {};
    const allItemIds = new Set([...Object.keys(localLec), ...Object.keys(remoteLec)]);
    allItemIds.forEach(itemId => {
      const valL = localLec[itemId] || 0;
      const valR = remoteLec[itemId] || 0;
      merged.extraValues[lecId][itemId] = Math.max(valL, valR);
    });
  });

  // 3. 기존 회독/퀴즈 수 합치기 (구버전 호환용)
  const allReviewIds = new Set([
    ...Object.keys(local.extraReviews || {}),
    ...Object.keys(remote.extraReviews || {})
  ]);
  merged.extraReviews = {};
  allReviewIds.forEach(id => {
    const valL = local.extraReviews[id] || 0;
    const valR = remote.extraReviews[id] || 0;
    merged.extraReviews[id] = Math.max(valL, valR);
  });

  const allQuizIds = new Set([
    ...Object.keys(local.extraQuizzes || {}),
    ...Object.keys(remote.extraQuizzes || {})
  ]);
  merged.extraQuizzes = {};
  allQuizIds.forEach(id => {
    const valL = local.extraQuizzes[id] || 0;
    const valR = remote.extraQuizzes[id] || 0;
    merged.extraQuizzes[id] = Math.max(valL, valR);
  });

  // 4. 동적 설정 병합 (설정이 있는 쪽 선택)
  merged.essentialItems = remote.essentialItems || local.essentialItems;
  merged.extraItems = remote.extraItems || local.extraItems;

  // 5. Supabase 연동 정보 복원
  merged.customSupabase = remote.customSupabase?.url ? remote.customSupabase : local.customSupabase;
  
  return merged;
}

/**
 * KVDB.io 클라우드 업로드
 */
async function uploadToCloudKV(code, payload) {
  const url = `${PUBLIC_KVDB_URL}${code}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    throw new Error('클라우드 업로드에 실패했습니다.');
  }
  return true;
}

/**
 * KVDB.io 클라우드 다운로드
 */
async function downloadFromCloudKV(code) {
  const url = `${PUBLIC_KVDB_URL}${code}`;
  const response = await fetch(url);
  if (response.status === 404) {
    throw new Error('유효하지 않거나 만료된 동기화 코드입니다.');
  }
  if (!response.ok) {
    throw new Error('서버 통신 실패');
  }
  return await response.json();
}

/**
 * 프라이빗 Supabase 클라우드 연동 (Pure REST API 호출)
 * - 테이블 구조: study_sync(sync_code text primary key, study_data jsonb, updated_at timestamp)
 */
async function supabaseSync(action, code, payload = null) {
  const { url, key } = state.customSupabase;
  if (!url || !key) return null;

  // 끝에 슬래시 제거 및 API 주소 포매팅
  const cleanUrl = url.replace(/\/$/, "");
  const targetUrl = `${cleanUrl}/rest/v1/study_sync?sync_code=eq.${code}`;

  const headers = {
    'apikey': key,
    'Authorization': `Bearer ${key}`,
    'Content-Type': 'application/json',
    'Prefer': 'resolution=merge-duplicates'
  };

  try {
    if (action === 'upload') {
      const record = {
        sync_code: code,
        study_data: payload,
        updated_at: new Date().toISOString()
      };
      
      // UPSERT 요청
      const res = await fetch(`${cleanUrl}/rest/v1/study_sync`, {
        method: 'POST',
        headers: {
          ...headers,
          'Prefer': 'return=minimal,resolution=merge-duplicates'
        },
        body: JSON.stringify(record)
      });
      return res.ok;
    } else if (action === 'download') {
      const res = await fetch(targetUrl, {
        method: 'GET',
        headers: headers
      });
      if (res.ok) {
        const rows = await res.json();
        if (rows && rows.length > 0) {
          return rows[0].study_data;
        }
      }
      return null;
    }
  } catch (e) {
    console.error("Supabase 동기화 통신 에러", e);
    throw new Error("Supabase 동기화 중 에러 발생: " + e.message);
  }
}

// 전역 동기화 통합 핸들러
async function syncPush() {
  if (!state.syncCode) {
    state.syncCode = generateRandomSyncCode();
  }
  
  const payload = {
    completedEssentials: state.completedEssentials,
    extraReviews: state.extraReviews,
    extraQuizzes: state.extraQuizzes,
    extraValues: state.extraValues,
    essentialItems: state.essentialItems,
    extraItems: state.extraItems,
    xp: state.xp,
    level: state.level,
    streak: state.streak,
    lastActiveDate: state.lastActiveDate
  };

  let success = false;
  
  // 1. 프라이빗 Supabase가 셋팅되어 있으면 우선적으로 사용
  if (state.customSupabase && state.customSupabase.url && state.customSupabase.key) {
    success = await supabaseSync('upload', state.syncCode, payload);
  } else {
    // 2. 세팅이 없다면 공용 KVDB.io에 무료 업로드
    success = await uploadToCloudKV(state.syncCode, payload);
  }
  
  if (success) {
    saveState();
  }
  return state.syncCode;
}

async function syncPull(code) {
  let remoteData = null;
  
  // 1. 프라이빗 Supabase가 셋팅되어 있으면 우선 사용
  if (state.customSupabase && state.customSupabase.url && state.customSupabase.key) {
    remoteData = await supabaseSync('download', code);
  }
  
  // 2. 없거나 데이터를 못 찾으면 공용 KVDB.io 검색
  if (!remoteData) {
    remoteData = await downloadFromCloudKV(code);
  }

  if (remoteData) {
    // 병합 수행
    state = mergeProgressStates(state, remoteData);
    state.syncCode = code;
    
    // 재계산 및 다시 로컬 보관
    calculateLevel();
    updateStreak();
    saveState();
    
    // UI 업데이트
    renderApp();
    
    // 시각 & 청각 효과
    if (window.studyAudio) window.studyAudio.playStreak();
    triggerConfettiExplosion(2);
    
    return true;
  }
  return false;
}

// ==========================================================================
// 7. 앱 UI 렌더링 & 인터랙션 리액티브 바인딩
// ==========================================================================
function renderApp() {
  renderXPAndLevel();
  renderStreak();
  renderTodayFocus();
  renderHeatmap();
  renderCurriculum();
}

function renderXPAndLevel() {
  document.getElementById('level-num').innerText = state.level;
  
  const titleName = getLevelTitle(state.level);
  document.getElementById('title-name').innerText = titleName;
  
  // 경험치 수치 및 바 계산 (1 레벨당 XP_PER_LEVEL XP)
  const levelMinXP = (state.level - 1) * XP_PER_LEVEL;
  const currentLevelXP = state.xp - levelMinXP;
  
  document.getElementById('xp-ratio-val').innerText = `${currentLevelXP} / ${XP_PER_LEVEL} XP`;
  
  // 비율 계산 및 채우기
  const xpPercent = Math.min(100, Math.max(0, (currentLevelXP / XP_PER_LEVEL) * 100));
  document.getElementById('xp-fill-bar').style.width = `${xpPercent}%`;
}

function renderStreak() {
  const streakNumEl = document.getElementById('streak-count-num');
  const streakFireEl = document.getElementById('streak-fire-icon');
  
  streakNumEl.innerText = state.streak;
  if (state.streak > 0) {
    streakFireEl.classList.add('active');
    streakFireEl.innerText = '🔥';
  } else {
    streakFireEl.classList.remove('active');
    streakFireEl.innerText = '✨';
  }
}

/**
 * 4AM 보정 기준으로 오늘 수강한 과목을 집중 목록으로 렌더링
 * 당일 필수 과목 완수를 강하게 푸시하기 위한 영역
 */
function renderTodayFocus() {
  const todayContainer = document.getElementById('today-lectures-list');
  const academicToday = getAcademicDate(); // 4AM 기준 "오늘" YYYY-MM-DD
  
  // 6월 달력 날짜 매핑 (2026-06-XX 형태로 변환)
  // 오늘 날짜가 커리큘럼 일정 중 존재하는지 필터링
  const todayLectures = LECTURES.filter(lec => lec.date === academicToday);
  
  if (todayLectures.length === 0) {
    todayContainer.innerHTML = `<div class="today-empty">📅 오늘은 공식 강의 일정이 없습니다. 이전 학습을 추가 복습하세요!</div>`;
    return;
  }
  
  todayContainer.innerHTML = '';
  todayLectures.forEach(lec => {
    const card = document.createElement('div');
    card.className = 'lecture-card';
    const completions = state.completedEssentials[lec.id] || {};
    
    card.innerHTML = `
      <div class="lecture-info">
        <div class="lecture-meta">
          <span class="lecture-period">⏱️ ${lec.period}교시 <span class="lecture-prof-badge">${lec.professor} 교수님</span></span>
          <span class="lecture-title">${lec.title}</span>
        </div>
        <span class="badge warning" style="font-size:0.7rem; background-color:var(--pastel-orange); color:var(--pastel-orange-text); padding: 2px 8px; border-radius:10px; font-weight:600;">당일 완료 XP 2배 적용 ⚡</span>
      </div>
      <div class="essential-steps-grid" data-lecture-id="${lec.id}">
        ${state.essentialItems.map(item => {
          const isDone = completions[item.id] ? 'checked' : '';
          const checkedAttr = isDone ? 'checked' : '';
          return `
            <label class="step-checkbox-label ${isDone}">
              <input type="checkbox" data-lec-id="${lec.id}" data-step="${item.id}" ${checkedAttr}>
              ${item.label}
            </label>
          `;
        }).join('')}
      </div>
    `;
    todayContainer.appendChild(card);
  });

  // 오늘 포커스 체크박스 변경 핸들러 부착
  todayContainer.querySelectorAll('input[type="checkbox"]').forEach(chk => {
    chk.addEventListener('change', handleStepCheckboxChange);
  });
}

/**
 * 캘린더 잔디밭 (Heatmap) 렌더링
 * 일자별 전체 필수 완료 강도 시각화
 */
function renderHeatmap() {
  const mapContainer = document.getElementById('heatmap-days-grid');
  mapContainer.innerHTML = '';

  // 전체 유니크한 커리큘럼 날짜 목록 (9개 수업일)
  const curriculumDates = Array.from(new Set(LECTURES.map(l => l.date))).sort();

  curriculumDates.forEach(dateStr => {
    // 해당 날짜 강의들
    const dayLecs = LECTURES.filter(l => l.date === dateStr);
    let totalSteps = dayLecs.length * state.essentialItems.length;
    let completedSteps = 0;

    dayLecs.forEach(lec => {
      const completions = state.completedEssentials[lec.id] || {};
      state.essentialItems.forEach(item => {
        if (completions[item.id]) completedSteps++;
      });
    });

    const completionPct = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
    
    // 잔디밭 레벨 등급 (0 ~ 4)
    let lvl = 0;
    if (completionPct > 0 && completionPct <= 25) lvl = 1;
    else if (completionPct > 25 && completionPct <= 50) lvl = 2;
    else if (completionPct > 50 && completionPct <= 75) lvl = 3;
    else if (completionPct > 75) lvl = 4;

    const formattedDate = dateStr.replace("2026-", "");
    const dateObj = new Date(dateStr);
    const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
    const dayKorean = dayNames[dateObj.getDay()];

    const tile = document.createElement('div');
    tile.className = `heatmap-day lvl-${lvl}`;
    tile.setAttribute('data-tooltip', `${formattedDate}(${dayKorean}) 필수 진척률 ${completionPct}% (${completedSteps}/${totalSteps})`);
    tile.innerHTML = `
      <span class="heatmap-day-label">${formattedDate.split('-')[0]}/${formattedDate.split('-')[1]}</span>
      <span class="heatmap-day-pct">${completionPct}%</span>
    `;

    // 캘린더 잔디 클릭 시 해당 날짜의 아코디언으로 스크롤 이동 및 접기 해제
    tile.addEventListener('click', () => {
      const accordion = document.getElementById(`accordion-${dateStr}`);
      if (accordion) {
        // 이미 닫혀있으면 연다
        if (!accordion.classList.contains('open')) {
          const content = accordion.querySelector('.day-content');
          accordion.classList.add('open');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
        // 부드럽게 스크롤
        accordion.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // 깜빡 효과로 강조
        accordion.style.transform = 'scale(1.02)';
        setTimeout(() => accordion.style.transform = 'scale(1)', 300);
      }
    });

    mapContainer.appendChild(tile);
  });

  // 누적 통계치 업데이트
  let totalLecturesCount = LECTURES.length;
  let finishedLecturesCount = 0;

  LECTURES.forEach(lec => {
    // 모든 필수 단계 전부 클리어했으면 수강 완료로 판별
    const comps = state.completedEssentials[lec.id] || {};
    const isLecDone = state.essentialItems.every(item => comps[item.id]);
    if (isLecDone) finishedLecturesCount++;
  });

  const overallPct = Math.round((finishedLecturesCount / totalLecturesCount) * 100);
  document.getElementById('overall-progress-num').innerText = `${overallPct}%`;
  document.getElementById('overall-fill-bar').style.width = `${overallPct}%`;

  // 동적 추가 항목 그리드 출력
  renderStatsGrid(finishedLecturesCount, totalLecturesCount);

  // 교수님별 순위(진척률 & 회독)
  renderProfessorLeaderboard();
}

/**
 * 동적 통계 수치 그리드 렌더링
 */
function renderStatsGrid(finishedLecturesCount, totalLecturesCount) {
  const container = document.querySelector('.stats-grid');
  if (!container) return;
  
  container.innerHTML = `
    <div class="stat-box">
      <div class="stat-val" id="stat-completed-val">${finishedLecturesCount}/${totalLecturesCount}</div>
      <div class="stat-lbl">올 클리어 차시</div>
    </div>
  `;
  
  // 동적 추가 항목 누적치 계산 및 추가
  state.extraItems.forEach((item, idx) => {
    let totalCount = 0;
    LECTURES.forEach(lec => {
      totalCount += (state.extraValues[lec.id]?.[item.id] || 0);
    });
    
    const colors = ['var(--primary-color)', 'var(--pastel-blue-text)', 'var(--pastel-green-text)', 'var(--pastel-orange-text)'];
    const color = colors[idx % colors.length];
    
    const box = document.createElement('div');
    box.className = 'stat-box';
    box.innerHTML = `
      <div class="stat-val" style="color: ${color};">${totalCount}회</div>
      <div class="stat-lbl">누적 ${item.label}</div>
    `;
    container.appendChild(box);
  });
}

/**
 * 교수님별 분석 피드백 렌더링
 */
function renderProfessorLeaderboard() {
  const container = document.getElementById('prof-stats-grid');
  container.innerHTML = '';

  // 교수님 정보 집계
  const profData = {}; // { profName: { totalEssential: 0, doneEssential: 0, extraActivity: 0 } }
  
  LECTURES.forEach(lec => {
    if (!profData[lec.professor]) {
      profData[lec.professor] = { totalEssential: 0, doneEssential: 0, extraActivity: 0 };
    }
    
    const comps = state.completedEssentials[lec.id] || {};
    state.essentialItems.forEach(item => {
      profData[lec.professor].totalEssential++;
      if (comps[item.id]) {
        profData[lec.professor].doneEssential++;
      }
    });

    state.extraItems.forEach(item => {
      profData[lec.professor].extraActivity += (state.extraValues[lec.id]?.[item.id] || 0);
    });
  });

  // 정렬: 진척률 높은 순 -> 추가 행동 순
  const sortedProfs = Object.keys(profData).sort((a, b) => {
    const pctA = profData[a].doneEssential / profData[a].totalEssential;
    const pctB = profData[b].doneEssential / profData[b].totalEssential;
    if (pctA !== pctB) return pctB - pctA;
    return profData[b].extraActivity - profData[a].extraActivity;
  });

  sortedProfs.forEach(prof => {
    const d = profData[prof];
    const pct = Math.round((d.doneEssential / d.totalEssential) * 100);
    
    const item = document.createElement('div');
    item.className = 'prof-stat-item';
    item.innerHTML = `
      <span class="prof-name">👨‍⚕️ ${prof}</span>
      <span class="prof-val">${pct}% (${d.extraActivity}회 추가)</span>
    `;
    container.appendChild(item);
  });
}

/**
 * 전체 교육 과정 아코디언 및 카드 리스트 렌더링
 */
function renderCurriculum() {
  const container = document.getElementById('curriculum-accordion-list');
  
  // 최초 1회 템플릿 생성 후 값 갱신을 위해 캐싱된 상태가 아닐 때만 껍데기를 그립니다.
  const curriculumDates = Array.from(new Set(LECTURES.map(l => l.date))).sort();
  
  // 현재 어떤 아코디언이 열려있는지 상태 기억
  const openAccordions = new Set();
  container.querySelectorAll('.day-accordion.open').forEach(acc => {
    openAccordions.add(acc.id);
  });

  // 껍데기가 비어 있을 때만 풀 렌더링
  if (container.children.length === 0) {
    curriculumDates.forEach(dateStr => {
      const dateObj = new Date(dateStr);
      const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
      const dayKorean = dayNames[dateObj.getDay()];
      const dayLecs = LECTURES.filter(l => l.date === dateStr);

      const accordion = document.createElement('div');
      accordion.id = `accordion-${dateStr}`;
      accordion.className = 'day-accordion';
      
      // 학술적 오늘 날짜는 기본적으로 아코디언이 펼쳐져 있게 함
      const academicToday = getAcademicDate();
      if (dateStr === academicToday) {
        accordion.className += ' open';
      }

      accordion.innerHTML = `
        <div class="day-header" data-date="${dateStr}">
          <div class="day-title-group">
            <span class="day-date-label">${dateStr.replace("2026-", "")} (${dayKorean})</span>
            <span id="badge-${dateStr}" class="day-progress-badge not-started">진행중</span>
          </div>
          <span class="day-chevron">▼</span>
        </div>
        <div class="day-content">
          <div class="lecture-cards-list" id="card-list-${dateStr}">
            <!-- 강의 카드 동적 삽입 -->
          </div>
        </div>
      `;

      // 아코디언 토글 이벤트
      const header = accordion.querySelector('.day-header');
      const content = accordion.querySelector('.day-content');
      header.addEventListener('click', () => {
        const isOpen = accordion.classList.contains('open');
        if (isOpen) {
          accordion.classList.remove('open');
          content.style.maxHeight = '0px';
        } else {
          accordion.classList.add('open');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });

      container.appendChild(accordion);
      
      // 강의 카드 그리기
      renderLectureCards(dateStr, dayLecs);
    });
  } else {
    // 껍데기가 있다면 상태 배지와 내부 체크박스 값만 최적화 렌더링
    curriculumDates.forEach(dateStr => {
      const dayLecs = LECTURES.filter(l => l.date === dateStr);
      renderLectureCards(dateStr, dayLecs);
    });
  }

  // 아코디언 높이 리프레시 (컨텐츠 확장 시 높이 갱신)
  container.querySelectorAll('.day-accordion').forEach(acc => {
    if (acc.classList.contains('open')) {
      const content = acc.querySelector('.day-content');
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });
}

function renderLectureCards(dateStr, dayLecs) {
  const listContainer = document.getElementById(`card-list-${dateStr}`);
  if (!listContainer) return;
  
  let totalSteps = dayLecs.length * state.essentialItems.length;
  let completedSteps = 0;

  listContainer.innerHTML = '';
  
  dayLecs.forEach(lec => {
    const card = document.createElement('div');
    card.className = 'lecture-card';

    const completions = state.completedEssentials[lec.id] || {};
    
    let sameDayBonusActive = false;
    const academicToday = getAcademicDate();
    if (lec.date === academicToday) {
      sameDayBonusActive = true;
    }

    card.innerHTML = `
      <div class="lecture-info">
        <div class="lecture-meta">
          <span class="lecture-period">⏱️ ${lec.period}교시 <span class="lecture-prof-badge">${lec.professor} 교수님</span></span>
          <span class="lecture-title">${lec.title}</span>
        </div>
        ${sameDayBonusActive ? `<span class="badge" style="font-size:0.65rem; background-color:var(--pastel-orange); color:var(--pastel-orange-text); padding:2px 6px; border-radius:8px; font-weight:600; animation:pulseWarning 1.2s infinite alternate;">2배 보너스 중 ⚡</span>` : ''}
      </div>
      
      <!-- 필수 체크박스 -->
      <div class="essential-steps-grid" data-lecture-id="${lec.id}">
        ${state.essentialItems.map(item => {
          const isDone = completions[item.id];
          const isDoneClass = isDone ? 'checked' : '';
          const checkedAttr = isDone ? 'checked' : '';
          
          if (isDone) completedSteps++;

          // 체크박스 마다 툴팁으로 정확한 완료시간 표기
          let tooltip = '';
          if (isDone) {
            const dateObj = new Date(isDone);
            const isSame = isSameDayCompletion(lec.date, isDone);
            tooltip = `${dateObj.getMonth()+1}/${dateObj.getDate()} ${String(dateObj.getHours()).padStart(2,'0')}:${String(dateObj.getMinutes()).padStart(2,'0')} ${isSame ? '(🔥당일완료 2배 XP)' : '(지각완료)'}`;
          }

          return `
            <label class="step-checkbox-label ${isDoneClass}" title="${tooltip}">
              <input type="checkbox" data-lec-id="${lec.id}" data-step="${item.id}" ${checkedAttr}>
              ${item.label}
            </label>
          `;
        }).join('')}
      </div>
      
      <!-- 무한 추가 컨트롤러 -->
      <div class="extra-actions" style="display:flex; flex-wrap:wrap; gap:8px;">
        ${state.extraItems.map((item, idx) => {
          const count = state.extraValues[lec.id]?.[item.id] || 0;
          const colors = ['review', 'quiz'];
          const colorClass = colors[idx % colors.length];
          return `
            <div class="extra-btn-group" style="flex:1; min-width:120px; display:flex; gap:6px; align-items:stretch;">
              <button class="extra-btn ${colorClass} ${count > 0 ? 'has-value' : ''}" data-lec-id="${lec.id}" data-item-id="${item.id}" data-action="plus">
                <span>${item.label}</span>
                <span class="badge">${count}회</span>
              </button>
              ${count > 0 ? `
                <button class="extra-minus-btn ${colorClass}" data-lec-id="${lec.id}" data-item-id="${item.id}" data-action="minus" title="${item.label} 1회 감소">
                  &minus;
                </button>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    listContainer.appendChild(card);
  });

  // 이벤트 바인딩
  listContainer.querySelectorAll('input[type="checkbox"]').forEach(chk => {
    chk.addEventListener('change', handleStepCheckboxChange);
  });

  listContainer.querySelectorAll('.extra-btn, .extra-minus-btn').forEach(btn => {
    btn.addEventListener('click', handleExtraButtonClick);
  });

  // 날짜 헤더 진행률 배지 업데이트
  const progressBadge = document.getElementById(`badge-${dateStr}`);
  if (progressBadge) {
    if (completedSteps === totalSteps) {
      progressBadge.className = 'day-progress-badge all-clear';
      progressBadge.innerText = '완벽 클리어 🏆';
    } else if (completedSteps > 0) {
      progressBadge.className = 'day-progress-badge in-progress';
      progressBadge.innerText = `진행중 (${completedSteps}/${totalSteps})`;
    } else {
      progressBadge.className = 'day-progress-badge not-started';
      progressBadge.innerText = '미시작';
    }
  }
}

// ==========================================================================
// 8. 체크박스 클릭 & 리액티브 인터랙션 이벤트 핸들러
// ==========================================================================
function handleStepCheckboxChange(e) {
  const checkbox = e.target;
  const lecId = checkbox.getAttribute('data-lec-id');
  const step = checkbox.getAttribute('data-step');
  const isChecked = checkbox.checked;

  if (!state.completedEssentials[lecId]) {
    state.completedEssentials[lecId] = {};
  }

  if (isChecked) {
    // 체크 활성화
    const nowStr = new Date().toISOString();
    state.completedEssentials[lecId][step] = nowStr;

    // 시각 효과: 체크박스 레이블 좌표 추출하여 컨페티 스폰
    const rect = checkbox.parentElement.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    triggerCheckConfetti(x, y);

    // 청각 효과
    if (window.studyAudio) window.studyAudio.playSuccess();
  } else {
    // 체크 해제
    delete state.completedEssentials[lecId][step];
    if (Object.keys(state.completedEssentials[lecId]).length === 0) {
      delete state.completedEssentials[lecId];
    }
    // 청각 효과 (취소음)
    if (window.studyAudio) window.studyAudio.playCancel();
  }

  // XP, 레벨업 계산
  calculateLevel();
  // 스트릭 갱신
  updateStreak();
  // 최종 로컬 저장
  saveState();
  // UI 반응형 리프레시
  renderApp();

  // 자동 클라우드 백그라운드 동기화 (설정된 동기화 코드가 존재할 시 자동 푸시)
  if (state.syncCode) {
    syncPush().catch(err => console.error("자동 백업 실패", err));
  }
}

function handleExtraButtonClick(e) {
  const btn = e.currentTarget;
  const lecId = btn.getAttribute('data-lec-id');
  const itemId = btn.getAttribute('data-item-id');
  const action = btn.getAttribute('data-action');

  let isDecrease = false;

  if (!state.extraValues[lecId]) {
    state.extraValues[lecId] = {};
  }

  if (action === 'plus') {
    if (!state.extraValues[lecId][itemId]) {
      state.extraValues[lecId][itemId] = 0;
    }
    state.extraValues[lecId][itemId]++;
  } else if (action === 'minus') {
    if (state.extraValues[lecId][itemId] && state.extraValues[lecId][itemId] > 0) {
      state.extraValues[lecId][itemId]--;
      isDecrease = true;
    }
  }

  if (isDecrease) {
    // 취소/감소 톤 차임
    if (window.studyAudio) window.studyAudio.playCancel();
  } else {
    // 파티클 피드백
    const rect = btn.getBoundingClientRect();
    triggerCheckConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
    
    // 성공 톤 차임
    if (window.studyAudio) window.studyAudio.playSuccess();
  }

  // 게이미피케이션 연산
  calculateLevel();
  saveState();
  renderApp();

  // 자동 클라우드 백그라운드 동기화
  if (state.syncCode) {
    syncPush().catch(err => console.error("자동 백업 실패", err));
  }
}

// ==========================================================================
// 9. 실시간 카운트다운 타이머 (4 AM 데드라인 기준)
// ==========================================================================
function startCountdownTimer() {
  const timerValEl = document.getElementById('countdown-timer-val');
  const timerContainer = document.getElementById('countdown-badge-container');
  
  function updateTimer() {
    const now = new Date();
    
    // 다음 새벽 4시 시간 계산
    const next4AM = new Date(now);
    if (now.getHours() >= 4) {
      // 오늘 새벽 4시가 지났으므로 내일 새벽 4시가 마감
      next4AM.setDate(next4AM.getDate() + 1);
    }
    next4AM.setHours(4, 0, 0, 0);
    
    const diffMs = next4AM.getTime() - now.getTime();
    
    if (diffMs <= 0) {
      timerValEl.innerText = "00:00:00";
      return;
    }
    
    const hours = String(Math.floor(diffMs / (1000 * 60 * 60))).padStart(2, '0');
    const minutes = String(Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
    const seconds = String(Math.floor((diffMs % (1000 * 60)) / 1000)).padStart(2, '0');
    
    timerValEl.innerText = `${hours}:${minutes}:${seconds}`;
    
    // 마감 3시간 전일 때 적색 비장감 긴장 연출 클래스 토글
    if (diffMs < 3 * 60 * 60 * 1000) {
      timerContainer.classList.add('urgent');
    } else {
      timerContainer.classList.remove('urgent');
    }
  }
  
  updateTimer();
  setInterval(updateTimer, 1000);
}

// ==========================================================================
// 10. 모달 다이얼로그 창 제어 및 테마 전환
// ==========================================================================
function setupUIListeners() {
  // 모달 제어
  const settingsModal = document.getElementById('settings-modal');
  const openSettingsBtn = document.getElementById('open-settings-btn');
  const closeSettingsBtn = document.getElementById('close-settings-btn');
  
  openSettingsBtn.addEventListener('click', () => {
    // 동기화 정보 세팅
    document.getElementById('db-sync-code-input').value = state.syncCode || '';
    document.getElementById('current-sync-code-display').innerText = state.syncCode || '없음';
    document.getElementById('supabase-url').value = state.customSupabase?.url || '';
    document.getElementById('supabase-key').value = state.customSupabase?.key || '';
    
    // 커스텀 관리 에디터 그리기
    renderCustomItemsEditor();
    
    settingsModal.classList.add('open');
  });
  
  closeSettingsBtn.addEventListener('click', () => {
    settingsModal.classList.remove('open');
    renderApp(); // 닫힐 때 전체 리프레시 반영
  });

  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
      settingsModal.classList.remove('open');
      renderApp(); // 바깥 클릭 닫기 시에도 리프레시
    }
  });

  // 커스텀 항목 추가 버튼 이벤트 바인딩
  const addEssentialBtn = document.getElementById('add-essential-item-btn');
  const addExtraBtn = document.getElementById('add-extra-item-btn');
  
  if (addEssentialBtn) {
    addEssentialBtn.addEventListener('click', addEssentialItem);
  }
  if (addExtraBtn) {
    addExtraBtn.addEventListener('click', addExtraItem);
  }

  // 오디오 토글
  const audioBtn = document.getElementById('audio-toggle-btn');
  audioBtn.addEventListener('click', () => {
    const isMuted = window.studyAudio.toggleMute();
    audioBtn.innerHTML = isMuted ? '🔇' : '🔊';
  });
  // 초기 볼륨 아이콘 설정
  audioBtn.innerHTML = window.studyAudio.isMuted ? '🔇' : '🔊';

  // 테마 토글 (라이트/다크)
  const themeBtn = document.getElementById('theme-toggle-btn');
  
  // 로컬 저장 값 반영
  const currentTheme = localStorage.getItem('study_theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  themeBtn.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';

  themeBtn.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme');
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('study_theme', nextTheme);
    themeBtn.innerHTML = nextTheme === 'dark' ? '☀️' : '🌙';
  });

  // Supabase 세팅 필드 열고 닫기 토글
  const toggleSupa = document.getElementById('toggle-supabase-settings');
  const supaFields = document.getElementById('supabase-fields-container');
  toggleSupa.addEventListener('click', () => {
    supaFields.classList.toggle('open');
  });

  // 클라우드 동기화 코드 생성 업로드 버튼
  const generateSyncBtn = document.getElementById('generate-sync-btn');
  generateSyncBtn.addEventListener('click', async () => {
    generateSyncBtn.disabled = true;
    generateSyncBtn.innerText = '생성 및 업로드 중...';
    try {
      // 혹시 입력된 Supabase 설정이 있다면 메모리 상태에 먼저 저장
      const sUrl = document.getElementById('supabase-url').value.trim();
      const sKey = document.getElementById('supabase-key').value.trim();
      state.customSupabase = { url: sUrl, key: sKey };
      
      const code = await syncPush();
      document.getElementById('db-sync-code-input').value = code;
      document.getElementById('current-sync-code-display').innerText = code;
      alert(`동기화 코드가 생성되었습니다: [ ${code} ]\n이 코드를 다른 디바이스의 동기화 창에 입력해 데이터를 불러올 수 있습니다.`);
    } catch (e) {
      alert('클라우드 동기화 실패: ' + e.message);
    } finally {
      generateSyncBtn.disabled = false;
      generateSyncBtn.innerText = '동기화 코드 생성 및 업로드';
    }
  });

  // 기존 코드로 불러오기 버튼
  const pullSyncBtn = document.getElementById('pull-sync-btn');
  pullSyncBtn.addEventListener('click', async () => {
    const codeInput = document.getElementById('db-sync-code-input').value.trim().toUpperCase();
    if (!codeInput || codeInput.length !== 6) {
      alert('올바른 6자리 동기화 코드를 입력해주세요.');
      return;
    }

    pullSyncBtn.disabled = true;
    pullSyncBtn.innerText = '데이터 다운로드 중...';
    try {
      // 혹시 입력한 Supabase 설정이 있을 수 있으니 저장 후 당김
      const sUrl = document.getElementById('supabase-url').value.trim();
      const sKey = document.getElementById('supabase-key').value.trim();
      state.customSupabase = { url: sUrl, key: sKey };

      const success = await syncPull(codeInput);
      if (success) {
        alert('동기화 완료! 원격 데이터를 성공적으로 로드하고 로컬 진도와 지능적으로 합산하였습니다.');
        settingsModal.classList.remove('open');
      } else {
        alert('해당 코드의 백업 데이터가 존재하지 않습니다.');
      }
    } catch (e) {
      alert('동기화 불러오기 실패: ' + e.message);
    } finally {
      pullSyncBtn.disabled = false;
      pullSyncBtn.innerText = '코드로 데이터 불러오기';
    }
  });

  // Supabase 저장 버튼
  const saveSupaBtn = document.getElementById('save-supabase-btn');
  saveSupaBtn.addEventListener('click', () => {
    const sUrl = document.getElementById('supabase-url').value.trim();
    const sKey = document.getElementById('supabase-key').value.trim();
    
    state.customSupabase = { url: sUrl, key: sKey };
    saveState();
    alert('개인 Supabase 연동 설정이 로컬에 저장되었습니다.\n동기화 진행 시 설정된 프라이빗 DB로 백업 데이터가 우선 저장됩니다.');
  });

  // 데이터 전체 리셋 버튼
  const resetBtn = document.getElementById('reset-data-btn');
  resetBtn.addEventListener('click', () => {
    if (confirm('⚠️ 경고: 모든 학습 진도, 스트릭, 레벨이 0으로 완전히 초기화되며 복구할 수 없습니다. 정말 리셋하시겠습니까?')) {
      state = {
        completedEssentials: {},
        extraReviews: {}, // for compatibility
        extraQuizzes: {},  // for compatibility
        extraValues: {},
        essentialItems: [
          { id: 'readOverview', label: '개요 읽기', xpSameDay: 40, xpLate: 20 },
          { id: 'scanJokbo', label: '족보 훑기', xpSameDay: 40, xpLate: 20 },
          { id: 'flashcard', label: '플래시카드', xpSameDay: 40, xpLate: 20 },
          { id: 'easyQuiz', label: '쉬운 퀴즈', xpSameDay: 40, xpLate: 20 },
          { id: 'solveJokbo', label: '족보 풀기', xpSameDay: 40, xpLate: 20 }
        ],
        extraItems: [
          { id: 'review', label: '강의록 회독', xp: 50 },
          { id: 'quiz', label: '추가 퀴즈', xp: 30 }
        ],
        xp: 0,
        level: 1,
        streak: 0,
        lastActiveDate: '',
        customSupabase: { url: '', key: '' },
        syncCode: ''
      };
      saveState();
      renderApp();
      settingsModal.classList.remove('open');
      alert('모든 학습 데이터가 리셋되었습니다.');
    }
  });
}

// ==========================================================================
// 10-2. 커스텀 항목 설정 실시간 CRUD 렌더러 및 도우미 함수
// ==========================================================================
function renderCustomItemsEditor() {
  const essentialContainer = document.getElementById('essential-items-manage-list');
  const extraContainer = document.getElementById('extra-items-manage-list');
  
  if (!essentialContainer || !extraContainer) return;
  
  // 1. 필수 완료 항목 목록 렌더링
  essentialContainer.innerHTML = '';
  state.essentialItems.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'custom-item-row';
    row.innerHTML = `
      <input type="text" class="item-label-input" value="${item.label}" data-index="${idx}" data-type="essential" placeholder="항목 이름">
      <div class="xp-inputs-container">
        <span class="xp-input-label">당일:</span>
        <input type="number" class="item-xp-input same-day" value="${item.xpSameDay || 40}" data-index="${idx}" data-type="essential" min="0" step="5">
        <span class="xp-input-label">지각:</span>
        <input type="number" class="item-xp-input late" value="${item.xpLate || 20}" data-index="${idx}" data-type="essential" min="0" step="5">
      </div>
      <button class="delete-item-btn" data-index="${idx}" data-type="essential" title="삭제">🗑️</button>
    `;
    
    row.querySelector('.item-label-input').addEventListener('input', handleItemConfigChange);
    row.querySelector('.item-xp-input.same-day').addEventListener('input', handleItemConfigChange);
    row.querySelector('.item-xp-input.late').addEventListener('input', handleItemConfigChange);
    row.querySelector('.delete-item-btn').addEventListener('click', deleteEssentialItem);
    
    essentialContainer.appendChild(row);
  });
  
  // 2. 무한 추가 항목 목록 렌더링
  extraContainer.innerHTML = '';
  state.extraItems.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'custom-item-row';
    row.innerHTML = `
      <input type="text" class="item-label-input" value="${item.label}" data-index="${idx}" data-type="extra" placeholder="항목 이름">
      <div class="xp-inputs-container">
        <span class="xp-input-label">XP:</span>
        <input type="number" class="item-xp-input extra-xp" value="${item.xp || 30}" data-index="${idx}" data-type="extra" min="0" step="5">
      </div>
      <button class="delete-item-btn" data-index="${idx}" data-type="extra" title="삭제">🗑️</button>
    `;
    
    row.querySelector('.item-label-input').addEventListener('input', handleItemConfigChange);
    row.querySelector('.item-xp-input.extra-xp').addEventListener('input', handleItemConfigChange);
    row.querySelector('.delete-item-btn').addEventListener('click', deleteExtraItem);
    
    extraContainer.appendChild(row);
  });
}

function handleItemConfigChange(e) {
  const index = parseInt(e.target.getAttribute('data-index'));
  const type = e.target.getAttribute('data-type');
  const val = e.target.value;
  
  if (type === 'essential') {
    const item = state.essentialItems[index];
    if (e.target.classList.contains('item-label-input')) {
      item.label = val;
    } else if (e.target.classList.contains('same-day')) {
      item.xpSameDay = parseInt(val) || 0;
    } else if (e.target.classList.contains('late')) {
      item.xpLate = parseInt(val) || 0;
    }
  } else if (type === 'extra') {
    const item = state.extraItems[index];
    if (e.target.classList.contains('item-label-input')) {
      item.label = val;
    } else if (e.target.classList.contains('extra-xp')) {
      item.xp = parseInt(val) || 0;
    }
  }
  
  saveState();
}

function deleteEssentialItem(e) {
  const index = parseInt(e.currentTarget.getAttribute('data-index'));
  if (confirm(`'${state.essentialItems[index].label}' 필수 항목을 정말 삭제하시겠습니까?\n체크해 두었던 완료 상태는 내부적으로 유지되나 보이지 않습니다.`)) {
    state.essentialItems.splice(index, 1);
    saveState();
    renderCustomItemsEditor();
  }
}

function deleteExtraItem(e) {
  const index = parseInt(e.currentTarget.getAttribute('data-index'));
  if (confirm(`'${state.extraItems[index].label}' 추가 항목을 정말 삭제하시겠습니까?\n누적 횟수 완료 기록은 보관되나 메인 카드에 노출되지 않습니다.`)) {
    state.extraItems.splice(index, 1);
    saveState();
    renderCustomItemsEditor();
  }
}

function addEssentialItem() {
  const newId = 'essential_' + Date.now();
  state.essentialItems.push({
    id: newId,
    label: '새 필수 단계',
    xpSameDay: 40,
    xpLate: 20
  });
  saveState();
  renderCustomItemsEditor();
}

function addExtraItem() {
  const newId = 'extra_' + Date.now();
  state.extraItems.push({
    id: newId,
    label: '새 추가 활동',
    xp: 30
  });
  saveState();
  renderCustomItemsEditor();
}

// ==========================================================================
// 10-3. 도움말/튜토리얼 슬라이더 캐러셀 및 배너 리스너
// ==========================================================================
let currentSlideIdx = 0;
function setupTutorialListeners() {
  const helpModal = document.getElementById('help-modal');
  const helpBtn = document.getElementById('help-btn');
  const closeHelpBtn = document.getElementById('close-help-btn');
  
  const slides = document.querySelectorAll('.tutorial-slide');
  const dots = document.querySelectorAll('.carousel-dots .dot');
  const prevBtn = document.getElementById('prev-slide-btn');
  const nextBtn = document.getElementById('next-slide-btn');
  
  if (!helpModal || !helpBtn || !closeHelpBtn) return;
  
  helpBtn.addEventListener('click', () => {
    currentSlideIdx = 0;
    showSlide(0);
    helpModal.classList.add('open');
  });
  
  closeHelpBtn.addEventListener('click', () => {
    helpModal.classList.remove('open');
  });
  
  helpModal.addEventListener('click', (e) => {
    if (e.target === helpModal) {
      helpModal.classList.remove('open');
    }
  });
  
  function showSlide(idx) {
    slides.forEach((slide, sIdx) => {
      slide.classList.toggle('active', sIdx === idx);
    });
    dots.forEach((dot, dIdx) => {
      dot.classList.toggle('active', dIdx === idx);
    });
    
    currentSlideIdx = idx;
    prevBtn.disabled = idx === 0;
    
    if (idx === slides.length - 1) {
      nextBtn.innerText = '완료';
    } else {
      nextBtn.innerText = '다음';
    }
  }
  
  prevBtn.addEventListener('click', () => {
    if (currentSlideIdx > 0) {
      showSlide(currentSlideIdx - 1);
    }
  });
  
  nextBtn.addEventListener('click', () => {
    if (currentSlideIdx < slides.length - 1) {
      showSlide(currentSlideIdx + 1);
    } else {
      helpModal.classList.remove('open');
      dismissTipBanner();
    }
  });
  
  dots.forEach((dot, dIdx) => {
    dot.addEventListener('click', () => {
      showSlide(dIdx);
    });
  });
}

function setupTipBannerListeners() {
  const tipBanner = document.getElementById('quick-tip-banner');
  const closeTipBtn = document.getElementById('close-tip-banner-btn');
  
  if (!tipBanner || !closeTipBtn) return;
  
  const isDismissed = localStorage.getItem('tip_banner_dismissed') === 'true';
  if (isDismissed) {
    tipBanner.classList.add('hidden');
  }
  
  closeTipBtn.addEventListener('click', () => {
    dismissTipBanner();
  });
}

function dismissTipBanner() {
  const tipBanner = document.getElementById('quick-tip-banner');
  if (tipBanner) {
    tipBanner.classList.add('hidden');
    localStorage.setItem('tip_banner_dismissed', 'true');
  }
}

// ==========================================================================
// 10-4. PWA 설치 및 앱 다운로드 프롬프트 리스너
// ==========================================================================
let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  // 브라우저의 기본 설치 프롬프트 억제
  e.preventDefault();
  // 이벤트를 전역에 저장
  deferredPrompt = e;
  
  // 설치 버튼 활성화 및 표시
  const installBtn = document.getElementById('pwa-install-btn');
  if (installBtn) {
    installBtn.style.display = 'block';
  }
});

function setupPWAInstallListeners() {
  const installBtn = document.getElementById('pwa-install-btn');
  if (!installBtn) return;
  
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    
    // 설치 유도
    deferredPrompt.prompt();
    
    // 사용자 선택 확인
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`PWA 설치 결정: ${outcome}`);
    
    // 사용 처리가 끝나면 프롬프트 청소 및 버튼 숨김
    deferredPrompt = null;
    installBtn.style.display = 'none';
  });
}

// 설치 완료 이벤트 리스너
window.addEventListener('appinstalled', (evt) => {
  console.log('순환기 2 진도 체크표 PWA 앱이 이 기기에 성공적으로 설치되었습니다!');
  const installBtn = document.getElementById('pwa-install-btn');
  if (installBtn) {
    installBtn.style.display = 'none';
  }
  alert('🎉 앱 설치가 완료되었습니다! 홈 화면의 앱 아이콘을 터치하여 전체 화면으로 쾌적하게 학습을 시작해 보세요.');
});

// ==========================================================================
// 11. 최초 어플리케이션 구동 진입점 (DOM Ready)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. 상태 복원
  loadState();

  // 2. 효과음 합성 및 파티클 엔진 초기화
  initConfetti();
  animateConfetti();
  
  // 3. 4AM 타이머 구동
  startCountdownTimer();

  // 4. 모달 등 리스너 부착
  setupUIListeners();
  
  // 4-2. 도움말 캐러셀 및 배너 리스너 부착
  setupTutorialListeners();
  setupTipBannerListeners();
  
  // 4-3. PWA 설치 다운로드 버튼 리스너 부착
  setupPWAInstallListeners();

  // 5. 전체 UI 최초 렌더링
  renderApp();

  // 6. PWA 서비스 워커 등록
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('PWA 서비스 워커 등록 성공:', reg))
        .catch(err => console.error('PWA 서비스 워커 등록 실패:', err));
    });
  }
});
