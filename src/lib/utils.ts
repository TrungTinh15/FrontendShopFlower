import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatPrice = (price: any) => {
  if (typeof price === 'string') {
    // If it already has currency symbol or dots, it might be pre-formatted
    if (price.includes('đ') || price.includes('₫') || price.includes('.')) {
      return price;
    }
    // Try to parse it as a number
    const parsed = parseFloat(price.replace(/[^0-9.-]+/g, ""));
    if (!isNaN(parsed)) {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
      }).format(parsed);
    }
    return price;
  }
  
  if (typeof price === 'number') {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  }

  return '0 ₫';
};
