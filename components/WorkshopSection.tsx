
import React, { useState } from 'react';
import { Hammer, PenTool, Sparkle, Sparkles, Ruler, ShieldCheck, Gem } from 'lucide-react';

const WorkshopSection: React.FC = () => {
  const particles = Array.from({ length: 20 });

  return (
    <section className="py-32 bg-[#faf8f5] relative overflow-hidden group/section">
      
      {/* --- LUXURY ATMOSPHERE LAYERS --- */}
      
      {/* Background Technical Sketch Pattern - Dark Lines */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none select-none overflow-hidden">
        <svg width="100%" height="100%" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
          <circle cx="400" cy="400" r="300" stroke="#d48d1e" strokeWidth="1" fill="none" />
          <path d="M100 400 L700 400 M400 100 L400 700" stroke="#d48d1e" strokeWidth="1" />
          <rect x="200" y="200" width="400" height="400" stroke="#d48d1e" strokeWidth="1" fill="none" transform="rotate(45 400 400)" />
        </svg>
      </div>

      {/* Floating Gold Dust Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((_, i) => (
          <div 
            key={i} 
            className="absolute bg-gold-500 rounded-full blur-[1px] animate-float-particle"
            style={{ 
              width: `${Math.random() * 3}px`,
              height: `${Math.random() * 3}px`,
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.3,
              animationDuration: `${10 + Math.random() * 20}s`,
              animationDelay: `${Math.random() * 5}s`
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          {/* --- LEFT: VISUAL CRAFT STORY --- */}
          <div className="lg:w-1/2 relative group">
            <div className="relative z-10 aspect-[4/5] md:aspect-square overflow-hidden rounded-[3rem] border-8 border-white shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1573408302185-9111f3c71511?auto=format&fit=crop&q=80&w=1200" 
                alt="Jewelry Master" 
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#faf8f5]/40 via-transparent to-white/20 opacity-40"></div>
            </div>

            <div className="absolute -bottom-10 -right-10 w-1/2 aspect-square z-20 hidden md:block group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-700">
               <div className="w-full h-full rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&q=80&w=600" 
                    alt="Jewelry Detail" 
                    className="w-full h-full object-cover"
                  />
               </div>
               <Sparkles className="absolute -top-6 -right-6 h-12 w-12 text-gold-500 animate-pulse" />
            </div>

            <div className="absolute -top-6 -left-6 bg-white/80 backdrop-blur-xl border border-gray-100 p-8 rounded-3xl z-20 shadow-xl">
               <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gold-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                    <Gem className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gold-600 font-bold uppercase tracking-[0.3em]">Mirasımız</p>
                    <p className="text-lg font-serif font-bold text-charcoal">40 Yıllık Ustalık</p>
                  </div>
               </div>
            </div>
          </div>

          {/* --- RIGHT: THE NARRATIVE --- */}
          <div className="lg:w-1/2 space-y-12">
            <div>
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-gold-500/10 border border-gold-500/20 rounded-full mb-8">
                <span className="text-[10px] font-black text-gold-600 uppercase tracking-[0.4em]">Zanaat & Mükemmeliyet</span>
              </div>
              
              <h3 className="text-5xl lg:text-7xl font-serif font-bold text-charcoal leading-tight mb-8">
                Mücevherin <br/> 
                <span className="text-gold-500 italic relative">
                  Mutfağı:
                  <svg className="absolute -bottom-2 left-0 w-full h-2 text-gold-500/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </span>
                <span className="block mt-2 font-sans font-light text-3xl text-gray-400 tracking-wide">Sanatın Kalbi</span>
              </h3>
              
              <p className="text-gray-500 text-xl leading-relaxed font-light italic">
                "Her <span className="text-charcoal font-medium">Eren Durmuş</span> tasarımı, soğuk madene ruh katan usta ellerin hikayesidir."
              </p>
            </div>

            {/* Step-by-Step Craft Cards */}
            <div className="grid grid-cols-1 gap-6">
              {[
                { 
                  icon: <PenTool className="h-6 w-6"/>, 
                  title: "Vizyon & Eskiz", 
                  desc: "Her parça beyaz kağıt üzerinde bir hayal olarak başlar, 3D modelleme ile mükemmelleşir."
                },
                { 
                  icon: <Hammer className="h-6 w-6"/>, 
                  title: "Geleneksel Sadekarlık", 
                  desc: "Ateşin ve çekicin dansı. Altın, ustalarımızın elinde en asil formuna bürünür."
                }
              ].map((item, i) => (
                <div 
                  key={i} 
                  className="group relative p-10 bg-white rounded-3xl border border-gray-100 transition-all duration-500 hover:translate-x-4 shadow-sm hover:shadow-xl"
                >
                  <div className="flex gap-8">
                    <div className="w-16 h-16 shrink-0 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-gold-600 transition-all duration-500 group-hover:bg-gold-500 group-hover:text-white">
                      {item.icon}
                    </div>
                    <div className="flex flex-col justify-center">
                      <h4 className="text-xl font-bold text-charcoal mb-2 group-hover:text-gold-600 transition-colors">{item.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-8">
               <button className="w-full sm:w-auto bg-gray-900 hover:bg-gold-600 text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] transition-all shadow-xl">
                  Atölye Randevusu Al
               </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-particle {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          20% { opacity: 0.3; }
          80% { opacity: 0.3; }
          100% { transform: translateY(-100px) translateX(20px); opacity: 0; }
        }
        .animate-float-particle {
          animation: float-particle linear infinite;
        }
      `}</style>
    </section>
  );
};

export default WorkshopSection;
