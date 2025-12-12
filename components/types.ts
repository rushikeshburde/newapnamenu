
export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: boolean;
  orders: number;
  image?: string;
  description?: string;
}

export interface OrderItem {
  name: string;
  count: number;
  price: number;
}

export interface Order {
  id: string;
  table: string;
  items: string[]; // Keeping simple string format for dashboard display compatibility
  rawItems?: OrderItem[]; // For detailed bill calculation if needed
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'completed';
  time: string;
  timestamp: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  visits: number;
  lastVisit: string;
  totalSpent: number;
}

export interface Notification {
  id: string;
  table: string;
  items: string[];
  timestamp: number;
}
