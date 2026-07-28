/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription?: string;
  price: number;
  category: 'Produce' | 'Pantry' | 'Bakery' | 'Beverages';
  imageUrl: string;
  gallery?: string[];
  features: string[];
}

export interface JournalArticle {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  content: React.ReactNode; // Allowing JSX for rich formatting/poems
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS'
}

export interface SavedAddress {
  id: string;
  title: string; // e.g. "Home", "Office"
  firstName: string;
  lastName: string;
  address: string;
  apartment?: string;
  city: string;
  postalCode: string;
  isDefault?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  preferredSlot: string;
  defaultPaymentMethod: 'upi_id' | 'upi_qr' | 'cod';
  savedUpiId: string;
  addresses: SavedAddress[];
  savedItemIds: string[];
}

export interface OrderRecord {
  id: string;
  date: string;
  items: { product: Product; quantity: number }[];
  totalAmount: number;
  paymentMethodLabel: string;
  deliveryAddress: string;
  status: 'Delivered' | 'In Transit' | 'Processing';
}

export type ViewState = 
  | { type: 'home' }
  | { type: 'product', product: Product }
  | { type: 'journal', article: JournalArticle }
  | { type: 'checkout' }
  | { type: 'account', tab?: 'profile' | 'addresses' | 'orders' | 'favorites' | 'payment' };
