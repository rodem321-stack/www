export interface LocationInfo {
  name: string;
  region: string;
  lat: number;
  lng: number;
  nx: number;
  ny: number;
  timeStr?: string;
  isSaved?: boolean;
}

export interface HourlyForecastItem {
  time: string; // "14:00" or "02-28 14:00"
  date: string; // "YYYYMMDD" or "2026-07-28"
  hour: string; // "HHMM"
  temp: number; // 기온 (°C)
  sky: string; // 하늘상태 ("맑음", "구름많음", "흐림")
  skyCode: number; // 1: 맑음, 3: 구름많음, 4: 흐림
  pty: string; // 강수형태 ("없음", "비", "비/눈", "눈", "소나기")
  ptyCode: number; // 0: 없음, 1: 비, 2: 비/눈, 3: 눈, 4: 소나기
  pop: number; // 강수확률 (%)
  reh: number; // 습도 (%)
  wsd: number; // 풍속 (m/s)
  vec: number; // 풍향 (deg)
}

export interface CurrentWeather {
  temp: number;
  feelsLike: number;
  minTemp: number;
  maxTemp: number;
  sky: string;
  skyCode: number;
  pty: string;
  ptyCode: number;
  pop: number;
  reh: number;
  wsd: number;
  updatedAt: string;
  // Environmental Indicators
  aqi: number; // Air Quality Index (e.g. 35)
  aqiLabel: string; // "좋음" | "보통" | "나쁨"
  uvIndex: number; // e.g. 8.2
  uvLabel: string; // "낮음" | "보통" | "높음" | "매우 높음"
  pollenLevel: string; // "약함" | "보통" | "강함"
  pressure: number; // hPa e.g. 1013
  dewPoint: number; // Dew point °C
}

export interface DailyForecastItem {
  date: string; // "2026-05-22"
  dayLabel: string; // "오늘", "내일", "수요일", "목요일"
  dateFormatted: string; // "5월 22일"
  minTemp: number;
  maxTemp: number;
  sky: string;
  pty: string;
  pop: number;
}

export interface WeekendPlannerItem {
  title: string; // "공원 자전거 라이딩"
  timeLabel: string; // "토요일 10:00"
  imageUrl: string;
  tag?: string;
}

export interface RecommendedActivity {
  id: string;
  title: string;
  timeSlot: string;
  description: string;
  statusTag: '적합' | '주의' | '추천';
  iconType: 'jogging' | 'tea' | 'drive' | 'walking' | 'cycling';
}

export interface AICasterAnalysis {
  wittySummary: string; // 재치 있는 한 줄 요약
  clothingAdvice: string; // 오늘 날씨에 딱 맞는 옷차림 추천
  outingTips: string; // 외출 시 주의사항 (우산 필요 여부 등)
  weatherMood: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'windy' | 'hot' | 'cold';
  comfortIndex: number; // 0 ~ 100 쾌적도 점수
  keyKeywords: string[]; // ['일교차', '우산필수', '가벼운겉옷']
  // Extended AI Features
  aiWeeklyBriefing: string; // AI 주간 날씨 브리핑 ("이번 주는 대체로 맑고 포근한 날씨가...")
  aiPredictionCareTitle: string; // "오늘은 자외선이 강해요"
  aiPredictionCareBody: string; // "오후 2시경 자외선 지수가 '매우 높음' 단계까지..."
  aiPredictionCareChips: string[]; // ["자외선 차단제 필수", "수분 섭취 권장"]
  recommendedActivities: RecommendedActivity[];
  weekendPlanner: WeekendPlannerItem[];
}

export interface WeatherDataResponse {
  location: LocationInfo;
  current: CurrentWeather;
  hourly: HourlyForecastItem[];
  daily: DailyForecastItem[];
  aiCaster: AICasterAnalysis;
  isKmaData: boolean;
  rawBaseTime?: string;
}

export type ActiveTab = 'home' | 'forecast' | 'locations' | 'ai-insights';

