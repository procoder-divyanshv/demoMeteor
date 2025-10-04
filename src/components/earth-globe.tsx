'use client';

import { useEffect, useRef, useState } from 'react';
import { fetchFireballHazards, fetchNeoHazards } from '@/services/nasa';
import type { HazardZone } from '@/domain/globeEnhancements';

export function EarthGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hazards, setHazards] = useState<HazardZone[]>([]);

  useEffect(() => {
    let isMounted = true;

    const loadHazards = async () => {
      const [neo, fire] = await Promise.all([fetchNeoHazards(), fetchFireballHazards()]);
      if (!isMounted) return;
      setHazards([...(neo.zones || []), ...(fire.zones || [])]);
    };

    loadHazards();
    const interval = setInterval(loadHazards, 60_000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Minimal placeholder rendering; you can replace with three.js globe or Mapbox
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      canvas.width = clientWidth * dpr;
      canvas.height = clientHeight * dpr;
      ctx.scale(dpr, dpr);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      // Draw simple globe circle
      const radius = Math.min(canvas.clientWidth, canvas.clientHeight) / 2 - 10;
      const cx = canvas.clientWidth / 2;
      const cy = canvas.clientHeight / 2;
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Plot hazards roughly using equirectangular projection into circle
      hazards.forEach((hz) => {
        const x = cx + (hz.coordinates.lng / 180) * radius;
        const y = cy - (hz.coordinates.lat / 90) * (radius * 0.5);
        if ((x - cx) ** 2 + (y - cy) ** 2 > radius ** 2) return; // outside globe circle
        const color = hz.riskLevel === 'high' ? '#f87171' : hz.riskLevel === 'medium' ? '#fbbf24' : '#34d399';
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 4 + (hz.severityScore || 0) * 4, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    draw();

    return () => {
      ro.disconnect();
    };
  }, [hazards]);

  return (
    <div className="w-full h-72 md:h-96 lg:h-[28rem] rounded-lg bg-black/30 border border-white/10 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
