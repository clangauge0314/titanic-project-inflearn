export interface PredictionData {
    _id: string;
    input_data: {
      passenger_class: number;
      sex: string;
      age: number;
      siblings_spouses: number;
      parents_children: number;
      fare: number;
      embarked_port: string;
      request_timestamp: string;
    };
    output_data: {
      prediction: string;
      survival_probability: number;
      survival_percentage: string;
      model_confidence: string;
      prediction_timestamp: string;
    };
    created_at: string;
    updated_at?: string;
    model_version: string;
    api_version: string;
  }
  
  export interface CommunityResponse {
    status: string;
    predictions: PredictionData[];
    total_count: number;
    page: number;
    limit: number;
    total_pages: number;
    has_next: boolean;
    has_prev: boolean;
  }
  
  
  export interface PredictionDetailResponse {
    status: string;
    prediction: PredictionDetailData;
  } 