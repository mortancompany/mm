
import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink, Diamond, Sparkles, Navigation, ShieldCheck } from 'lucide-react';

const StoreLocator: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-40 bg-[#fdfcfb] relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[800px] h-[800px] bg-gold-600/5 rounded-full blur-[180px] top-1/4 left-1/4"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          <div className="space-y-16">
            <div>
              <div className="inline-flex items-center gap-4 px-6 py-2.5 bg-gold-500/5 border border-gold-500/20 rounded-full mb-8">
                <Navigation className="h-4 w-4 text-gold-600" />
                <span className="text-[10px] font-black text-gold-600 uppercase tracking-[0.5em]">Fiziksel Mağazamız</span>
              </div>
              
              <h2 className="text-5xl lg:text-7xl font-serif font-bold text-charcoal leading-tight mb-8">
                Işığın <br/> 
                <span className="text-gold-500 italic">Merkezine</span>
                <span className="block mt-2 font-sans font-light text-2xl text-gray-400 tracking-wider">Davetlisiniz</span>
              </h2>
              
              <p className="text-gray-500 text-xl leading-relaxed font-light italic border-l-2 border-gold-500/20 pl-8">
                "Ankara'nın kalbinde, tarihin ve zanaatın buluştuğu eşsiz showroom'umuzda sizi bekliyoruz."
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {[
                { 
                  icon: <MapPin className="h-6 w-6" />, 
                  title: "Adresimiz", 
                  content: "Haci Bayram Mah. Anafartalar Caddesi No: 38E Altındağ, Ankara"
                },
                { 
                  icon: <Clock className="h-6 w-6" />, 
                  title: "Ziyaret Saatleri", 
                  content: "Pazartesi - Cumartesi: 09:30 - 19:30 | Pazar: Kapalı"
                }
              ].map((item, idx) => (
                <div 
                  key={idx}
                  className="group relative p-10 bg-white rounded-[3rem] border border-gray-100 hover:border-gold-500/50 transition-all duration-700 shadow-sm hover:shadow-xl"
                >
                  <div className="flex gap-8 items-center">
                    <div className="w-16 h-16 bg-gray-50 border border-gold-500/10 rounded-2xl flex items-center justify-center text-gold-600 group-hover:bg-gold-500 group-hover:text-white transition-all shadow-sm">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-charcoal mb-2 group-hover:text-gold-600 transition-colors">{item.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-10 border-t border-gray-100">
              <a 
                href="tel:+903125550000" 
                className="flex-1 flex items-center justify-center gap-4 bg-gray-900 text-white px-8 py-5 rounded-2xl font-bold hover:bg-gold-600 transition-all"
              >
                <Phone className="h-5 w-5" />
                <span>+90 (312) 555 00 00</span>
              </a>
              <a 
                href="mailto:info@erendurmus.com" 
                className="flex-1 flex items-center justify-center gap-4 bg-white border border-gray-200 text-charcoal px-8 py-5 rounded-2xl font-bold hover:bg-gray-50 transition-all"
              >
                <Mail className="h-5 w-5 text-gold-600" />
                <span>Bize Yazın</span>
              </a>
            </div>
          </div>

          <div className="relative group">
             <div className="relative z-10 aspect-square rounded-[4rem] overflow-hidden border-[12px] border-white shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" 
                  alt="Showroom Location" 
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-[2000ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/20 via-transparent to-transparent opacity-60"></div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="relative bg-white p-8 rounded-[3rem] shadow-2xl flex flex-col items-center">
                      <div className="w-14 h-14 bg-gold-500 rounded-full flex items-center justify-center text-white mb-3">
                         <MapPin className="h-7 w-7" />
                      </div>
                      <p className="font-serif font-bold text-charcoal text-base">EREN DURMUŞ</p>
                   </div>
                </div>
             </div>
             <div className="absolute -inset-8 border-2 border-gold-500/10 rounded-[5rem] -z-10 group-hover:-inset-12 transition-all duration-1000"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StoreLocator;
