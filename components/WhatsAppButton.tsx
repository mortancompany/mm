
import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  const phoneNumber = "904444444444"; // Belirtilen numara formatı
  const message = encodeURIComponent("Merhaba, bir mücevher hakkında bilgi almak istiyorum.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-24 right-6 z-40 group flex items-center">
      {/* Tooltip Label */}
      <span className="mr-3 px-4 py-2 bg-white border border-gray-100 shadow-xl rounded-full text-xs font-bold text-gray-700 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0 pointer-events-none whitespace-nowrap">
        Hızlı Destek Hattı
      </span>
      
      {/* Button with Pulse Effect */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.3)] transition-all duration-300 hover:scale-110 flex items-center justify-center overflow-hidden"
      >
        {/* Animated Inner Shine */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        
        {/* Pulse Ring */}
        <div className="absolute inset-0 rounded-full animate-ping bg-[#25D366] opacity-20 pointer-events-none"></div>
        
        <MessageCircle className="h-6 w-6 relative z-10" />
      </a>
    </div>
  );
};

export default WhatsAppButton;
