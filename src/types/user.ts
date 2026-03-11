// User type definitions matching backend model

export interface User {
  id?: string;
  _id?: string;
  fullName: string;
  email: string;
  phone: string;
  password?: string;
  profileImage?: string;
  role?: "admin" | "user";
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  message?: string;
  accessToken?: string;
  refreshToken?: string;
  user?: User;
}
