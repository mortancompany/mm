
import React, { useState, useMemo, useEffect } from 'react';
import { 
  CreditCard, 
  ShieldCheck, 
  Lock, 
  ArrowLeft, 
  ArrowRight,
  Diamond,
  Truck,
  Loader2,
  AlertCircle,
  ShieldAlert
} from 'lucide-react';
import { CartItem } from '../types';
import { prepareVpos3DForm } from '../services/vposService';

/**
 * BANKA AYARLARI
 */
const BANK_CONFIG = {
  MERCHANT_ID: '6701234567',
  TERMINAL_ID: '67123456',
  PASSWORD: 'sample_password'
};

interface CheckoutProps {
  cart: CartItem[];
  onClose: () => void;
  onSuccess: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, onClose, onSuccess }) => {
  const [step, setStep] = useState<'details' | 'payment' | 'redirecting' | 'error'>('details');
  const [errorMsg, setErrorMsg] = useState('');

  const [customerInfo, setCustomerInfo] = useState({ name: '', phone: '', address: '' });
  const [cardInfo, setCardInfo] = useState({ name: '', number: '', expiry: '', cvv: '' });
  const [installment, setInstallment] = useState<number>(1);

  const subtotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);
  const currentTotal = useMemo(() => {
    const rates: Record<number, number> = { 1: 1, 3: 1.03, 6: 1.06, 9: 1.09 };
    return subtotal * (rates[installment] || 1);
  }, [installment, subtotal]);

  /**
   * Formu bankaya POST ederken "Bağlanmayı Reddetti" hatasını aşmak için:
   * 1. Sayfayı asla iframe'e gömmüyoruz.
   * 2. Mevcut pencereyi (window.location) kullanarak bankaya gidiyoruz.
   */
  const handlePaymentSubmit = async () => {
    if (!cardInfo.number || !cardInfo.expiry || !cardInfo.cvv) {
      setErrorMsg("Lütfen kart bilgilerini kontrol edin.");
      return;
    }

    setStep('redirecting');
    
    try {
      // Fix: Corrected property names to match VposParams interface
      const data = await prepareVpos3DForm({
        merchantId: BANK_CONFIG.MERCHANT_ID,
        terminalNo: BANK_CONFIG.TERMINAL_ID,
        password: BANK_CONFIG.PASSWORD,
        amount: currentTotal,
        cardNumber: cardInfo.number,
        expiryDate: cardInfo.expiry,
        cvv: cardInfo.cvv,
        orderId: `ED-${Date.now()}`,
        installment: installment
      });

      // Bankaya formu POST olarak gönderen gizli form oluştur
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = data.action;
      
      Object.entries(data.fields).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value as string;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      
      // Lüks bir bekleme efekti sonrası gönder
      setTimeout(() => form.submit(), 1500);

    } catch (err) {
      setStep('error');
      setErrorMsg("Banka sunucusuyla güvenli bağ kurulamadı.");
    }
  };

  const formatCardNumber = (val: string) => {
    const v = val.replace(/\D/g, '');
    const parts = v.match(/.{1,4}/g);
    return parts ? parts.join(' ') : v;
  };

  return (
    <div className="min-h-screen bg-[#fdfcfb] flex flex-col font-sans relative">
      
      {/* 1. ÖDEME GEÇİŞ EKRANI (Site içi hissi veren kısım) */}
      {step === 'redirecting' && (
        <div className="fixed inset-0 z-[200] bg-white flex flex-col items-center justify-center text-center p-10 animate-in fade-in duration-500">
           <div className="relative mb-16">
              <div className="absolute inset-0 bg-gold-500/10 blur-3xl rounded-full animate-pulse"></div>
              <Diamond className="h-24 w-24 text-gold-500 animate-bounce relative z-10" />
           </div>
           <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Güvenli Banka Bağlantısı</h2>
           <p className="text-gray-400 max-w-sm mx-auto leading-relaxed italic">
              VakıfBank 3D Secure sistemine aktarılıyorsunuz. <br/>İşlem tamamlandığında otomatik olarak geri döneceksiniz.
           </p>
           <div className="mt-12 flex items-center gap-4 px-8 py-4 bg-gray-50 rounded-2xl border border-gray-100">
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">256-Bit SSL Korumalı İşlem</span>
           </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-gray-100 h-24 px-10 flex justify-between items-center sticky top-0 z-[100]">
        <button onClick={onClose} className="group flex items-center gap-3 text-gray-400 hover:text-charcoal transition-all font-black text-[10px] uppercase tracking-widest">
          <ArrowLeft className="h-4 w-4" /> Alışverişe Dön
        </button>
        <div className="flex flex-col items-end">
           <span className="text-[11px] font-black text-[#fdb913] uppercase tracking-widest">VakıfBank Secure</span>
           <span className="text-[9px] text-gray-400 font-bold uppercase tracking-tighter">7/24 Sanal POS v3.0</span>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 p-8 lg:p-20 relative z-10">
        <div className="lg:col-span-8">
          
          {step === 'error' ? (
            <div className="bg-white p-20 rounded-[4rem] text-center shadow-2xl border border-red-50">
               <ShieldAlert className="h-16 w-16 text-red-500 mx-auto mb-8" />
               <h3 className="text-3xl font-serif font-bold text-charcoal mb-4">Ödeme Onaylanamadı</h3>
               <p className="text-red-600 mb-12 font-medium">{errorMsg}</p>
               <button onClick={() => setStep('payment')} className="bg-charcoal text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-widest text-[11px]">Kart Bilgilerini Güncelle</button>
            </div>
          ) : step === 'details' ? (
            <div className="bg-white rounded-[3.5rem] p-12 shadow-sm border border-gray-100">
              <h2 className="text-4xl font-serif font-bold text-charcoal mb-10 flex items-center gap-4">
                <Truck className="h-8 w-8 text-gold-600" /> Teslimat Bilgileri
              </h2>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => { e.preventDefault(); setStep('payment'); }}>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Ad Soyad</label>
                   <input required type="text" value={customerInfo.name} onChange={e => setCustomerInfo({...customerInfo, name: e.target.value})} className="w-full bg-gray-50 border-2 border-transparent focus:border-gold-500 rounded-2xl px-6 py-4 outline-none font-bold" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Telefon</label>
                   <input required type="tel" value={customerInfo.phone} onChange={e => setCustomerInfo({...customerInfo, phone: e.target.value})} className="w-full bg-gray-50 border-2 border-transparent focus:border-gold-500 rounded-2xl px-6 py-4 outline-none font-bold" />
                </div>
                <div className="md:col-span-2 space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Teslimat Adresi</label>
                   <textarea required value={customerInfo.address} onChange={e => setCustomerInfo({...customerInfo, address: e.target.value})} className="w-full bg-gray-50 border-2 border-transparent focus:border-gold-500 rounded-2xl px-6 py-4 outline-none resize-none font-medium" rows={4}></textarea>
                </div>
                <button type="submit" className="md:col-span-2 bg-charcoal text-white py-6 rounded-2xl font-black uppercase tracking-widest text-[11px] flex items-center justify-center gap-4 hover:bg-gold-600 shadow-2xl transition-all">
                  Ödemeye İlerle <ArrowRight className="h-5 w-5" />
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-white rounded-[3.5rem] p-12 shadow-sm border border-gray-100 animate-in fade-in duration-700">
              <h2 className="text-4xl font-serif font-bold text-charcoal mb-10 flex items-center gap-4">
                <CreditCard className="h-8 w-8 text-[#fdb913]" /> Kart Bilgileri
              </h2>
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Kart Üzerindeki İsim</label>
                      <input type="text" value={cardInfo.name} onChange={(e) => setCardInfo({...cardInfo, name: e.target.value.toUpperCase()})} className="w-full bg-gray-50 border-2 border-transparent focus:border-gold-500 rounded-2xl px-8 py-5 outline-none font-bold" placeholder="AD SOYAD" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Kart Numarası</label>
                      <input type="text" maxLength={19} value={cardInfo.number} onChange={(e) => setCardInfo({...cardInfo, number: formatCardNumber(e.target.value)})} className="w-full bg-gray-50 border-2 border-transparent focus:border-gold-500 rounded-2xl px-8 py-5 outline-none font-mono text-2xl font-bold tracking-widest" placeholder="0000 0000 0000 0000" />
                   </div>
                   <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Son Kullanma (AA/YY)</label>
                        <input type="text" maxLength={5} value={cardInfo.expiry} onChange={(e) => {
                          let v = e.target.value.replace(/\D/g, '');
                          if (v.length > 2) v = v.substring(0, 2) + '/' + v.substring(2);
                          setCardInfo({...cardInfo, expiry: v});
                        }} className="w-full bg-gray-50 border-2 border-transparent focus:border-gold-500 rounded-2xl px-8 py-5 text-center outline-none font-bold" placeholder="MM/YY" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Güvenlik Kodu (CVC)</label>
                        <input type="password" maxLength={3} value={cardInfo.cvv} onChange={(e) => setCardInfo({...cardInfo, cvv: e.target.value})} className="w-full bg-gray-50 border-2 border-transparent focus:border-gold-500 rounded-2xl px-8 py-5 text-center outline-none font-bold" placeholder="***" />
                      </div>
                   </div>
                </div>

                <div className="pt-8 border-t border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Taksit Planı</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[1, 3, 6, 9].map((count) => {
                      const total = count === 1 ? subtotal : subtotal * (1 + (count * 0.01));
                      return (
                        <button key={count} onClick={() => setInstallment(count)} className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-1 ${installment === count ? 'border-charcoal bg-charcoal text-white shadow-xl' : 'border-gray-100 hover:border-gold-300'}`}>
                          <span className="font-bold text-[9px] uppercase">{count === 1 ? 'Tek Çekim' : `${count} Taksit`}</span>
                          <span className="text-base font-mono font-bold">{(total/count).toLocaleString('tr-TR', {maximumFractionDigits:0})} ₺</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button 
                  onClick={handlePaymentSubmit}
                  className="w-full bg-[#003b7a] hover:bg-black text-white py-7 rounded-3xl font-black uppercase tracking-widest text-[11px] flex items-center justify-center gap-4 transition-all shadow-2xl"
                >
                  <Lock className="h-5 w-5" /> 3D SECURE GÜVENLİ ÖDEME
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <div className="bg-white rounded-[3.5rem] p-10 shadow-sm border border-gray-100 sticky top-32">
            <h3 className="text-2xl font-serif font-bold text-charcoal mb-8">Sipariş Özeti</h3>
            <div className="space-y-4 mb-10 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 items-center border-b border-gray-50 pb-4 last:border-0">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-2xl" />
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-charcoal truncate">{item.name}</h4>
                    <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{item.quantity} Adet</span>
                  </div>
                  <span className="font-bold text-gray-900 text-sm">{(item.price * item.quantity).toLocaleString('tr-TR')} ₺</span>
                </div>
              ))}
            </div>
            <div className="pt-8 border-t border-dashed border-gray-200 flex justify-between items-center">
               <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Ödenecek Tutar</span>
               <span className="text-3xl font-mono font-bold text-[#003b7a]">{currentTotal.toLocaleString('tr-TR')} ₺</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;
