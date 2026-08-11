import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Language, 
  PageView, 
  CropType, 
  DiseaseResult, 
  WeatherData, 
  ForecastDay, 
  PestRisk, 
  Advisory, 
  AlertItem, 
  ExpertQuery 
} from '../types';
import { getTranslation } from '../translations';
import { DEFAULT_WEATHER, MOCK_FORECAST, MOCK_ALERTS, MOCK_EXPERTS_QUERIES } from '../data/mockData';
import { weatherService } from '../services/weatherService';
import { aiService } from '../services/aiService';
import { pestRiskService } from '../services/pestRiskService';
import { advisoryService } from '../services/advisoryService';
import { locationService } from '../services/locationService';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  selectedCrop: CropType;
  setSelectedCrop: (crop: CropType) => void;
  location: string;
  setLocation: (loc: string) => void;
  locationNotice: string | null;
  setLocationNotice: (msg: string | null) => void;
  
  weather: WeatherData;
  forecast: ForecastDay[];
  diseaseResult: DiseaseResult | null;
  pestRisk: PestRisk;
  advisory: Advisory;
  alerts: AlertItem[];
  expertQueries: ExpertQuery[];

  isAnalyzing: boolean;
  isWeatherLoading: boolean;

  t: ReturnType<typeof getTranslation>;

  analyzeCrop: (image: string | null, crop: CropType, symptoms?: string) => Promise<void>;
  submitExpertQuery: (data: Omit<ExpertQuery, 'id' | 'status' | 'date'>) => void;
  changeLocation: (newLocation: string) => Promise<void>;
  fetchUserLocation: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedCrop, setSelectedCrop] = useState<CropType>('Tomato');
  const [location, setLocationState] = useState<string>('Guntur, Andhra Pradesh');
  const [locationNotice, setLocationNotice] = useState<string | null>(null);

  const [weather, setWeather] = useState<WeatherData>(DEFAULT_WEATHER);
  const [forecast, setForecast] = useState<ForecastDay[]>(MOCK_FORECAST);
  const [diseaseResult, setDiseaseResult] = useState<DiseaseResult | null>(null);
  const [pestRisk, setPestRisk] = useState<PestRisk>(() => 
    pestRiskService.calculatePestRisk('Tomato', DEFAULT_WEATHER)
  );
  const [advisory, setAdvisory] = useState<Advisory>(() => 
    advisoryService.generateAdvisory(null, DEFAULT_WEATHER, MOCK_FORECAST, pestRiskService.calculatePestRisk('Tomato', DEFAULT_WEATHER))
  );

  const [alerts] = useState<AlertItem[]>(MOCK_ALERTS);
  const [expertQueries, setExpertQueries] = useState<ExpertQuery[]>(MOCK_EXPERTS_QUERIES);

  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isWeatherLoading, setIsWeatherLoading] = useState<boolean>(false);

  const t = getTranslation(language);

  // Update pest risk and advisory whenever weather, crop, or disease result updates
  useEffect(() => {
    const newPestRisk = pestRiskService.calculatePestRisk(selectedCrop, weather);
    setPestRisk(newPestRisk);

    const newAdvisory = advisoryService.generateAdvisory(diseaseResult, weather, forecast, newPestRisk);
    setAdvisory(newAdvisory);
  }, [weather, selectedCrop, diseaseResult, forecast]);

  const changeLocation = async (newLoc: string) => {
    setIsWeatherLoading(true);
    setLocationNotice(null);
    setLocationState(newLoc);
    try {
      const wData = await weatherService.getWeather(newLoc);
      const fData = await weatherService.getForecast(newLoc);
      setWeather(wData);
      setForecast(fData);
    } catch {
      // Fallback
    } finally {
      setIsWeatherLoading(false);
    }
  };

  const fetchUserLocation = async () => {
    setIsWeatherLoading(true);
    setLocationNotice(null);
    const locResult = await locationService.getCurrentLocation();
    if (locResult.error) {
      setLocationNotice(locResult.error);
    }
    await changeLocation(locResult.locationName);
  };

  const analyzeCrop = async (image: string | null, crop: CropType, symptoms?: string) => {
    setIsAnalyzing(true);
    try {
      setSelectedCrop(crop);
      const result = await aiService.analyzeCropImage(image, crop, symptoms);
      setDiseaseResult(result);
    } catch {
      // Fallback error handling
    } finally {
      setIsAnalyzing(false);
    }
  };

  const submitExpertQuery = (data: Omit<ExpertQuery, 'id' | 'status' | 'date'>) => {
    const newQuery: ExpertQuery = {
      ...data,
      id: `exp-${Date.now()}`,
      status: 'Pending',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    setExpertQueries((prev) => [newQuery, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        currentPage,
        setCurrentPage,
        selectedCrop,
        setSelectedCrop,
        location,
        setLocation: changeLocation,
        locationNotice,
        setLocationNotice,
        weather,
        forecast,
        diseaseResult,
        pestRisk,
        advisory,
        alerts,
        expertQueries,
        isAnalyzing,
        isWeatherLoading,
        t,
        analyzeCrop,
        submitExpertQuery,
        changeLocation,
        fetchUserLocation,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
