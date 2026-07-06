
import React from 'react';
import { Droplet, Wind, Shield, RefreshCw } from 'lucide-react';

const JewelryCare: React.FC = () => {
  const tips = [
    {
      icon: <Droplet className="h-6 w-6" />,
      title: "Su ve Parfümden Koruyun",
      desc: "Takılarınızı parfümlendikten sonra takın. Klorlu su ve deniz suyu altın rengine zarar verebilir."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Ayrı Saklayın",
      desc: "Mücevherler birbirini çizebilir. Her birini kendi Eren Durmuş kutusunda veya ayrı bölmelerde saklayın."
    },
    {
      icon: <RefreshCw className="h-6 w-6" />,
      title: "Periyodik Kontrol",
      desc: "Pırlanta tırnaklarının gevşemediğinden emin olmak için yılda bir kez mağazamızda ücretsiz kontrol yaptırın."
    },
    {
      icon: <Wind className="h-6 w-6" />,
      title: "Hafif Temizlik",
      desc: "Işıltısını kaybeden altınlarınızı yumuşak bir diş fırçası ve ılık sabunlu suyla nazikçe silebilirsiniz."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gold-50 rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/3">
            <h2 className="text-xs font-bold text-gold-600 uppercase tracking-[0.3em] mb-4">Bakım & Servis</h2>
            <h3 className="text-4xl font-serif font-bold text-gray-900 mb-6 leading-tight">Mücevherinizin <br/> Işıltısı Daim Olsun</h3>
            <p className="text-gray-600 mb-8">Eren Durmuş'tan aldığınız her ürün, nesiller boyu parlaması için bizim güvencemiz altındadır.</p>
            <button className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-black transition-all">Bakım Randevusu Al</button>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {tips.map((tip, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-gold-100 hover:shadow-xl transition-all group">
                <div className="w-12 h-12 bg-gold-50 rounded-lg flex items-center justify-center text-gold-600 mb-6 group-hover:bg-gold-500 group-hover:text-white transition-colors">
                  {tip.icon}
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">{tip.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JewelryCare;
