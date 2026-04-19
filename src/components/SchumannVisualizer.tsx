import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface SchumannVisualizerProps {
  isActive?: boolean;
}

export const SchumannVisualizer: React.FC<SchumannVisualizerProps> = ({ isActive = true }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };

    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const schumannFreq = 7.83;
      
      // We'll draw 3 layers of waves with different properties
      const layers = [
        { amplitude: 40, transparency: 0.1, speed: 0.02, color: '#3a4a35' }, // Forest Green
        { amplitude: 25, transparency: 0.15, speed: 0.03, color: '#5a7d8c' }, // James River Blue
        { amplitude: 15, transparency: 0.2, speed: 0.05, color: '#9c5d41' }  // Virginia Clay
      ];

      layers.forEach((layer, idx) => {
        ctx.beginPath();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = layer.color + Math.floor(layer.transparency * 255).toString(16);
        
        ctx.moveTo(0, height / 2);

        for (let x = 0; x < width; x += 1) {
          // Base Schumann oscillation
          const baseSine = Math.sin(x * 0.005 + time * layer.speed * schumannFreq);
          
          // Interaction distortion
          let dist = 0;
          if (isHovered) {
            const dx = x - mousePos.x;
            const dy = (height / 2) - mousePos.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const influence = Math.exp(-distance * 0.015);
            dist = influence * Math.sin(distance * 0.05 - time * 5) * 30;
          }

          const y = height / 2 + (baseSine * layer.amplitude) + dist;
          ctx.lineTo(x, y);
        }

        ctx.stroke();
      });

      time += 1;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mousePos, isHovered]);

  return (
    <div 
      className="relative w-full h-[400px] bg-kylin-cream/30 rounded-[80px] overflow-hidden border border-kylin-stone/20 cursor-crosshair group"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <canvas 
        ref={canvasRef} 
        className="w-full h-full opacity-60 group-hover:opacity-100 transition-opacity duration-1000"
      />
      
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center space-y-4">
          <motion.div 
            animate={{ scale: isHovered ? 1.05 : 1 }}
            className="text-[10px] uppercase tracking-[0.6em] font-bold text-kylin-gold"
          >
            Resonance Monitor
          </motion.div>
          <div className="text-5xl font-serif italic text-kylin-ink/20">7.83Hz</div>
        </div>
      </div>

      <div className="absolute bottom-8 left-12 flex items-center space-x-4 opacity-40 group-hover:opacity-100 transition-opacity">
        <div className="h-1 w-1 rounded-full bg-kylin-gold animate-ping" />
        <span className="text-[8px] uppercase tracking-[0.4em] font-bold">Terrestrial Pulse Verified</span>
      </div>
    </div>
  );
};
