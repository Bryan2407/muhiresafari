import { apiClient } from "@/lib/api-client";

export interface Banner {
  _id: string;
  image: string;
  text: string;
  slogan: string;
  createdAt?: string;
  updatedAt?: string;
}

export const bannersService = {
  // Listar todos os banners
  getAll: async (): Promise<Banner[]> => {
    return apiClient.get<Banner[]>("/banners");
  },
};
