
import React, { useState, useEffect, useRef } from 'react';
import { BLOG_POSTS } from '../constants';
import { ArrowRight, BookOpen, Diamond, Sparkles, Star, Gem } from 'lucide-react';

const BlogSection: React.FC = () => {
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

  const sparkles = Array.from({ length: 20 });

  return (
    <section 
      ref={sectionRef}
      className="py-48 bg-ivory relative overflow-hidden group/section"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]">
        <img 
          src="https://images.unsplash.com/photo-1573408302185-9111f3c71511?auto=format&fit=crop&q=80&w=1920" 
          alt="Jewelry Texture" 
          className="w-full h-full object-cover grayscale"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-24">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-gold-500/5 border border-gold-500/20 rounded-full mb-8">
            <Gem className="h-4 w-4 text-gold-500" />
            <span className="text-[10px] font-black text-gold-600 uppercase tracking-[0.4em]">İlham & Kültür</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-charcoal tracking-tight leading-tight">
            Mücevher <span className="text-gold-600 italic">Günlüğü</span>
          </h2>
          <p className="mt-6 text-gray-500 text-base font-light tracking-wide max-w-lg mx-auto italic">
            "Işığın taşla dansı, tarihin altınla buluşması..."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {BLOG_POSTS.map((post) => (
            <article 
              key={post.id} 
              className="group flex flex-col bg-white rounded-[3rem] border border-gray-100 hover:border-gold-500 transition-all duration-1000 hover:-translate-y-4 shadow-sm hover:shadow-2xl overflow-hidden"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-all duration-[3000ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
              </div>

              <div className="p-12 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-[10px] text-gold-600 font-black uppercase tracking-[0.4em] mb-6">
                  <div className="w-10 h-[1px] bg-gold-500/40"></div>
                  <span>{post.date}</span>
                </div>
                
                <h3 className="text-2xl font-serif font-bold text-charcoal mb-6 group-hover:text-gold-600 transition-colors leading-[1.3]">
                  {post.title}
                </h3>
                
                <p className="text-gray-500 text-sm leading-relaxed font-light mb-10 line-clamp-2 italic">
                  "{post.excerpt}"
                </p>
                
                <div className="mt-auto flex items-center justify-between pt-8 border-t border-gray-100">
                  <span className="text-[11px] font-black text-charcoal uppercase tracking-[0.4em]">Devamını Oku</span>
                  <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gold-600 group-hover:bg-gold-500 group-hover:text-white transition-all">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
