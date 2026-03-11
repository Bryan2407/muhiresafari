import { apiClient } from "@/lib/api-client";

export interface Package {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  duration: string;
  destinations?: string[];
  accommodations?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export const packagesService = {
  // Listar todos os pacotes
  getAll: async (): Promise<Package[]> => {
    return apiClient.get<Package[]>("/packages");
  },

  // Obter pacote por ID
  getById: async (id: string): Promise<Package> => {
    return apiClient.get<Package>(`/packages/${id}`);
  },
};
