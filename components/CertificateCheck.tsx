
import React from 'react';
import { 
  Search, 
  ShieldCheck, 
  Globe, 
  CheckCircle, 
  Diamond, 
  Microscope, 
  FileCheck, 
  QrCode,
  Lock,
  Zap,
  Award
} from 'lucide-react';

const CertificateCheck: React.FC = () => {
  return (
    <section className="py-32 bg-[#fcfcfc] relative overflow-hidden">
      {/* Background Ambience - Lab-like precision patterns */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#d48d1e" strokeWidth="0.1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold-200/10 rounded-full blur-[150px] -mr-96 -mt-48"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left: The Digital Passport / Certificate Visual */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative group">
              {/* Card Glow Background */}
              <div className="absolute -inset-10 bg-gradient-to-tr from-gold-500/10 via-transparent to-blue-500/5 rounded-[4rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
              
              <div className="relative bg-white rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden transform group-hover:-rotate-1 transition-transform duration-700">
                {/* Certificate Header */}
                <div className="bg-gray-900 p-8 text-white flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gold-500 rounded-xl flex items-center justify-center">
                      <ShieldCheck className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-sm tracking-widest uppercase">Eren Durmuş Trust</h4>
                      <p className="text-[9px] text-gold-400 font-black uppercase tracking-[0.3em]">Gemological Passport</p>
                    </div>
                  </div>
                  <QrCode className="h-10 w-10 text-white/20" />
                </div>

                {/* Scan Line Animation */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-scan z-20"></div>

                <div className="p-10 space-y-8">
                  <div className="flex items-start gap-5">
                    <div className="p-4 bg-gold-50 rounded-2xl">
                      <Diamond className="h-8 w-8 text-gold-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Taş Kimliği</span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-black uppercase">Onaylı</span>
                      </div>
                      <h5 className="text-xl font-bold text-gray-900">0.72ct Brilliant Cut GIA</h5>
                      <p className="text-xs text-gray-500 mt-1">Lazer Yazı: GIA 2345678910</p>
                    </div>
                  </div>

                  <div className="space-y-4 py-6 border-y border-gray-50">
                    {[
                      { label: "Kesim Kalitesi", val: "Excellent", icon: <Zap className="h-3.5 w-3.5" /> },
                      { label: "Renk Derecesi", val: "E (Buz Beyazı)", icon: <Award className="h-3.5 w-3.5" /> },
                      { label: "Berraklık", val: "VVS1 (Kusursuz)", icon: <Search className="h-3.5 w-3.5" /> }
                    ].map((row, i) => (
                      <div key={i} className="flex justify-between items-center group/row">
                        <div className="flex items-center gap-2 text-gray-400 group-hover/row:text-gray-900 transition-colors">
                          <span className="text-gold-500">{row.icon}</span>
                          <span className="text-xs font-bold uppercase tracking-wider">{row.label}</span>
                        </div>
                        <span className="text-sm font-mono font-black text-gray-900">{row.val}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <button className="w-full bg-gray-50 hover:bg-gold-500 hover:text-white text-gray-900 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 border border-gray-100">
                      <Globe className="h-4 w-4" /> Global Kaydı Sorgula
                    </button>
                  </div>
                </div>

                {/* Security Footer */}
                <div className="bg-gray-50 px-10 py-6 flex justify-around opacity-50">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/GIA_Logo.svg/2560px-GIA_Logo.svg.png" alt="GIA" className="h-6 grayscale object-contain" />
                  <img src="https://hrdantwerp.com/wp-content/themes/hrd-antwerp/assets/images/logo-hrd-antwerp.svg" alt="HRD" className="h-6 grayscale object-contain" />
                </div>
              </div>

              {/* Decorative Floating Elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white rounded-3xl shadow-2xl flex flex-col items-center justify-center text-center p-4 border border-gray-50 hidden md:flex animate-bounce-slow">
                 <Lock className="h-8 w-8 text-gold-500 mb-2" />
                 <p className="text-[8px] font-black uppercase tracking-widest text-gray-900 leading-tight">Mühürlü <br/> Güvenlik</p>
              </div>
            </div>
          </div>

          {/* Right: Content & Trust Factors */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 px-6 py-2 bg-white border border-gold-200 rounded-full mb-8 shadow-sm">
                <Microscope className="h-4 w-4 text-gold-600" />
                <span className="text-[10px] font-black text-gold-600 uppercase tracking-[0.4em]">Gemoloji ve Otantisite</span>
              </div>
              
              <h2 className="text-5xl lg:text-7xl font-serif font-bold text-gray-900 mb-8 leading-[1.1] tracking-tighter">
                Gerçekliğin <br/> <span className="text-gold-500 italic">Sarsılmaz Mührü</span>
              </h2>
              
              <p className="text-xl text-gray-500 leading-relaxed font-light mb-12 italic">
                "Pırlanta bir yatırım, duygu ise bir mirastır. Eren Durmuş seçkileri, her iki değeri de uluslararası otoritelerin onayıyla koruma altına alır."
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="space-y-6">
                  <div className="flex gap-5 group">
                    <div className="shrink-0 w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gold-500 shadow-lg border border-gray-100 group-hover:bg-gold-500 group-hover:text-white transition-all">
                      <FileCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">GIA / HRD Standartı</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">Sadece dünyanın en prestijli laboratuvarlarından onaylı taşlar.</p>
                    </div>
                  </div>
                  <div className="flex gap-5 group">
                    <div className="shrink-0 w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gold-500 shadow-lg border border-gray-100 group-hover:bg-gold-500 group-hover:text-white transition-all">
                      <Zap className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Mikro-Lazer Yazı</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">Taşın kemer kısmındaki mikroskobik seri numarası ile tam eşleşme.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-5 group">
                    <div className="shrink-0 w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gold-500 shadow-lg border border-gray-100 group-hover:bg-gold-500 group-hover:text-white transition-all">
                      <CheckCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Ömür Boyu Garanti</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">Taş düşmesi ve montür hatalarına karşı süresiz Eren Durmuş güvencesi.</p>
                    </div>
                  </div>
                  <div className="flex gap-5 group">
                    <div className="shrink-0 w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gold-500 shadow-lg border border-gray-100 group-hover:bg-gold-500 group-hover:text-white transition-all">
                      <Search className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Şeffaf Ekspertiz</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">Dilediğiniz zaman laboratuvar veritabanı üzerinden anlık doğrulama.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-5 pt-8 border-t border-gray-100">
                <button className="bg-gray-900 text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-gold-600 transition-all shadow-xl">
                  Sertifika Sorgulama
                </button>
                <div className="flex items-center gap-4 px-6 py-2 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
                   <CheckCircle className="h-4 w-4" />
                   <span className="text-[10px] font-black uppercase tracking-widest">Global Hall of Trust Member</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(600px); opacity: 0; }
        }
        .animate-scan {
          animation: scan 3s infinite ease-in-out;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s infinite ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default CertificateCheck;
