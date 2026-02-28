export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  inStock: boolean;
  unit: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export type Theme = 'light' | 'dark';

export interface FilterOptions {
  category: string;
  inStockOnly: boolean;
  sortBy: 'name' | 'price-low' | 'price-high';
}
