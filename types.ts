export interface Story {
  id: string;
  title: string;
  imageUrl: string;
  brand: string;
  isSeen: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Ingredient {
  id: string;
  name: string;
  priceModifier: number;
  isRemovable: boolean;
  isAdded: boolean; // For default ingredients vs add-ons
  layer: number;
}

export interface RecipeItem {
  stockItemId: string;
  quantity: number;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  rating: number;
  time: string;
  calories: number;
  imageUrl: string;
  size: 'small' | 'medium' | 'large' | 'tall';
  tags: string[];
  category: string;
  station: string;
  ingredients: Ingredient[];
  recipe?: RecipeItem[];
}

export interface StockItem {
  id: string;
  name: string;
  unit: string;
  costPerUnit: number;
  currentStock: number;
  minStockLevel: number;
}

export type AccountType = 'ASSET' | 'LIABILITY' | 'REVENUE' | 'EXPENSE';

export interface Account {
  id: string;
  code: string;
  name: string;
  type: AccountType;
  balance: number;
}

export interface JournalLine {
  accountId: string;
  accountName?: string;
  debit: number;
  credit: number;
}

export interface JournalEntry {
  id: string;
  timestamp: number;
  description: string;
  lines: JournalLine[];
}

export type WasteReason = 'dropped' | 'spoilage' | 'incorrect_order';

export interface WasteLog {
  id: string;
  stockItemId: string;
  stockItemName: string;
  quantity: number;
  cost: number;
  reason: WasteReason;
  timestamp: number;
}

export type UserRole = 'super_admin' | 'manager' | 'accountant' | 'courier';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'suspended';
  avatar: string;
  lastActive: string;
}

export interface OrderItem {
  id: string;
  name: string;
  modifiers: string[];
  station: string;
  status: 'pending' | 'done';
}

export interface OrderTicket {
  id: string;
  orderNumber: string;
  timestamp: number;
  status: 'new' | 'late';
  items: OrderItem[];
  customerName?: string;
  deliveryAddress?: string;
  totalAmount?: number;
}

export interface CartItem {
  id: string;
  foodId: string;
  name: string;
  price: number;
  quantity: number;
  modifiers: string[];
  image: string;
  station: string;
  originalItem: FoodItem;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  lat: number;
  lng: number;
}

export interface PaymentMethod {
  id: string;
  type: 'apple_pay' | 'card';
  label: string;
  brand?: string;
  last4?: string;
}
