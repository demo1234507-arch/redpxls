"use client";

import React, { useMemo, useState, useEffect, useRef } from 'react';

export const PixelTilesBackground: React.FC = () => {
  // 12 columns x 8 rows for full edge-to-edge pixel tile coverage
  const cols = 12;
  const rows = 8;

  // Normalized mouse position for smooth parallax tracking
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, rawX: 50, rawY: 50 });
  const targetPos = useRef({ x: 0, y: 0, rawX: 50, rawY: 50 });
  const animFrame = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) - 0.5; // -0.5 to 0.5
      const y = (e.clientY / innerHeight) - 0.5; // -0.5 to 0.5
      const rawX = (e.clientX / innerWidth) * 100; // 0% to 100%
      const rawY = (e.clientY / innerHeight) * 100; // 0% to 100%

      targetPos.current = { x, y, rawX, rawY };
    };

    const updateLoop = () => {
      setMousePos((prev) => {
        const dx = targetPos.current.x - prev.x;
        const dy = targetPos.current.y - prev.y;
        const dRawX = targetPos.current.rawX - prev.rawX;
        const dRawY = targetPos.current.rawY - prev.rawY;

        // Smooth spring interpolation (lerp)
        if (Math.abs(dx) < 0.0001 && Math.abs(dy) < 0.0001 && Math.abs(dRawX) < 0.01) {
          return prev;
        }

        // Snappy, highly responsive spring interpolation (lerp speed 0.22)
        return {
          x: prev.x + dx * 0.22,
          y: prev.y + dy * 0.22,
          rawX: prev.rawX + dRawX * 0.22,
          rawY: prev.rawY + dRawY * 0.22,
        };
      });

      animFrame.current = requestAnimationFrame(updateLoop);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animFrame.current = requestAnimationFrame(updateLoop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animFrame.current) cancelAnimationFrame(animFrame.current);
    };
  }, []);

  // Wave profile defining where the red gradient refraction starts for each column (0 to 11)
  const getWaveStartRow = (col: number) => {
    const profile = [1, 1, 1, 2, 3, 5, 5, 4, 3, 2, 2, 3];
    return profile[Math.min(col, profile.length - 1)];
  };

  const tiles = useMemo(() => {
    const tileList: {
      id: string;
      row: number;
      col: number;
      isRedArea: boolean;
      isWaveEdge: boolean;
    }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const waveRow = getWaveStartRow(c);
        const isRedArea = r >= waveRow;
        const isWaveEdge = r === waveRow;

        tileList.push({
          id: `tile-${r}-${c}`,
          row: r,
          col: c,
          isRedArea,
          isWaveEdge,
        });
      }
    }
    return tileList;
  }, [cols, rows]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0 select-none bg-[#fbf8f8]">
      
      {/* LAYER 1: CURSOR-TRACKING INTERACTIVE FLUID RED GRADIENT ENGINE */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 opacity-75 transition-opacity duration-500">
        
        {/* Dynamic Cursor Spotlight Orb */}
        <div 
          className="absolute w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-red-600 via-rose-500 to-red-400 rounded-full blur-[90px] opacity-85 pointer-events-none transition-transform duration-100 ease-out"
          style={{
            left: `${mousePos.rawX}%`,
            top: `${mousePos.rawY}%`,
            transform: `translate3d(-50%, -50%, 0) scale(${1 + (Math.abs(mousePos.x) + Math.abs(mousePos.y)) * 0.25})`,
          }}
        />

        {/* Blob 1: Parallax Top-Left Crimson Flow - Rotates & shifts diagonally */}
        <div 
          className="absolute -top-[12%] -left-[8%] w-[70vw] min-w-[550px] h-[680px] bg-gradient-to-tr from-red-600 via-rose-500 to-red-400 rounded-[45%] blur-[80px] opacity-80 transition-transform duration-150 ease-out"
          style={{
            transform: `translate3d(${mousePos.x * 220}px, ${mousePos.y * 160}px, 0) rotate(${mousePos.x * 35 - 12}deg) scale(${1 + mousePos.y * 0.1})`,
          }}
        />

        {/* Blob 2: Parallax Center Ruby Red - Counter-rotates & shifts opposite */}
        <div 
          className="absolute top-[8%] left-[12%] w-[65vw] min-w-[500px] h-[620px] bg-gradient-to-br from-red-600 via-rose-600 to-pink-500 rounded-[50%] blur-[85px] opacity-75 transition-transform duration-150 ease-out"
          style={{
            transform: `translate3d(${mousePos.x * -260}px, ${mousePos.y * -200}px, 0) rotate(${mousePos.y * -45 + 18}deg) scale(${1 - mousePos.x * 0.08})`,
          }}
        />

        {/* Blob 3: Parallax Right Rose Glow - Rotates horizontally & expands */}
        <div 
          className="absolute top-[10%] right-[-8%] w-[60vw] min-w-[450px] h-[580px] bg-gradient-to-l from-red-700 via-rose-500 to-red-400 rounded-[40%] blur-[75px] opacity-75 transition-transform duration-150 ease-out"
          style={{
            transform: `translate3d(${mousePos.x * 280}px, ${mousePos.y * -180}px, 0) rotate(${mousePos.x * -30 + 25}deg) scale(${1 + mousePos.x * 0.12})`,
          }}
        />

        {/* Blob 4: Parallax Bottom Crimson Base - Smooth horizontal sway */}
        <div 
          className="absolute top-[25%] left-[-5%] w-[95vw] min-w-[750px] h-[580px] bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 rounded-[45%] blur-[90px] opacity-70 transition-transform duration-150 ease-out"
          style={{
            transform: `translate3d(${mousePos.x * -180}px, ${mousePos.y * 140}px, 0) rotate(${mousePos.y * 25 - 8}deg)`,
          }}
        />
      </div>

      {/* LAYER 2: SEAMLESS OVERLAPPING 3D PIXEL TILE MATRIX */}
      <div className="absolute inset-0 w-full h-full p-0 z-10 opacity-20">
        <div className="w-full h-full grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-0 auto-rows-fr">
          {tiles.map((tile) => {
            if (!tile.isRedArea) {
              return (
                <div
                  key={tile.id}
                  className="
                    relative w-full h-full -ml-px -mt-px
                    bg-white/80 border border-white/90 rounded-sm sm:rounded-md
                    shadow-[inset_1px_1px_2px_rgba(255,255,255,1),inset_-1px_-1px_2px_rgba(0,0,0,0.02)]
                  "
                >
                  <div className="absolute inset-x-1 top-0.5 h-1/3 bg-gradient-to-b from-white/90 to-transparent rounded-t-sm pointer-events-none"></div>
                </div>
              );
            }

            return (
              <div
                key={tile.id}
                className={`
                  relative w-full h-full -ml-px -mt-px rounded-sm sm:rounded-md transition-all duration-300 ease-out
                  backdrop-blur-[8px] sm:backdrop-blur-[12px]
                  ${tile.isWaveEdge ? 'bg-white/50 border-white' : 'bg-white/30 sm:bg-white/35 border-white/70'}
                  border
                  shadow-[inset_1.5px_1.5px_3px_rgba(255,255,255,0.95),inset_-1.5px_-1.5px_3px_rgba(150,0,0,0.15),0_2px_6px_rgba(220,38,38,0.1)]
                  hover:bg-white/60 hover:border-white hover:z-20 hover:scale-[1.02]
                `}
              >
                <div className="absolute inset-x-1 top-0.5 h-1/3 bg-gradient-to-b from-white/80 via-white/20 to-transparent rounded-t-sm pointer-events-none"></div>
                <div className="absolute inset-x-1 bottom-0.5 h-1/3 bg-gradient-to-t from-red-900/15 to-transparent rounded-b-sm pointer-events-none"></div>
              </div>
            );
          })}
        </div>
      </div>

      {/* LAYER 3: SOFT BOTTOM FADE INTO PAGE BACKGROUND */}
      <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-b from-transparent via-[#fef8f8]/60 to-[#fef8f8] z-20 pointer-events-none"></div>

    </div>
  );
};
