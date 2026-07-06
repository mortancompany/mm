
import React, { useState } from 'react';
import { Menu, X, ShoppingBag, Search, Diamond, Sparkles, Moon, Calculator, ShieldCheck, Microscope, Fingerprint } from 'lucide-react';

interface HeaderProps {
  onNavigate?: (view: string) => void;
  cartCount?: number;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, cartCount = 0 }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNav = (view: string) => {
    if (onNavigate) onNavigate(view);
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white border-b border-gold-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center">
            <div 
              onClick={() => handleNav('store')}
              className="flex-shrink-0 flex items-center gap-2 cursor-pointer group"
            >
              <Diamond className="h-8 w-8 text-gold-500 group-hover:rotate-12 transition-transform" />
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-gray-900 tracking-wider">EREN DURMUŞ</span>
                <span className="text-xs text-gold-600 tracking-[0.2em] uppercase">Kuyumculuk</span>
              </div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden xl:flex items-center space-x-2 lg:space-x-4">
            <button 
              onClick={() => handleNav('service-standards')}
              className="flex items-center gap-2 text-gray-600 hover:text-gold-600 px-2 py-2 rounded-md text-[13px] font-bold transition-colors"
            >
              <ShieldCheck className="h-4 w-4 text-gold-500" />
              Standartlarımız
            </button>
            <button 
              onClick={() => handleNav('diamond-education')}
              className="flex items-center gap-2 text-gray-600 hover:text-gold-600 px-2 py-2 rounded-md text-[13px] font-bold transition-colors"
            >
              <Microscope className="h-4 w-4 text-gold-500" />
              Gemoloji
            </button>
            <button 
              onClick={() => handleNav('ring-sizer')}
              className="flex items-center gap-2 text-gray-600 hover:text-gold-600 px-2 py-2 rounded-md text-[13px] font-bold transition-colors"
            >
              <Fingerprint className="h-4 w-4 text-gold-500" />
              Yüzük Ölçüsü
            </button>
            <button 
              onClick={() => handleNav('gold-calculator')}
              className="flex items-center gap-2 text-gray-600 hover:text-gold-600 px-2 py-2 rounded-md text-[13px] font-bold transition-colors"
            >
              <Calculator className="h-4 w-4 text-gold-500" />
              Altın Hesapla
            </button>
            <button 
              onClick={() => handleNav('birthstone-guide')}
              className="flex items-center gap-2 text-gray-600 hover:text-gold-600 px-2 py-2 rounded-md text-[13px] font-bold transition-colors"
            >
              <Moon className="h-4 w-4 text-gold-500" />
              Doğum Taşı
            </button>
            <button 
              onClick={() => handleNav('gift-finder')}
              className="flex items-center gap-2 text-gold-600 hover:text-gold-700 px-4 py-2 bg-gold-50 rounded-full text-[13px] font-black transition-all border border-gold-100"
            >
              <Sparkles className="h-4 w-4" />
              Hediye Rehberi
            </button>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-500 hover:text-gold-600 transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <button 
              onClick={() => handleNav('checkout')}
              className="text-gray-500 hover:text-gold-600 transition-colors relative"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center xl:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="xl:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button onClick={() => handleNav('service-standards')} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gold-600">Standartlarımız</button>
            <button onClick={() => handleNav('diamond-education')} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gold-600">Gemoloji Rehberi</button>
            <button onClick={() => handleNav('ring-sizer')} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gold-600">Yüzük Ölçüsü</button>
            <button onClick={() => handleNav('gold-calculator')} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gold-600">Altın Hesaplama</button>
            <button onClick={() => handleNav('birthstone-guide')} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gold-600">Doğum Taşı Rehberi</button>
            <button onClick={() => handleNav('gift-finder')} className="w-full text-left block px-3 py-2 rounded-md text-base font-bold text-gold-600">Hediye Rehberi</button>
            <button onClick={() => handleNav('checkout')} className="w-full text-left block px-3 py-2 rounded-md text-base font-bold text-emerald-600 flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" /> Sepetim ({cartCount})
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
