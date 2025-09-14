export interface Expense {
  id: string;
  user_id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  currency: string;
  created_at: string;
  updated_at: string;
}

export interface ExpenseInput {
  amount: number;
  category: string;
  description: string;
  date: string;
  currency: string;
}

export interface ExpenseFormData {
  amount: string;
  category: string;
  description: string;
  date: string;
  currency: string;
}

export type ExpenseCategory = 
  | 'Food'
  | 'Transport'
  | 'Shopping'
  | 'Entertainment'
  | 'Utilities'
  | 'Health'
  | 'Rent'
  | 'Misc';

export const EXPENSE_CATEGORIES = [
  // New categories with emojis
  { name: 'Food & Dining', icon: 'restaurant-outline', emoji: '🍽️', color: '#F97316' },
  { name: 'Transportation', icon: 'car-outline', emoji: '🚗', color: '#3B82F6' },
  { name: 'Shopping', icon: 'bag-outline', emoji: '🛍️', color: '#EC4899' },
  { name: 'Entertainment', icon: 'film-outline', emoji: '🎬', color: '#EAB308' },
  { name: 'Bills & Utilities', icon: 'bulb-outline', emoji: '💡', color: '#10B981' },
  { name: 'Healthcare', icon: 'medical-outline', emoji: '🏥', color: '#EF4444' },
  { name: 'Travel', icon: 'airplane-outline', emoji: '✈️', color: '#8B5CF6' },
  { name: 'Education', icon: 'school-outline', emoji: '📚', color: '#06B6D4' },
  { name: 'Groceries', icon: 'basket-outline', emoji: '🛒', color: '#84CC16' },
  { name: 'Misc', icon: 'cube-outline', emoji: '📝', color: '#6B7280' },
  // Legacy categories for backward compatibility
  { name: 'Food', icon: 'restaurant-outline', emoji: '🍽️', color: '#F97316' },
  { name: 'Transport', icon: 'car-outline', emoji: '🚗', color: '#3B82F6' },
  { name: 'Utilities', icon: 'bulb-outline', emoji: '💡', color: '#10B981' },
  { name: 'Health', icon: 'medical-outline', emoji: '🏥', color: '#EF4444' },
  { name: 'Rent', icon: 'home-outline', emoji: '🏠', color: '#8B5CF6' },
];

// Receipt parsing types
export interface ReceiptParseRequest {
  image_b64: string;
  locale_hint?: string;
  currency_hint?: string;
}

export interface ReceiptParseResponse {
  vendor: string | null;
  date_iso: string | null;
  currency: string | null;
  amount: number | null;
  confidence: number;
  model: string;
}

export interface ReceiptParseError {
  error: string;
}