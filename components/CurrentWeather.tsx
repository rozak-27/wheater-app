// components/CurrentWeather.tsx

'use client';

import { MapPin, Wind, Droplets, Eye, Calendar } from 'lucide-react';
import { BMKGResponse, BMKGCuaca } from '@/types/weather.types';
import { formatDateTime } from '@/utils/weatherUtils';

interface CurrentWeatherProps {
  weather: BMKGResponse;
  cuacaSekarang: BMKGCuaca;
}

export default function CurrentWeather({ weather, cuacaSekarang }: CurrentWeatherProps) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 animate-fade-in">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-5 h-5 text-blue-200" />
            <h2 className="text-2xl font-bold text-white">
              {weather.lokasi.desa}, {weather.lokasi.kecamatan}
            </h2>
          </div>
          <p className="text-blue-100">
            {weather.lokasi.kotkab}, {weather.lokasi.provinsi}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="text-6xl font-bold text-white mb-2">
            {cuacaSekarang.t}°C
          </div>
          <p className="text-xl text-blue-100 capitalize">
            {cuacaSekarang.weather_desc}
          </p>
        </div>
        {cuacaSekarang.image && (
          <img 
            src={cuacaSekarang.image} 
            alt={cuacaSekarang.weather_desc}
            className="w-24 h-24"
          />
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/10 rounded-2xl p-4 text-center">
          <Wind className="w-8 h-8 text-white mx-auto mb-2" />
          <p className="text-blue-100 text-sm mb-1">wind</p>
          <p className="text-white font-semibold text-lg">
            {cuacaSekarang.ws} m/s
          </p>
          <p className="text-blue-200 text-xs">{cuacaSekarang.wd}</p>
        </div>

        <div className="bg-white/10 rounded-2xl p-4 text-center">
          <Droplets className="w-8 h-8 text-white mx-auto mb-2" />
          <p className="text-blue-100 text-sm mb-1">Humidity</p>
          <p className="text-white font-semibold text-lg">
            {cuacaSekarang.hu}%
          </p>
        </div>

        <div className="bg-white/10 rounded-2xl p-4 text-center">
          <Eye className="w-8 h-8 text-white mx-auto mb-2" />
          <p className="text-blue-100 text-sm mb-1">Visibility</p>
          <p className="text-white font-semibold text-lg">
            {(cuacaSekarang.vs / 1000).toFixed(1)} km
          </p>
        </div>

        <div className="bg-white/10 rounded-2xl p-4 text-center">
          <Calendar className="w-8 h-8 text-white mx-auto mb-2" />
          <p className="text-blue-100 text-sm mb-1">Time</p>
          <p className="text-white font-semibold text-sm">
            {formatDateTime(cuacaSekarang.local_datetime)}
          </p>
        </div>
      </div>
    </div>
  );
}