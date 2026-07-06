
import React, { useState } from 'react';
import { X, Calendar, CheckCircle } from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AppointmentModal: React.FC<AppointmentModalProps> = ({ isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={onClose}></div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 relative">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-500">
                <X className="h-6 w-6" />
            </button>

            {isSubmitted ? (
                <div className="text-center py-10">
                    <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                        <CheckCircle className="h-10 w-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Talebiniz Eren Bey'e İletildi</h3>
                    <p className="text-gray-500 px-4">
                        Eren Durmuş Kuyumculuk'tan bir danışmanımız randevunuzu teyit etmek için kısa süre içinde sizi arayacaktır.
                    </p>
                </div>
            ) : (
                <>
                    <div className="sm:flex sm:items-start mb-6">
                        <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-gold-100 sm:mx-0 sm:h-10 sm:w-10">
                            <Calendar className="h-6 w-6 text-gold-600" />
                        </div>
                        <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                            <h3 className="text-xl leading-6 font-serif font-bold text-gray-900" id="modal-title">
                                Eren Durmuş Kişisel Randevu
                            </h3>
                            <div className="mt-2">
                                <p className="text-sm text-gray-500">
                                    Size özel bir deneyim için Eren Durmuş uzmanlığıyla tanışın. Tasarım veya yatırım odaklı görüşmelerimiz için lütfen formu doldurun.
                                </p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Ad Soyad</label>
                                <input required type="text" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gold-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
                                <input required type="tel" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gold-500" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Konu</label>
                            <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gold-500">
                                <option>Eren Durmuş Özel Tasarım</option>
                                <option>Pırlanta Ekspertiz</option>
                                <option>Alyans & Düğün Setleri</option>
                                <option>Yatırım Danışmanlığı</option>
                            </select>
                        </div>
                        <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                            <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-gray-900 text-base font-medium text-white hover:bg-black sm:ml-3 sm:w-auto sm:text-sm">
                                Randevu Oluştur
                            </button>
                            <button type="button" onClick={onClose} className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 sm:mt-0 sm:w-auto sm:text-sm">
                                İptal
                            </button>
                        </div>
                    </form>
                </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentModal;
