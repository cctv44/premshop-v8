export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  stock: number;
  /** Anime artwork shown as the card background */
  art: string;
  /** Short brand label rendered as the overlay logo badge */
  logo: string;
  color: string;
  gradient: string;
  description: string;
  warranty: string;
  deliveryTime: string;
  features: string[];
  sold: number;
}

export interface Category {
  id: string;
  name: string;
  /** Short brand label rendered inside the colored badge */
  logo: string;
  color: string;
  count: number;
  hot?: boolean;
}

export interface Purchase {
  id: string;
  productName: string;
  price: number;
  date: string;
  status: "delivered" | "processing" | "completed";
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  icon: string;
  color: string;
  decimals?: number;
  caption?: string;
}

export interface User {
  name: string;
  /** Path to the anime avatar image */
  avatar: string;
  vip: number;
  balance: number;
  notifications: number;
}

export interface FakeAccount {
  email: string;
  username: string;
  password: string;
  pin: string;
  orderId: string;
  purchaseDate: string;
  profile: string;
}
