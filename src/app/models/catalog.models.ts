export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  tags: string[];
  image: string;
  gallery: string[];
  price: number;
  oldPrice?: number;
  installmentText: string;
  description: string;
  details: string[];
  colors: string[];
  sizes: string[];
  isNew?: boolean;
  isFavorite?: boolean;
  rating: number;
  reviews: ProductReview[];
}

export interface Banner {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  ctaLabel: string;
  ctaLink: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: string;
  avatar: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  size: string;
  color: string;
}