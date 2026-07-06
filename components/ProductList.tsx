
import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { Category, Product } from '../types';
import { 
  X, 
  ChevronRight, 
  Plus, 
  Eye, 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  Zap, 
  CreditCard, 
  Award
} from 'lucide-react';

interface ProductListProps {
  onAddToCart?: (product: Product) => void;
  onGoToCheckout?: () => void;
}

const ProductList: React.FC<ProductListProps> = ({ onAddToCart, onGoToCheckout }) => {
  const [activeCategory, setActiveCategory] = useState<string>('Tümü');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(8);

  const categories = ['Tümü', ...Object.values(Category)];

  const filteredProducts = activeCategory === 'Tümü' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(8); 
  };

  const showMore = () => {
    setVisibleCount(prev => prev + 4);
  };

  const handleAddToCart = (product: Product) => {
    if (onAddToCart) onAddToCart(product);
  };

  const handleQuickBuy = (product: Product) => {
    if (onAddToCart) onAddToCart(product);
    if (onGoToCheckout) onGoToCheckout();
  };

  return (
    <section className="py-32 bg-ivory relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-[radial-gradient(circle_at_center,rgba(212,141,30,0.03)_0%,transparent_70%)]"></div>
        <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
      </div>
      
      <div className="w-full px-6 md:px-[15%] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-28">
          <div className="flex flex-col items-center mb-10">
             <Award className="h-8 w-8 text-gold-500 mb-6" />
             <div className="h-[1.5px] w-32 bg-gradient-to-r from-transparent via-gold-300 to-transparent"></div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-charcoal tracking-tighter leading-none mb-6">
            Özel <span className="text-gold-600 italic">Koleksiyon</span>
          </h2>
          <p className="text-gray-500 font-light italic text-lg">"Her biri eşsiz, her biri senin için."</p>
        </div>

        {/* Filter Menu */}
        <div className="flex justify-center mb-24">
          <div className="inline-flex p-1.5 bg-gray-100/50 backdrop-blur-3xl rounded-full border border-gray-200 shadow-sm overflow-x-auto scrollbar-hide max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`relative px-10 py-3.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 whitespace-nowrap
                  ${activeCategory === cat 
                    ? 'bg-gold-500 text-white shadow-xl' 
                    : 'text-gray-400 hover:text-gold-600'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedProducts.map((product) => (
            <div 
                key={product.id} 
                className="group relative bg-white rounded-[2.5rem] shadow-[0_15px_40px_-20px_rgba(0,0,0,0.08)] border border-gray-100 transition-all duration-700 hover:-translate-y-4 hover:shadow-[0_45px_100px_-20px_rgba(212,141,30,0.15)] overflow-hidden"
            >
                {/* Image Area */}
                <div className="aspect-[4/5] w-full overflow-hidden bg-gray-50 relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-[2000ms]"
                  />
                  
                  {/* Labels */}
                  <div className="absolute top-5 left-5 z-30">
                    {product.isNew && (
                      <span className="bg-gold-500 text-white text-[8px] font-black px-4 py-2 rounded-lg shadow-xl tracking-widest uppercase">
                        YENİ
                      </span>
                    )}
                  </div>

                  <button className="absolute top-5 right-5 z-30 p-3 bg-white/60 backdrop-blur-md rounded-xl text-gray-400 hover:text-rose-500 transition-all duration-500 border border-white/40">
                    <Heart className="h-4 w-4" />
                  </button>

                  {/* Quick Actions */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 z-30 bg-white/40 backdrop-blur-[2px]">
                     <button 
                      onClick={() => setSelectedProduct(product)}
                      className="w-14 h-14 bg-gray-900 text-white rounded-2xl flex items-center justify-center hover:bg-gold-500 transition-all transform translate-y-4 group-hover:translate-y-0 shadow-2xl"
                     >
                       <Eye className="h-6 w-6" />
                     </button>
                     <button 
                      onClick={() => handleAddToCart(product)}
                      className="w-14 h-14 bg-gold-600 text-white rounded-2xl flex items-center justify-center hover:bg-white hover:text-charcoal transition-all transform translate-y-4 group-hover:translate-y-0 delay-75 shadow-2xl"
                     >
                       <Plus className="h-6 w-6" />
                     </button>
                  </div>
                </div>

                {/* Info Area */}
                <div className="p-8">
                  <div className="mb-6">
                    <span className="text-[9px] font-black text-gold-600 uppercase tracking-[0.3em] block mb-2">{product.category}</span>
                    <h3 className="text-xl font-serif font-bold text-charcoal mb-4 group-hover:text-gold-600 transition-colors truncate">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-mono font-bold text-charcoal tracking-tighter">
                        {product.price.toLocaleString('tr-TR')}
                      </span>
                      <span className="text-gold-600 text-xl font-serif italic">₺</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button 
                      onClick={() => handleQuickBuy(product)}
                      className="w-full bg-gray-900 text-white py-4 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-gold-600 transition-all shadow-md"
                    >
                      <Zap className="h-4 w-4 fill-current" /> Hemen Al
                    </button>
                    <div className="flex items-center justify-center gap-2 py-3">
                      <CreditCard className="h-4 w-4 text-emerald-500" />
                      <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Peşin Fiyatına Taksit</span>
                    </div>
                  </div>
                </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        {hasMore && (
          <div className="mt-24 text-center">
            <button 
              onClick={showMore}
              className="group inline-flex items-center gap-8 bg-white border-2 border-gold-500/30 text-gold-600 px-16 py-6 rounded-full text-[11px] font-black uppercase tracking-[0.4em] hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-all duration-700 shadow-lg"
            >
              Koleksiyonu Genişlet
              <ChevronRight className="h-5 w-5 group-hover:translate-x-3 transition-transform" />
            </button>
          </div>
        )}
      </div>

      {/* Modal - Light Theme */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-white/95 backdrop-blur-xl" onClick={() => setSelectedProduct(null)}></div>
            <div className="relative w-full max-w-5xl rounded-[3rem] overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-500">
                <div className="relative bg-white flex flex-col md:flex-row">
                  <button 
                      onClick={() => setSelectedProduct(null)}
                      className="absolute top-8 right-8 z-50 bg-gray-100 p-4 rounded-2xl hover:bg-gold-500 hover:text-white text-gray-400 transition-all shadow-sm"
                  >
                      <X className="h-6 w-6" />
                  </button>
                  
                  <div className="md:w-1/2 aspect-square md:h-auto bg-gray-50 relative overflow-hidden group/modal">
                      <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover transition-transform duration-[10000ms] group-hover/modal:scale-110" />
                  </div>

                  <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center">
                      <span className="text-gold-600 text-[11px] font-black uppercase tracking-[0.4em] mb-6">{selectedProduct.category}</span>
                      <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-8">{selectedProduct.name}</h2>
                      
                      <div className="flex items-baseline gap-3 mb-10">
                         <span className="text-6xl font-mono font-bold text-charcoal">{selectedProduct.price.toLocaleString('tr-TR')}</span>
                         <span className="text-gold-600 text-2xl font-serif italic">₺</span>
                      </div>

                      <p className="text-gray-500 text-xl leading-relaxed font-light italic border-l-4 border-gold-500/40 pl-8 mb-16">
                         "{selectedProduct.description}"
                      </p>

                      <div className="flex flex-col gap-4">
                          <button 
                            onClick={() => { handleAddToCart(selectedProduct); if (onGoToCheckout) onGoToCheckout(); }} 
                            className="w-full bg-gray-900 text-white py-6 rounded-2xl font-black uppercase text-[11px] tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-gold-600 transition-all shadow-xl"
                          >
                              <Zap className="h-6 w-6 fill-current" /> Hemen Satın Al
                          </button>
                          <button 
                            onClick={() => { handleAddToCart(selectedProduct); setSelectedProduct(null); }} 
                            className="w-full bg-gray-100 text-gray-600 py-6 rounded-2xl font-black uppercase text-[11px] tracking-[0.3em] hover:bg-gray-200 transition-all"
                          >
                            Sepete Ekle
                          </button>
                      </div>
                  </div>
                </div>
            </div>
        </div>
      )}
    </section>
  );
};

export default ProductList;
