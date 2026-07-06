import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-gray-900 text-white relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
            <Quote className="h-64 w-64 text-white" />
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-white">Mutlu Müşterilerimiz</h2>
          <p className="mt-2 text-gray-400">Binlerce mutlu müşterimizin deneyimlerine göz atın.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-800 p-8 rounded-lg relative">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-4 w-4 ${i < testimonial.rating ? 'text-gold-400 fill-gold-400' : 'text-gray-600'}`} 
                  />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed">
                "{testimonial.comment}"
              </p>
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <h4 className="font-bold text-white text-sm">{testimonial.name}</h4>
                  <span className="text-xs text-gray-500">{testimonial.location}</span>
                </div>
                <Quote className="h-6 w-6 text-gold-500 opacity-50" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;