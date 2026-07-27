import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './views/HomeView';
import { ForecastView } from './views/ForecastView';
import { LocationsView } from './views/LocationsView';
import { AiInsightsView } from './views/AiInsightsView';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { ErrorMessage } from './components/ErrorMessage';
import { WeatherDataResponse, ActiveTab } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [currentQuery, setCurrentQuery] = useState<string>('서울시 강남구');
  const [weatherData, setWeatherData] = useState<WeatherDataResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeatherData = useCallback(async (query: string, lat?: number, lng?: number) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, lat, lng }),
      });

      if (!res.ok) {
        throw new Error(`서버 응답 오류 (상태 코드 ${res.status})`);
      }

      const data: WeatherDataResponse = await res.json();
      setWeatherData(data);
      setCurrentQuery(data.location.region || data.location.name || query);

      localStorage.setItem('smart_weather_last_query', query);
    } catch (err: any) {
      console.error('Fetch weather error:', err);
      setError(err?.message || '날씨 데이터를 불러오는데 실패했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    const savedQuery = localStorage.getItem('smart_weather_last_query') || '서울시 강남구';
    fetchWeatherData(savedQuery);
  }, [fetchWeatherData]);

  const handleSelectCity = (query: string) => {
    fetchWeatherData(query);
    setActiveTab('home'); // Jump back to home view to view the new city weather
  };

  const handleGpsSearch = (lat: number, lng: number) => {
    fetchWeatherData('현재 위치', lat, lng);
    setActiveTab('home');
  };

  const handleRefresh = () => {
    if (weatherData?.location) {
      fetchWeatherData(weatherData.location.name, weatherData.location.lat, weatherData.location.lng);
    } else {
      fetchWeatherData(currentQuery);
    }
  };

  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'home':
        return '날씨 홈';
      case 'forecast':
        return '주간 예보';
      case 'locations':
        return '지역 관리';
      case 'ai-insights':
        return 'AI 인사이트';
      default:
        return '날씨 홈';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-indigo-50/60 to-sky-100/80 text-slate-800 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <div className="w-full max-w-md mx-auto min-h-screen relative flex flex-col justify-between shadow-2xl bg-slate-50/50">
        {/* Header */}
        <Header
          title={getHeaderTitle()}
          activeTab={activeTab}
          onOpenSearch={() => setActiveTab('locations')}
        />

        {/* Main Content Area */}
        <main className="px-5 flex-1">
          {isLoading ? (
            <div className="pt-6">
              <LoadingSkeleton />
            </div>
          ) : error ? (
            <div className="pt-6">
              <ErrorMessage message={error} onRetry={handleRefresh} />
            </div>
          ) : weatherData ? (
            <>
              {activeTab === 'home' && <HomeView data={weatherData} />}
              {activeTab === 'forecast' && <ForecastView data={weatherData} />}
              {activeTab === 'locations' && (
                <LocationsView
                  currentRegion={weatherData.location.region || currentQuery}
                  onSelectCity={handleSelectCity}
                  onGpsSearch={handleGpsSearch}
                  isLoading={isLoading}
                />
              )}
              {activeTab === 'ai-insights' && <AiInsightsView data={weatherData} />}
            </>
          ) : null}
        </main>

        {/* Bottom Floating Navigation */}
        <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />
      </div>
    </div>
  );
}
