// components/EmptyState.tsx

'use client';

import { Cloud } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="text-center py-12">
      <Cloud className="w-24 h-24 text-white/50 mx-auto mb-4" />
      <p className="text-white/70 text-lg mb-2">
       Type in a city to check the weather
      </p>
      <p className="text-white/50 text-sm">
        Example: Jakarta, Bandung, Surabaya, Medan, Denpasar
      </p>
    </div>
  );
}