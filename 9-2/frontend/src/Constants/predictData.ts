export const embarkedOptions = [
  { value: "C", label: "C - Cherbourg (셰르부르)" },
  { value: "Q", label: "Q - Queenstown (퀸스타운)" },
  { value: "S", label: "S - Southampton (사우샘프턴)" },
];

export const AVERAGE_SURVIVAL_RATE = 0.383;

export const GENDER_SURVIVAL_RATES = {
  FEMALE: 0.742,
  MALE: 0.189,
} as const;

export const CHART_ANIMATION_DELAYS = {
  YOUR_RESULT: 1.0,
  TITANIC_AVERAGE: 1.3,
  FEMALE_CHART: 1.6,
  MALE_CHART: 1.8,
} as const;

export const CHART_ANIMATION_DURATIONS = {
  PROGRESS_BAR: 1.5,
  TITANIC_AVERAGE: 1.2,
  GENDER_CHART: 1.0,
} as const;

export const fareOptionsData = [
  {
    class: 1,
    name: "1등석 (스위트)",
    description: "최고급 프라이빗 스위트",
    originalPrice: "£870.00",
    usdPrice: "$167,385.99",
    features: [
      "50피트 전용 프롬나드",
      "침실 2개 + 응접실",
      "개인 집사 서비스",
      "최고급 프랑스 요리",
    ],
  },
  {
    class: 1,
    name: "1등석 (일반)",
    description: "호텔급 럭셔리",
    originalPrice: "£84.15",
    usdPrice: "$16,200.72",
    features: [
      "헬스장 & 스쿼시 코트",
      "수영장 & 터키식 목욕탕",
      "고급 식당 & 알라카르트",
      "셔플보드 & 체스",
    ],
  },
  {
    class: 2,
    name: "2등석",
    description: "중산층의 편안한 여행",
    originalPrice: "£20.66",
    usdPrice: "$$3,977.17",
    features: [
      "개인 선실 (공용 욕실)",
      "도서관 이용",
      "남성 전용 흡연실",
      "프롬나드 데크",
    ],
  },
  {
    class: 3,
    name: "3등석",
    description: "이민자들의 새로운 시작",
    originalPrice: "£13.68",
    usdPrice: "$2,634.33",
    features: [
      "신선한 빵과 과일 제공",
      "공용 식당 2곳",
      "야외 데크 이용",
      "당시 다른 선박 2등석 수준",
    ],
  },
];
