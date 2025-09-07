export interface SurvivalRatio {
    survived: number;
    died: number;
  }
  
  export interface StatisticsData {
    total_predictions: number;
    avg_survival_probability: number;
    survival_ratio: SurvivalRatio;
  }
  
  export interface HealthStatus {
    status: 'healthy' | 'error' | 'unknown';
    message: string;
  }
  
  export interface SystemHealth {
    timestamp: string;
    fastapi: HealthStatus;
    mongodb: HealthStatus;
    pytorch_model: HealthStatus;
  }
  
  export interface PredictionRecord {
    _id: string;
    passenger_info: {
      name: string;
      age: number;
      sex: string;
      pclass: number;
      embarked: string;
      fare: number;
      family_size: number;
    };
    prediction: {
      survived: boolean;
      survival_probability: number;
    };
    created_at: string;
    ip_address?: string;
  }
  
  export interface CommunityResponse {
    predictions: PredictionRecord[];
    total: number;
    page: number;
    total_pages: number;
  }
  
  export interface LoginFormData {
    username: string;
    password: string;
  }
  
  export interface LoginResponse {
    access_token: string;
    token_type: string;
    expires_in: number;
  }
  
  export interface AuthStatus {
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
  }
  
  export interface AdminUser {
    id: string;
    username: string;
    full_name: string;
  }
  
  export interface VerifyResponse {
    valid: boolean;
    user: AdminUser;
  }
  
  export interface FilterState {
    filterSurvival: string;
    sortBy: string;
    sortOrder: 'asc' | 'desc';
  }
  
  export interface DashboardState {
    user: AdminUser | null;
    loading: boolean;
    logoutLoading: boolean;
  } 
  
  export interface AdminDashboardContentProps {
    user: AdminUser | null;
    logoutLoading: boolean;
    statsData: StatisticsData | null;
    statsLoading: boolean;
    healthData: SystemHealth | null;
    lastUpdated: Date | null;
    communityData: PredictionRecord[];
    communityLoading: boolean;
    filterState: FilterState;
    onRefresh: () => void;
    onLogout: () => void;
    onFilterChange: (newFilter: Partial<FilterState>) => void;
    onSortOrderToggle: () => void;
    onDelete: (predictionId: string) => void;
  }
  
  