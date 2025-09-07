export const DASHBOARD_CONFIG = {
    title: '관리자 대시보드',
    subtitle: 'Survive The Titanic',
    sections: {
      statistics: '📊 시스템 통계',
      predictions: '🗂️ 예측 결과 관리',
      systemHealth: '⚡ 시스템 상태'
    },
    stats: {
      totalPredictions: {
        title: '전체 예측 개수',
        description: '총 예측 결과'
      },
      survived: {
        title: '생존 예측',
        description: '생존 예측 수'
      },
      died: {
        title: '사망 예측',
        description: '사망 예측 수'
      },
      avgSurvival: {
        title: '평균 생존확률',
        description: '전체 평균'
      }
    },
    filters: {
      survival: {
        all: '전체',
        survived: '생존',
        died: '사망'
      },
      sortBy: {
        created_at: '생성 시간',
        survival_probability: '생존 확률',
        name: '이름',
        age: '나이'
      },
      sortOrder: {
        asc: '오름차순',
        desc: '내림차순'
      }
    },
    systemHealth: {
      fastapi: 'FastAPI',
      mongodb: 'MongoDB',
      pytorch: 'PyTorch 모델'
    }
  } as const;
  
  export const ANIMATION_CONFIG = {
    page: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.8 }
    },
    statistics: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6 }
    },
    predictions: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6, delay: 0.2 }
    },
    systemHealth: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6, delay: 0.4 }
    }
  } as const;
  
  export const STATUS_COLORS = {
    healthy: 'bg-green-500',
    error: 'bg-red-500',
    unknown: 'bg-yellow-500'
  } as const;
  
  export const BADGE_VARIANTS = {
    survived: 'bg-green-600/80 text-white border-green-500/60',
    died: 'bg-red-600/80 text-white border-red-500/60'
  } as const; 