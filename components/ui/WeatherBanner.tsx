'use client';

import { useEffect, useState } from 'react';
import { Sun, CloudRain, Cloud, CloudLightning, RefreshCw } from 'lucide-react';

interface WeatherData {
  temp: number;
  condition: string;
  recommendation: string;
  icon: React.ReactNode;
}

export default function WeatherBanner() {
  const [weather, setWeather] = useState<WeatherData>({
    temp: 29,
    condition: 'Sunny',
    recommendation: 'Perfect weather to explore Southern beaches or Ella hills!',
    icon: <Sun className="w-4 h-4 text-amber-500 animate-spin-slow" />,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=6.9271&longitude=79.8612&current=temperature_2m,weather_code'
        );
        const data = await res.json();
        
        if (data && data.current) {
          const temp = Math.round(data.current.temperature_2m);
          const code = data.current.weather_code;
          
          let condition = 'Clear Skies';
          let recommendation = 'Perfect weather to explore Southern beaches or Ella hills!';
          let icon = <Sun className="w-4 h-4 text-amber-500" />;

          if (code === 0) {
            condition = 'Sunny & Clear';
            recommendation = 'Perfect beach weather in Mirissa & Galle! Grab your sunscreen.';
            icon = <Sun className="w-4 h-4 text-amber-500 animate-pulse" />;
          } else if (code >= 1 && code <= 3) {
            condition = 'Partly Cloudy';
            recommendation = 'Comfortable breeze. Ideal time to climb Sigiriya Rock!';
            icon = <Cloud className="w-4 h-4 text-sky-400" />;
          } else if (code >= 51 && code <= 67) {
            condition = 'Light Showers';
            recommendation = 'Misty vibes in Nuwara Eliya. Perfect for a warm cup of Ceylon tea.';
            icon = <CloudRain className="w-4 h-4 text-blue-400" />;
          } else if (code >= 80 && code <= 99) {
            condition = 'Thunderstorms';
            recommendation = 'Heavy tropical rain. Cozy up in a luxury resort or museum tour.';
            icon = <CloudLightning className="w-4 h-4 text-violet-500" />;
          }

          setWeather({ temp, condition, recommendation, icon });
        }
      } catch (err) {
        console.error('Weather fetch error:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, []);

  return (
    <div className="w-full bg-linear-to-r from-sky-50 via-blue-50 to-indigo-50 border-b border-sky-100/60 py-2 px-4 text-xs font-medium text-navy-text">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 bg-white/80 px-2.5 py-1 rounded-full shadow-xs border border-sky-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] uppercase tracking-wider text-slate-500">Live Colombo Weather</span>
          </span>
          <div className="flex items-center gap-1.5 text-slate-700">
            {weather.icon}
            <span className="font-bold text-slate-900">{weather.temp}°C</span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-600">{weather.condition}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-slate-600 text-center sm:text-right">
          <span className="hidden md:inline font-normal">📢 Travel Suggestion:</span>
          <span className="font-semibold text-slate-800">{weather.recommendation}</span>
        </div>
      </div>
    </div>
  );
}
