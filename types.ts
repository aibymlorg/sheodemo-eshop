
export interface Product {
  id: number;
  sku: string;
  name: string;
  category: 'Running' | 'Lifestyle' | 'Basketball' | 'Hiking';
  price: number;
  description: string;
  images: string[];
  countryOfOrigin: string;
  sizes: string[];
  colors: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export type View = 'home' | 'product' | 'cart' | 'checkout' | 'confirmation';