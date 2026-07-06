
export enum Category {
  NECKLACES = 'Kolyeler',
  EARRINGS = 'Küpeler',
  RINGS = 'Yüzükler',
  BRACELETS = 'Bilezikler',
  TAGS = 'Künyeler',
  DIAMOND = 'Pırlanta',
  PIERCING = 'Piercing',
  ELMAS = 'Elmas'
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface MarketRate {
  name: string;
  buy: number;
  sell: number;
  trend: 'up' | 'down' | 'stable';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Testimonial {
  id: number;
  name: string;
  comment: string;
  rating: number;
  location: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
}

export interface Appointment {
  id: string;
  customerName: string;
  phone: string;
  date: string;
  type: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
}

export interface Customer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  totalSpent: number;
  segment: 'VIP' | 'Regular' | 'New';
  lastVisit: string;
}

export interface Task {
  id: string;
  title: string;
  assignedTo: string;
  dueDate: string;
  isCompleted: boolean;
  priority: 'high' | 'medium' | 'low';
}
