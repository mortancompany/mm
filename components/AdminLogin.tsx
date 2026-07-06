import React, { useState } from 'react';
import { Diamond, Lock, ArrowLeft, Loader2 } from 'lucide-react';

interface AdminLoginProps {
  onLogin: () => void;
  onBack: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin, onBack }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (username === 'admin' && password === 'admin') {
        onLogin();
      } else {
        setError('Kullanıcı adı veya şifre hatalı.');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col justify-center items-center px-4">
      <div className="absolute top-8 left-8">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Mağazaya Dön
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gold-500 p-6 text-center">
            <Diamond className="h-12 w-12 text-white mx-auto mb-2" />
            <h2 className="text-2xl font-serif font-bold text-white">CRM Girişi</h2>
            <p className="text-gold-100 text-sm">Yetkili Personel Paneli</p>
        </div>
        
        <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                    <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md border border-red-100">
                        {error}
                    </div>
                )}
                
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Kullanıcı Adı</label>
                    <div className="relative">
                        <input 
                            type="text" 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 pl-10 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
                            placeholder="admin"
                        />
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                             <span className="text-gray-400">@</span>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Şifre</label>
                    <div className="relative">
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 pl-10 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
                            placeholder="••••••"
                        />
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                             <Lock className="h-4 w-4 text-gray-400" />
                        </div>
                    </div>
                </div>

                <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full flex justify-center items-center bg-gray-900 text-white py-3 rounded-md hover:bg-black transition-colors disabled:opacity-70"
                >
                    {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Giriş Yap'}
                </button>
            </form>

            <div className="mt-6 text-center text-xs text-gray-400">
                <p>Güvenli bağlantı. IP adresiniz kaydedilmektedir.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;