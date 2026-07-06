
import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Info, 
  Moon, 
  Sun, 
  Flame, 
  Wind, 
  Droplets, 
  Target, 
  ShieldCheck, 
  HeartPulse,
  X,
  Diamond
} from 'lucide-react';

interface Birthstone {
  month: string;
  stone: string;
  meaning: string;
  color: string;
  textColor: string;
  desc: string;
  element: 'Ateş' | 'Toprak' | 'Hava' | 'Su';
  zodiac: string;
  traits: string[];
  history: string;
}

const BIRTHSTONES: Birthstone[] = [
  { 
    month: 'Ocak', stone: 'Garnet', meaning: 'Sadakat ve Vitalite', color: 'bg-red-900', textColor: 'text-red-900', 
    element: 'Ateş', zodiac: 'Oğlak', traits: ['Güç', 'Azim', 'Tutku'],
    desc: 'Garnet, negatif enerjiyi pozitif enerjiye dönüştürme gücüyle bilinir. Bedene canlılık verirken ruhu dengeler.',
    history: 'Antik çağlarda yolcuların yollarını aydınlatması için yanlarında taşıdığı kutsal bir taştır.'
  },
  { 
    month: 'Şubat', stone: 'Ametist', meaning: 'Huzur ve Ruhsal Denge', color: 'bg-purple-700', textColor: 'text-purple-700', 
    element: 'Hava', zodiac: 'Kova', traits: ['Berraklık', 'Sezgi', 'Korunma'],
    desc: 'Zihni sakinleştirir, uykuyu düzenler ve sezgisel yetenekleri güçlendirir. Meditasyonun vazgeçilmezidir.',
    history: 'Yunan mitolojisinde sarhoşluğu önleyen ve zihni her daim dinç tutan bilge taşı olarak geçer.'
  },
  { 
    month: 'Mart', stone: 'Akuamarin', meaning: 'Cesaret ve Dinginlik', color: 'bg-blue-200', textColor: 'text-blue-400', 
    element: 'Su', zodiac: 'Balık', traits: ['Güven', 'Huzur', 'İletişim'],
    desc: 'Denizlerin enerjisini taşır. Stresi azaltır, zihni gereksiz korkulardan arındırarak cesaret aşılar.',
    history: 'Denizciler tarafından asırlar boyunca fırtınalardan korunmak için tılsım olarak kullanılmıştır.'
  },
  { 
    month: 'Nisan', stone: 'Pırlanta', meaning: 'Sonsuz Aşk ve Yenilmezlik', color: 'bg-gray-100', textColor: 'text-gray-400', 
    element: 'Toprak', zodiac: 'Koç', traits: ['Safiyet', 'Işıltı', 'Dayanıklılık'],
    desc: 'Sertlik derecesi en yüksek olan taştır. Zihin, beden ve ruh arasındaki tam uyumu ve mutlak saflığı temsil eder.',
    history: 'Yunanca "adamas" (yenilmez) kelimesinden gelir; gücün ve sarsılmaz sevginin ebedi sembolüdür.'
  },
  { 
    month: 'Mayıs', stone: 'Zümrüt', meaning: 'Bereket ve Koşulsuz Sevgi', color: 'bg-green-800', textColor: 'text-green-800', 
    element: 'Toprak', zodiac: 'Boğa', traits: ['Bilgelik', 'Sadakat', 'Sabır'],
    desc: 'Kalp çakrasını açar, umudu tazeler. İlişkilerde sadakati ve anlayışı güçlendiren, ruhu iyileştiren bir enerjisi vardır.',
    history: 'Kleopatra’nın en sevdiği taştır ve antik Mısır’da yeniden doğuşun sembolü olarak kabul edilirdi.'
  },
  { 
    month: 'Haziran', stone: 'İnci', meaning: 'Saflık ve İçsel Zerafet', color: 'bg-orange-50', textColor: 'text-orange-300', 
    element: 'Su', zodiac: 'İkizler', traits: ['Naiflik', 'Dürüstlük', 'Dişillik'],
    desc: 'Suların derinliklerinden gelen inci, sahibine dinginlik ve iç huzur verir. Kişinin özündeki zarafeti dışarı yansıtır.',
    history: 'Canlı bir varlıktan çıkan tek mücevherdir; bu yüzden hayatın mucizesini ve dönüşümünü temsil eder.'
  },
  { 
    month: 'Temmuz', stone: 'Yakup', meaning: 'Tutku ve Yaşam Gücü', color: 'bg-red-600', textColor: 'text-red-600', 
    element: 'Ateş', zodiac: 'Yengeç', traits: ['Liderlik', 'Şans', 'Cesaret'],
    desc: 'Kalbi ısıtır, cesareti artırır. Tutkulu bir yaşam sürmek isteyenlerin taşıdır; fiziksel ve ruhsal yorgunluğu alır.',
    history: 'Sanskritçede "Ratnaraj" (Değerli Taşların Kralı) olarak anılır ve kralların otorite simgesidir.'
  },
  { 
    month: 'Ağustos', stone: 'Peridot', meaning: 'Neşe ve Kişisel Gelişim', color: 'bg-lime-500', textColor: 'text-lime-600', 
    element: 'Toprak', zodiac: 'Aslan', traits: ['Mutluluk', 'Bağışlama', 'Işık'],
    desc: 'Güneşin ışıltısını taşır. Kıskançlık ve öfke gibi düşük frekanslı duyguları temizler, yerini neşe ve berekete bırakır.',
    history: 'Sadece güneş ışığında değil, yapay ışıkta da yeşil parladığı için "Akşam Zümrüdü" olarak da bilinir.'
  },
  { 
    month: 'Eylül', stone: 'Safir', meaning: 'Bilgelik ve İlahi Korunma', color: 'bg-blue-900', textColor: 'text-blue-900', 
    element: 'Hava', zodiac: 'Başak', traits: ['Dürüstlük', 'Odak', 'Disiplin'],
    desc: 'Zihinsel odaklanmayı artırır, spiritüel farkındalık sağlar. Sadakat ve dürüstlük erdemlerini güçlendirir.',
    history: 'Antik İran’da dünyanın dev bir safir üzerinde durduğuna ve gökyüzünün maviliğini ondan aldığına inanılırdı.'
  },
  { 
    month: 'Ekim', stone: 'Opal', meaning: 'Umut ve Yaratıcı Enerji', color: 'bg-pink-100', textColor: 'text-pink-400', 
    element: 'Su', zodiac: 'Terazi', traits: ['İlham', 'Özgürlük', 'Gizem'],
    desc: 'Işık oyunlarıyla tüm renkleri barındırır. Hayal gücünü serbest bırakır, duyguları serbestçe ifade etmeye yardımcı olur.',
    history: 'Romalılar opali saflığın, umudun ve sevginin en kutsal taşı olarak onurlandırmışlardır.'
  },
  { 
    month: 'Kasım', stone: 'Sitrin', meaning: 'Zenginlik ve Özgüven', color: 'bg-yellow-500', textColor: 'text-yellow-600', 
    element: 'Ateş', zodiac: 'Akrep', traits: ['Başarı', 'Cömertlik', 'Işıltı'],
    desc: 'Bolluk ve bereketi çeker. Özgüveni artırır, karamsarlığı yok eder. Negatif enerjiyi depolamaz, direkt olarak dönüştürür.',
    history: '"Tüccar Taşı" olarak bilinir; kasalarda ve cüzdanlarda parayı çoğaltması için saklanırdı.'
  },
  { 
    month: 'Aralık', stone: 'Turkuaz', meaning: 'Şifa ve Ruhsal Rehberlik', color: 'bg-teal-500', textColor: 'text-teal-600', 
    element: 'Su', zodiac: 'Yay', traits: ['İyileşme', 'Bilgelik', 'Şans'],
    desc: 'Binlerce yıldır koruyucu tılsım olarak kullanılır. Bağışıklığı güçlendirir, ruh ve beden arasında köprü kurar.',
    history: 'Türkler tarafından savaşlarda galibiyet getirmesi ve nazardan koruması için atların başlıklarına takılırdı.'
  },
];

interface BirthstoneGuideProps {
  onClose?: () => void;
}

const BirthstoneGuide: React.FC<BirthstoneGuideProps> = ({ onClose }) => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const stone = BIRTHSTONES[selectedMonth];

  const getElementIcon = (element: string) => {
    switch (element) {
      case 'Ateş': return <Flame className="h-5 w-5 text-orange-500" />;
      case 'Su': return <Droplets className="h-5 w-5 text-blue-500" />;
      case 'Toprak': return <Sun className="h-5 w-5 text-emerald-600" />;
      case 'Hava': return <Wind className="h-5 w-5 text-gray-400" />;
      default: return <Sparkles className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] relative flex flex-col font-sans">
      {/* Standalone Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-gray-100 h-20 shrink-0 px-8 flex justify-between items-center relative z-[60] sticky top-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gold-500 flex items-center justify-center rounded-xl shadow-lg">
             <Moon className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-gray-900 uppercase tracking-widest text-sm">Eren Durmuş</span>
            <span className="text-[9px] text-gold-600 font-bold uppercase tracking-[0.2em]">Kozmik Rehber</span>
          </div>
        </div>
        {onClose && (
          <button 
            onClick={onClose}
            className="group flex items-center gap-3 text-gray-400 hover:text-gray-900 transition-all font-black text-[10px] uppercase tracking-widest"
          >
            Mağazaya Dön <X className="h-5 w-5 group-hover:rotate-90 transition-transform" />
          </button>
        )}
      </header>

      {/* Main Experience */}
      <main className="flex-1 flex flex-col items-center py-12 px-6 lg:px-20 relative overflow-hidden">
        
        {/* Dynamic Aura Glow */}
        <div className={`fixed inset-0 pointer-events-none transition-all duration-1000 opacity-[0.05] ${stone.color}`}></div>
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full blur-[180px] opacity-[0.08] transition-all duration-1000 ${stone.color}`}></div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="text-center mb-16 animate-in fade-in slide-in-from-top-12 duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm border border-gold-200 rounded-full mb-6">
              <Sparkles className="h-4 w-4 text-gold-600 animate-pulse" />
              <span className="text-[10px] font-black text-gold-600 uppercase tracking-[0.2em]">Kozmik Enerji & Zerafet</span>
            </div>
            <h2 className="text-5xl lg:text-7xl font-serif font-bold text-gray-900 mb-6 leading-tight">Doğum Ayınızın <br/> <span className="text-gold-600 italic">Gizemli Gücü</span></h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
              Ruhunuzun derinliklerinde yatan enerjiyi keşfedin. Doğum ayınızı seçerek size eşlik eden tılsımlı taşı inceleyin.
            </p>
          </div>

          {/* Month Navigator */}
          <div className="bg-white/80 backdrop-blur-xl rounded-[3rem] p-6 md:p-10 border border-gray-100 shadow-[0_30px_60px_rgba(0,0,0,0.03)] mb-12">
            <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-12 gap-3 md:gap-4">
              {BIRTHSTONES.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedMonth(index)}
                  className={`group relative flex flex-col items-center p-4 rounded-[2rem] transition-all duration-500 ${
                    selectedMonth === index 
                    ? 'bg-white shadow-2xl scale-110 z-10 border border-gold-200' 
                    : 'hover:bg-white/40 opacity-40 hover:opacity-100'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full ${item.color} mb-3 border-2 border-white shadow-inner transition-transform group-hover:scale-110`}></div>
                  <span className={`text-[10px] font-black uppercase tracking-tighter ${selectedMonth === index ? 'text-gray-900' : 'text-gray-400'}`}>
                    {item.month}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Result Section */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-stretch mb-20">
            
            {/* Visual Part */}
            <div className="lg:col-span-2 relative flex items-center justify-center animate-in zoom-in-95 duration-1000">
               <div className="relative w-full aspect-square max-w-md bg-white rounded-[4rem] p-12 shadow-[0_60px_100px_-20px_rgba(0,0,0,0.08)] border border-gray-50 overflow-hidden group">
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full rounded-full opacity-10 animate-ping transition-all duration-1000 ${stone.color}`}></div>
                  
                  <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
                     <Moon className={`h-12 w-12 mb-8 opacity-20 ${stone.textColor}`} />
                     <p className="text-gold-600 font-serif italic text-2xl mb-2 tracking-wide">Kozmik Cevher</p>
                     <h3 className="text-6xl md:text-7xl font-serif font-bold text-gray-900 tracking-tight mb-8">{stone.stone}</h3>
                     <div className="flex gap-2 mb-10">
                        {stone.traits.map((trait, i) => (
                          <span key={i} className="text-[10px] font-black uppercase tracking-widest bg-gray-50 px-4 py-2 rounded-full text-gray-500 border border-gray-100">
                            {trait}
                          </span>
                        ))}
                     </div>
                     <div className={`w-24 h-1.5 rounded-full ${stone.color} opacity-40 shadow-sm`}></div>
                  </div>
               </div>
            </div>

            {/* Info Part */}
            <div className="lg:col-span-3 flex flex-col justify-center space-y-10 p-4 lg:p-10 animate-in slide-in-from-right-12 duration-1000">
              <div className="space-y-10">
                
                <div className="animate-in fade-in slide-in-from-left duration-700">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="p-4 bg-white rounded-3xl shadow-xl border border-gold-50">
                      <HeartPulse className={`h-8 w-8 ${stone.textColor}`} />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-gold-600 uppercase tracking-[0.4em]">Anlamı ve Spiritüel Gücü</h4>
                      <p className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-2">{stone.meaning}</p>
                    </div>
                  </div>
                  <p className="text-gray-500 text-2xl leading-relaxed font-medium font-serif italic">
                    "{stone.desc}"
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="p-8 bg-white/50 backdrop-blur-sm rounded-[2.5rem] border border-gray-100 group hover:bg-white hover:shadow-2xl transition-all duration-500">
                     <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-white rounded-2xl shadow-sm border border-gold-50">
                          {getElementIcon(stone.element)}
                        </div>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Kozmik Element</span>
                     </div>
                     <p className="text-3xl font-serif font-bold text-gray-900">{stone.element}</p>
                  </div>
                  
                  <div className="p-8 bg-white/50 backdrop-blur-sm rounded-[2.5rem] border border-gray-100 group hover:bg-white hover:shadow-2xl transition-all duration-500">
                     <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-white rounded-2xl shadow-sm border border-gold-50">
                          <Target className="h-6 w-6 text-indigo-500" />
                        </div>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Uyumlu Burç</span>
                     </div>
                     <p className="text-3xl font-serif font-bold text-gray-900">{stone.zodiac}</p>
                  </div>
                </div>

                <div className="p-10 bg-gold-50/40 rounded-[3rem] border border-gold-100 relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-6 opacity-[0.05] group-hover:rotate-12 transition-transform duration-700">
                     <ShieldCheck className="h-16 w-16 text-gold-600" />
                   </div>
                   <h5 className="text-xs font-black text-gold-600 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                      <Info className="h-4 w-4" /> Mücevher Arşivi: Tarihçe
                   </h5>
                   <p className="text-gray-700 leading-relaxed italic text-lg">
                      {stone.history}
                   </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-8 pt-8">
                <button className="w-full sm:w-auto flex items-center justify-center gap-4 bg-gray-900 text-white px-12 py-6 rounded-2xl font-bold hover:bg-gold-500 transition-all group shadow-[0_20px_40px_rgba(0,0,0,0.1)] hover:shadow-gold-500/20">
                  {stone.stone} Koleksiyonunu Gör <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </button>
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-gold-100">
                      <Diamond className="h-5 w-5 text-gold-500" />
                   </div>
                   <p className="text-[9px] text-gray-400 font-black uppercase tracking-[0.2em] leading-tight">
                      Eren Durmuş <br/> <span className="text-gold-600">Sertifikalı Doğal Taş</span>
                   </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Trust Indicator */}
      <div className="fixed bottom-10 left-10 hidden xl:flex items-center gap-4 bg-white/70 backdrop-blur-md p-4 rounded-[1.5rem] border border-white/50 shadow-2xl">
         <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center text-gold-400">
           <Moon className="h-5 w-5" />
         </div>
         <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">
           Kozmik <br/> <span className="text-gold-500">Rehberlik</span>
         </p>
      </div>
    </div>
  );
};

export default BirthstoneGuide;
