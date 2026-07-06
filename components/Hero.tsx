
import { Calendar, Diamond, Sparkles, ChevronRight } from 'lucide-react';
import React, { useState, useEffect } from 'react';

interface HeroProps {
  onOpenAppointment: () => void;
  onOpenGiftFinder: () => void;
}

const SLIDER_IMAGES = [
  "https://images.unsplash.com/photo-1598560912005-59a0d5c1a610?auto=format&fit=crop&q=80&w=1920",
  "https://images.unsplash.com/photo-1573408302185-9111f3c71511?auto=format&fit=crop&q=80&w=1920",
  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1920",
  "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&q=80&w=1920"
];

const Hero: React.FC<HeroProps> = ({ onOpenAppointment, onOpenGiftFinder }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDER_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative bg-[#fcfaf7] overflow-hidden h-[750px] lg:h-[900px] flex items-center">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        {SLIDER_IMAGES.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
              index === currentSlide ? 'opacity-40' : 'opacity-0'
            }`}
          >
            <img
              className={`w-full h-full object-cover transform scale-100 ${
                index === currentSlide ? 'animate-subtle-zoom' : ''
              }`}
              src={img}
              alt={`Eren Durmuş Slide ${index + 1}`}
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
        
        {/* Cinematic Overlays - Light Mode */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#fdfcfb] via-[#fdfcfb]/60 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(212,141,30,0.1)_0%,transparent_60%)]"></div>
        
        {/* Diamond Dust Overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20">
        <div className="max-w-3xl">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-white/60 backdrop-blur-3xl rounded-full border border-gold-400/20 mb-10 transition-all duration-700">
            <div className="relative">
              <div className="absolute -inset-2 bg-gold-400/20 blur-md rounded-full animate-pulse"></div>
              <Diamond className="h-5 w-5 text-gold-500 relative z-10" />
            </div>
            <span className="text-[11px] font-black text-gold-700 uppercase tracking-[0.6em]">EST. 1995 • LUXURY JOAILLERIE</span>
          </div>

          {/* Headline Section */}
          <div className="mb-10">
            <h1 className="text-[clamp(3rem,8vw,6.5rem)] font-serif font-bold tracking-tighter text-charcoal leading-[0.9]">
              Zarafetin <br/> 
              <span className="text-gold-500 italic relative animate-shimmer whitespace-nowrap">
                Altın Çağı
                <div className="absolute -bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-gold-500 via-gray-300 to-transparent opacity-20"></div>
              </span>
            </h1>
            <p className="mt-12 text-lg lg:text-xl text-gray-600 max-w-xl leading-relaxed font-light italic border-l-4 border-gold-500/40 pl-10">
              "Kuşaklar boyu sürecek bir miras, usta ellerde şekillenen eşsiz bir pırıltı. Eren Durmuş koleksiyonu ile tanışın."
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6">
            <button 
              onClick={onOpenGiftFinder}
              className="diamond-btn group relative text-white px-14 py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] flex items-center justify-center gap-4 transition-all"
            >
              <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform" />
              Koleksiyonu Keşfet
            </button>
            
            <button 
              onClick={onOpenAppointment}
              className="bg-white/40 backdrop-blur-3xl border-2 border-gold-500/20 hover:border-gold-500 hover:bg-gold-500/10 text-charcoal px-14 py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] transition-all duration-500 flex items-center justify-center gap-4"
            >
              <Calendar className="h-5 w-5 text-gold-600" />
              Özel Randevu
            </button>
          </div>

          {/* Quick Stats */}
          <div className="mt-24 flex gap-12">
             {[
               { val: "25+", label: "Yıllık Tecrübe" },
               { val: "12K+", label: "Mutlu Müşteri" },
               { val: "GIA", label: "Sertifikalı" }
             ].map((stat, i) => (
               <div key={i} className="flex flex-col group cursor-default">
                  <span className="text-3xl font-serif text-gold-600 font-bold group-hover:text-charcoal transition-colors">{stat.val}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-black tracking-[0.2em] mt-1">{stat.label}</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes subtle-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        @keyframes shimmer-text {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .animate-subtle-zoom {
          animation: subtle-zoom 12s infinite alternate ease-in-out;
        }
        .animate-shimmer {
          background: linear-gradient(90deg, #d48d1e 0%, #793f16 50%, #d48d1e 100%);
          background-size: 200% auto;
          color: #d48d1e;
          background-clip: text;
          text-fill-color: transparent;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer-text 5s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;
