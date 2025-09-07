import { 
    Crown, 
    Users, 
    Anchor, 
    TrendingUp, 
    BarChart3, 
    AlertTriangle 
  } from 'lucide-react';
  import { 
    PASSENGER_CLASS_DATA, 
    EMBARKED_PORT_DATA, 
    SURVIVAL_THRESHOLDS,
    SURVIVAL_COLORS,
    SURVIVAL_PROGRESS_COLORS
  } from '@/Constants/communityDetailData';
  
  export const getClassIcon = (pclass: number) => {
    switch (pclass) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <Users className="w-6 h-6 text-slate-400" />;
      case 3:
        return <Anchor className="w-6 h-6 text-orange-400" />;
      default:
        return null;
    }
  };
  
  export const getClassName = (pclass: number) => {
    return PASSENGER_CLASS_DATA[pclass as keyof typeof PASSENGER_CLASS_DATA]?.name || '알 수 없음';
  };
  
  export const getEmbarkedName = (port: string) => {
    return EMBARKED_PORT_DATA[port as keyof typeof EMBARKED_PORT_DATA] || '알 수 없음';
  };
  
  export const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch {
      return '날짜 정보 없음';
    }
  };
  
  export const getSurvivalColor = (probability: number) => {
    if (probability >= SURVIVAL_THRESHOLDS.HIGH) return SURVIVAL_COLORS.HIGH;
    if (probability >= SURVIVAL_THRESHOLDS.MEDIUM) return SURVIVAL_COLORS.MEDIUM;
    if (probability >= SURVIVAL_THRESHOLDS.LOW) return SURVIVAL_COLORS.LOW;
    return SURVIVAL_COLORS.VERY_LOW;
  };
  
  export const getSurvivalIcon = (probability: number) => {
    if (probability >= SURVIVAL_THRESHOLDS.HIGH) return <TrendingUp className="w-8 h-8 text-green-400" />;
    if (probability >= SURVIVAL_THRESHOLDS.MEDIUM) return <BarChart3 className="w-8 h-8 text-yellow-400" />;
    if (probability >= SURVIVAL_THRESHOLDS.LOW) return <AlertTriangle className="w-8 h-8 text-orange-400" />;
    return <AlertTriangle className="w-8 h-8 text-red-400" />;
  };
  
  export const getProgressColor = (probability: number) => {
    if (probability >= SURVIVAL_THRESHOLDS.HIGH) return SURVIVAL_PROGRESS_COLORS.HIGH;
    if (probability >= SURVIVAL_THRESHOLDS.MEDIUM) return SURVIVAL_PROGRESS_COLORS.MEDIUM;
    if (probability >= SURVIVAL_THRESHOLDS.LOW) return SURVIVAL_PROGRESS_COLORS.LOW;
    return SURVIVAL_PROGRESS_COLORS.VERY_LOW;
  };
  
  export const getAIAnalysisMessage = (probability: number, language: string = 'ko') => {
    const messages = {
      ko: {
        high: "매우 높은 생존 가능성을 보여줍니다. 여성, 어린이, 상위 객실 등급이 생존에 유리했습니다.",
        medium: "보통 수준의 생존 가능성을 보여줍니다. 몇 가지 요인들이 복합적으로 작용했습니다.",
        low: "상대적으로 낮은 생존 가능성을 보여줍니다. 성별, 나이, 객실 등급 등이 영향을 주었습니다.",
        veryLow: "매우 낮은 생존 가능성을 보여줍니다. 당시 상황에서는 불리한 조건들이 많았습니다."
      },
      en: {
        high: "Shows a very high probability of survival. Being female, young, and in an upper-class cabin worked in favor of survival.",
        medium: "Shows a moderate level of survival probability. Several factors worked together in combination.",
        low: "Shows a relatively low probability of survival. Gender, age, cabin class, and other factors had an impact.",
        veryLow: "Shows a very low probability of survival. There were many unfavorable conditions in the situation at the time."
      },
      ja: {
        high: "非常に高い生存可能性を示しています。女性、子供、上級客室等級が生存に有利でした。",
        medium: "普通レベルの生存可能性を示しています。いくつかの要因が複合的に作用しました。",
        low: "比較的低い生存可能性を示しています。性別、年齢、客室等級などが影響しました。",
        veryLow: "非常に低い生存可能性を示しています。当時の状況では不利な条件が多くありました。"
      }
    };
  
    const langMessages = messages[language as keyof typeof messages] || messages.ko;
  
    if (probability >= SURVIVAL_THRESHOLDS.HIGH) return langMessages.high;
    if (probability >= SURVIVAL_THRESHOLDS.MEDIUM) return langMessages.medium;
    if (probability >= SURVIVAL_THRESHOLDS.LOW) return langMessages.low;
    return langMessages.veryLow;
  };
  
  export const getSurvivalComparison = (probability: number, averageRate: number) => {
    const difference = probability - averageRate;
    const differencePercentage = Math.abs(difference * 100);
    
    if (difference > 0) {
      return {
        type: 'higher' as const,
        message: `평균보다 +${differencePercentage.toFixed(1)}%p 높은 생존 확률`,
        color: 'text-green-400'
      };
    } else {
      return {
        type: 'lower' as const,
        message: `평균보다 ${differencePercentage.toFixed(1)}%p 낮은 생존 확률`,
        color: 'text-red-400'
      };
    }
  }; 