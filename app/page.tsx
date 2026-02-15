'use client';

import { useWeather } from '../hooks/useWeather';
import VideoBackground from '../components/VideoBackground';  // Import component
import WeatherHeader from '../components/WeatherHeader';
import WeatherSearch from '../components/WeatherSearch';
import CurrentWeather from '../components/CurrentWeather';
import WeatherForecast from '../components/WeatherForecast';
import WeatherCharts from '../components/WeatherCharts';
import EmptyState from '../components/EmptyState';


export default function WeatherApp() {
  const { weather, loading, error, fetchWeather } = useWeather();
  const cuacaSekarang = weather?.data[0]?.cuaca[0]?.[0];

  return (
    <div className="min-h-screen relative">
      {/* Video Background */}
      <VideoBackground />

      <div className="max-w-4xl mx-auto pt-12 pb-20 px-4 relative z-10">
        <WeatherHeader cuacaSekarang={cuacaSekarang} />
        <WeatherSearch onSearch={fetchWeather} loading={loading} error={error} />

        {weather && cuacaSekarang && (
          <div className="space-y-6">
            <CurrentWeather weather={weather} cuacaSekarang={cuacaSekarang} />
            <WeatherForecast weather={weather} />
            <WeatherCharts weather={weather} />
            
            <div className="text-center">
              <p className="text-white/70 text-sm">
                Data from <span className="font-semibold">BMKG</span>
              </p>
            </div>
          </div>
        )}

        {!weather && !error && <EmptyState />}
      </div>
    </div>
  );
}