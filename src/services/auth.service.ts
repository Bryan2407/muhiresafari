import { apiClient } from "@/lib/api-client";
import type { User, LoginCredentials, RegisterData, AuthResponse } from "@/types/user";

export const authService = {
  // User login
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    return apiClient.post<AuthResponse>("/users/login", credentials);
  },

  // User registration with FormData (supports image upload)
  register: async (data: RegisterData, profileImage?: File): Promise<{ message: string }> => {
    const formData = new FormData();
    formData.append("fullName", data.fullName);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("password", data.password);
    formData.append("confirmPassword", data.confirmPassword);
    
    if (profileImage) {
      formData.append("profileImage", profileImage);
    }

    return apiClient.postForm<{ message: string }>("/users/register", formData);
  },

  // Update user profile
  updateProfile: async (userId: string, data: Partial<User>, profileImage?: File): Promise<User> => {
    const formData = new FormData();
    
    if (data.fullName) formData.append("fullName", data.fullName);
    if (data.email) formData.append("email", data.email);
    if (data.phone) formData.append("phone", data.phone);
    if (profileImage) formData.append("profileImage", profileImage);

    return apiClient.putForm<User>(`/users/${userId}`, formData);
  },

  // Get all users
  getUsers: async (): Promise<User[]> => {
    return apiClient.get<User[]>("/users");
  },

  // Get user by ID
  getUserById: async (userId: string): Promise<User> => {
    const users = await apiClient.get<User[]>("/users");
    const user = users.find(u => u._id === userId);
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  },

  // Delete user
  deleteUser: async (userId: string): Promise<{ message: string }> => {
    return apiClient.delete<{ message: string }>(`/users/${userId}`);
  },
};