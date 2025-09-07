export interface PassengerData {
  pclass: number;
  sex: string;
  age: number;
  sibsp: number;
  parch: number;
  fare: number;
  embarked: string;
}

export interface PredictionResult {
  prediction: string;
  survival_probability: number;
  survival_percentage: string;
  input_data: PassengerData;
}

export interface EmbarkedOption {
  value: string;
  label: string;
}

export interface PredictionResponse {
  prediction: string;
  survival_probability: number;
  survival_percentage: string;
  input_data: PassengerData;
} 