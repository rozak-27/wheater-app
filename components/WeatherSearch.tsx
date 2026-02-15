// components/WeatherSearch.tsx

'use client';

import { useState, FormEvent, ChangeEvent } from 'react';
import { Search } from 'lucide-react';
import { LocationData } from '@/types/weather.types';
import { LOCATION_DATABASE } from '../utils/constant';

interface WeatherSearchProps {
  onSearch: (adm4: string) => void;
  loading: boolean;
  error: string;
}

export default function WeatherSearch({ onSearch, loading, error }: WeatherSearchProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAdm4, setSelectedAdm4] = useState<string>('');
  const [suggestions, setSuggestions] = useState<LocationData[]>([]);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.length >= 2) {
      const filtered = LOCATION_DATABASE.filter((lokasi) =>
        lokasi.nama.toLowerCase().includes(value.toLowerCase()) ||
        lokasi.kota.toLowerCase().includes(value.toLowerCase()) ||
        lokasi.provinsi.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const selectLocation = (adm4: string, namaLengkap: string) => {
    setSelectedAdm4(adm4);
    setSearchQuery(namaLengkap);
    setSuggestions([]);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (selectedAdm4) {
      onSearch(selectedAdm4);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 mb-8 relative z-20">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <label className="block text-white text-sm font-semibold mb-2">
            Search Location
          </label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Type a City Name"
              className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-300 text-lg relative"
              autoComplete="off"
            />
          </div>

          {/* Suggestions Dropdown */}
          {suggestions.length > 0 && (
            <div className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-2xl max-h-64 overflow-y-auto">
              {suggestions.map((lokasi, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => selectLocation(lokasi.adm4, `${lokasi.nama}, ${lokasi.kota}`)}
                  className="w-full text-left px-6 py-3 hover:bg-blue-50 border-b border-gray-100 last:border-0 transition-colors"
                >
                  <div className="font-semibold text-gray-800">{lokasi.nama}</div>
                  <div className="text-sm text-gray-500">
                    {lokasi.kota}, {lokasi.provinsi}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || !selectedAdm4}
          className="w-full px-8 py-4 bg-white text-blue-400 rounded-2xl font-semibold hover:bg-blue-50 transition-all hover:scale-101 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          {loading ? 'Loading...' : 'Check Weather'}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-4 bg-red-500/20 border border-red-300 rounded-xl text-white text-center">
          {error}
        </div>
      )}
    </div>
  );
}