export interface Product {
  id: string;
  name: string;
  price: number;
  currency: 'USD' | 'GBP';
  description: string;
  image: string;
  category: 'crystal' | 'bowl' | 'frequency';
  features?: string[];
  personalizationOptions?: {
    allowEngraving?: boolean;
    inclusionOptions?: string[];
  };
}

export interface SelectedPersonalization {
  engravingText?: string;
  selectedInclusion?: string;
}

export interface CartItem {
  id: string; // unique ID for the cart item instance
  product: Product;
  personalization?: SelectedPersonalization;
}

export interface Service {
  id: string;
  name: string;
  duration: number;
  price: number;
  description: string;
  image: string;
  location: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  coverImage: string;
  date: string;
  author: string;
}

export interface VideoFeature {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}
