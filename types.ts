export interface WeatherMetric {
  id: string;
  label: string;
  value: string | number;
  unit: string;
  status?: string;
  trend?: 'up' | 'down' | 'stable';
}

export interface Pollutant {
  name: string;
  value: number;
  unit: string;
  status: 'Good' | 'Moderate' | 'Poor' | 'Severe';
}

export interface ForecastDay {
  day: string;
  date: string;
  aqi: number;
  temp: number;
  condition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Storm';
}

export interface NeighborhoodData {
  id: string;
  name: string;
  aqi: number;
  pm25: number;
  temp: number;
  trend: number[]; // For sparkline
}

export interface HealthTip {
  riskLevel: string;
  message: string;
  precautions: string[];
}
