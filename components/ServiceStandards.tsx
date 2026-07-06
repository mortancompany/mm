
import React from 'react';
import { 
  ShieldCheck, 
  Truck, 
  Sparkles, 
  Clock, 
  ArrowLeft, 
  Diamond, 
  CheckCircle2, 
  Award,
  Globe,
  Star
} from 'lucide-react';
import JewelryCare from './JewelryCare';

interface ServiceStandardsProps {
  onClose: () => void;
}

const ServiceStandards: React.FC<ServiceStandardsProps> = ({ onClose }) => {
  const standards = [
    {
      id: "01",
      icon: <ShieldCheck className="h-10 w-10" />,
      title: "Uluslararası Sertifikasyon",
      desc: "Eren Durmuş bünyesindeki her pırlanta, GIA (Gemological Institute of America) ve HRD Antwerp laboratuvarlarından onaylı kimlik kartlarıyla sunulur. Yatırımınızın değeri, küresel standartlarda mühürlenir.",
      features: ["Mikroskobik Lazer Yazısı", "4C Analiz Raporu", "Dijital Doğrulama"],
      image: "https://images.unsplash.com/photo-1615655406736-b37c4fabf923?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "02",
      icon: <Truck className="h-10 w-10" />,
      title: "Tam Sigortalı VIP Lojistik",
      desc: "Mücevheriniz kapınıza ulaşana kadar Eren Durmuş ve global sigorta ortaklarımızın %100 güvencesi altındadır. Özel kurye sistemimizle Türkiye'nin her noktasına güvenli teslimat sağlıyoruz.",
      features: ["Zırhlı Paketleme", "Anlık GPS Takibi", "Kişiye Özel Teslimat"],
      image: "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "03",
      icon: <Clock className="h-10 w-10" />,
      title: "Nesiller Boyu Bakım",
      desc: "Mücevheriniz ilk günkü ışıltısını korusun diye; temizleme, parlatma ve tırnak kontrolü gibi tüm servis işlemlerini ömür boyu ücretsiz olarak Eren Durmuş atölyelerinde gerçekleştiriyoruz.",
      features: ["Ücretsiz Ultrasonik Temizlik", "Yıllık Ekspertiz", "Boyut Ayarı"],
      image: "https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "04",
      icon: <Sparkles className="h-10 w-10" />,
      title: "Atölye Mükemmelliği",
      desc: "Koleksiyonumuzdaki her parça, 3D modelleme sonrası usta sadekarlarımızın ellerinde şekillenir. Modern teknoloji ile geleneksel el sanatını tek bir potada eritiyoruz.",
      features: ["Kişiye Özel Tasarım", "Hassas Taş Dizimi", "18-22 Ayar İşçilik"],
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="min-h-screen bg-white relative flex flex-col font-sans overflow-x-hidden">
      {/* Cinematic Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold-50 rounded-full blur-[150px] opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold-100/30 rounded-full blur-[120px] opacity-40"></div>
      </div>

      {/* Luxury Navigation Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 h-24 shrink-0 px-10 flex justify-between items-center relative z-[60] sticky top-0 shadow-sm">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 bg-gray-900 flex items-center justify-center rounded-2xl shadow-xl transition-transform hover:rotate-12">
             <Diamond className="h-6 w-6 text-gold-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-gray-900 uppercase tracking-widest text-base">Eren Durmuş</span>
            <span className="text-[10px] text-gold-600 font-black uppercase tracking-[0.4em]">Kurumsal Standartlar</span>
          </div>
        </div>
        
        <button 
          onClick={onClose}
          className="group flex items-center gap-4 text-gray-400 hover:text-gray-900 transition-all font-black text-[10px] uppercase tracking-[0.3em] bg-gray-50 px-8 py-3 rounded-full border border-gray-200"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Anasayfa
        </button>
      </header>

      {/* Hero Section for Standards */}
      <section className="relative z-10 pt-24 pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-gold-50 border border-gold-200 rounded-full mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Award className="h-4 w-4 text-gold-600" />
            <span className="text-[10px] font-black text-gold-600 uppercase tracking-[0.3em]">Mükemmeliyet Mührü</span>
          </div>
          <h1 className="text-6xl lg:text-8xl font-serif font-bold text-gray-900 mb-8 leading-tight tracking-tighter">
            Lüksün Sessiz <br/> <span className="text-gold-500 italic">Güvencesi</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed font-light italic">
            "Bizim için her mücevher bir sözdür; kaliteye, güvene ve sonsuz zarafete verilen bir söz."
          </p>
        </div>
      </section>

      {/* Main Content Sections */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pb-20 space-y-40">
        {standards.map((std, index) => (
          <div 
            key={std.id} 
            className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-24 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''} animate-in fade-in slide-in-from-bottom-12 duration-1000`}
          >
            {/* Visual Part */}
            <div className="lg:w-1/2 relative">
               <div className="absolute -inset-4 bg-gold-200/20 blur-2xl rounded-[3rem] -z-10"></div>
               <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border border-white">
                  <img src={std.image} alt={std.title} className="w-full h-full object-cover transition-transform duration-[2000ms] hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 to-transparent"></div>
                  <div className="absolute bottom-12 left-12">
                     <span className="text-8xl font-serif font-bold text-white/20 tracking-tighter">{std.id}</span>
                  </div>
               </div>
            </div>

            {/* Content Part */}
            <div className="lg:w-1/2 space-y-10">
               <div className="flex flex-col gap-4">
                  <div className="w-20 h-20 bg-gray-950 rounded-3xl flex items-center justify-center text-gold-400 shadow-2xl mb-4 group-hover:rotate-12 transition-transform">
                     {std.icon}
                  </div>
                  <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 leading-tight">
                    {std.title}
                  </h2>
               </div>
               
               <p className="text-gray-500 text-xl leading-relaxed font-light">
                 {std.desc}
               </p>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {std.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100 transition-all hover:bg-white hover:shadow-xl hover:border-gold-100 group">
                       <CheckCircle2 className="h-5 w-5 text-gold-500 transition-transform group-hover:scale-125" />
                       <span className="text-sm font-bold text-gray-700 tracking-tight">{feat}</span>
                    </div>
                  ))}
               </div>

               <div className="pt-8 flex items-center gap-8">
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-gold-300 to-transparent"></div>
                  <Globe className="h-5 w-5 text-gold-300 animate-spin-slow" />
                  <div className="h-[1px] flex-1 bg-gradient-to-l from-gold-300 to-transparent"></div>
               </div>
            </div>
          </div>
        ))}
      </main>

      {/* Jewelry Care Section Integrated into Standards */}
      <div className="relative z-10">
        <JewelryCare />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pb-40">
        {/* Closing Professional Statement */}
        <div className="text-center bg-gray-950 text-white rounded-[4rem] p-16 md:p-32 shadow-2xl relative overflow-hidden group">
           {/* Background Glow */}
           <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 blur-[100px] -mr-48 -mt-48 transition-opacity group-hover:opacity-100 opacity-50"></div>
           
           <div className="relative z-10 max-w-4xl mx-auto">
             <Diamond className="h-16 w-16 text-gold-500 mx-auto mb-12 opacity-50" />
             <h3 className="text-4xl md:text-6xl font-serif font-bold mb-10 leading-tight">
                "Bizim İçin Zarafet, <br/> <span className="text-gold-500 italic">Dürüstlüktür.</span>"
             </h3>
             <p className="text-gray-400 text-xl md:text-2xl leading-relaxed font-light mb-16">
                Eren Durmuş, 1995'ten bu yana sadece bir kuyumcu değil, ailenizin nesiller boyu sürecek mücevher danışmanıdır. Her standartımız, sizin mutluluğunuz için tasarlandı.
             </p>
             <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full border border-gold-500/50 flex items-center justify-center text-gold-500">
                      <Star className="h-6 w-6" />
                   </div>
                   <div className="text-left">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gold-500">Müşteri Puanı</p>
                      <p className="text-xl font-bold">4.9 / 5.0</p>
                   </div>
                </div>
                <div className="h-12 w-[1px] bg-white/10 hidden sm:block"></div>
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full border border-gold-500/50 flex items-center justify-center text-gold-500">
                      <ShieldCheck className="h-6 w-6" />
                   </div>
                   <div className="text-left">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gold-500">Güvenilirlik</p>
                      <p className="text-xl font-bold">Uluslararası Onaylı</p>
                   </div>
                </div>
             </div>
           </div>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="relative z-10 py-12 border-t border-gray-100 text-center">
         <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.8em] ml-[0.8em]">
           EREN DURMUŞ • THE SEAL OF EXCELLENCE
         </p>
      </footer>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default ServiceStandards;
