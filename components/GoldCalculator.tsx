
import React, { useState, useEffect } from 'react';
import { Calculator, ChevronRight, Info, Zap, RefreshCw, X, TrendingUp, ShieldCheck, ArrowLeft, ArrowRight, TrendingDown, Minus } from 'lucide-react';
import { MarketRate } from '../types';

interface GoldCalculatorProps {
  rates: MarketRate[];
  loading: boolean;
  lastUpdate: string;
  onRefresh: () => void;
  onClose?: () => void;
}

const GoldCalculator: React.FC<GoldCalculatorProps> = ({ rates, loading, lastUpdate, onRefresh, onClose }) => {
  const [karat, setKarat] = useState<number>(24);
  const [weight, setWeight] = useState<number>(0);
  const [result, setResult] = useState<number>(0);
  
  const gramGoldRate = rates.find(r => r.name.toLowerCase().includes('gram altın'));
  const gramPrice = gramGoldRate?.buy || 0;

  useEffect(() => {
    const purity = karat / 24;
    const value = purity * gramPrice * weight;
    setResult(value);
  }, [karat, weight, gramPrice]);

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col relative font-sans">
      
      {/* Standalone Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-gray-100 h-20 shrink-0 px-8 flex justify-between items-center relative z-[60] sticky top-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gray-900 flex items-center justify-center rounded-xl shadow-lg">
             <Calculator className="h-5 w-5 text-gold-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-gray-900 uppercase tracking-widest text-sm">Eren Durmuş</span>
            <span className="text-[9px] text-gold-600 font-bold uppercase tracking-[0.2em]">Altın Hesaplama Merkezi</span>
          </div>
        </div>
        {onClose && (
          <button 
            onClick={onClose}
            className="group flex items-center gap-3 text-gray-400 hover:text-gray-900 transition-all font-black text-[10px] uppercase tracking-widest bg-gray-50 px-6 py-2 rounded-full border border-gray-100"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Mağazaya Dön
          </button>
        )}
      </header>

      {/* Integrated Live Ticker Section */}
      <div className="bg-white border-b border-gray-100 py-3 overflow-hidden shadow-sm relative z-50">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-4">
            <div className="flex items-center gap-3 whitespace-nowrap">
                <div className="relative">
                  <div className={`h-3 w-3 rounded-full ${loading ? 'bg-gold-400 animate-ping' : 'bg-green-500 animate-pulse'}`}></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Borsa Canlı</span>
                  <span className="text-[10px] text-gray-500 font-medium">Son: {lastUpdate || 'Güncelleniyor...'}</span>
                </div>
            </div>
            
            <div className="flex-1 overflow-x-auto scrollbar-hide w-full flex items-center">
                <div className="flex gap-6 md:gap-10 min-w-max px-2 items-center">
                    {rates.map((rate, index) => (
                        <div key={index} className="flex flex-col min-w-[140px] border-r border-gray-100 last:border-0 pr-8">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">{rate.name}</span>
                              {rate.trend === 'up' && <TrendingUp className="h-2.5 w-2.5 text-green-500" />}
                              {rate.trend === 'down' && <TrendingDown className="h-2.5 w-2.5 text-red-500" />}
                              {rate.trend === 'stable' && <Minus className="h-2.5 w-2.5 text-gray-300" />}
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-sm font-mono font-bold text-gray-900">{rate.sell.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <button 
                onClick={onRefresh}
                disabled={loading}
                className="flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-4 py-1.5 rounded-full transition-all disabled:opacity-50 text-xs font-bold shadow-md shrink-0"
            >
                <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
                {loading ? '...' : 'Piyasayı Yenile'}
            </button>
        </div>
      </div>

      {/* Main Experience */}
      <main className="flex-1 flex items-center justify-center py-12 px-6 lg:px-20 relative overflow-hidden bg-gray-50/50">
        
        {/* Dynamic Background Aura */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-200/10 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.06)] flex flex-col lg:flex-row border border-gray-100">
            
            {/* Info Section */}
            <div className="lg:w-1/2 p-10 lg:p-20 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-gray-50 relative bg-gray-900">
              {/* Decorative Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-gold-500/10 border border-gold-500/20 rounded-full mb-8">
                  <TrendingUp className="h-4 w-4 text-gold-400" />
                  <span className="text-[10px] font-black text-gold-400 uppercase tracking-[0.3em]">Anlık Borsa Verisi</span>
                </div>
                
                <h2 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-8 leading-tight">
                  Değerinde <br/> <span className="text-gold-500 italic">Ekspertiz</span>
                </h2>
                
                <p className="text-gray-400 text-xl leading-relaxed mb-12 max-w-lg">
                  Eren Durmuş Kuyumculuk olarak, piyasa dalgalanmalarını saniye saniye takip ediyoruz. 
                  Hesaplamalarımızda tamamen **Borsa İstanbul** kurları esas alınır.
                </p>
                
                <div className="space-y-6 mb-12">
                  <div className={`p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 flex items-center gap-6 transition-all ${loading ? 'opacity-50' : 'opacity-100'}`}>
                    <div className="w-14 h-14 bg-gold-500/20 rounded-2xl flex items-center justify-center">
                       {loading ? <RefreshCw className="h-7 w-7 text-gold-500 animate-spin" /> : <Zap className="h-7 w-7 text-gold-500" />}
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">GÜNCEL GRAM ALIŞ</p>
                      <p className="text-3xl font-mono font-bold text-white tracking-tighter">
                        {loading ? 'Yükleniyor...' : `${gramPrice.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-gray-800/40 rounded-3xl border border-gray-700">
                    <ShieldCheck className="h-6 w-6 text-emerald-500 shrink-0 mt-1" />
                    <p className="text-sm text-gray-400 italic leading-relaxed">
                      "Hesaplanan tutar borsa verilerine dayalı tahmini değişim bedelidir. Şubelerimizde yapılan teknik analiz sonrası nihai fiyat belirlenir."
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                   <div className="h-1.5 w-12 bg-gold-500 rounded-full"></div>
                   <div className="h-1.5 w-1.5 bg-gray-800 rounded-full"></div>
                   <div className="h-1.5 w-1.5 bg-gray-800 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Calculator Form */}
            <div className="lg:w-1/2 p-10 lg:p-20 bg-white">
              <div className="max-w-md mx-auto h-full flex flex-col justify-center">
                <div className="space-y-10">
                  
                  <div>
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-6">Mücevher Ayarı (Karat)</label>
                    <div className="grid grid-cols-4 gap-4">
                      {[14, 18, 22, 24].map((k) => (
                        <button
                          key={k}
                          onClick={() => setKarat(k)}
                          className={`py-5 rounded-2xl text-lg font-bold transition-all border-2 ${
                            karat === k 
                            ? 'bg-gold-500 border-gold-500 text-white shadow-2xl scale-105 z-10' 
                            : 'bg-white border-gray-100 text-gray-400 hover:border-gold-200 hover:text-gold-600'
                          }`}
                        >
                          {k}K
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-6">Toplam Ağırlık</label>
                    <div className="relative group">
                      <input
                        type="number"
                        value={weight || ''}
                        onChange={(e) => setWeight(Math.max(0, parseFloat(e.target.value) || 0))}
                        placeholder="0.00"
                        className="w-full bg-gray-50 border-2 border-gray-100 rounded-3xl px-8 py-7 text-4xl font-mono font-bold text-gray-900 focus:outline-none focus:border-gold-500 focus:bg-white transition-all placeholder-gray-200"
                      />
                      <span className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 font-serif font-bold text-2xl italic">gram</span>
                    </div>
                  </div>

                  <div className="pt-10 border-t border-gray-100 relative">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-6">
                       <Calculator className="h-6 w-6 text-gray-200" />
                    </div>
                    
                    <div className="text-center p-10 bg-gray-50 rounded-[3rem] border border-gray-100/50">
                      <p className="text-[10px] text-gold-600 font-black uppercase tracking-[0.4em] mb-4">Tahmini Değişim / Nakit Bedeli</p>
                      <div className="inline-flex items-baseline gap-2">
                        <span className="text-5xl lg:text-7xl font-mono font-bold text-gray-900 tracking-tighter">
                          {result.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                        <span className="text-gold-500 text-4xl font-serif italic">₺</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <button className="w-full bg-gray-900 text-white py-6 rounded-2xl font-bold uppercase text-[11px] tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-gold-500 transition-all shadow-xl hover:scale-[1.02] active:scale-95 group">
                      Değişim Randevusu Al <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                    </button>
                    <p className="text-[10px] text-gray-400 text-center font-bold uppercase tracking-widest">
                       7/24 Canlı Piyasa Verileriyle Senkronize
                    </p>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Trust Badges */}
      <div className="fixed bottom-10 right-10 hidden xl:flex items-center gap-6 bg-white/80 backdrop-blur-md p-5 rounded-[2rem] border border-white shadow-2xl">
         <div className="flex items-center gap-3 pr-6 border-r border-gray-100">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
               <ShieldCheck className="h-5 w-5" />
            </div>
            <p className="text-[9px] font-black text-gray-800 uppercase tracking-widest">Sertifikalı <br/> Değerleme</p>
         </div>
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gold-500 rounded-xl flex items-center justify-center text-white">
               <Calculator className="h-5 w-5" />
            </div>
            <p className="text-[9px] font-black text-gray-800 uppercase tracking-widest">Şeffaf <br/> Hesaplama</p>
         </div>
      </div>
    </div>
  );
};

export default GoldCalculator;
