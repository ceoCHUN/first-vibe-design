/**
 * UX 패턴 & 디자인 토큰 상수
 * 컴포넌트 구현 시 이 값들을 참조
 */

// ─────────────────────────────────────────
// 디자인 토큰
// ─────────────────────────────────────────
export const TOKENS = {
  colors: {
    bg: {
      primary: "#0A0A0A",     // 전체 배경 (딥 블랙)
      secondary: "#111111",   // 카드 배경
      tertiary: "#1A1A1A",   // 호버 배경
    },
    text: {
      primary: "#FFFFFF",
      secondary: "#A0A0A0",
      muted: "#555555",
    },
    accent: {
      green: "#00E5A0",       // 브랜드 메인 (달리기 에너지)
      purple: "#7B61FF",      // 음악 / 감성
      red: "#FF6B6B",         // 소셜 / 열정
      yellow: "#FFB800",      // 챌린지 / 뱃지
      blue: "#00B4D8",        // 날씨 / 청량
      pink: "#FF6B9D",        // 공유 / 트렌디
    },
    border: "rgba(255,255,255,0.08)",
  },
  typography: {
    fontFamily: {
      display: "'Pretendard Variable', 'Pretendard', sans-serif",
      mono: "'JetBrains Mono', monospace",
    },
    fontSize: {
      hero: "clamp(3rem, 8vw, 6rem)",
      h2: "clamp(2rem, 4vw, 3rem)",
      h3: "clamp(1.25rem, 2vw, 1.75rem)",
      body: "1rem",
      small: "0.875rem",
    },
    lineHeight: {
      tight: 1.1,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  spacing: {
    section: "clamp(5rem, 10vw, 10rem)",
    container: "1200px",
    gutter: "clamp(1rem, 4vw, 2rem)",
  },
  radius: {
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    full: "9999px",
  },
  animation: {
    fast: "0.15s",
    normal: "0.3s",
    slow: "0.6s",
    spring: { type: "spring", stiffness: 300, damping: 30 },
    fadeUp: {
      initial: { opacity: 0, y: 40 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  },
};

// ─────────────────────────────────────────
// UX 패턴 정의
// ─────────────────────────────────────────
export const UX_PATTERNS = {
  /**
   * Sticky Navbar
   * - 스크롤 시 배경 blur 처리 (glassmorphism)
   * - 모바일: 하단 고정 탭바로 전환
   * - CTA 버튼 항상 노출
   */
  navbar: {
    behavior: "sticky-top",
    scrollEffect: "backdrop-blur + border-bottom fade-in",
    mobileVariant: "bottom-tab-bar",
    height: { desktop: "64px", mobile: "56px" },
  },

  /**
   * Hero Section
   * - Full viewport height
   * - 배경: 영상 또는 animated gradient
   * - 텍스트 순차 페이드인 (stagger animation)
   * - 스크롤 유도 화살표 (bounce animation)
   */
  hero: {
    layout: "centered",
    height: "100svh",
    animation: "stagger-fade-up",
    scrollIndicator: "bounce-arrow",
    bg: "animated-gradient-mesh",
  },

  /**
   * Problem Section
   * - 카드 그리드 (2x2 모바일, 4열 데스크탑)
   * - 스크롤 진입 시 순차 등장
   * - 공감 유발을 위한 이모지 + 텍스트 조합
   */
  problem: {
    layout: "grid",
    columns: { mobile: 1, tablet: 2, desktop: 4 },
    animation: "stagger-slide-up",
    cardStyle: "outlined-dark",
  },

  /**
   * Features Section
   * - Bento Grid 레이아웃 (크기가 다른 카드들)
   * - 각 카드마다 고유 accent 컬러
   * - 호버 시 카드 scale-up + glow effect
   */
  features: {
    layout: "bento-grid",
    columns: { mobile: 1, tablet: 2, desktop: 3 },
    animation: "scroll-reveal-stagger",
    cardInteraction: "hover-scale + glow",
  },

  /**
   * Social Proof Section
   * - 상단: 숫자 통계 (count-up animation)
   * - 하단: 후기 캐러셀 (Swiper, autoplay)
   * - 후기 카드: 아바타 + 뱃지 + 러닝 횟수
   */
  socialProof: {
    statsAnimation: "count-up on scroll",
    testimonials: {
      component: "Swiper",
      mode: "carousel",
      autoplay: true,
      loop: true,
      slidesPerView: { mobile: 1, tablet: 2, desktop: 3 },
    },
  },

  /**
   * Challenge Section
   * - 카드 수평 스크롤 (모바일)
   * - 데스크탑: 3열 그리드
   * - 참여자 수 + 마감 D-Day 실시간 표시
   * - CTA: "참여하기" 버튼 → 앱 다운로드로 연결
   */
  challenge: {
    mobileLayout: "horizontal-scroll",
    desktopLayout: "3-col-grid",
    cardElements: ["badge-emoji", "title", "participants", "days-left", "difficulty", "cta"],
  },

  /**
   * CTA Section
   * - 전체 배경 gradient (브랜드 컬러)
   * - OS별 버튼 분기 (iOS / Android)
   * - 앱스토어 뱃지 이미지 사용
   */
  cta: {
    bg: "brand-gradient",
    layout: "centered",
    buttons: "os-split",
    animation: "fade-up",
  },
};

// ─────────────────────────────────────────
// 스크롤 애니메이션 공통 설정
// (react-intersection-observer + framer-motion)
// ─────────────────────────────────────────
export const SCROLL_REVEAL = {
  threshold: 0.15,       // 15% 보일 때 트리거
  triggerOnce: true,     // 한 번만 실행
  staggerDelay: 0.1,     // 자식 요소 간 딜레이 (초)
};
