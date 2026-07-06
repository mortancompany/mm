
import { MarketRate } from "../types";
import { INITIAL_RATES } from "../constants";

/**
 * Statik asistan yanıtları (API servisleri kaldırıldı)
 */
export const chatWithAssistant = async (history: any[], userMessage: string) => {
  // Statik yanıt sistemi
  const message = userMessage.toLowerCase();
  
  if (message.includes('fiyat') || message.includes('altın')) {
    return { text: "Güncel altın fiyatlarımıza üst menüdeki canlı takip panelinden veya Altın Hesaplama sayfamızdan ulaşabilirsiniz." };
  }
  
  if (message.includes('adres') || message.includes('nerede')) {
    return { text: "Mağazamız Haci Bayram Mah. Anafartalar Caddesi No: 38E Altındağ, Ankara adresinde bulunmaktadır. Sizi ağırlamaktan mutluluk duyarız." };
  }

  if (message.includes('sipariş') || message.includes('satın al')) {
    return { text: "Online siparişleriniz VakıfBank VPOS altyapısı ile güvenle işlenmektedir. Beğendiğiniz ürünün altındaki 'Hemen Al' butonunu kullanabilirsiniz." };
  }

  return { 
    text: "Size nasıl yardımcı olabilirim? Ürünlerimiz, fiyatlar veya mağazamız hakkında bilgi almak için WhatsApp hattımızdan da bize ulaşabilirsiniz." 
  };
};

/**
 * Statik altın fiyatlarını döndürür.
 */
export const fetchRealtimeGoldPrices = async (): Promise<MarketRate[]> => {
  // API servisleri kaldırıldı, sabit veriler döndürülüyor.
  return INITIAL_RATES;
};
