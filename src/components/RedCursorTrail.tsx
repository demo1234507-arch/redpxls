"use client";

import React, { useEffect, useRef } from 'react';

interface PixelParticle {
  x: number;
  y: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  vx: number;
  vy: number;
}

export const RedCursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: PixelParticle[] = [];
    const maxParticles = 60;

    let lastMousePos = { x: -100, y: -100 };
    let currentMousePos = { x: -100, y: -100 };

    const redPixelPalette = [
      '#ef4444', // Bright Red
      '#dc2626', // Crimson Red
      '#f87171', // Soft Light Red
      '#b91c1c', // Dark Red
      '#f43f5e', // Rose
      '#ffffff', // Retro White Pixel Highlight
    ];

    const pixelSizes = [4, 6, 8, 10];

    const addPixelParticles = (x: number, y: number, count = 2) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= maxParticles) {
          particles.shift();
        }
        
        // Pixel-snapped velocity for retro box movement
        const vx = (Math.random() - 0.5) * 1.8;
        const vy = (Math.random() - 0.5) * 1.8 - 0.2;
        const color = redPixelPalette[Math.floor(Math.random() * redPixelPalette.length)];
        const size = pixelSizes[Math.floor(Math.random() * pixelSizes.length)];

        particles.push({
          x,
          y,
          size,
          color,
          alpha: 1,
          decay: Math.random() * 0.03 + 0.025,
          vx,
          vy,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      currentMousePos = { x: e.clientX, y: e.clientY };

      const dx = currentMousePos.x - lastMousePos.x;
      const dy = currentMousePos.y - lastMousePos.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 4) {
        const steps = Math.min(Math.floor(dist / 5), 8);
        for (let i = 0; i <= steps; i++) {
          const interpX = lastMousePos.x + (dx * i) / steps;
          const interpY = lastMousePos.y + (dy * i) / steps;
          addPixelParticles(interpX, interpY, 1);
        }
      } else {
        addPixelParticles(e.clientX, e.clientY, 1);
      }

      lastMousePos = currentMousePos;
    };

    const handleClick = (e: MouseEvent) => {
      // Pixel explosion grid burst on click
      addPixelParticles(e.clientX, e.clientY, 16);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.imageSmoothingEnabled = false; // Keep sharp pixel edges

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);

        // Snap coordinates to integer pixels for authentic pixelated box look
        const pixelX = Math.floor(p.x - p.size / 2);
        const pixelY = Math.floor(p.y - p.size / 2);

        // Subtle sharp pixel glow
        ctx.shadowBlur = 3;
        ctx.shadowColor = p.color;

        // Draw main pixel square
        ctx.fillStyle = p.color;
        ctx.fillRect(pixelX, pixelY, p.size, p.size);

        // Dark contrast 1px pixel outline for defined retro block effect
        if (p.size >= 6) {
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
          ctx.lineWidth = 1;
          ctx.strokeRect(pixelX, pixelY, p.size, p.size);
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ touchAction: 'none' }}
    />
  );
};

