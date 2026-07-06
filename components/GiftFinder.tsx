
import React, { useState, useMemo } from 'react';
import { 
  Heart, 
  Sparkles, 
  Gift, 
  ArrowRight, 
  RotateCcw, 
  Users, 
  User, 
  Star, 
  Cake, 
  Gem, 
  CircleDollarSign,
  Crown,
  X,
  Diamond,
  Check,
  ShoppingBag,
  ChevronRight,
  ShieldCheck,
  Mail,
  Zap,
  Flame,
  Moon,
  Sun,
  PartyPopper
} from 'lucide-react';
import { PRODUCTS } from '../constants';

interface GiftFinderProps {
  onClose?: () => void;
}

const GiftFinder: React.FC<GiftFinderProps> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({ 
    target: '', 
    occasion: '', 
    style: '',
    budget: 0 
  });

  const nextStep = (key: string, value: any) => {
    setSelections({ ...selections, [key]: value });
    setStep(step + 1);
  };

  const reset = () => {
    setStep(1);
    setSelections({ target: '', occasion: '', style: '', budget: 0 });
  };

  const currentTheme = useMemo(() => {
    switch (selections.occasion) {
      case 'Yıldönümü': 
        return { 
          color: 'text-rose-600', 
          bg: 'bg-gradient-to-br from-rose-200/60 via-white to-rose-100/40', 
          accent: 'bg-rose-500',
          glow: 'bg-rose-400',
          mesh: 'radial-gradient(at 0% 0%, rgba(225, 29, 72, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(251, 113, 133, 0.15) 0px, transparent 50%)'
        };
      case 'Doğum Günü': 
        return { 
          color: 'text-sky-600', 
          bg: 'bg-gradient-to-br from-sky-200/50 via-white to-amber-100/40', 
          accent: 'bg-sky-500',
          glow: 'bg-sky-400',
          mesh: 'radial-gradient(at 0% 0%, rgba(2, 132, 199, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(245, 158, 11, 0.15) 0px, transparent 50%)'
        };
      case 'Evlilik Teklifi': 
        return { 
          color: 'text-indigo-600', 
          bg: 'bg-gradient-to-br from-indigo-200/50 via-white to-indigo-50/40', 
          accent: 'bg-indigo-600',
          glow: 'bg-indigo-400',
          mesh: 'radial-gradient(at 0% 0%, rgba(79, 70, 229, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(129, 140, 248, 0.15) 0px, transparent 50%)'
        };
      case 'Sürpriz': 
        return { 
          color: 'text-purple-600', 
          bg: 'bg-gradient-to-br from-purple-200/50 via-white to-fuchsia-100/40', 
          accent: 'bg-purple-500',
          glow: 'bg-purple-400',
          mesh: 'radial-gradient(at 0% 0%, rgba(147, 51, 234, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(217, 70, 239, 0.15) 0px, transparent 50%)'
        };
      default: 
        return { 
          color: 'text-gold-600', 
          bg: 'bg-gradient-to-br from-gold-100/40 via-white to-rose-50/30', 
          accent: 'bg-gold-500',
          glow: 'bg-gold-400',
          mesh: 'radial-gradient(at 0% 0%, rgba(212, 141, 30, 0.1) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(234, 192, 99, 0.1) 0px, transparent 50%)'
        };
    }
  }, [selections.occasion]);

  const recommendations = useMemo(() => {
    if (step !== 5) return [];
    let filtered = [...PRODUCTS];
    if (selections.budget > 0) {
      filtered = filtered.filter(p => p.price <= selections.budget);
    }
    return filtered.slice(0, 3);
  }, [step, selections]);

  const OptionCard = ({ label, icon: Icon, onClick, sub, active, themeColor }: { label: string, icon: any, onClick: () => void, sub?: string, active?: boolean, themeColor?: string }) => (
    <button 
      onClick={onClick}
      className={`group relative bg-white/60 backdrop-blur-3xl border-2 p-8 rounded-[3rem] transition-all duration-700 text-center flex flex-col items-center gap-5 overflow-hidden ${
        active 
        ? `border-current shadow-2xl scale-105 z-10` 
        : 'border-white/80 hover:border-white shadow-sm hover:shadow-2xl hover:-translate-y-2'
      }`}
      style={active ? { color: themeColor, borderColor: themeColor } : {}}
    >
      <div className={`relative z-10 w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-700 ${
        active ? 'bg-current text-white shadow-lg rotate-3' : 'bg-white/80 text-gray-400 group-hover:bg-white group-hover:shadow-md shadow-inner'
      }`}>
        <Icon className="h-10 w-10" />
      </div>
      
      <div className="relative z-10">
        <h4 className={`text-xl font-bold font-serif transition-colors ${active ? 'text-gray-900' : 'text-gray-800'}`}>{label}</h4>
        {sub && <p className={`text-[10px] uppercase font-black tracking-[0.3em] mt-2 ${active ? 'opacity-100' : 'text-gray-400 group-hover:text-gray-600'}`}>{sub}</p>}
      </div>

      {active && <div className="absolute top-6 right-6 bg-current text-white p-1.5 rounded-full animate-in zoom-in"><Check className="h-3 w-3" /></div>}
      
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-gradient-to-br from-white to-transparent`}></div>
    </button>
  );

  return (
    <div className={`min-h-screen relative flex flex-col font-sans selection:bg-gold-200 transition-all duration-1000 overflow-x-hidden ${currentTheme.bg}`}>
      
      {/* --- IMMERSIVE MESH GRADIENT & PARTICLE SYSTEM --- */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-all duration-1000"
        style={{ backgroundImage: currentTheme.mesh }}
      >
        {/* Animated Gradient Blobs */}
        <div className={`absolute -top-[10%] -left-[5%] w-[50%] h-[50%] rounded-full blur-[140px] mix-blend-multiply opacity-40 animate-blob ${currentTheme.glow} transition-colors duration-1000`}></div>
        <div className={`absolute -bottom-[10%] -right-[5%] w-[50%] h-[50%] rounded-full blur-[140px] mix-blend-multiply opacity-30 animate-blob animation-delay-2000 ${currentTheme.glow} transition-colors duration-1000`}></div>
        <div className={`absolute top-[30%] right-[15%] w-[35%] h-[35%] rounded-full blur-[160px] mix-blend-multiply opacity-20 animate-blob animation-delay-4000 bg-gold-400 transition-colors duration-1000`}></div>
        
        {/* Luxury Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.04] bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
      </div>

      {/* Header */}
      <header className="bg-white/40 backdrop-blur-2xl border-b border-white/40 h-24 shrink-0 px-10 flex justify-between items-center relative z-[60] sticky top-0">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 bg-gray-900 flex items-center justify-center rounded-2xl shadow-2xl rotate-3 hover:rotate-12 transition-transform cursor-pointer">
             <Diamond className="h-6 w-6 text-gold-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-gray-900 uppercase tracking-widest text-base leading-tight">Eren Durmuş</span>
            <span className="text-[10px] text-gold-600 font-black uppercase tracking-[0.4em] leading-tight">Elite Hediye Danışmanı</span>
          </div>
        </div>
        
        {onClose && (
          <button 
            onClick={onClose}
            className="group flex items-center gap-4 text-gray-400 hover:text-gray-900 transition-all font-black text-[10px] uppercase tracking-[0.3em] bg-white/80 px-8 py-3 rounded-full border border-white shadow-sm hover:shadow-md"
          >
            Mağazaya Dön <X className="h-4 w-4 group-hover:rotate-90 transition-transform" />
          </button>
        )}
      </header>

      <div className="flex-1 flex flex-col lg:flex-row max-w-[1700px] mx-auto w-full relative z-10 px-4">
        
        {/* Sidebar */}
        {step < 5 && (
          <aside className="hidden lg:flex w-96 flex-col p-16 border-r border-white/20 shrink-0 animate-in slide-in-from-left duration-1000">
            <div className="sticky top-40">
              <div className="mb-16">
                 <h3 className="font-serif text-4xl font-bold text-gray-900 mb-4 leading-tight">Hediye <br/> <span className={`${currentTheme.color} italic transition-colors duration-1000`}>Yolculuğu</span></h3>
                 <div className={`w-16 h-1.5 ${currentTheme.accent} rounded-full transition-all duration-1000 shadow-sm`}></div>
              </div>

              <div className="space-y-12 relative">
                 <div className="absolute left-6 top-4 bottom-4 w-[1px] bg-gray-200"></div>
                 {[
                   { id: 1, label: 'Alıcı', icon: Heart, value: selections.target, stepReq: 1 },
                   { id: 2, label: 'Kutlama', icon: PartyPopper, value: selections.occasion, stepReq: 2 },
                   { id: 3, label: 'Karakter', icon: Sparkles, value: selections.style, stepReq: 3 },
                   { id: 4, label: 'Değer', icon: CircleDollarSign, value: selections.budget > 0 ? `${selections.budget.toLocaleString('tr-TR')} ₺` : null, stepReq: 4 },
                 ].map((item, i) => (
                   <div key={i} className={`flex items-center gap-8 transition-all duration-700 ${step > item.stepReq ? 'opacity-100' : 'opacity-20'}`}>
                      <div className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-700 ${step > item.stepReq ? `${currentTheme.accent} text-white shadow-lg` : 'bg-white text-gray-300 border border-gray-100 shadow-inner'}`}>
                         <item.icon className="h-5 w-5" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-400">{item.label}</span>
                        <span className="text-gray-900 font-bold text-base">{item.value || 'Bekleniyor...'}</span>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          </aside>
        )}

        {/* Content */}
        <main className="flex-1 flex flex-col items-center py-12 lg:py-24 px-4 lg:px-20 relative">
          
          <div className="w-full max-w-5xl">
            <div className="min-h-[600px] flex flex-col justify-center">
              
              {step === 1 && (
                <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000">
                  <div className="mb-20 text-center lg:text-left">
                    <span className="text-[11px] font-black text-gold-600 uppercase tracking-[0.5em] mb-6 block">ADIM 01</span>
                    <h2 className="text-6xl lg:text-8xl font-serif font-bold text-gray-900 leading-[1.1]">Bu Jest <br/> <span className="text-gold-500 italic">Kimin İçin?</span></h2>
                    <p className="text-gray-500 mt-10 text-xl max-w-2xl leading-relaxed">Doğru ışıltıyı bulmak için önce kime hitap edeceğimizi öğrenelim.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <OptionCard icon={Heart} label="Eşim / Sevgilim" sub="Sonsuz Aşk" onClick={() => nextStep('target', 'Eşim/Sevgilim')} />
                    <OptionCard icon={Crown} label="Annem" sub="En Değerli Varlık" onClick={() => nextStep('target', 'Annem')} />
                    <OptionCard icon={User} label="Kendim" sub="Özel Bir Ödül" onClick={() => nextStep('target', 'Kendim')} />
                    <OptionCard icon={Users} label="Hediye" sub="Işıltılı Bir Jest" onClick={() => nextStep('target', 'Hediye')} />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="animate-in fade-in slide-in-from-right-12 duration-1000">
                  <div className="mb-20 text-center lg:text-left">
                    <span className="text-[11px] font-black text-gold-600 uppercase tracking-[0.5em] mb-6 block">ADIM 02</span>
                    <h2 className="text-6xl lg:text-8xl font-serif font-bold text-gray-900 leading-[1.1]">Hangi <span className={`${currentTheme.color} italic transition-colors`}>Anı</span> <br/> Kutluyoruz?</h2>
                    <p className="text-gray-500 mt-10 text-xl max-w-2xl leading-relaxed">Her kutlamanın kendine has bir rengi ve enerjisi vardır.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <OptionCard icon={Heart} label="Yıldönümü" sub="Yıllara Değer" themeColor="#e11d48" onClick={() => nextStep('occasion', 'Yıldönümü')} />
                    <OptionCard icon={Cake} label="Doğum Günü" sub="Yeni Bir Işıltı" themeColor="#0284c7" onClick={() => nextStep('occasion', 'Doğum Günü')} />
                    <OptionCard icon={Gem} label="Evlilik Teklifi" sub="Sonsuz Bir Evet" themeColor="#4f46e5" onClick={() => nextStep('occasion', 'Evlilik Teklifi')} />
                    <OptionCard icon={Sparkles} label="Sürpriz" sub="Ansızın Mutluluk" themeColor="#9333ea" onClick={() => nextStep('occasion', 'Sürpriz')} />
                  </div>
                  <button onClick={() => setStep(1)} className="mt-20 group flex items-center gap-4 text-gray-400 hover:text-gray-900 font-black text-[10px] uppercase tracking-[0.5em] transition-all">
                    <RotateCcw className="h-4 w-4 group-hover:-rotate-45 transition-transform" /> Önceki Adım
                  </button>
                </div>
              )}

              {step === 3 && (
                <div className="animate-in fade-in slide-in-from-right-12 duration-1000">
                  <div className="mb-20 text-center lg:text-left">
                    <span className="text-[11px] font-black text-gold-600 uppercase tracking-[0.5em] mb-6 block">ADIM 03</span>
                    <h2 className="text-6xl lg:text-8xl font-serif font-bold text-gray-900 leading-[1.1]">Onun <br/> <span className={`${currentTheme.color} italic transition-colors`}>Karakteri</span></h2>
                    <p className="text-gray-500 mt-10 text-xl max-w-2xl leading-relaxed">Mücevher kişinin tarzını yansıtan bir imzadır.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <OptionCard icon={Zap} label="Minimalist" sub="Sade & Modern" themeColor={currentTheme.accent} onClick={() => nextStep('style', 'Minimalist')} />
                    <OptionCard icon={Diamond} label="Klasik" sub="Zamansız Şıklık" themeColor={currentTheme.accent} onClick={() => nextStep('style', 'Klasik')} />
                    <OptionCard icon={Flame} label="Gösterişli" sub="Göz Alıcı Enerji" themeColor={currentTheme.accent} onClick={() => nextStep('style', 'Modern')} />
                    <OptionCard icon={Moon} label="Vintage" sub="Nostaljik Zerafet" themeColor={currentTheme.accent} onClick={() => nextStep('style', 'Vintage')} />
                  </div>
                  <button onClick={() => setStep(2)} className="mt-20 group flex items-center gap-4 text-gray-400 hover:text-gray-900 font-black text-[10px] uppercase tracking-[0.5em] transition-all">
                    <RotateCcw className="h-4 w-4 group-hover:-rotate-45 transition-transform" /> Önceki Adım
                  </button>
                </div>
              )}

              {step === 4 && (
                <div className="animate-in fade-in slide-in-from-right-12 duration-1000">
                  <div className="mb-20 text-center lg:text-left">
                    <span className="text-[11px] font-black text-gold-600 uppercase tracking-[0.5em] mb-6 block">ADIM 04</span>
                    <h2 className="text-6xl lg:text-8xl font-serif font-bold text-gray-900 leading-[1.1]">Değer <br/> <span className="text-gold-500 italic">Aralığı</span></h2>
                    <p className="text-gray-500 mt-10 text-xl max-w-2xl leading-relaxed">Size en uygun seçkileri süzmek için yatırım aralığınızı belirtin.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                      { label: "Zarif Başlangıç", value: 30000, desc: "30.000₺'ye Kadar", icon: CircleDollarSign },
                      { label: "Prestij Seçkisi", value: 150000, desc: "150.000₺'ye Kadar", icon: Gem },
                      { label: "Exclusive", value: 9999999, desc: "Sınır Tanımayan Lüks", icon: Crown, dark: true },
                    ].map((b, i) => (
                      <button 
                        key={i}
                        onClick={() => nextStep('budget', b.value)}
                        className={`group relative flex flex-col items-center p-14 rounded-[4rem] transition-all duration-700 border-2 ${
                          b.dark 
                          ? 'bg-gray-900 border-gray-900 text-white hover:bg-black shadow-[0_40px_80px_rgba(0,0,0,0.3)]' 
                          : 'bg-white/60 backdrop-blur-3xl border-white/50 hover:border-gold-300 shadow-sm hover:shadow-2xl hover:-translate-y-3'
                        }`}
                      >
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-700 mb-8 ${
                          b.dark ? 'bg-white/10 text-gold-400' : 'bg-white text-gray-400 group-hover:bg-gold-500 group-hover:text-white group-hover:rotate-12 shadow-sm'
                        }`}>
                          <b.icon className="h-8 w-8" />
                        </div>
                        <span className="font-serif font-bold text-2xl mb-2">{b.label}</span>
                        <span className={`font-mono text-sm font-bold ${b.dark ? 'text-gold-400' : 'text-gold-600'}`}>{b.desc}</span>
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setStep(3)} className="mt-20 group flex items-center gap-4 text-gray-400 hover:text-gray-900 font-black text-[10px] uppercase tracking-[0.5em] transition-all">
                    <RotateCcw className="h-4 w-4 group-hover:-rotate-45 transition-transform" /> Önceki Adım
                  </button>
                </div>
              )}

              {step === 5 && (
                <div className="animate-in zoom-in-95 fade-in duration-1000">
                  <div className="text-center mb-24">
                    <div className={`inline-flex items-center gap-3 px-8 py-3 ${currentTheme.accent} text-white rounded-full mb-12 shadow-2xl transition-colors duration-1000`}>
                      <Sparkles className="h-5 w-5 animate-pulse" />
                      <span className="text-[12px] font-black uppercase tracking-[0.4em]">Kişisel Kürasyonunuz Hazır</span>
                    </div>
                    <h2 className="text-7xl lg:text-9xl font-serif font-bold text-gray-900 leading-tight">Mükemmel <span className={`${currentTheme.color} italic transition-colors`}>Eşleşme</span></h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
                    {recommendations.map((product) => (
                      <div key={product.id} className="group bg-white/60 backdrop-blur-3xl rounded-[3.5rem] overflow-hidden border border-white/50 shadow-sm hover:shadow-[0_60px_100px_rgba(0,0,0,0.1)] transition-all duration-1000 flex flex-col">
                        <div className="aspect-[3/4] overflow-hidden relative">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                          <div className="absolute bottom-10 left-10 right-10 text-white translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                             <h4 className="font-serif font-bold text-3xl mb-4">{product.name}</h4>
                             <div className="flex justify-between items-center border-t border-white/20 pt-6">
                               <span className="font-mono font-bold text-gold-400 text-2xl">{product.price.toLocaleString('tr-TR')} ₺</span>
                               <button className="bg-white text-gray-900 px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gold-500 hover:text-white transition-all">Detay</button>
                             </div>
                          </div>
                        </div>
                        <div className="p-12 flex-1 flex flex-col">
                          <span className={`text-[11px] font-black uppercase tracking-[0.3em] mb-4 ${currentTheme.color}`}>{product.category}</span>
                          <p className="text-gray-500 leading-relaxed italic mb-12 flex-1">"{product.description}"</p>
                          <button className="w-full bg-gray-900 text-white py-6 rounded-[1.5rem] font-bold uppercase text-[11px] tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-gold-500 transition-all shadow-xl group">
                            <ShoppingBag className="h-5 w-5" /> Talebi Başlat
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-8 justify-center items-center pb-24">
                    <button onClick={reset} className="flex items-center gap-4 text-gray-400 hover:text-gray-900 text-[11px] font-black transition-all uppercase tracking-[0.5em] bg-white/50 px-10 py-4 rounded-full shadow-sm">
                      <RotateCcw className="h-4 w-4" /> Yeniden Başla
                    </button>
                    <button className="bg-gray-900 text-white px-20 py-7 rounded-[2rem] font-bold flex items-center gap-5 hover:bg-black transition-all shadow-3xl group">
                      Koleksiyonu Keşfet <ArrowRight className="h-6 w-6 group-hover:translate-x-3 transition-transform duration-500" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(40px, -60px) scale(1.1); }
          66% { transform: translate(-30px, 30px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 15s infinite alternate ease-in-out;
        }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  );
};

export default GiftFinder;
