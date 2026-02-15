// components/WeatherForecast.tsx

'use client';

import { BMKGResponse } from '@/types/weather.types';
import { formatDate } from '@/utils/weatherUtils';

interface WeatherForecastProps {
  weather: BMKGResponse;
}

export default function WeatherForecast({ weather }: WeatherForecastProps) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
      <h3 className="text-2xl font-bold text-white mb-6">
        3-day Forecast
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {weather.data[0].cuaca.slice(0, 3).map((day, idx) => {
          const firstCuaca = day[0];
          return (
            <div key={idx} className="bg-white/10 rounded-2xl p-6">
              <p className="text-blue-100 text-sm mb-2">
                {formatDate(firstCuaca.local_datetime)}
              </p>
              {firstCuaca.image && (
                <img 
                  src={firstCuaca.image} 
                  alt={firstCuaca.weather_desc}
                  className="w-16 h-16 mx-auto mb-3"
                />
              )}
              <p className="text-white font-bold text-2xl text-center mb-1">
                {firstCuaca.t}°C
              </p>
              <p className="text-blue-100 text-sm text-center capitalize">
                {firstCuaca.weather_desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}