'use client';

import { useRef, useEffect } from 'react';
export default function VideoBackground() {
  return (
    <div className="fixed inset-0 w-full h-full -z-10">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source src="/videos/cloud.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay untuk readability */}
      <div/>
    </div>
  );
}