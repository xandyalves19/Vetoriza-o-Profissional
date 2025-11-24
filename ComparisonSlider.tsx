import React, { useState, useRef, useEffect } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface ComparisonSliderProps {
  before: React.ReactNode;
  after: React.ReactNode;
  labelBefore?: string;
  labelAfter?: string;
}

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({ 
  before, 
  after, 
  labelBefore = "Original (Bitmap)", 
  labelAfter = "Vetor (VetorPro)" 
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;

    const { left, width } = containerRef.current.getBoundingClientRect();
    let clientX;

    if ('touches' in event) {
      clientX = event.touches[0].clientX;
    } else {
      clientX = (event as React.MouseEvent).clientX;
    }

    const position = ((clientX - left) / width) * 100;
    setSliderPosition(Math.min(100, Math.max(0, position)));
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  // Allow clicking anywhere on the slider to jump to that position
  const handleClick = (e: React.MouseEvent) => {
    handleMove(e);
  };

  // Global mouse up to stop dragging even if mouse leaves component
  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('touchend', handleGlobalMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('touchend', handleGlobalMouseUp);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-64 md:h-80 bg-slate-100 rounded-xl overflow-hidden cursor-col-resize select-none border border-slate-200 shadow-inner group"
      onMouseMove={(e) => isDragging && handleMove(e)}
      onTouchMove={(e) => handleMove(e)}
      onClick={handleClick}
    >
      {/* Background Layer (Before - The Bad Quality Image) */}
      <div className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden bg-white">
        <div className="relative w-full h-full flex items-center justify-center opacity-70 filter blur-[2px] contrast-150 grayscale-[50%] scale-95 transition-transform duration-500">
           {/* Simulate pixelation artifacts via CSS */}
           <div className="absolute inset-0 bg-white/20 z-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.2\'/%3E%3C/svg%3E")' }}></div>
           {before}
        </div>
        <span className="absolute bottom-4 left-4 bg-black/50 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm z-20">
          {labelBefore}
        </span>
      </div>

      {/* Foreground Layer (After - The Clean Vector) */}
      <div 
        className="absolute inset-0 h-full overflow-hidden bg-white"
        style={{ width: `${sliderPosition}%` }}
      >
        <div className="absolute inset-0 w-full h-full flex items-center justify-center border-r-2 border-brand-primary/50">
           {/* We need to counter-scale or position absolute to match the background exactly visually if they were images, 
               but since we center flex content, we just need the same content width */}
           <div className="w-full h-full flex items-center justify-center container-width-fix relative">
              {after}
           </div>
        </div>
        <span className="absolute bottom-4 right-4 bg-brand-primary text-white text-xs font-bold px-2 py-1 rounded shadow-lg z-20">
          {labelAfter}
        </span>
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize z-30 shadow-[0_0_10px_rgba(0,0,0,0.3)] flex items-center justify-center hover:bg-brand-accent transition-colors"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        <div className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-brand-primary -ml-[2px]">
          <MoveHorizontal className="w-4 h-4 text-brand-primary" />
        </div>
      </div>
    </div>
  );
};

export default ComparisonSlider;
