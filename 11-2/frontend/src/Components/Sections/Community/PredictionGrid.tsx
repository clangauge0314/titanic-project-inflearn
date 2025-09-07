'use client';

import { PredictionData } from '@/Types/Community';
import LoadingSkeleton from './LoadingSkeleton';
import NoResults from './NoResult';
import PredictionCard from './PredictionCard';

interface PredictionGridProps {
  loading: boolean;
  predictions: PredictionData[];
  filter: string;
}

const PredictionGrid = ({ loading, predictions, filter }: PredictionGridProps) => {
  if (loading) {
    return <LoadingSkeleton />;
  }

  if (predictions.length === 0) {
    return <NoResults filter={filter} />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
      {predictions.map((prediction, index) => (
        <PredictionCard key={prediction._id} prediction={prediction} index={index} />
      ))}
    </div>
  );
};

export default PredictionGrid; 