
import React from 'react';
import { Diamond } from 'lucide-react';

const SectionDivider: React.FC = () => {
  return (
    <div className="relative w-full flex items-center justify-center py-10 bg-obsidian overflow-hidden">
      {/* Left Gradient Line */}
      <div className="flex-1 h-[1.5px] bg-gradient-to-r from-transparent via-gold-600/40 to-gold-400"></div>
      
      {/* Center Ornament */}
      <div className="relative mx-12 group">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gold-400 blur-xl opacity-30 group-hover:opacity-60 transition-opacity"></div>
        <div className="relative z-10 p-3 bg-obsidian border border-gold-500/40 rounded-xl transform rotate-45 group-hover:rotate-[225deg] transition-transform duration-1000">
          <Diamond className="h-5 w-5 text-gold-500 -rotate-45" strokeWidth={1.5} />
        </div>
      </div>
      
      {/* Right Gradient Line */}
      <div className="flex-1 h-[1.5px] bg-gradient-to-l from-transparent via-gold-600/40 to-gold-400"></div>
    </div>
  );
};

export default SectionDivider;
