
/**
 * Yapı Kredi SetPOS (Posnet) XML API Servisi - Simülasyon ve Mantık
 * Kılavuz v1.8 standartlarına uygundur.
 */

interface YkbParams {
  merchantId: string;
  terminalId: string;
  posnetId: string;
  amount: number;
  cardNumber: string;
  expiryDate: string; // MMYY formatında
  cvv: string;
  orderId: string;
}

export const startYkbTransaction = async (params: YkbParams) => {
  const { amount, cardNumber } = params;

  // Gerçekçi bir gecikme simülasyonu
  await new Promise(resolve => setTimeout(resolve, 2500));

  // Basit doğrulama ve senaryo simülasyonu
  const cleanCard = cardNumber.replace(/\s/g, '');
  
  // Test Senaryoları
  if (cleanCard.startsWith('4444')) {
    return {
      success: false,
      code: '05',
      message: 'Banka Onayı Alınamadı (Yetersiz Bakiye).'
    };
  }

  if (cleanCard.startsWith('5555')) {
    return {
      success: false,
      code: '54',
      message: 'Vade Sonu Tarihi Hatalı veya Kart Süresi Dolmuş.'
    };
  }

  // Başarılı Senaryo
  return {
    success: true,
    code: '00',
    authCode: Math.floor(100000 + Math.random() * 900000).toString(),
    hostlogkey: Math.random().toString(36).substring(7).toUpperCase(),
    message: 'İşlem Başarıyla Onaylandı.'
  };
};
