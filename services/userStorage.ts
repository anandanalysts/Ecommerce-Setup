/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { UserProfile, OrderRecord, Product } from '../types';
import { PRODUCTS } from '../constants';

const USER_PROFILE_KEY = 'uma_user_profile_v1';
const ORDERS_KEY = 'uma_orders_v1';

const INITIAL_PROFILE: UserProfile = {
  name: 'Anand Sharma',
  email: 'anand.analysts@gmail.com',
  phone: '+91 98765 43210',
  preferredSlot: 'Morning 8:00 AM – 11:00 AM',
  defaultPaymentMethod: 'upi_id',
  savedUpiId: 'anand.analysts@okaxis',
  addresses: [
    {
      id: 'addr_home',
      title: 'Home (Primary)',
      firstName: 'Anand',
      lastName: 'Sharma',
      address: '42, Lavelle Road, Near UB City',
      apartment: 'Apt 4B, Solitaire Residency',
      city: 'Bengaluru',
      postalCode: '560001',
      isDefault: true
    },
    {
      id: 'addr_office',
      title: 'Office',
      firstName: 'Anand',
      lastName: 'Sharma',
      address: '100 Feet Road, Indiranagar',
      apartment: '3rd Floor, Tech Park',
      city: 'Bengaluru',
      postalCode: '560038',
      isDefault: false
    }
  ],
  savedItemIds: ['tomatoes-01', 'bread-01', 'matcha-01']
};

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'UMA-782910',
    date: '24 July 2026',
    items: [
      { product: PRODUCTS[0], quantity: 2 }, // Heirloom Tomatoes
      { product: PRODUCTS[3], quantity: 1 }  // Hearth Bread
    ],
    totalAmount: 380,
    paymentMethodLabel: 'UPI ID (anand.analysts@okaxis)',
    deliveryAddress: '42, Lavelle Road, Apt 4B, Bengaluru - 560001',
    status: 'Delivered'
  },
  {
    id: 'UMA-651290',
    date: '18 July 2026',
    items: [
      { product: PRODUCTS[2], quantity: 1 }, // Olive Oil
      { product: PRODUCTS[4], quantity: 1 }  // Ceremonial Matcha
    ],
    totalAmount: 1500,
    paymentMethodLabel: 'UPI QR Code Scan',
    deliveryAddress: '100 Feet Road, Indiranagar, Bengaluru - 560038',
    status: 'Delivered'
  }
];

export const getUserProfile = (): UserProfile => {
  try {
    const saved = localStorage.getItem(USER_PROFILE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load user profile from localStorage:', e);
  }
  // Store default if not exists
  saveUserProfile(INITIAL_PROFILE);
  return INITIAL_PROFILE;
};

export const saveUserProfile = (profile: UserProfile): void => {
  try {
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save user profile to localStorage:', e);
  }
};

export const getOrders = (): OrderRecord[] => {
  try {
    const saved = localStorage.getItem(ORDERS_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load orders from localStorage:', e);
  }
  saveOrders(INITIAL_ORDERS);
  return INITIAL_ORDERS;
};

export const saveOrders = (orders: OrderRecord[]): void => {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch (e) {
    console.error('Failed to save orders to localStorage:', e);
  }
};

export const addOrder = (order: OrderRecord): void => {
  const currentOrders = getOrders();
  const updated = [order, ...currentOrders];
  saveOrders(updated);
};

export const toggleWishlistItem = (productId: string): UserProfile => {
  const profile = getUserProfile();
  const exists = profile.savedItemIds.includes(productId);
  const updatedSaved = exists 
    ? profile.savedItemIds.filter(id => id !== productId)
    : [...profile.savedItemIds, productId];
    
  const updatedProfile = { ...profile, savedItemIds: updatedSaved };
  saveUserProfile(updatedProfile);
  return updatedProfile;
};
