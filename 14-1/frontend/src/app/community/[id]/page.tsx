"use client";

import { useParams } from 'next/navigation';
import CommunityDetailContent from '@/Components/Sections/Community/Detail/CommunityDetailContent';
import { LoadingState, ErrorState } from '@/Components/Sections/Community';
import { usePredictionDetail } from '@/Hooks/usePredictionDetail';

export default function CommunityDetailPage() {
  const params = useParams();
  const id = params.id as string;
  
  const { prediction, loading, error } = usePredictionDetail(id);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <CommunityDetailContent prediction={prediction} />
    </div>
  );
}
