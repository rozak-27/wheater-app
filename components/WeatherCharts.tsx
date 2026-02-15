// components/WeatherCharts.tsx

'use client';

import { TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { BMKGResponse } from '@/types/weather.types';
import { formatChartTime } from '@/utils/weatherUtils';

interface WeatherChartsProps {
  weather: BMKGResponse;
}

export default function WeatherCharts({ weather }: WeatherChartsProps) {
  const temperatureData = weather.data[0].cuaca.flat().slice(0, 24).map((item) => ({
    waktu: formatChartTime(item.local_datetime),
    suhu: item.t,
  }));

  const humidityData = weather.data[0].cuaca.flat().slice(0, 24).map((item) => ({
    waktu: formatChartTime(item.local_datetime),
    kelembaban: item.hu,
  }));

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-6 h-6 text-white" />
        <h3 className="text-2xl font-bold text-white">
          Weather Chart
        </h3>
      </div>

      {/* Temperature Chart */}
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-white mb-4">Suhu (°C)</h4>
        <div className="bg-white/5 rounded-2xl p-4">
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart
              data={temperatureData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="waktu" 
                stroke="#fff" 
                style={{ fontSize: '12px' }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                stroke="#fff" 
                style={{ fontSize: '12px' }}
                domain={['dataMin - 2', 'dataMax + 2']}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(0,0,0,0.8)', 
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff'
                }}
                labelStyle={{ color: '#93c5fd' }}
              />
              <Area 
                type="monotone" 
                dataKey="suhu" 
                stroke="#f59e0b" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorTemp)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Humidity Chart */}
      <div>
        <h4 className="text-lg font-semibold text-white mb-4">Humidity (%)</h4>
        <div className="bg-white/5 rounded-2xl p-4">
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart
              data={humidityData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorHumidity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="waktu" 
                stroke="#fff" 
                style={{ fontSize: '12px' }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                stroke="#fff" 
                style={{ fontSize: '12px' }}
                domain={[0, 100]}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(0,0,0,0.8)', 
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff'
                }}
                labelStyle={{ color: '#93c5fd' }}
              />
              <Area 
                type="monotone" 
                dataKey="kelembaban" 
                stroke="#3b82f6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorHumidity)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}