
import React, { useState, useEffect } from 'react';
import { ShieldCheck, Truck, Gift, Clock, ArrowRight, Diamond } from 'lucide-react';

interface FeaturesProps {
  onViewStandards?: () => void;
}

const FEATURE_IMAGES = [
  "https://images.unsplash.com/photo-1584302174850-83ef99689404?auto=format&fit=crop&q=80&w=1920", // Diamond macro
  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1920", // Jewelry design
  "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=1920", // Gold details
  "https://images.unsplash.com/photo-1573408302185-9111f3c71511?auto=format&fit=crop&q=80&w=1920"  // Master artisan
];

const Features: React.FC<FeaturesProps> = ({ onViewStandards }) => {
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % FEATURE_IMAGES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: <ShieldCheck className="h-10 w-10" />,
      title: "GIA Sertifikalı",
      description: "Dünya standartlarında, GIA & HRD onaylı her taş bir yatırım değeridir.",
      delay: "0"
    },
    {
      icon: <Truck className="h-10 w-10" />,
      title: "Zırhlı Teslimat",
      description: "Siparişleriniz tam sigortalı olarak VIP kuryelerimizle kapınıza ulaşır.",
      delay: "150"
    },
    {
      icon: <Gift className="h-10 w-10" />,
      title: "Lüks Sunum",
      description: "Eren Durmuş imzalı kadife dokulu premium paketleme deneyimi.",
      delay: "300"
    },
    {
      icon: <Clock className="h-10 w-10" />,
      title: "Sonsuz Destek",
      description: "Mücevherleriniz için ömür boyu ücretsiz bakım ve parlatma servisi.",
      delay: "450"
    }
  ];

  return (
    <section className="relative py-48 bg-[#fdfcfb] overflow-hidden">
      
      {/* Cinematic Background Slider */}
      <div className="absolute inset-0 z-0">
        {FEATURE_IMAGES.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-[3000ms] ease-in-out ${
              idx === currentImg ? 'opacity-20' : 'opacity-0'
            }`}
          >
            <img
              src={img}
              alt={`Background ${idx}`}
              className={`w-full h-full object-cover transform scale-110 ${
                idx === currentImg ? 'animate-slow-zoom' : ''
              }`}
            />
          </div>
        ))}
        
        {/* Luxury Overlays for Light Mode */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#fdfcfb] via-[#fdfcfb]/80 to-[#fdfcfb]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,141,30,0.05)_0%,transparent_70%)]"></div>
        
        {/* Diamond Dust Pattern */}
        <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Decorative Top */}
        <div className="flex flex-col items-center mb-24">
           <Diamond className="h-8 w-8 text-gold-500/40 mb-8 animate-pulse" />
           <div className="h-[1.5px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-28">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group relative bg-white backdrop-blur-2xl p-12 rounded-[3.5rem] transition-all duration-700 hover:-translate-y-6 border-2 border-gold-500/10 hover:border-gold-500 flex flex-col items-center text-center shadow-lg hover:shadow-2xl overflow-hidden"
            >
              {/* Internal Glow Effect */}
              <div className="absolute -inset-20 bg-gold-500/0 group-hover:bg-gold-500/5 rounded-full blur-3xl transition-all duration-700"></div>

              <div className="relative mb-12">
                <div className="w-24 h-24 bg-gradient-to-br from-gold-600 to-gold-400 rounded-[2.5rem] flex items-center justify-center text-white shadow-xl group-hover:scale-110 group-hover:rotate-[10deg] transition-all duration-700 border border-white/20">
                  {feature.icon}
                </div>
              </div>

              <h3 className="text-2xl font-serif font-bold text-charcoal mb-6 tracking-tight group-hover:text-gold-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-[14px] text-gray-500 leading-relaxed font-light transition-colors">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Brand Promise CTA */}
        <div className="flex flex-col items-center justify-center">
           <button 
            onClick={onViewStandards}
            className="group relative bg-white/60 backdrop-blur-md border-2 border-gold-500/20 text-gold-600 px-16 py-6 rounded-full font-black uppercase tracking-[0.4em] text-[10px] hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-all duration-700 shadow-md overflow-hidden"
           >
             <span className="relative z-10 flex items-center gap-4">
               Hizmet Standartlarımızı Keşfedin
               <ArrowRight className="h-5 w-5 group-hover:translate-x-3 transition-transform" />
             </span>
           </button>
           
           <div className="mt-20 flex items-center gap-10 opacity-20">
              <div className="h-[1px] w-32 bg-gradient-to-r from-transparent to-gold-500"></div>
              <span className="text-[12px] font-black text-charcoal uppercase tracking-[0.8em] whitespace-nowrap">EREN DURMUŞ QUALITY</span>
              <div className="h-[1px] w-32 bg-gradient-to-l from-transparent to-gold-500"></div>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.15); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 15s infinite alternate ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default Features;
