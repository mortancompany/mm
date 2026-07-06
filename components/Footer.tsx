
import React from 'react';
import { Diamond, Facebook, Instagram, Twitter, Lock } from 'lucide-react';

interface FooterProps {
  onAdminClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Diamond className="h-6 w-6 text-gold-500" />
              <span className="font-serif text-xl font-bold tracking-wider uppercase">Eren Durmuş</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Zarafet ve güvenin Eren Durmuş imzalı adresi. 1995'ten beri en özel anlarınızda yanınızdayız.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-gold-500 font-bold uppercase tracking-wider text-sm mb-4">Kurumsal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Hakkımızda</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mağazalarımız</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kariyer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">İletişim</a></li>
            </ul>
          </div>

           {/* Customer Service */}
           <div>
            <h4 className="text-gold-500 font-bold uppercase tracking-wider text-sm mb-4">Müşteri Hizmetleri</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Sıkça Sorulan Sorular</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kargo ve Teslimat</a></li>
              <li><a href="#" className="hover:text-white transition-colors">İade ve Değişim</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Yüzük Ölçüsü Hesaplama</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-gold-500 font-bold uppercase tracking-wider text-sm mb-4">E-Bülten</h4>
            <p className="text-gray-400 text-sm mb-4">Eren Durmuş'un yeni koleksiyonlarından ilk siz haberdar olun.</p>
            <div className="flex flex-col gap-2">
              <input type="email" placeholder="E-posta adresiniz" className="bg-gray-800 border-none text-white px-4 py-2 rounded-sm focus:ring-1 focus:ring-gold-500" />
              <button className="bg-gold-500 hover:bg-gold-600 text-white px-4 py-2 rounded-sm text-sm font-semibold transition-colors">Abone Ol</button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">© 2024 Eren Durmuş Kuyumculuk & Mücevherat. Tüm hakları saklıdır.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><Facebook className="h-5 w-5" /></a>
            <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><Instagram className="h-5 w-5" /></a>
            <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><Twitter className="h-5 w-5" /></a>
            
            {/* Admin Login Trigger */}
            <button 
                onClick={onAdminClick}
                className="flex items-center gap-1 text-gray-700 hover:text-gray-500 transition-colors text-xs ml-4"
                title="Personel Girişi"
            >
                <Lock className="h-3 w-3" />
                <span className="hidden md:inline">Personel</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
