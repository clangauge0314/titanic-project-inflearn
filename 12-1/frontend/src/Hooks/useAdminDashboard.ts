import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { FilterState, DashboardState } from '@/Types/Admin';
import { 
  StatisticsData, 
  SystemHealth, 
  PredictionRecord, 
} from '@/Types/Admin';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const useAdminDashboard = () => {
  const router = useRouter();
  const [dashboardState, setDashboardState] = useState<DashboardState>({
    user: null,
    loading: true,
    logoutLoading: false
  });

  const [filterState, setFilterState] = useState<FilterState>({
    filterSurvival: 'all',
    sortBy: 'created_at',
    sortOrder: 'desc'
  });

  const {
    data: statsData,
    loading: statsLoading,
    error: statsError,
    refetch: refetchStats,
  } = useAdminStatistics();

  const {
    data: healthData,
    loading: healthLoading,
    lastUpdated,
    refetch: refetchHealth,
  } = useSystemHealth(30000);

  const {
    data: communityData,
    loading: communityLoading,
    total,
    refetch: refetchCommunity,
    deletePrediction,
  } = useCommunityData();

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    const filter = filterState.filterSurvival !== 'all' ? filterState.filterSurvival : undefined;
    refetchCommunity(1, 50, filter, filterState.sortBy, filterState.sortOrder);
  }, [filterState, refetchCommunity]);

  const checkAuth = async () => {
    try {
      const { user, error } = await checkAuthStatus();
      
      if (error || !user) {
        router.push('/admin');
        return;
      }

      setDashboardState(prev => ({
        ...prev,
        user,
        loading: false
      }));
    } catch (error) {
      console.error('인증 확인 실패:', error);
      router.push('/admin');
    }
  };

  const handleLogout = async () => {
    setDashboardState(prev => ({ ...prev, logoutLoading: true }));

    try {
      await handleLogoutRequest();
    } catch (error) {
      console.error('로그아웃 요청 실패:', error);
    } finally {
      router.push('/admin');
    }
  };

  const handleDeletePrediction = async (predictionId: string) => {
    if (confirmDeletePrediction()) {
      const success = await deletePrediction(predictionId);
      if (success) {
        refetchStats(); 
      }
    }
  };

  const handleRefreshAll = () => {
    refetchStats();
    refetchHealth();
    refetchCommunity();
  };

  const updateFilter = (newFilter: Partial<FilterState>) => {
    setFilterState(prev => ({ ...prev, ...newFilter }));
  };

  const toggleSortOrder = () => {
    setFilterState(prev => ({
      ...prev,
      sortOrder: prev.sortOrder === 'asc' ? 'desc' : 'asc'
    }));
  };

  return {
    dashboardState,
    filterState,
    statsData,
    statsLoading,
    statsError,
    healthData,
    healthLoading,
    lastUpdated,
    communityData,
    communityLoading,
    total,
    handleLogout,
    handleDeletePrediction,
    handleRefreshAll,
    updateFilter,
    toggleSortOrder,
    refetchStats,
    refetchHealth,
    refetchCommunity
  };
};

export const useAdminStatistics = () => {
  const [data, setData] = useState<StatisticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStatistics = useCallback(async () => {
    try {
      const response = await api.get('/admin/stats');
      setData(response.data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatistics();
  }, [fetchStatistics]);

  return { data, loading, error, refetch: fetchStatistics };
};

export const useSystemHealth = (intervalMs: number = 30000) => {
  const [data, setData] = useState<SystemHealth | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchHealth = useCallback(async () => {
    try {
      const response = await api.get('/admin/health');
      setData(response.data);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHealth();
    const interval = setInterval(fetchHealth, intervalMs);
    return () => clearInterval(interval);
  }, [fetchHealth, intervalMs]);

  return { data, loading, error, lastUpdated, refetch: fetchHealth };
};

export const useCommunityData = () => {
  const [data, setData] = useState<PredictionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const fetchCommunityData = useCallback(async (
    page: number = 1,
    limit: number = 50,
    filter?: string,
    sortBy?: string,
    sortOrder?: 'asc' | 'desc'
  ) => {
    setLoading(true);
    try {
      const params = {
        page,
        limit,
        ...(filter && { filter }),
        ...(sortBy && { sort_by: sortBy }),
        ...(sortOrder && { sort_order: sortOrder }),
      };

      const response = await api.get('/admin/community/predictions', { params });
      setData(response.data.predictions);
      setTotal(response.data.total);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류');
    } finally {
      setLoading(false);
    }
  }, []);

  const deletePrediction = useCallback(async (predictionId: string) => {
    try {
      await api.delete(`/admin/predictions/${predictionId}`);
      fetchCommunityData();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류');
      return false;
    }
  }, [fetchCommunityData]);

  useEffect(() => {
    fetchCommunityData();
  }, [fetchCommunityData]);

  return { 
    data, 
    loading, 
    error, 
    total, 
    refetch: fetchCommunityData, 
    deletePrediction 
  };
};

const checkAuthStatus = async () => {
  try {
    const response = await api.get('/admin/check-auth');
    return { user: response.data, error: null };
  } catch (error) {
    return { user: null, error: '인증 실패' };
  }
};

const handleLogoutRequest = async () => {
  try {
    await api.post('/admin/logout');
    return true;
  } catch (error) {
    console.error('로그아웃 오류:', error);
    throw error;
  }
};

const confirmDeletePrediction = (): boolean => {
  return window.confirm('정말로 이 예측 결과를 삭제하시겠습니까?');
}; 