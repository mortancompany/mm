
import React, { useState } from 'react';
import { 
  Ruler, 
  Check, 
  Info, 
  ArrowRight, 
  Smartphone, 
  Download, 
  Printer,
  Sparkles,
  Fingerprint,
  ArrowLeft,
  Diamond,
  X
} from 'lucide-react';

interface RingSizerProps {
  onClose: () => void;
}

const RingSizer: React.FC<RingSizerProps> = ({ onClose }) => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Ölçüm Hazırlığı",
      desc: "Parmak ölçünüz gün içinde değişebilir. En doğru sonuç için ölçümü akşam saatlerinde, elleriniz normal sıcaklıktayken yapın.",
      icon: <Smartphone className="h-6 w-6" />,
      tip: "İpucu: Çok soğuk havalarda parmaklar yarım numara daralabilir."
    },
    {
      title: "Çap Ölçümü",
      desc: "Mevcut bir yüzüğünüzü alın ve iç kısmını (metal kısmın içinden içine) milimetrik bir cetvel üzerine koyarak tam merkezden ölçün.",
      icon: <Ruler className="h-6 w-6" />,
      tip: "Dikkat: Sadece iç çapı baz alın, yüzüğün dış kalınlığını ölçüye dahil etmeyin."
    },
    {
      title: "Numara Belirleme",
      desc: "Elde ettiğiniz milimetrik sonucu sağdaki Eren Durmuş standart tablosuyla eşleştirin. İki ölçü arasındaysanız büyüğü seçin.",
      icon: <Check className="h-6 w-6" />,
      tip: "Eren Durmuş güvencesi: Tüm ürünlerimizde standart ölçü revizyonu ücretsizdir."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col relative font-sans overflow-x-hidden">
      {/* Cinematic Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold-50 rounded-full blur-[150px] opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-50/20 rounded-full blur-[120px] opacity-40"></div>
      </div>

      {/* Luxury Navigation Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 h-24 shrink-0 px-10 flex justify-between items-center relative z-[60] sticky top-0 shadow-sm">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 bg-gray-900 flex items-center justify-center rounded-2xl shadow-xl transition-transform hover:rotate-12">
             <Fingerprint className="h-6 w-6 text-gold-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-gray-900 uppercase tracking-widest text-base leading-tight">Eren Durmuş</span>
            <span className="text-[10px] text-gold-600 font-black uppercase tracking-[0.4em] leading-tight">Yüzük Ölçü Rehberi</span>
          </div>
        </div>
        
        <button 
          onClick={onClose}
          className="group flex items-center gap-4 text-gray-400 hover:text-gray-900 transition-all font-black text-[10px] uppercase tracking-[0.3em] bg-gray-50 px-8 py-3 rounded-full border border-gray-200"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Anasayfa
        </button>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-24 w-full">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-white border border-gold-200 rounded-full mb-10 shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Ruler className="h-4 w-4 text-gold-600" />
            <span className="text-[10px] font-black text-gold-600 uppercase tracking-[0.3em]">Hassas Ölçüm Sistemi</span>
          </div>
          <h1 className="text-6xl lg:text-8xl font-serif font-bold text-gray-900 mb-8 leading-tight tracking-tighter">
            Kusursuz Uyum <br/> <span className="text-gold-500 italic">Bilimsel Yaklaşım</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed font-light italic">
            "Mücevheriniz parmağınızda bir şiir gibi durmalı. Eren Durmuş standartlarıyla size en uygun ölçüyü keşfedin."
          </p>
        </div>

        <div className="bg-white rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.08)] overflow-hidden border border-gray-50 flex flex-col lg:flex-row">
          
          {/* Left Side: Interactive Guide */}
          <div className="lg:w-7/12 p-10 md:p-20 border-b lg:border-b-0 lg:border-r border-gray-100 bg-white relative">
            <h3 className="text-3xl font-serif font-bold text-gray-900 mb-12 flex items-center gap-4">
              <span className="w-10 h-1 bg-gold-500 rounded-full"></span>
              Ölçüm Adımları
            </h3>

            <div className="space-y-8 relative">
              <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-gray-100"></div>

              {steps.map((step, idx) => (
                <div 
                  key={idx} 
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`relative z-10 flex gap-8 p-8 rounded-[2.5rem] transition-all duration-500 cursor-pointer group ${
                    activeStep === idx 
                    ? 'bg-gray-50 shadow-sm border border-gray-100 translate-x-4' 
                    : 'hover:bg-gray-50/50'
                  }`}
                >
                  <div className={`shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                    activeStep === idx 
                    ? 'bg-gray-900 text-gold-400 shadow-xl rotate-0 scale-110' 
                    : 'bg-white text-gray-400 border border-gray-100 rotate-3'
                  }`}>
                    {step.icon}
                  </div>
                  <div>
                    <h4 className={`font-bold text-xl mb-3 transition-colors ${activeStep === idx ? 'text-gray-900' : 'text-gray-400'}`}>
                      {step.title}
                    </h4>
                    <p className={`text-base leading-relaxed transition-opacity ${activeStep === idx ? 'text-gray-600 opacity-100' : 'text-gray-400 opacity-60'}`}>
                      {step.desc}
                    </p>
                    {activeStep === idx && (
                      <div className="mt-6 flex items-center gap-3 text-[11px] font-bold text-gold-600 bg-gold-50 px-4 py-2 rounded-xl border border-gold-100 animate-in fade-in slide-in-from-left-2">
                        <Info className="h-4 w-4" /> {step.tip}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 flex flex-wrap gap-5">
              <button className="flex items-center gap-4 bg-gray-900 text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-gold-600 transition-all shadow-2xl hover:shadow-gold-100 group">
                <Printer className="h-5 w-5 text-gold-400" /> 
                Cetveli Yazdır (PDF)
              </button>
              <button className="flex items-center gap-4 bg-white border border-gray-200 text-gray-700 px-10 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:border-gold-300 hover:text-gold-600 transition-all">
                Canlı Uzman Desteği
              </button>
            </div>
          </div>

          {/* Right Side: Professional Conversion Table */}
          <div className="lg:w-5/12 bg-gray-50/30 p-10 md:p-16 flex flex-col justify-center">
            <div className="bg-white rounded-[3rem] shadow-2xl p-8 md:p-12 border border-white">
              <div className="flex items-center justify-between mb-10">
                <h4 className="font-bold text-gray-900 flex items-center gap-3">
                  <Diamond className="h-5 w-5 text-gold-500" />
                  Ölçü Dönüşüm Tablosu
                </h4>
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-3 py-1 rounded-full">Global Standart</span>
              </div>

              <div className="space-y-4">
                {[
                  { dia: '15.3 mm', size: '8', note: 'Zarif' },
                  { dia: '15.9 mm', size: '10', note: 'İnce' },
                  { dia: '16.5 mm', size: '12', popular: true, note: 'S' },
                  { dia: '17.2 mm', size: '14', popular: true, note: 'M' },
                  { dia: '17.8 mm', size: '16', note: 'L' },
                  { dia: '18.5 mm', size: '18', note: 'Geniş' },
                  { dia: '19.2 mm', size: '20', note: 'Özel' },
                ].map((row, i) => (
                  <div 
                    key={i} 
                    className={`group flex justify-between items-center p-5 rounded-2xl border transition-all duration-300 ${
                      row.popular 
                      ? 'border-gold-200 bg-gold-50/20 shadow-sm scale-[1.02]' 
                      : 'border-gray-50 bg-white hover:border-gray-200'
                    }`}
                  >
                     <div className="flex flex-col">
                        <span className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-1">Çap</span>
                        <span className="font-mono font-bold text-gray-800 text-xl">{row.dia}</span>
                     </div>
                     
                     <div className="flex items-center gap-6">
                        <div className="text-right">
                           <span className="text-[9px] text-gray-400 uppercase font-black tracking-widest block">No</span>
                           <span className={`text-3xl font-serif font-bold ${row.popular ? 'text-gold-600' : 'text-gray-900'}`}>{row.size}</span>
                        </div>
                        <div className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center text-[10px] font-bold ${
                          row.popular ? 'border-gold-500 text-gold-600 bg-white' : 'border-gray-100 text-gray-300'
                        }`}>
                          {row.size}
                        </div>
                     </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-8 bg-gray-950 text-white rounded-[2.5rem] relative overflow-hidden group cursor-pointer shadow-2xl">
                <div className="absolute inset-0 bg-gold-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                      <Sparkles className="h-6 w-6 text-gold-400" />
                    </div>
                    <div>
                      <p className="font-bold text-base">Ölçü Garantisi</p>
                      <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black">Revizyon Ücretsizdir</p>
                    </div>
                  </div>
                  <ArrowRight className="h-6 w-6 text-gold-400 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="relative z-10 py-16 text-center">
         <p className="text-[10px] font-black text-gray-300 uppercase tracking-[1em] ml-[1em]">
           EREN DURMUŞ • THE RING MASTER
         </p>
      </footer>
    </div>
  );
};

export default RingSizer;
