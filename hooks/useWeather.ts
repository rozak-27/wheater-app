// hooks/useWeather.ts

import { useState } from 'react';
import { BMKGResponse } from '@/types/weather.types';

export function useWeather() {
  const [weather, setWeather] = useState<BMKGResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const fetchWeather = async (adm4: string) => {
    if (!adm4) {
      setError('Please Select Location');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(
        `https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=${adm4}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch weather data.');
      }
      
      const data: BMKGResponse = await response.json();
      setWeather(data);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return {
    weather,
    loading,
    error,
    fetchWeather,
  };
}