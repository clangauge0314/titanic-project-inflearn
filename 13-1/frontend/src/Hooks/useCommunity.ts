import { useState, useCallback } from 'react';
import axios from 'axios';
import { PredictionData } from '@/Types/Community';

interface UseCommunityReturn {
  predictions: PredictionData[];
  totalPages: number;
  totalCount: number;
  loading: boolean;
  error: string | null;
  fetchPredictions: (page: number, filter: string, sortBy: string, searchTerm: string) => Promise<void>;
}

export const useCommunity = (): UseCommunityReturn => {
  const [predictions, setPredictions] = useState<PredictionData[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPredictions = useCallback(async (
    page: number = 1,
    filter: string = 'all',
    sortBy: string = 'latest',
  ) => {
    setLoading(true);
    setError(null);

    try {
      const params: any = {
        page,
        limit: 12,
        sortBy,
      };

      if (filter !== 'all') {
        params.filter = filter;
      }

      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/community/predictions`, { params });
      
      const data = response.data;

      if (data.status === 'success') {
        setPredictions(data.predictions || []);
        setTotalPages(data.total_pages || 1);
        setTotalCount(data.total_count || 0);
      } else {
        throw new Error(data.message || 'Failed to fetch predictions');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setPredictions([]);
      setTotalPages(1);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    predictions,
    totalPages,
    totalCount,
    loading,
    error,
    fetchPredictions,
  };
};