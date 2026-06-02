/**
 * Web Audio API를 활용한 효과음 합성 모듈 (audio.js)
 * 외부 파일 의존성이 없어 오프라인/정적 배포 시에도 100% 안정적으로 동작합니다.
 */

class StudyAudio {
  constructor() {
    this.ctx = null;
    this.isMuted = localStorage.getItem('study_audio_muted') === 'true';
  }

  // 브라우저 보안 정책상 사용자 인터랙션 이후 AudioContext를 초기화해야 합니다.
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMute(mute) {
    this.isMuted = mute;
    localStorage.setItem('study_audio_muted', String(mute));
  }

  toggleMute() {
    this.setMute(!this.isMuted);
    return this.isMuted;
  }

  // 부드러운 볼륨 엔벨로프 적용을 위한 도우미 메서드
  createGainNode(duration, startVolume = 0.15) {
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(startVolume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    return gain;
  }

  /**
   * 성공 차임벨 재생 (맑고 기분 좋은 이음음)
   * 피치: E5 (659.25Hz) -> G5 (783.99Hz)
   */
  playSuccess() {
    if (this.isMuted) return;
    this.init();

    const now = this.ctx.currentTime;
    const duration = 0.4;
    const gain = this.createGainNode(duration, 0.1);
    
    // 첫 번째 음 (E5)
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'triangle'; // 부드러운 삼각파
    osc1.frequency.setValueAtTime(659.25, now);
    osc1.frequency.exponentialRampToValueAtTime(783.99, now + 0.12); // G5로 자연스럽게 피치 슬라이드
    
    osc1.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc1.start(now);
    osc1.stop(now + duration);
  }

  /**
   * 레벨업 축하 멜로디 재생 (화려하게 상승하는 아르페지오)
   * 피치: C5 (523.25Hz) -> E5 (659.25Hz) -> G5 (783.99Hz) -> C6 (1046.50Hz)
   */
  playLevelUp() {
    if (this.isMuted) return;
    this.init();

    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    const noteDuration = 0.12;
    const totalDuration = 0.8;

    const mainGain = this.ctx.createGain();
    mainGain.gain.setValueAtTime(0.12, now);
    mainGain.gain.exponentialRampToValueAtTime(0.0001, now + totalDuration);
    mainGain.connect(this.ctx.destination);

    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine'; // 맑은 사인파
      
      const startTime = now + idx * noteDuration;
      
      // 약간의 스테레오 패닝 효과 모방 (두 대의 오실레이터로 살짝 코러스 효과)
      osc.frequency.setValueAtTime(freq, startTime);
      osc.connect(mainGain);
      
      osc.start(startTime);
      osc.stop(startTime + 0.3);
    });
  }

  /**
   * 스트릭 활성화음 (따뜻하게 반짝이는 사운드)
   */
  playStreak() {
    if (this.isMuted) return;
    this.init();

    const now = this.ctx.currentTime;
    const duration = 0.5;
    const gain = this.createGainNode(duration, 0.08);

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now); // A4
    osc.frequency.linearRampToValueAtTime(880, now + 0.2); // A5
    osc.frequency.linearRampToValueAtTime(1320, now + 0.4); // E6

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  /**
   * 취소/감소음 (차분하게 내려가는 소리)
   * 피치: G5 (783.99Hz) -> E5 (659.25Hz)
   */
  playCancel() {
    if (this.isMuted) return;
    this.init();

    const now = this.ctx.currentTime;
    const duration = 0.3;
    const gain = this.createGainNode(duration, 0.08);
    
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(783.99, now);
    osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.15); // C5로 피치 슬라이드 다운
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + duration);
  }
}

// 싱글톤으로 전역 수출
window.studyAudio = new StudyAudio();
