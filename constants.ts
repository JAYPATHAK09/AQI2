import { ForecastDay, HealthTip, NeighborhoodData, Pollutant, WeatherMetric } from "./types";

export const KPI_DATA: WeatherMetric[] = [
  { id: 'aqi', label: 'Current AQI', value: 342, unit: '', status: 'Very Poor', trend: 'up' },
  { id: 'pm25', label: 'PM 2.5', value: 184, unit: 'µg/m³', status: 'Severe', trend: 'up' },
  { id: 'pm10', label: 'PM 10', value: 265, unit: 'µg/m³', status: 'Poor', trend: 'stable' },
  { id: 'temp', label: 'Temperature', value: 18, unit: '°C', status: 'Cool', trend: 'down' },
  { id: 'humidity', label: 'Humidity', value: 65, unit: '%', status: 'High', trend: 'up' },
  { id: 'wind', label: 'Wind Speed', value: 12, unit: 'km/h', status: 'Moderate', trend: 'stable' },
];

export const POLLUTANTS: Pollutant[] = [
  { name: 'PM2.5', value: 184, unit: 'µg/m³', status: 'Severe' },
  { name: 'PM10', value: 265, unit: 'µg/m³', status: 'Poor' },
  { name: 'CO', value: 1.2, unit: 'mg/m³', status: 'Good' },
  { name: 'SO₂', value: 15, unit: 'µg/m³', status: 'Good' },
  { name: 'NO₂', value: 45, unit: 'µg/m³', status: 'Moderate' },
  { name: 'O₃', value: 38, unit: 'µg/m³', status: 'Good' },
  { name: 'NH₃', value: 12, unit: 'µg/m³', status: 'Good' },
  { name: 'BTX', value: 4.5, unit: 'µg/m³', status: 'Moderate' },
];

export const HOURLY_TREND_DATA = [
  { time: '00:00', aqi: 310 },
  { time: '04:00', aqi: 325 },
  { time: '08:00', aqi: 360 },
  { time: '12:00', aqi: 342 },
  { time: '16:00', aqi: 330 },
  { time: '20:00', aqi: 355 },
  { time: '23:59', aqi: 370 },
];

export const NEIGHBORHOODS: NeighborhoodData[] = [
  { id: '1', name: 'Connaught Place', aqi: 310, pm25: 145, temp: 19, trend: [300, 310, 305, 320, 310] },
  { id: '2', name: 'Anand Vihar', aqi: 412, pm25: 250, temp: 18, trend: [390, 400, 410, 412, 420] },
  { id: '3', name: 'Gurugram Sec-51', aqi: 280, pm25: 120, temp: 20, trend: [270, 275, 280, 278, 280] },
  { id: '4', name: 'Noida Sec-62', aqi: 355, pm25: 190, temp: 18, trend: [340, 350, 355, 360, 355] },
  { id: '5', name: 'Dwarka Sec-8', aqi: 325, pm25: 160, temp: 19, trend: [310, 320, 325, 330, 325] },
];

export const FORECAST: ForecastDay[] = [
  { day: 'Tue', date: '21 Jan', aqi: 340, temp: 19, condition: 'Cloudy' },
  { day: 'Wed', date: '22 Jan', aqi: 310, temp: 21, condition: 'Sunny' },
  { day: 'Thu', date: '23 Jan', aqi: 280, temp: 22, condition: 'Sunny' },
  { day: 'Fri', date: '24 Jan', aqi: 250, temp: 23, condition: 'Sunny' },
  { day: 'Sat', date: '25 Jan', aqi: 290, temp: 21, condition: 'Cloudy' },
  { day: 'Sun', date: '26 Jan', aqi: 320, temp: 20, condition: 'Rainy' },
  { day: 'Mon', date: '27 Jan', aqi: 210, temp: 18, condition: 'Storm' },
];

export const HEALTH_ADVISORY: HealthTip = {
  riskLevel: 'Very Poor',
  message: 'The air quality is hazardous. Sensitive groups should avoid all outdoor physical activity.',
  precautions: [
    'Wear an N95 mask outdoors',
    'Run air purifiers indoors',
    'Avoid morning jogs',
    'Keep windows closed'
  ]
};
