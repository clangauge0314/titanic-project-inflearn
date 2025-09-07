export const AVERAGE_SURVIVAL_RATE = 0.383;

export const PASSENGER_CLASS_DATA = {
  1: {
    name: '1등석 (First Class)',
    icon: 'crown',
    color: 'text-yellow-400'
  },
  2: {
    name: '2등석 (Second Class)',
    icon: 'users',
    color: 'text-slate-400'
  },
  3: {
    name: '3등석 (Third Class)',
    icon: 'anchor',
    color: 'text-orange-400'
  }
} as const;

export const EMBARKED_PORT_DATA = {
  C: '셰르부르 (Cherbourg)',
  Q: '퀸스타운 (Queenstown)',
  S: '사우샘프턴 (Southampton)'
} as const;

export const getPassengerClassData = (language: string) => {
  const data = {
    ko: {
      1: {
        name: '1등석 (First Class)',
        icon: 'crown',
        color: 'text-yellow-400'
      },
      2: {
        name: '2등석 (Second Class)',
        icon: 'users',
        color: 'text-slate-400'
      },
      3: {
        name: '3등석 (Third Class)',
        icon: 'anchor',
        color: 'text-orange-400'
      }
    },
    en: {
      1: {
        name: 'First Class',
        icon: 'crown',
        color: 'text-yellow-400'
      },
      2: {
        name: 'Second Class',
        icon: 'users',
        color: 'text-slate-400'
      },
      3: {
        name: 'Third Class',
        icon: 'anchor',
        color: 'text-orange-400'
      }
    },
    ja: {
      1: {
        name: '1等席 (First Class)',
        icon: 'crown',
        color: 'text-yellow-400'
      },
      2: {
        name: '2等席 (Second Class)',
        icon: 'users',
        color: 'text-slate-400'
      },
      3: {
        name: '3等席 (Third Class)',
        icon: 'anchor',
        color: 'text-orange-400'
      }
    }
  };
  
  return data[language as keyof typeof data] || data.ko;
};

export const getEmbarkedPortData = (language: string) => {
  const data = {
    ko: {
      C: '셰르부르 (Cherbourg)',
      Q: '퀸스타운 (Queenstown)',
      S: '사우샘프턴 (Southampton)'
    },
    en: {
      C: 'Cherbourg',
      Q: 'Queenstown',
      S: 'Southampton'
    },
    ja: {
      C: 'シェルブール (Cherbourg)',
      Q: 'クイーンズタウン (Queenstown)',
      S: 'サウサンプトン (Southampton)'
    }
  };
  
  return data[language as keyof typeof data] || data.ko;
};

export const SURVIVAL_THRESHOLDS = {
  HIGH: 0.7,
  MEDIUM: 0.5,
  LOW: 0.3
} as const;

export const SURVIVAL_COLORS = {
  HIGH: 'text-green-400',
  MEDIUM: 'text-yellow-400',
  LOW: 'text-orange-400',
  VERY_LOW: 'text-red-400'
} as const;

export const SURVIVAL_PROGRESS_COLORS = {
  HIGH: 'bg-green-400',
  MEDIUM: 'bg-yellow-400',
  LOW: 'bg-orange-400',
  VERY_LOW: 'bg-red-400'
} as const;