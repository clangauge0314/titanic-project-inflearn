"use client";

import { useState, useEffect } from "react";

interface RainEffectProps {
  dropCount?: number;
  opacity?: string;
  className?: string;
  dropClassName?: string;
}

const RainEffect = ({
  dropCount = 20,
  opacity = "bg-slate-500/20",
  className = "",
  dropClassName = "h-4",
}: RainEffectProps) => {
  const [mounted, setMounted] = useState(false);
  const [rainDrops, setRainDrops] = useState<
    Array<{
      id: number;
      left: string;
      duration: number;
      delay: number;
    }>
  >([]);

  useEffect(() => {
    setMounted(true);

    const newRainDrops = Array.from({ length: dropCount }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: 1 + Math.random(),
      delay: Math.random() * 2,
    }));

    setRainDrops(newRainDrops);
  }, [dropCount]);

  if (!mounted || rainDrops.length === 0) return null;

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
    >
      
      {rainDrops.map((drop) => (
        <div
          key={drop.id}
          className={`absolute w-0.5 ${opacity} ${dropClassName}`}
          style={{
            left: drop.left,
            animation: `rainFall ${drop.duration}s linear infinite`,
            animationDelay: `${drop.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default RainEffect;
