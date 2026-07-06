
import React, { useState } from 'react';
import { 
  Sun, 
  Award, 
  Layers, 
  Maximize, 
  Sparkles, 
  ShieldCheck, 
  Microscope, 
  Zap,
  ArrowLeft,
  Diamond,
  BookOpen
} from 'lucide-react';
import CertificateCheck from './CertificateCheck';

interface DiamondEducationProps {
  onClose: () => void;
}

const DiamondEducation: React.FC<DiamondEducationProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'cut' | 'color' | 'clarity' | 'carat'>('cut');

  const content = {
    cut: {
      icon: <Sun className="h-7 w-7" />,
      title: "Kesim (Cut)",
      subtitle: "Işığın Mühendisliği",
      desc: "Bir pırlantanın parlamasını sağlayan en temel unsurdur. Kesim ne kadar mükemmelse, ışık taşın içinde o kadar kusursuz yansır ve dışarıya 'ateş' olarak döner.",
      detail: "Eren Durmuş seçkileri, sadece ışığı en yüksek seviyede yansıtan 'Excellent' kesim derecesine sahiptir.",
      accent: "from-amber-200/20 to-orange-100/10",
      textColor: "text-amber-600",
      border: "border-amber-200/50"
    },
    color: {
      icon: <Award className="h-7 w-7" />,
      title: "Renk (Color)",
      subtitle: "Doğanın Saflığı",
      desc: "Pırlantalar doğada nadiren tamamen renksiz bulunur. Renksizlik derecesi (D'den başlayarak) arttıkça taşın nadirliği ve değeri de artar.",
      detail: "Koleksiyonumuzda genellikle buz beyazı olarak bilinen D, E, F ve G segmenti taşlar yer alır.",
      accent: "from-blue-200/20 to-indigo-100/10",
      textColor: "text-blue-500",
      border: "border-blue-200/50"
    },
    clarity: {
      icon: <Layers className="h-7 w-7" />,
      title: "Berraklık (Clarity)",
      subtitle: "Kusursuz Derinlik",
      desc: "Doğanın pırlanta oluşumu sırasında bıraktığı 'doğum lekeleri'dir. İzler ne kadar az ve küçükse, taş o kadar berrak ve değerlidir.",
      detail: "Büyüteç altında dahi zor görülen VS ve VVS standartları, Eren Durmuş'un temel berraklık eşiğidir.",
      accent: "from-emerald-200/20 to-teal-100/10",
      textColor: "text-emerald-500",
      border: "border-emerald-200/50"
    },
    carat: {
      icon: <Maximize className="h-7 w-7" />,
      title: "Karat (Carat)",
      subtitle: "Nadirliğin Ölçüsü",
      desc: "Pırlantanın ağırlık birimidir. Ancak iki pırlantanın karat ağırlığı aynı olsa da kesim kaliteleri değerlerini tamamen değiştirebilir.",
      detail: "0.30ct'dan 10ct+ üzerine kadar, her biri yatırım değeri taşıyan seçkin bir karat yelpazesi sunuyoruz.",
      accent: "from-rose-200/20 to-pink-100/10",
      textColor: "text-rose-500",
      border: "border-rose-200/50"
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] relative flex flex-col font-sans overflow-x-hidden">
      {/* Luxury Navigation Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-gray-100 h-24 shrink-0 px-10 flex justify-between items-center relative z-[60] sticky top-0 shadow-sm">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 bg-gray-900 flex items-center justify-center rounded-2xl shadow-xl transition-transform hover:rotate-12">
             <Diamond className="h-6 w-6 text-gold-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-gray-900 uppercase tracking-widest text-base leading-tight">Eren Durmuş</span>
            <span className="text-[10px] text-gold-600 font-black uppercase tracking-[0.4em] leading-tight">Gemoloji Masterclass</span>
          </div>
        </div>
        
        <button 
          onClick={onClose}
          className="group flex items-center gap-4 text-gray-400 hover:text-gray-900 transition-all font-black text-[10px] uppercase tracking-[0.3em] bg-gray-50 px-8 py-3 rounded-full border border-gray-200 shadow-sm"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Anasayfa
        </button>
      </header>

      {/* Immersive Background Decorations */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-sky-100/20 rounded-full blur-[150px] -mr-96 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold-100/10 rounded-full blur-[120px] -ml-64 -mb-48"></div>
        <div className="absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="0" y1="0" x2="100" y2="100" stroke="#d48d1e" strokeWidth="0.1" />
            <line x1="100" y1="0" x2="0" y2="100" stroke="#d48d1e" strokeWidth="0.1" />
            <circle cx="50" cy="50" r="30" stroke="#d48d1e" strokeWidth="0.1" fill="none" />
          </svg>
        </div>
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-white border border-gold-200 rounded-full mb-10 shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-700">
            <BookOpen className="h-4 w-4 text-gold-500" />
            <span className="text-[10px] font-black text-gold-600 uppercase tracking-[0.4em]">Akademik Rehber</span>
          </div>
          <h1 className="text-6xl lg:text-9xl font-serif font-bold text-gray-900 mb-10 leading-none tracking-tighter">
            Işığın Bilimi & <br/> <span className="text-gold-500 italic">Sanatı</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto leading-relaxed font-light italic">
            "Bir pırlantanın değerini sadece gözle değil, bilgiyle de görebilirsiniz. 4C standartlarını keşfederek bilinçli bir seçim yapın."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start mb-32">
          
          {/* Enhanced Navigation Tabs */}
          <div className="lg:col-span-5 space-y-6">
            {(Object.keys(content) as Array<keyof typeof content>).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`group relative w-full flex items-center gap-8 p-10 rounded-[3rem] transition-all duration-700 border-2 overflow-hidden ${
                  activeTab === key 
                  ? 'bg-white border-gold-300 shadow-[0_40px_80px_-20px_rgba(212,141,30,0.2)] scale-[1.03] z-10' 
                  : 'bg-white/40 backdrop-blur-sm border-white/50 hover:border-gold-100 hover:bg-white/80'
                }`}
              >
                <div className={`shrink-0 w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-700 ${
                  activeTab === key ? `bg-gray-900 text-gold-400 shadow-2xl rotate-0` : 'bg-white/80 text-gray-300 rotate-6 group-hover:rotate-0'
                }`}>
                  {content[key].icon}
                </div>
                
                <div className="text-left flex-1">
                  <h4 className={`text-3xl font-serif font-bold transition-colors duration-500 ${activeTab === key ? 'text-gray-900' : 'text-gray-400'}`}>
                    {content[key].title}
                  </h4>
                  <p className={`text-[10px] font-black uppercase tracking-[0.3em] mt-2 transition-colors duration-500 ${activeTab === key ? 'text-gold-600' : 'text-gray-300'}`}>
                    {content[key].subtitle}
                  </p>
                </div>

                <div className={`transition-all duration-700 ${activeTab === key ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                  <Zap className="h-6 w-6 text-gold-500 fill-gold-500/20" />
                </div>
              </button>
            ))}
          </div>

          {/* Dynamic Content Display */}
          <div className="lg:col-span-7 relative">
            <div className="relative bg-white/90 backdrop-blur-3xl rounded-[4rem] p-12 md:p-24 shadow-[0_80px_150px_-30px_rgba(0,0,0,0.06)] border border-white overflow-hidden group">
              {/* Prism Light Effect */}
              <div className={`absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent transition-transform duration-1000 ${activeTab ? 'translate-x-0' : '-translate-x-full'}`}></div>
              
              <div className="relative z-10">
                <div className={`mb-16 inline-block px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] bg-gradient-to-br ${content[activeTab].accent} ${content[activeTab].textColor} border ${content[activeTab].border} shadow-sm animate-in fade-in slide-in-from-bottom-2`}>
                   Pırlanta Pasaportu Detayı
                </div>
                
                <h3 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-12 leading-[1.1] animate-in fade-in slide-in-from-left duration-700">
                  {content[activeTab].title} Neden <br/>
                  <span className="text-gold-600 italic">Hayatidir?</span>
                </h3>
                
                <p className="text-gray-600 text-3xl leading-relaxed mb-16 font-medium italic animate-in fade-in duration-1000 delay-200">
                  "{content[activeTab].desc}"
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
                   <div className="p-10 bg-gray-50/80 rounded-[2.5rem] border border-gray-100 shadow-inner hover:bg-white hover:shadow-xl transition-all duration-500">
                      <div className="flex items-center gap-4 mb-6">
                         <div className="p-2.5 bg-emerald-100 rounded-xl">
                            <ShieldCheck className="h-5 w-5 text-emerald-600" />
                         </div>
                         <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Eren Durmuş Notu</span>
                      </div>
                      <p className="text-gray-700 text-lg leading-relaxed font-semibold italic">
                        {content[activeTab].detail}
                      </p>
                   </div>
                   
                   <div className="bg-gray-900 text-white rounded-[2.5rem] p-12 flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/20 blur-2xl"></div>
                      <span className="text-[10px] uppercase font-black tracking-[0.4em] opacity-40 mb-4">Uluslararası Onay</span>
                      <div className="relative">
                        <span className="text-6xl font-serif font-bold text-gold-400">100%</span>
                        <div className="absolute -top-2 -right-6 w-3 h-3 bg-gold-500 rounded-full animate-ping"></div>
                      </div>
                      <span className="text-[11px] uppercase font-black tracking-[0.3em] opacity-50 mt-2">GIA & HRD Sertifikalı</span>
                   </div>
                </div>
              </div>

              {/* Bottom Decorative Controls */}
              <div className="mt-20 pt-12 border-t border-gray-100 flex justify-between items-center">
                 <div className="flex gap-4">
                    {['cut', 'color', 'clarity', 'carat'].map((t) => (
                      <div key={t} className={`h-2 rounded-full transition-all duration-700 ${activeTab === t ? 'w-12 bg-gold-500 shadow-[0_0_10px_#d48d1e]' : 'w-2 bg-gray-200'}`}></div>
                    ))}
                 </div>
                 <button className="group/btn text-[12px] font-black text-gray-900 uppercase tracking-[0.4em] hover:text-gold-600 transition-colors flex items-center gap-4">
                    Detaylı Rehberi İndir <Maximize className="h-5 w-5 group-hover/btn:scale-125 transition-transform" />
                 </button>
              </div>
            </div>
          </div>
        </div>

        {/* Certificate and Authenticity Section moved from Main Page */}
        <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000">
          <CertificateCheck />
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="relative z-10 py-16 border-t border-gray-100 text-center bg-white/50">
         <p className="text-[11px] font-black text-gray-400 uppercase tracking-[1em] ml-[1em]">
           EREN DURMUŞ • THE GEMOLOGICAL MASTERY
         </p>
      </footer>
    </div>
  );
};

export default DiamondEducation;
