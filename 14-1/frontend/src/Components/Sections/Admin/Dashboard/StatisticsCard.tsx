import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import AnimatedCounter from '@/Components/ui/animated-counter';

interface StatisticsCardProps {
  title: string;
  value: number;
  description: string;
  icon: React.ReactNode;
  loading: boolean;
  formatter: (value: number) => string;
  delay?: number;
  color: string;
}

export default function StatisticsCard({
  title,
  value,
  description,
  icon,
  loading,
  formatter,
  delay = 0,
  color
}: StatisticsCardProps) {
  return (
    <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 hover:bg-slate-800/80 transition-all duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-white flex items-center space-x-2 text-sm">
          {icon}
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        {loading ? (
          <div className="flex items-center justify-center py-4">
            <Loader2 className={`w-6 h-6 ${color} animate-spin`} />
          </div>
        ) : (
          <div className="text-center">
            <AnimatedCounter
              to={value}
              duration={2.5}
              formatter={formatter}
              className={`text-3xl font-bold ${color}`}
              delay={delay}
            />
            <p className="text-slate-400 text-xs mt-1">{description}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
} 