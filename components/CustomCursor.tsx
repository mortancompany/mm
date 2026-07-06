
import React, { useEffect, useState, useRef } from 'react';
import { Diamond, Sparkles } from 'lucide-react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      
      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('button') !== null ||
        target.closest('article') !== null
      );
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ overflow: 'hidden' }}
    >
      {/* Outer Glow / Aura */}
      <div 
        className={`fixed top-0 left-0 w-12 h-12 rounded-full border border-gold-500/30 transition-all duration-300 ease-out flex items-center justify-center
          ${isPointer ? 'scale-150 bg-gold-500/10 border-gold-400' : 'scale-100 bg-transparent'}
          ${isClicking ? 'scale-90' : ''}
        `}
        style={{ 
          transform: `translate(${position.x - 24}px, ${position.y - 24}px)`,
        }}
      >
        {/* Trailing Particles Placeholder - CSS Animation handles the dust effect */}
        <div className="absolute inset-0 animate-spin-slow">
           <Sparkles className={`h-3 w-3 text-gold-400 absolute -top-1 -left-1 opacity-50 ${isPointer ? 'animate-ping' : ''}`} />
        </div>
      </div>

      {/* Main Diamond Cursor */}
      <div 
        className={`fixed top-0 left-0 transition-transform duration-75 ease-out
          ${isClicking ? 'scale-75' : 'scale-100'}
        `}
        style={{ 
          transform: `translate(${position.x - 8}px, ${position.y - 8}px)`,
        }}
      >
        <div className="relative">
          <Diamond 
            className={`h-4 w-4 drop-shadow-[0_0_8px_rgba(212,141,30,0.8)] fill-white text-white
              ${isPointer ? 'text-gold-400 fill-gold-500' : 'text-white'}
            `}
          />
          {/* Prism Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-400/20 via-white/40 to-pink-400/20 blur-[2px] animate-pulse"></div>
        </div>
      </div>

      <style>{`
        body, a, button, input, select, textarea {
          cursor: none !important;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default CustomCursor;
