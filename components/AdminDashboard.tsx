
import React, { useState, useEffect } from 'react';
import { 
    LayoutDashboard, 
    Calendar, 
    ShoppingBag, 
    LogOut, 
    Users,
    Diamond,
    CheckCircle,
    CheckSquare,
    CreditCard,
    ShieldCheck,
    Globe,
    Info,
    Copy,
    ExternalLink,
    RefreshCw,
    ShieldAlert,
    Loader2,
    Clock
} from 'lucide-react';
import { MOCK_CUSTOMERS } from '../constants';
import { Customer } from '../types';

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'appointments' | 'products' | 'customers' | 'tasks' | 'payment'>('dashboard');
  const [detectedIp, setDetectedIp] = useState<string>('Yükleniyor...');
  const [isIpLoading, setIsIpLoading] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  
  const [customers] = useState<Customer[]>(MOCK_CUSTOMERS);
  
  const [posConfig] = useState({
    merchantId: '6701234567',
    terminalId: '67123456',
    posnetId: '1234',
    mode: 'prod',
    secureType: '3D_Full_Secure'
  });

  const fetchIp = async () => {
    setIsIpLoading(true);
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      setDetectedIp(data.ip);
    } catch (error) {
      setDetectedIp('IP Tespit Edilemedi');
    } finally {
      setIsIpLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'payment') {
      fetchIp();
    }
  }, [activeTab]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(detectedIp);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const SidebarItem = ({ icon: Icon, label, id }: { icon: any, label: string, id: typeof activeTab }) => (
    <button
        onClick={() => setActiveTab(id)}
        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors rounded-r-full mr-4 ${
            activeTab === id 
            ? 'bg-gold-50 text-gold-700 border-l-4 border-gold-500' 
            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
        }`}
    >
        <Icon className="h-5 w-5" />
        {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className="w-64 bg-white shadow-md flex flex-col fixed h-full z-10 hidden md:flex">
        <div className="h-20 flex items-center px-6 border-b border-gray-100">
            <div className="flex items-center gap-2 text-gold-600">
                <Diamond className="h-6 w-6" />
                <span className="font-bold text-lg font-serif text-gray-900">Eren Durmuş CRM</span>
            </div>
        </div>
        
        <nav className="flex-1 py-6 space-y-1 overflow-y-auto">
            <div className="px-4 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Yönetim</div>
            <SidebarItem icon={LayoutDashboard} label="Genel Bakış" id="dashboard" />
            <SidebarItem icon={Users} label="Müşteriler" id="customers" />
            <SidebarItem icon={Calendar} label="Randevular" id="appointments" />
            
            <div className="px-4 mb-2 mt-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Operasyon</div>
            <SidebarItem icon={ShoppingBag} label="Ürün Envanteri" id="products" />
            <SidebarItem icon={CheckSquare} label="Görevler" id="tasks" />
            <SidebarItem icon={CreditCard} label="Ödeme Ayarları" id="payment" />
        </nav>

        <div className="p-4 border-t border-gray-100">
            <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 rounded-md hover:bg-gray-50 text-sm transition-colors">
                <LogOut className="h-4 w-4" /> Çıkış Yap
            </button>
        </div>
      </aside>

      <main className="flex-1 md:ml-64 p-8 overflow-y-auto h-screen bg-[#f8fbff]">
        {activeTab === 'dashboard' && (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-900">Genel Bakış</h2>
                    <div className="bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-black uppercase flex items-center gap-2">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                        Sistem Aktif
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-gray-500 text-sm font-medium">Toplam Müşteri</h3>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{customers.length}</p>
                    </div>
                </div>
            </div>
        )}

        {activeTab === 'payment' && (
            <div className="space-y-8 max-w-6xl animate-in fade-in duration-500 pb-20">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h2 className="text-4xl font-serif font-bold text-gray-900 mb-2">Yapı Kredi Sanal POS</h2>
                        <p className="text-gray-500">SetPOS / Posnet XML altyapısı konfigürasyonu.</p>
                    </div>
                    <div className="flex gap-4">
                        <a 
                          href="https://ozet.yapikredi.com.tr/" 
                          target="_blank" 
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 bg-[#003b7a] text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:shadow-xl transition-all shadow-lg"
                        >
                          Üye İşyeri Paneline Git <ExternalLink className="h-4 w-4" />
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-7 bg-white rounded-[3rem] shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-8 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
                            <ShieldCheck className="h-6 w-6 text-emerald-500" />
                            <h3 className="font-bold text-gray-900 text-lg">Aktif API Bilgileri (Posnet)</h3>
                        </div>
                        <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Merchant ID (mid)</label>
                                <div className="p-5 bg-gray-50 rounded-2xl font-mono text-lg font-bold text-gray-700 border border-gray-100">{posConfig.merchantId}</div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Terminal ID (tid)</label>
                                <div className="p-5 bg-gray-50 rounded-2xl font-mono text-lg font-bold text-gray-700 border border-gray-100">{posConfig.terminalId}</div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Posnet ID</label>
                                <div className="p-5 bg-gray-50 rounded-2xl font-mono text-lg font-bold text-gray-700 border border-gray-100">{posConfig.posnetId}</div>
                            </div>
                            <div className="md:col-span-2 space-y-3">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Güvenlik Durumu</label>
                                <div className="p-6 bg-emerald-50 text-emerald-700 rounded-2xl font-bold text-sm border border-emerald-100 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle className="h-5 w-5" /> Posnet XML Sale Aktif
                                    </div>
                                    <span className="text-[10px] bg-emerald-500 text-white px-3 py-1 rounded-full uppercase">Aktif</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5 bg-white rounded-[3rem] shadow-2xl border-4 border-[#003b7a] overflow-hidden flex flex-col transform lg:-translate-y-4">
                        <div className="p-8 border-b border-blue-100 bg-blue-50 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Globe className="h-6 w-6 text-[#003b7a]" />
                                <h3 className="font-black text-gray-900 text-lg uppercase tracking-tight">IP Whitelist Tanımı</h3>
                            </div>
                            <button onClick={fetchIp} className="p-2 hover:bg-blue-100 rounded-full transition-colors">
                                <RefreshCw className={`h-5 w-5 text-[#003b7a] ${isIpLoading ? 'animate-spin' : ''}`} />
                            </button>
                        </div>
                        <div className="p-10 flex-1 flex flex-col justify-between space-y-8">
                            <div className="space-y-6">
                                <div className="p-6 bg-blue-50 rounded-[2rem] border-2 border-blue-100 relative group">
                                    <span className="text-[10px] font-black text-blue-700 uppercase tracking-[0.2em] mb-3 block">Banka Paneline Eklenecek IP:</span>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-3xl font-mono font-black text-[#003b7a] tracking-tighter">
                                            {detectedIp}
                                        </span>
                                        <button 
                                          onClick={copyToClipboard}
                                          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs uppercase transition-all shadow-md ${copySuccess ? 'bg-emerald-500 text-white' : 'bg-[#003b7a] text-white hover:bg-black'}`}
                                        >
                                            {copySuccess ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                            {copySuccess ? 'Kopyalandı' : 'Kopyala'}
                                        </button>
                                    </div>
                                    {isIpLoading && (
                                        <div className="absolute inset-0 bg-blue-50/80 backdrop-blur-sm rounded-[2rem] flex items-center justify-center">
                                            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-start gap-4 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                                        <ShieldAlert className="h-6 w-6 text-amber-500 shrink-0" />
                                        <div className="space-y-1">
                                            <p className="text-xs font-bold text-amber-900 uppercase">Önemli Hatırlatma</p>
                                            <p className="text-[11px] text-amber-800 leading-relaxed">
                                                Yapı Kredi IP Whitelist kontrolü çok sıkıdır. Eğer ödeme sırasında hata alırsanız, yukarıdaki IP'nin banka panelinde <b>"Yönetim &gt; IP Tanımlama"</b> kısmına eklendiğinden emin olun.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] text-gray-500 bg-gray-50 p-3 rounded-xl border border-gray-100 italic">
                                        <Info className="h-3.5 w-3.5 text-blue-500" />
                                        Banka panelindeki "Merchant Management" menüsünü kullanın.
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-100">
                                <p className="text-[11px] font-black text-[#003b7a] uppercase mb-4 tracking-widest">Görsel Rehber Adımları:</p>
                                <ul className="text-[11px] text-gray-600 space-y-3">
                                    <li className="flex items-center gap-3">
                                        <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-[10px] font-bold">1</div>
                                        <span>Yönetim &gt; <b>Güvenlik Ayarları</b></span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-[10px] font-bold">2</div>
                                        <span><b>IP Tanımlama</b> sekmesine tıklayın</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-[10px] font-bold">3</div>
                                        <span>Yeni Ekle diyerek bu IP'yi <b>(v4)</b> kaydedin</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-900 text-white rounded-[3rem] p-12 flex flex-col md:flex-row items-center gap-10 border border-white/10 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                    <div className="w-24 h-24 bg-gold-500 rounded-[2rem] flex items-center justify-center shrink-0 shadow-3xl rotate-3">
                        <ShieldCheck className="h-12 w-12 text-white" />
                    </div>
                    <div className="flex-1 space-y-4">
                        <h4 className="text-2xl font-serif font-bold text-white">Neden Yapı Kredi SetPOS?</h4>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">
                            World altyapısı sayesinde Eren Durmuş müşterilerine özel taksit ve puan avantajları sunabilirsiniz. Sanal POS altyapınız her gün otomatik olarak borsa kurlarıyla test edilmektedir.
                        </p>
                    </div>
                </div>
            </div>
        )}

        {(activeTab === 'customers' || activeTab === 'appointments' || activeTab === 'products' || activeTab === 'tasks') && (
            <div className="p-32 text-center flex flex-col items-center justify-center bg-white rounded-[4rem] border-2 border-dashed border-gray-200">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-8">
                   <Clock className="h-12 w-12 text-gray-300" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Modül Hazırlanıyor</h3>
                <p className="text-gray-400 max-w-sm mx-auto leading-relaxed">Bu bölüm Yapı Kredi veri senkronizasyonu tamamlandığında aktif olacaktır.</p>
            </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
