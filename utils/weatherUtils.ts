// utils/weatherUtils.ts

import { BMKGCuaca } from '@/types/weather.types';

export function getBackgroundGradient(cuacaSekarang: BMKGCuaca | undefined): string {
  if (!cuacaSekarang) {
    return 'from-blue-400 via-blue-500 to-purple-600'; 
  }

  const temp = cuacaSekarang.t;
  const condition = cuacaSekarang.weather_desc.toLowerCase();

  // Berdasarkan kondisi cuaca
  if (condition.includes('hujan')) {
    return 'from-gray-600 via-gray-700 to-slate-800'; // Hujan - Dark gray
  }
  
  if (condition.includes('berawan')) {
    return 'from-slate-400 via-slate-500 to-gray-600'; // Berawan - Gray
  }

  // Berdasarkan suhu
  if (temp >= 35) {
    return 'from-red-500 via-orange-500 to-yellow-500'; // Sangat Panas - Red/Orange
  } else if (temp >= 30) {
    return 'from-orange-400 via-orange-500 to-red-400'; // Panas - Orange
  } else if (temp >= 25) {
    return 'from-yellow-400 via-orange-400 to-orange-500'; // Hangat - Yellow/Orange
  } else if (temp >= 20) {
    return 'from-green-400 via-teal-500 to-blue-500'; // Sejuk - Green/Teal
  } else {
    return 'from-blue-500 via-indigo-600 to-purple-700'; // Dingin - Blue/Purple
  }
}

export function getWeatherIconType(cuacaSekarang: BMKGCuaca | undefined): 'sun' | 'cloud' | 'rain' {
  if (!cuacaSekarang) {
    return 'sun';
  }

  const condition = cuacaSekarang.weather_desc.toLowerCase();

  if (condition.includes('hujan')) {
    return 'rain';
  }
  
  if (condition.includes('berawan')) {
    return 'cloud';
  }

  return 'sun';
}

export function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleTimeString('id-ID', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('id-ID', { 
    weekday: 'long',
    day: 'numeric',
    month: 'short'
  });
}

export function formatChartTime(dateString: string): string {
  return new Date(dateString).toLocaleTimeString('id-ID', { 
    hour: '2-digit', 
    minute: '2-digit',
    day: 'numeric',
    month: 'short'
  });
}