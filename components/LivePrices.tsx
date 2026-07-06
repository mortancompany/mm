
import React from 'react';
import { MarketRate } from '../types';
import { TrendingUp, TrendingDown, Minus, RefreshCcw, ShieldCheck } from 'lucide-react';

interface LivePricesProps {
  rates: MarketRate[];
  loading: boolean;
  lastUpdate: string;
  onRefresh: () => void;
}

const LivePrices: React.FC<LivePricesProps> = ({ rates, loading, lastUpdate, onRefresh }) => {
  return (
    <div className="bg-white border-y border-gray-100 py-3 overflow-hidden shadow-sm sticky top-0 z-[60]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-4">
            {/* Status Indicator */}
            <div className="flex items-center gap-3 whitespace-nowrap">
                <div className="relative">
                  <div className={`h-3 w-3 rounded-full ${loading ? 'bg-gold-400 animate-ping' : 'bg-green-500 animate-pulse'}`}></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Borsa Canlı</span>
                  <span className="text-[10px] text-gray-500 font-medium">Güncelleme: {lastUpdate || 'Bağlanıyor...'}</span>
                </div>
            </div>
            
            {/* Rates Scrollable Area */}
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
                                <span className="text-[10px] font-mono text-gray-400">Satış</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Verification & Refresh */}
            <div className="flex items-center gap-4 pl-4 border-l border-gray-100 shrink-0">
               <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-full border border-gray-100">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-500" />
                  <span className="text-[10px] font-bold text-gray-600 uppercase">Piyasa Doğrulamalı</span>
               </div>
               
               <button 
                onClick={onRefresh}
                disabled={loading}
                className="flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-4 py-1.5 rounded-full transition-all disabled:opacity-50 text-xs font-bold shadow-md hover:shadow-gold-100"
               >
                 <RefreshCcw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
                 {loading ? 'Güncelleniyor' : 'Yenile'}
               </button>
            </div>
        </div>
    </div>
  );
};

export default LivePrices;
