
import { Category, Product, MarketRate, Testimonial, BlogPost, Appointment, Customer, Task } from './types';

export const INITIAL_RATES: MarketRate[] = [
  { name: 'Gram Altın', buy: 2450.50, sell: 2465.10, trend: 'up' },
  { name: 'Çeyrek Altın', buy: 4050.00, sell: 4120.00, trend: 'up' },
  { name: 'Yarım Altın', buy: 8100.00, sell: 8240.00, trend: 'stable' },
  { name: 'Cumhuriyet', buy: 16500.00, sell: 16750.00, trend: 'down' },
  { name: 'USD/TRY', buy: 32.40, sell: 32.55, trend: 'up' },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Pırlanta Baget Yüzük',
    price: 18500,
    category: Category.RINGS,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600',
    description: '0.40 Karat H Renk Baget Pırlanta, 14 Ayar Beyaz Altın.',
    isNew: true
  },
  {
    id: 2,
    name: 'İtalyan Zincir Kolye',
    price: 8400,
    category: Category.NECKLACES,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600',
    description: '14 Ayar Sarı Altın, 45cm uzunluk, modern tasarım.'
  },
  {
    id: 3,
    name: 'Safir Taşlı Küpe',
    price: 12200,
    category: Category.EARRINGS,
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=600',
    description: 'Doğal Safir taşlı, pırlanta detaylı zarif küpe.'
  },
  {
    id: 4,
    name: '22 Ayar Ajda Bilezik',
    price: 25000,
    category: Category.BRACELETS,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600',
    description: '22 Ayar Altın, klasik ve şık yatırımlık görünüm.'
  },
  {
    id: 5,
    name: 'İsimli Bebek Künyesi',
    price: 4500,
    category: Category.TAGS,
    image: 'https://images.unsplash.com/photo-1535106126260-05a5b14c2c9d?auto=format&fit=crop&q=80&w=600',
    description: '14 Ayar Sarı Altın, nazarlık detaylı bebek künyesi.',
    isNew: true
  },
  {
    id: 6,
    name: 'Tektaş Pırlanta Yüzük',
    price: 35000,
    category: Category.DIAMOND,
    image: 'https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&q=80&w=600',
    description: '0.50 Karat G Renk, mükemmel kesim GIA Sertifikalı.'
  },
  {
    id: 7,
    name: 'Altın Tragus Piercing',
    price: 2800,
    category: Category.PIERCING,
    image: 'https://images.unsplash.com/photo-1590548784585-643d2b9f2925?auto=format&fit=crop&q=80&w=600',
    description: '14 Ayar Altın, zirkon taşlı lüks piercing.',
    isNew: true
  },
  {
    id: 8,
    name: 'Gül Kesim Elmas Kolye',
    price: 42000,
    category: Category.ELMAS,
    image: 'https://images.unsplash.com/photo-1611085583191-a3b1a308c021?auto=format&fit=crop&q=80&w=600',
    description: 'Anadolu geleneksel elmas işçiliği, 8 ayar montür.'
  },
  {
    id: 9,
    name: 'Pırlanta Su Yolu Bileklik',
    price: 85000,
    category: Category.DIAMOND,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600',
    description: '3.00 Karat toplam ağırlık, E-F renk pırlanta dizimi.'
  },
  {
    id: 10,
    name: 'Dorika Altın Künye',
    price: 9200,
    category: Category.TAGS,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600',
    description: 'Üç renk altın toplu, modern İtalyan künye tasarımı.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Ayşe Yılmaz',
    comment: 'İnternetten pırlanta almaya çekiniyordum ama sertifikası ve paketlemesi o kadar özenliydi ki hayran kaldım.',
    rating: 5,
    location: 'İstanbul'
  },
  {
    id: 2,
    name: 'Mehmet Demir',
    comment: 'Eşim için aldığım evlilik yıldönümü hediyesi tam zamanında ulaştı. İlginiz için teşekkürler.',
    rating: 5,
    location: 'Ankara'
  },
  {
    id: 3,
    name: 'Zeynep Kaya',
    comment: 'Mağazadaki çeşitlilikten çok daha fazlasını burada buldum. Fiyatlar piyasaya göre çok makul.',
    rating: 4,
    location: 'İzmir'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'Pırlanta Alırken 4C Kuralı Nedir?',
    excerpt: 'Pırlanta seçiminde dikkat etmeniz gereken Kesim, Renk, Berraklık ve Karat özelliklerini inceliyoruz.',
    image: 'https://picsum.photos/seed/blog1/600/400',
    date: '15 Mayıs 2024'
  },
  {
    id: 2,
    title: 'Altın Takılarınızın Bakımı',
    excerpt: 'Takılarınızın ilk günkü ışıltısını koruması için evde uygulayabileceğiniz basit temizlik yöntemleri.',
    image: 'https://picsum.photos/seed/blog2/600/400',
    date: '10 Mayıs 2024'
  },
  {
    id: 3,
    title: 'Yüzük Ölçüsü Nasıl Hesaplanır?',
    excerpt: 'Evde pratik yöntemlerle parmak ölçünüzü nasıl alabileceğinizi adım adım anlatıyoruz.',
    image: 'https://picsum.photos/seed/blog3/600/400',
    date: '02 Mayıs 2024'
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    customerName: 'Selin Yılmaz',
    phone: '0532 555 11 22',
    date: '2024-05-20',
    type: 'Alyans Seçimi',
    status: 'pending',
    notes: 'Nişan için bakılacak.'
  },
  {
    id: '2',
    customerName: 'Burak Özçelik',
    phone: '0555 444 33 22',
    date: '2024-05-21',
    type: 'Özel Tasarım',
    status: 'confirmed',
    notes: 'Kendi getirdiği taşı kullanmak istiyor.'
  },
  {
    id: '3',
    customerName: 'Ayşe Demir',
    phone: '0533 222 11 00',
    date: '2024-05-18',
    type: 'Tamir / Bakım',
    status: 'completed',
    notes: 'Bilezik daraltma işlemi.'
  }
];

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'c1',
    fullName: 'Ahmet Yılmaz',
    email: 'ahmet@example.com',
    phone: '0532 111 22 33',
    totalSpent: 125000,
    segment: 'VIP',
    lastVisit: '2024-05-15'
  },
  {
    id: 'c2',
    fullName: 'Zeynep Kaya',
    email: 'zeynep@example.com',
    phone: '0544 222 33 44',
    totalSpent: 4500,
    segment: 'Regular',
    lastVisit: '2024-04-20'
  },
  {
    id: 'c3',
    fullName: 'Mehmet Öz',
    email: 'mehmet@example.com',
    phone: '0555 666 77 88',
    totalSpent: 0,
    segment: 'New',
    lastVisit: '2024-05-19'
  },
  {
    id: 'c4',
    fullName: 'Selin Demir',
    email: 'selin@example.com',
    phone: '0533 999 88 77',
    totalSpent: 45000,
    segment: 'VIP',
    lastVisit: '2024-03-10'
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Vitrin düzenlemesi yapılacak',
    assignedTo: 'Ayşe',
    dueDate: '2024-05-20',
    isCompleted: false,
    priority: 'high'
  },
  {
    id: 't2',
    title: 'Ahmet Bey\'in siparişi kargolanacak',
    assignedTo: 'Mehmet',
    dueDate: '2024-05-21',
    isCompleted: false,
    priority: 'high'
  },
  {
    id: 't3',
    title: 'Aylık stok sayımı',
    assignedTo: 'Tüm Ekip',
    dueDate: '2024-05-30',
    isCompleted: false,
    priority: 'medium'
  },
  {
    id: 't4',
    title: 'Instagram postu paylaş',
    assignedTo: 'Selin',
    dueDate: '2024-05-20',
    isCompleted: true,
    priority: 'low'
  }
];
