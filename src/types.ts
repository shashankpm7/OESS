export interface Product {
  id: string;
  name: string;
  category: "gnss" | "total-station" | "scanner" | "accessories";
  price: number;
  originalPrice?: number;
  badge?: string;
  description: string;
  features: string[];
  benefits: { title: string; desc: string }[];
  useCases: string[];
  specifications: Record<string, string>;
}

export interface Accessory {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role?: string;
  rating: number;
}

export interface StatItem {
  label: string;
  value: string;
  prefix?: string;
  suffix?: string;
}
