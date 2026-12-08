export type CollectionId = 'denimx' | 'alizeh' | 'iman' | 'inayat' | 'east-end';

export type ActivePage = 'home' | CollectionId | 'contact';

export interface CollectionConfig {
  id: CollectionId;
  name: string;
  navLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroImagePosition?: string;
  ctaLabel: string;
  seasonTitle: string;
  promoEyebrow: string;
  promoTitle: string;
  promoImage: string;
  promoImagePosition?: string;
  seasons: string[];
}

export interface ProductColorway {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  fitFeedback: 'Runs Small' | 'True to Size' | 'Relaxed Fit';
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  styleCode: string;
  title: string;
  collection: CollectionId;
  season: string;
  featuredInShowcase?: boolean;
  price: number;
  image: string;
  imagePosition?: string;
  colorway: ProductColorway;
  fabric: string;
  fit: string;
  careInstructions: string[];
  completeLookIds: string[];
  description: string;
  sizes: string[];
  inStock: boolean;
}

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  statusStep: 1 | 2 | 3 | 4;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  deliveryZone: 'dhaka' | 'outside';
  paymentMethod: 'cod' | 'bkash' | 'card';
  promoCode?: string;
  discount: number;
  items: Array<{
    productId: string;
    title: string;
    styleCode: string;
    size: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
}
