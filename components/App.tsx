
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
import { MarketRate, CartItem, Product } from './types';
import { INITIAL_RATES } from './constants';

type ViewState = 'store' | 'admin-login' | 'admin-dashboard' | 'gift-finder' | 'birthstone-guide' | 'gold-calculator' | 'service-standards' | 'diamond-education' | 'ring-sizer' | 'checkout';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('store');
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  
  const [rates] = useState<MarketRate[]>(INITIAL_RATES);
  const [isRatesLoading] = useState(false);
  const [lastUpdate] = useState<string>(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  if (view === 'admin-login') return <AdminLogin onLogin={() => setView('admin-dashboard')} onBack={() => setView('store')} />;
  if (view === 'admin-dashboard') return <AdminDashboard onLogout={() => setView('store')} />;
  if (view === 'checkout') return <Checkout cart={cart} onClose={() => setView('store')} onSuccess={() => { setCart([]); setView('store'); }} />;
  if (view === 'gift-finder') return <GiftFinder onClose={() => setView('store')} />;
  if (view === 'birthstone-guide') return <BirthstoneGuide onClose={() => setView('store')} />;
  if (view === 'gold-calculator') return <GoldCalculator rates={rates} loading={isRatesLoading} lastUpdate={lastUpdate} onRefresh={() => {}} onClose={() => setView('store')} />;
  if (view === 'service-standards') return <ServiceStandards onClose={() => setView('store')} />;
  if (view === 'diamond-education') return <DiamondEducation onClose={() => setView('store')} />;
  if (view === 'ring-sizer') return <RingSizer onClose={() => setView('store')} />;

  return (
    <div className="min-h-screen bg-obsidian font-sans text-gray-100 relative selection:bg-gold-500 selection:text-white">
      {/* Luxury Ambience Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] bg-gold-600/10 rounded-full blur-[150px] animate-soft-pulse"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[30%] h-[30%] bg-gold-900/10 rounded-full blur-[150px] animate-soft-pulse" style={{ animationDelay: '-4s' }}></div>
      </div>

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
          <JewelryCare />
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
    </div>
  );
};

export default App;
