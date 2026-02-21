/**
 * 데이터 모델 정의 (JSDoc 기반)
 * TypeScript 미사용 프로젝트에서 타입 명세를 문서화
 * 추후 TypeScript 마이그레이션 시 interface로 변환 예정
 */

/**
 * @typedef {Object} RunnerProfile
 * @property {string}   id          - 유저 고유 ID
 * @property {string}   name        - 닉네임
 * @property {string}   avatar      - 이모지 또는 이미지 URL
 * @property {number}   age         - 나이
 * @property {string}   location    - 지역 (구 단위)
 * @property {string}   badge       - 대표 러닝 스타일 태그
 * @property {number}   runs        - 총 러닝 횟수
 * @property {string}   text        - 후기 텍스트
 */

/**
 * @typedef {Object} Feature
 * @property {string}   id          - 기능 고유 ID
 * @property {string}   tag         - 카테고리 태그 (기록/음악/소셜 등)
 * @property {string}   icon        - lucide-react 아이콘 이름
 * @property {string}   title       - 기능 제목
 * @property {string}   description - 기능 설명 (감성 언어)
 * @property {string}   accent      - 카드 포인트 컬러 (hex)
 */

/**
 * @typedef {Object} Challenge
 * @property {string}   id           - 챌린지 고유 ID
 * @property {string}   title        - 챌린지 이름
 * @property {string}   description  - 달성 조건
 * @property {string}   badge        - 뱃지 이모지
 * @property {string}   badgeName    - 뱃지 이름 (칭호)
 * @property {number}   participants - 참여자 수
 * @property {number}   daysLeft     - 마감까지 남은 일수
 * @property {'쉬움'|'보통'|'어려움'} difficulty - 난이도
 * @property {string}   color        - 챌린지 테마 컬러 (hex)
 */

/**
 * @typedef {Object} Stat
 * @property {string}   id     - 통계 고유 ID
 * @property {string}   value  - 표시값 ("100K+", "4.9★" 등)
 * @property {string}   label  - 설명 레이블
 */

/**
 * @typedef {Object} NavLink
 * @property {string}   id     - 링크 고유 ID
 * @property {string}   label  - 표시 텍스트
 * @property {string}   href   - 앵커 또는 경로
 */

/**
 * @typedef {Object} RunningSession
 * @property {string}   id          - 세션 ID
 * @property {Date}     startedAt   - 시작 시각
 * @property {Date}     endedAt     - 종료 시각
 * @property {number}   distanceKm  - 거리 (km)
 * @property {number}   durationSec - 소요 시간 (초)
 * @property {number}   avgPaceSecPerKm - 평균 페이스 (초/km)
 * @property {number}   calories    - 소모 칼로리 (kcal)
 * @property {string}   mood        - 감정 태그 (새벽감성/파워풀/힐링)
 * @property {string}   weather     - 날씨 태그 (맑음/흐림/비/눈)
 * @property {string}   [note]      - 러닝 일기 (선택)
 * @property {GeoRoute} route       - GPS 경로 데이터
 */

/**
 * @typedef {Object} GeoRoute
 * @property {Array<[number, number]>} coordinates - [lat, lng] 배열
 * @property {number}                  elevationGain - 총 고도 상승 (m)
 */

/**
 * @typedef {Object} BadgeAchievement
 * @property {string}   id          - 뱃지 ID
 * @property {string}   name        - 뱃지 이름 (칭호)
 * @property {string}   emoji       - 뱃지 이모지
 * @property {string}   description - 달성 조건 설명
 * @property {boolean}  isUnlocked  - 달성 여부
 * @property {Date}     [unlockedAt]- 달성 일시 (달성 시에만)
 * @property {'common'|'rare'|'epic'} rarity - 희귀도
 */

/**
 * @typedef {Object} CommunityRunner
 * @property {string}   id          - 유저 ID
 * @property {string}   name        - 닉네임
 * @property {string}   location    - 지역
 * @property {number}   avgPaceSecPerKm - 평균 페이스
 * @property {string[]} preferredTime   - 선호 러닝 시간대 배열
 * @property {boolean}  isLookingForCrew - 크루 모집 중 여부
 */
