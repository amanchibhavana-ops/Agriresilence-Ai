export type Language = 'en' | 'te';

export type PageView = 'home' | 'dashboard' | 'analysis' | 'weather' | 'alerts' | 'expert';

export type CropType = 
  | 'Tomato'
  | 'Rice'
  | 'Wheat'
  | 'Cotton'
  | 'Maize'
  | 'Chili'
  | 'Potato'
  | 'Sugarcane'
  | 'Onion'
  | 'Groundnut';

export interface DiseaseResult {
  crop: string;
  diseaseName: string;
  diseaseNameTe: string;
  confidence: number;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  symptoms: string;
  symptomsTe: string;
  possibleCause: string;
  possibleCauseTe: string;
  recommendedAction: string;
  recommendedActionTe: string;
  whatToAvoid: string;
  whatToAvoidTe: string;
  imageUrl?: string;
  disclaimer: string;
  disclaimerTe: string;
}

export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  conditionTe: string;
  humidity: number;
  rainProbability: number;
  windSpeed: number;
  rainfall: number; // in mm
  icon: string;
}

export interface ForecastDay {
  day: string;
  dayTe: string;
  date: string;
  tempMax: number;
  tempMin: number;
  condition: string;
  conditionTe: string;
  rainProbability: number;
  humidity: number;
  icon: string;
}

export interface PestRisk {
  level: 'Low' | 'Medium' | 'High';
  levelTe: string;
  pests: string[];
  why: string;
  whyTe: string;
  whatToMonitor: string;
  whatToMonitorTe: string;
}

export interface SprayWindowInfo {
  status: 'SAFE' | 'CAUTION' | 'AVOID';
  recommendedTime: string;
  recommendedTimeTe: string;
  reason: string;
  reasonTe: string;
  avoidTime: string;
  avoidTimeTe: string;
  avoidReason: string;
  avoidReasonTe: string;
}

export interface Advisory {
  issue: string;
  issueTe: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  whatToDo: string;
  whatToDoTe: string;
  whatToAvoid: string;
  whatToAvoidTe: string;
  weatherConsideration: string;
  weatherConsiderationTe: string;
  whatToMonitor: string;
  whatToMonitorTe: string;
  whenToAct: string;
  whenToActTe: string;
  whenAskExpert: string;
  whenAskExpertTe: string;
  sprayWindow: SprayWindowInfo;
}

export interface AlertItem {
  id: string;
  title: string;
  titleTe: string;
  category: 'Weather' | 'Disease' | 'Pest';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  reason: string;
  reasonTe: string;
  recommendedAction: string;
  recommendedActionTe: string;
  date: string;
}

export interface ExpertQuery {
  id: string;
  name: string;
  crop: string;
  location: string;
  problem: string;
  question: string;
  imageUrl?: string;
  status: 'Pending' | 'Under Review' | 'Responded';
  date: string;
  expertResponse?: string;
  expertResponseTe?: string;
}
