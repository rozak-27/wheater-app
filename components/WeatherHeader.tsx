// components/WeatherHeader.tsx

'use client';

import { Sun, Cloud } from 'lucide-react';
import { BMKGCuaca } from '@/types/weather.types';
import { getWeatherIconType } from '@/utils/weatherUtils';

interface WeatherHeaderProps {
  cuacaSekarang?: BMKGCuaca;
}

export default function WeatherHeader({ cuacaSekarang }: WeatherHeaderProps) {
  const iconType = getWeatherIconType(cuacaSekarang);

  const getWeatherIcon = () => {
    switch (iconType) {
      case 'rain':
        return <Cloud className="w-16 h-16 text-blue-200 animate-bounce" />;
      case 'cloud':
        return <Cloud className="w-16 h-16 text-gray-200" />;
      case 'sun':
      default:
        return <Sun className="w-16 h-16 text-yellow-300 animate-pulse" />;
    }
  };

  return (
    <div className="text-center mb-12">
      <div className="flex items-center justify-center mb-4">
        {getWeatherIcon()}
      </div>
      <h1 className="text-5xl font-bold text-white mb-4">
        Weather Forecast
      </h1>
      <p className="text-xl text-blue-100">
        Official weather data from the Indonesian Meteorological Agency
      </p>
    </div>
  );
}