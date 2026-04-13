import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'farmer' | 'buyer' | 'logistics' | 'admin';
  phoneNumber?: string;
  location?: string;
  createdAt: string;
  rating?: number;
  ratingCount?: number;
}

export interface CropListing {
  id: string;
  farmerId: string;
  farmerName: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  quantity: number;
  category: string;
  imageUrl: string;
  location: string;
  createdAt: string;
}

export interface Order {
  id: string;
  buyerId: string;
  farmerId: string;
  cropId: string;
  cropName: string;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'paid' | 'shipping' | 'delivered' | 'cancelled';
  deliveryAddress: string;
  logisticsId?: string;
  createdAt: string;
}
