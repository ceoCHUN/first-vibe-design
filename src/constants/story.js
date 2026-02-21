/**
 * 랜딩 페이지 스토리 구조 상수
 * 섹션 순서: Hook → Problem → Solution → Features → Social → Challenge → CTA
 *
 * 작성 원칙
 * - 모든 UI 텍스트는 이 파일에서 관리
 * - 컴포넌트 내부에 하드코딩 금지
 * - 톤: 친근 + 감성적, 강요 없이 초대하는 느낌
 */

// ─────────────────────────────────────────
// 00. 서비스 기본 정보
// ─────────────────────────────────────────
export const BRAND = {
  name: "RUNLOG",
  tagline: "달리기가 일상이 되는 순간",
  description: "Gen Z를 위한 감성 러닝 커뮤니티",
  appStoreUrl: "#",
  playStoreUrl: "#",
  instagramUrl: "#",
  email: "hello@runlog.app",
};

// ─────────────────────────────────────────
// 01. HERO — 첫인상 / 감성 훅
// 목표: 3초 안에 "나를 위한 앱이다" 느끼게
// ─────────────────────────────────────────
export const HERO = {
  eyebrow: "러닝이 처음이어도 괜찮아",
  headline: "오늘도 달렸어,\n그걸로 충분해",
  subheadline:
    "빠르지 않아도, 멀리 가지 않아도.\n달린 모든 순간을 기록하고 함께 나눠요.",
  ctaPrimary: "무료로 시작하기",
  ctaSecondary: "앱 미리보기",
  badge: "App Store 4.9★  |  10만+ 러너",
};

// ─────────────────────────────────────────
// 02. PROBLEM — 공감대 형성
// 목표: "맞아, 나 이런 거 싫었어" 유발
// ─────────────────────────────────────────
export const PROBLEM = {
  eyebrow: "혹시 이런 경험 있어?",
  headline: "러닝 앱, 쓰다가 지쳐본 적 있잖아",
  items: [
    {
      id: "p1",
      emoji: "📊",
      text: "숫자 대시보드가 너무 많아서 오히려 부담됐어",
    },
    {
      id: "p2",
      emoji: "🔔",
      text: '"오늘 아직 안 달렸어요" 알림에 죄책감만 쌓였어',
    },
    {
      id: "p3",
      emoji: "🏆",
      text: "랭킹 보다가 나만 느린 것 같아서 앱 삭제했어",
    },
    {
      id: "p4",
      emoji: "🗓️",
      text: "완벽한 플랜 세웠는데 3주 만에 흐지부지됐어",
    },
  ],
};

// ─────────────────────────────────────────
// 03. SOLUTION — 전환점
// 목표: "이건 다르다" 납득
// ─────────────────────────────────────────
export const SOLUTION = {
  eyebrow: "RUNLOG는 달라요",
  headline: "달리기는 경쟁이 아니라\n나만의 리추얼이니까",
  description:
    "느려도 칭찬해주고, 쉬어도 괜찮다고 말해주는 앱.\n달린 모든 순간이 충분히 의미 있어요.",
  highlight: "5분도, 비 오는 날도, 전부 기록돼요",
};

// ─────────────────────────────────────────
// 04. FEATURES — 핵심 기능 소개
// 목표: 기능을 감성 언어로 전달
// ─────────────────────────────────────────
export const FEATURES = {
  eyebrow: "RUNLOG가 하는 것들",
  headline: "달리는 것 이상의 경험",
  items: [
    {
      id: "f1",
      tag: "기록",
      icon: "MapPin",
      title: "나만의 루트, 나만의 스토리",
      description:
        "달린 길을 지도로 저장하고, 그날의 감정과 날씨를 함께 기록해요. 6개월 뒤에 다시 열어보면 일기가 돼 있을 거예요.",
      accent: "#00E5A0",
    },
    {
      id: "f2",
      tag: "음악",
      icon: "Music",
      title: "페이스에 맞는 플레이리스트",
      description:
        "달리는 속도에 맞게 BPM이 자동으로 바뀌어요. Spotify & Apple Music 연동으로 내 음악 그대로 사용할 수 있어요.",
      accent: "#7B61FF",
    },
    {
      id: "f3",
      tag: "소셜",
      icon: "Users",
      title: "동네 러너 발견하기",
      description:
        "같은 동네, 비슷한 페이스의 러너를 만나요. 함께 달릴 수도, 그냥 서로 응원할 수도 있어요. 부담 없이.",
      accent: "#FF6B6B",
    },
    {
      id: "f4",
      tag: "AI 코칭",
      icon: "Sparkles",
      title: "한 줄 피드백, 딱 그만큼",
      description:
        '긴 분석 리포트 말고, "오늘 페이스 안정적이었어" 같은 한 마디. 데이터는 AI가 읽고, 당신은 그냥 달리면 돼요.',
      accent: "#FFB800",
    },
    {
      id: "f5",
      tag: "공유",
      icon: "Share2",
      title: "인스타 스토리로 바로 공유",
      description:
        "달리고 나서 탭 한 번으로 예쁜 카드가 만들어져요. 오늘 달린 거, 자랑해도 돼요.",
      accent: "#FF6B9D",
    },
    {
      id: "f6",
      tag: "챌린지",
      icon: "Trophy",
      title: "한정판 뱃지 챌린지",
      description:
        '거리 기록이 아닌 "첫 비 오는 날 러닝", "새벽 5시 러닝" 같은 특별한 순간을 달성해보세요.',
      accent: "#00B4D8",
    },
  ],
};

// ─────────────────────────────────────────
// 05. SOCIAL PROOF — 신뢰 형성
// 목표: 커뮤니티 온기 전달
// ─────────────────────────────────────────
export const SOCIAL_PROOF = {
  eyebrow: "러너들의 이야기",
  headline: "10만 명이 오늘도 달렸어요",
  stats: [
    { id: "s1", value: "100K+", label: "활성 러너" },
    { id: "s2", value: "2.4M", label: "기록된 러닝" },
    { id: "s3", value: "4.9★", label: "앱스토어 평점" },
    { id: "s4", value: "83%", label: "30일 유지율" },
  ],
  testimonials: [
    {
      id: "t1",
      avatar: "🧑🏻",
      name: "민준",
      age: 23,
      location: "서울 마포구",
      badge: "새벽러너",
      text: "다른 앱은 랭킹 때문에 스트레스 받았는데, 여기는 그냥 내 기록만 봐서 좋아요. 3개월째 매주 달리고 있어요.",
      runs: 47,
    },
    {
      id: "t2",
      avatar: "👩🏻",
      name: "서연",
      age: 21,
      location: "부산 해운대",
      badge: "비러너",
      text: "비 오는 날 달리면 뱃지 주는 게 너무 귀엽잖아요 ㅋㅋ 오히려 비 오면 나가고 싶어졌어요",
      runs: 29,
    },
    {
      id: "t3",
      avatar: "🧑🏼",
      name: "재원",
      age: 25,
      location: "서울 성수동",
      badge: "야간러너",
      text: "러닝 일기 기능이 진짜 최고예요. 1년치 모아보니까 내가 얼마나 성장했는지 보여서 울뻔",
      runs: 112,
    },
    {
      id: "t4",
      avatar: "👩🏼",
      name: "지은",
      age: 22,
      location: "인천 송도",
      badge: "쇼셜러너",
      text: "같은 동네 러너 만나서 같이 달리기 시작했어요. 앱 없었으면 절대 못 만났을 친구",
      runs: 63,
    },
  ],
};

// ─────────────────────────────────────────
// 06. CHALLENGE — 참여 유도
// 목표: 지금 당장 시작하고 싶게
// ─────────────────────────────────────────
export const CHALLENGE = {
  eyebrow: "이번 달 챌린지",
  headline: "같이 달려볼래요?",
  description: "매달 새로운 챌린지가 열려요. 참여하면 한정판 뱃지를 드려요.",
  current: [
    {
      id: "c1",
      title: "새벽 러닝 클럽",
      description: "오전 6시 이전에 5회 달리기",
      badge: "🌅",
      badgeName: "선라이저",
      participants: 3241,
      daysLeft: 9,
      difficulty: "보통",
      color: "#FFB800",
    },
    {
      id: "c2",
      title: "비 오는 날 도전",
      description: "우천 시 러닝 3회 완료",
      badge: "🌧️",
      badgeName: "레인러너",
      participants: 1872,
      daysLeft: 9,
      difficulty: "쉬움",
      color: "#00B4D8",
    },
    {
      id: "c3",
      title: "10K 첫 도전",
      description: "이번 달 첫 10km 완주",
      badge: "🔟",
      badgeName: "텐케이어",
      participants: 5489,
      daysLeft: 9,
      difficulty: "어려움",
      color: "#FF6B6B",
    },
  ],
};

// ─────────────────────────────────────────
// 07. CTA — 최종 전환
// 목표: 다운로드 결정 유도
// ─────────────────────────────────────────
export const CTA = {
  eyebrow: "지금 바로",
  headline: "오늘 달리기,\nRUNLOG와 함께해요",
  description: "무료로 시작할 수 있어요. 신용카드 필요 없어요.",
  ctaPrimary: "App Store에서 받기",
  ctaSecondary: "Google Play에서 받기",
  footnote: "iOS & Android 모두 지원 · 무료",
};

// ─────────────────────────────────────────
// 08. NAV & FOOTER
// ─────────────────────────────────────────
export const NAV = {
  links: [
    { id: "n1", label: "기능", href: "#features" },
    { id: "n2", label: "커뮤니티", href: "#community" },
    { id: "n3", label: "챌린지", href: "#challenge" },
  ],
  cta: "무료 시작",
};

export const FOOTER = {
  links: [
    { id: "fl1", label: "개인정보처리방침", href: "#" },
    { id: "fl2", label: "이용약관", href: "#" },
    { id: "fl3", label: "문의하기", href: "#" },
    { id: "fl4", label: "Instagram", href: "#" },
  ],
  copyright: `© ${new Date().getFullYear()} RUNLOG. All rights reserved.`,
};
