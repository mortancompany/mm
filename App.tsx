
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LivePrices from './components/LivePrices';
import ProductList from './components/ProductList';
import Features from './components/Features';
import BlogSection from './components/BlogSection';
import Testimonials from './components/Testimonials';
import AppointmentModal from './components/AppointmentModal';
import AIAssistant from './components/AIAssistant';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import GoldCalculator from './components/GoldCalculator';
import WorkshopSection from './components/WorkshopSection';
import StoreLocator from './components/StoreLocator';
import DiamondEducation from './components/DiamondEducation';
import GiftFinder from './components/GiftFinder';
import JewelryCare from './components/JewelryCare';
import CertificateCheck from './components/CertificateCheck';
import BirthstoneGuide from './components/BirthstoneGuide';
import RingSizer from './components/RingSizer';
import SectionDivider from './components/SectionDivider';
import ServiceStandards from './components/ServiceStandards';
import Checkout from './components/Checkout';
import CustomCursor from './components/CustomCursor';
import { MarketRate, CartItem, Product } from './types';
import { INITIAL_RATES } from './constants';
import { CheckCircle, XCircle } from 'lucide-react';

type ViewState = 'store' | 'admin-login' | 'admin-dashboard' | 'gift-finder' | 'birthstone-guide' | 'gold-calculator' | 'service-standards' | 'diamond-education' | 'ring-sizer' | 'checkout';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('store');
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paymentStatus, setPaymentStatus] = useState<'success' | 'error' | null>(null);
  
  const [rates] = useState<MarketRate[]>(INITIAL_RATES);
  const [isRatesLoading] = useState(false);
  const [lastUpdate] = useState<string>(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));

  /**
   * BANKA DÖNÜŞ KONTROLÜ
   * Kullanıcı banka sayfasından geri geldiğinde URL parametrelerini kontrol eder.
   */
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get('payment');
    
    if (status === 'success') {
      setPaymentStatus('success');
      setCart([]); // Sepeti boşalt
      // URL'yi temizle (payment=success kısmını sil)
      window.history.replaceState({}, document.title, "/");
    } else if (status === 'error') {
      setPaymentStatus('error');
      window.history.replaceState({}, document.title, "/");
    }
  }, []);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleCheckoutSuccess = () => {
    setCart([]);
    setView('store');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-ivory font-sans text-charcoal relative selection:bg-gold-500 selection:text-white">
      <CustomCursor />
      
      {/* 2. BAŞARI / HATA MESAJI (Site İçi Bildirim) */}
      {paymentStatus && (
        <div className="fixed inset-0 z-[300] bg-charcoal/40 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in zoom-in duration-300">
          <div className="bg-white rounded-[4rem] p-16 max-w-lg w-full text-center shadow-2xl border border-gray-100">
            {paymentStatus === 'success' ? (
              <>
                <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-10">
                   <CheckCircle className="h-12 w-12 text-emerald-500" />
                </div>
                <h3 className="text-4xl font-serif font-bold text-charcoal mb-4">Siparişiniz Alındı!</h3>
                <p className="text-gray-400 mb-12 italic">Ödemeniz başarıyla onaylandı. Mücevheriniz en kısa sürede hazırlanıp yola çıkacaktır.</p>
                <button onClick={() => setPaymentStatus(null)} className="w-full bg-charcoal text-white py-6 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl">Anasayfaya Dön</button>
              </>
            ) : (
              <>
                <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-10">
                   <XCircle className="h-12 w-12 text-red-500" />
                </div>
                <h3 className="text-4xl font-serif font-bold text-charcoal mb-4">Ödeme Hatası</h3>
                <p className="text-gray-400 mb-12 italic">Banka işleminizi onaylamadı. Lütfen bilgilerinizi kontrol edip tekrar deneyin.</p>
                <button onClick={() => setPaymentStatus(null)} className="w-full bg-charcoal text-white py-6 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl">Tekrar Dene</button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Luxury Ambience Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] bg-gold-600/5 rounded-full blur-[150px] animate-soft-pulse"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[30%] h-[30%] bg-gold-900/5 rounded-full blur-[150px] animate-soft-pulse" style={{ animationDelay: '-4s' }}></div>
      </div>

      {view === 'admin-login' ? (
        <AdminLogin onLogin={() => setView('admin-dashboard')} onBack={() => setView('store')} />
      ) : view === 'admin-dashboard' ? (
        <AdminDashboard onLogout={() => setView('store')} />
      ) : view === 'checkout' ? (
        <Checkout cart={cart} onClose={() => setView('store')} onSuccess={handleCheckoutSuccess} />
      ) : view === 'gift-finder' ? (
        <GiftFinder onClose={() => setView('store')} />
      ) : view === 'birthstone-guide' ? (
        <BirthstoneGuide onClose={() => setView('store')} />
      ) : view === 'gold-calculator' ? (
        <GoldCalculator rates={rates} loading={isRatesLoading} lastUpdate={lastUpdate} onRefresh={() => {}} onClose={() => setView('store')} />
      ) : view === 'service-standards' ? (
        <ServiceStandards onClose={() => setView('store')} />
      ) : view === 'diamond-education' ? (
        <DiamondEducation onClose={() => setView('store')} />
      ) : view === 'ring-sizer' ? (
        <RingSizer onClose={() => setView('store')} />
      ) : (
        <div className="relative z-10">
          <Header onNavigate={(v) => setView(v as ViewState)} cartCount={cart.reduce((a, b) => a + b.quantity, 0)} />
          <main>
            <Hero onOpenAppointment={() => setIsAppointmentOpen(true)} onOpenGiftFinder={() => setView('gift-finder')} />
            <Features onViewStandards={() => setView('service-standards')} />
            <SectionDivider />
            <ProductList onAddToCart={addToCart} onGoToCheckout={() => setView('checkout')} />
            <SectionDivider />
            <WorkshopSection />
            <SectionDivider />
            <BlogSection />
            <SectionDivider />
            <Testimonials />
            <SectionDivider />
            <StoreLocator />
          </main>
          <Footer onAdminClick={() => setView('admin-login')} />
          <WhatsAppButton />
          <AIAssistant />
          <AppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />
        </div>
      )}
    </div>
  );
};

export default App;
