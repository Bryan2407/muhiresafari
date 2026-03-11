import { apiClient } from "@/lib/api-client";

export interface Accommodation {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  location?: string;
  amenities?: string[];
  packageId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const accommodationsService = {
  // Listar todas as acomodações
  getAll: async (): Promise<Accommodation[]> => {
    return apiClient.get<Accommodation[]>("/acomodations");
  },

  // Obter acomodação por ID
  getById: async (id: string): Promise<Accommodation> => {
    return apiClient.get<Accommodation>(`/acomodations/${id}`);
  },

  // Listar acomodações de pacotes
  getPackageAccommodations: async (): Promise<Accommodation[]> => {
    return apiClient.get<Accommodation[]>("/acomod-package");
  },
};
