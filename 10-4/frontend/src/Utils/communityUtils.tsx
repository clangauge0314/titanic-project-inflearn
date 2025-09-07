import React from 'react';
import { Crown, Users, Anchor } from 'lucide-react';

export const getClassIcon = (pclass: number) => {
  switch (pclass) {
    case 1:
      return <Crown className="w-4 h-4 text-yellow-400" />;
    case 2:
      return <Users className="w-4 h-4 text-slate-400" />;
    case 3:
      return <Anchor className="w-4 h-4 text-orange-400" />;
    default:
      return null;
  }
};

export const formatDate = (dateString: string) => {
  try {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return '날짜 정보 없음';
  }
};

export const getSurvivalColor = (prediction: string) => {
  return prediction === 'Survived' ? 'text-green-400' : 'text-red-400';
};

export const getSurvivalBadgeColor = (prediction: string) => {
  return prediction === 'Survived' 
    ? 'bg-green-500/20 text-green-400 border-green-500/30' 
    : 'bg-red-500/20 text-red-400 border-red-500/30';
}; 