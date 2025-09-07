import { useState, useEffect, useCallback } from 'react';

export interface UseLoadingProgressProps {
  isLoading: boolean;
  onComplete?: () => void;
  speed?: number;
  completeDelay?: number;
} 

export const useLoadingProgress = ({
  isLoading,
  onComplete,
  speed = 2,
  completeDelay = 300
}: UseLoadingProgressProps) => {
  const [progress, setProgress] = useState(0);

  const handleComplete = useCallback(() => {
    if (onComplete) {
      onComplete();
    }
  }, [onComplete]);

  useEffect(() => {
    if (!isLoading) {
      setProgress(0);
      return;
    }

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(handleComplete, completeDelay);
          return 100;
        }
        return prev + speed;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [isLoading, speed, completeDelay, handleComplete]);

  return { progress };
}; 