import { CONFIG } from '@/lib/constants/config';

export const validators = {
  // Email validation
  email: (email: string): boolean => {
    return CONFIG.VALIDATION.EMAIL_REGEX.test(email);
  },

  // Password validation
  password: (password: string): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];

    if (password.length < CONFIG.VALIDATION.PASSWORD_MIN_LENGTH) {
      errors.push(`Password must be at least ${CONFIG.VALIDATION.PASSWORD_MIN_LENGTH} characters`);
    }

    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }

    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }

    if (!/\d/.test(password)) {
      errors.push('Password must contain at least one number');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  },

  // Phone number validation
  phone: (phone: string): boolean => {
    return CONFIG.VALIDATION.PHONE_REGEX.test(phone);
  },

  // Name validation
  name: (name: string): boolean => {
    return name.trim().length >= 2;
  },

  // Required field validation
  required: (value: string): boolean => {
    return value.trim().length > 0;
  },

  // Credit card validation (Luhn algorithm)
  creditCard: (cardNumber: string): boolean => {
    const cleaned = cardNumber.replace(/\D/g, '');
    
    if (cleaned.length < 13 || cleaned.length > 19) {
      return false;
    }

    let sum = 0;
    let shouldDouble = false;

    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned.charAt(i));

      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }

      sum += digit;
      shouldDouble = !shouldDouble;
    }

    return sum % 10 === 0;
  },

  // Expiry date validation (MM/YY format)
  expiryDate: (expiry: string): boolean => {
    const match = expiry.match(/^(\d{2})\/(\d{2})$/);
    
    if (!match) return false;

    const [, month, year] = match;
    const monthNum = parseInt(month, 10);
    const yearNum = parseInt(year, 10);

    if (monthNum < 1 || monthNum > 12) return false;

    const now = new Date();
    const currentYear = now.getFullYear() % 100;
    const currentMonth = now.getMonth() + 1;

    if (yearNum < currentYear) return false;
    if (yearNum === currentYear && monthNum < currentMonth) return false;

    return true;
  },

  // CVC validation
  cvc: (cvc: string): boolean => {
    return /^\d{3,4}$/.test(cvc);
  },

  // ZIP code validation (US)
  zipCode: (zip: string): boolean => {
    return /^\d{5}(-\d{4})?$/.test(zip);
  },

  // URL validation
  url: (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  // Number range validation
  range: (value: number, min: number, max: number): boolean => {
    return value >= min && value <= max;
  },

  // Form validation helper
  validateForm: (fields: Record<string, string>, rules: Record<string, (value: string) => boolean>) => {
    const errors: Record<string, string> = {};

    for (const [fieldName, value] of Object.entries(fields)) {
      const rule = rules[fieldName];
      
      if (rule && !rule(value)) {
        errors[fieldName] = `${fieldName} is invalid`;
      }
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  },
};