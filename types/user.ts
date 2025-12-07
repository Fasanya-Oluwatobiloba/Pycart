import { PaymentMethod } from "./cart";

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  phone?: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile extends User {
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  preferences: UserPreferences;
  stats: UserStats;
}

export interface Address {
  id: string;
  type: 'shipping' | 'billing';
  name: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  language: string;
  currency: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
}

export interface UserStats {
  totalOrders: number;
  totalSpent: number;
  favoriteCategory?: string;
  joinedDate: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface RegistrationData extends AuthCredentials {
  name: string;
  confirmPassword: string;
}

export interface PasswordResetData {
  email: string;
  token: string;
  newPassword: string;
  confirmPassword: string;
}

export interface UpdateProfileData {
  name?: string;
  phone?: string;
  avatar?: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}