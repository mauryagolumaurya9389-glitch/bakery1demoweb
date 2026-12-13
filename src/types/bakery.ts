export type MoodId = 'chocolate' | 'love' | 'celebrating' | 'beautiful';

export type CakeCategory =
  | 'All'
  | 'Signature Chocolate'
  | 'Vanilla & Floral'
  | 'Berry & Fruit'
  | 'Celebration';

export type WeightOption = '500g' | '1 kg' | '1.5 kg' | '2 kg';

export type DietaryOption = 'Classic' | 'Eggless';

export interface CakeProduct {
  id: string;
  slug: string;
  name: string;
  category: Exclude<CakeCategory, 'All'>;
  mood: MoodId;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  basePrice: number; // Price for 500g in INR
  image: string;
  thumbImage: string;
  accentTone: 'chocolate' | 'vanilla' | 'strawberry' | 'red-velvet' | 'floral';
  flavorNotes: string[];
  ingredients: string[];
  allergens: string[];
  prepHours: number;
  isFeatured?: boolean;
  heroLabel?: string;
  layers: {
    name: string;
    note: string;
  }[];
}

export interface MoodOption {
  id: MoodId;
  label: string;
  subtitle: string;
  image: string;
  theme: 'dark' | 'light';
  recommendedCakeId: string;
}

export interface CraftStage {
  number: string;
  title: string;
  caption: string;
  detail: string;
  metric: string;
  image: string;
}

export interface CakeDnaLayer {
  index: string;
  name: string;
  description: string;
  origin: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  occasion: string;
  quote: string;
  rating: number;
  avatar?: string;
  date: string;
}

export interface CustomCakeConfig {
  occasion: string;
  weight: WeightOption;
  dietary: DietaryOption;
  sponge: string;
  filling: string;
  frosting: string;
  inscription: string;
  includeGiftBox: boolean;
  includeCandles: boolean;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  image: string;
  accentTone: CakeProduct['accentTone'];
  weight: WeightOption;
  dietary: DietaryOption;
  unitPrice: number;
  quantity: number;
  inscription?: string;
  isCustom?: boolean;
  customSummary?: string;
}

export interface OrderRecord {
  orderNumber: string;
  placedAt: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  deliveryDate: string;
  deliverySlot: string;
  paymentMethod: 'UPI / Card' | 'Cash on Delivery';
  giftMessage?: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: 'Confirmed' | 'Baking Fresh' | 'Hand-Decorating' | 'Out for Delivery';
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  message: string;
  submittedAt: string;
}
