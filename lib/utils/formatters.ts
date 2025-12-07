import { CONFIG } from '@/lib/constants/config';

export const formatters = {
  // Currency formatting
  currency: (amount: number): string => {
    return new Intl.NumberFormat(CONFIG.CURRENCY.LOCALE, {
      style: 'currency',
      currency: CONFIG.CURRENCY.CODE,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  },

  // Percentage formatting
  percentage: (value: number): string => {
    return `${Math.round(value)}%`;
  },

  // Date formatting
  date: (date: Date | string, format: 'short' | 'medium' | 'long' = 'medium'): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    const options: Intl.DateTimeFormatOptions = {
      month: format === 'short' ? 'numeric' : format === 'medium' ? 'short' : 'long',
      day: 'numeric',
      year: 'numeric',
    };

    return dateObj.toLocaleDateString(CONFIG.CURRENCY.LOCALE, options);
  },

  // Time formatting
  time: (date: Date | string): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    return dateObj.toLocaleTimeString(CONFIG.CURRENCY.LOCALE, {
      hour: '2-digit',
      minute: '2-digit',
    });
  },

  // Text truncation
  truncate: (text: string, maxLength: number = 100, ellipsis: string = '...'): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + ellipsis;
  },

  // Rating stars
  ratingStars: (rating: number): string => {
    const fullStars = '★'.repeat(Math.floor(rating));
    const emptyStars = '☆'.repeat(5 - Math.floor(rating));
    return fullStars + emptyStars;
  },

  // Phone number formatting
  phone: (phoneNumber: string): string => {
    const cleaned = phoneNumber.replace(/\D/g, '');
    
    if (cleaned.length === 10) {
      return `(${cleaned.substring(0, 3)}) ${cleaned.substring(3, 6)}-${cleaned.substring(6)}`;
    }
    
    if (cleaned.length === 11 && cleaned.startsWith('1')) {
      return `+1 (${cleaned.substring(1, 4)}) ${cleaned.substring(4, 7)}-${cleaned.substring(7)}`;
    }
    
    return phoneNumber;
  },

  // File size formatting
  fileSize: (bytes: number): string => {
    const units = ['B', 'KB', 'MB', 'GB'];
    let size = bytes;
    let unitIndex = 0;

    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024;
      unitIndex++;
    }

    return `${size.toFixed(1)} ${units[unitIndex]}`;
  },

  // Number formatting with commas
  number: (num: number): string => {
    return num.toLocaleString(CONFIG.CURRENCY.LOCALE);
  },

  // Generate initials from name
  initials: (name: string): string => {
    return name
      .split(' ')
      .map(part => part.charAt(0).toUpperCase())
      .join('')
      .slice(0, 2);
  },
};