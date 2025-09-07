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
