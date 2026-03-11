import { apiClient } from "@/lib/api-client";

export interface Destination {
  _id: string;
  name: string;
  description: string;
  image: string;
  location?: string;
  packageId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const destinationsService = {
  // Listar todos os destinos
  getAll: async (): Promise<Destination[]> => {
    return apiClient.get<Destination[]>("/destinations");
  },

  // Obter destino por ID
  getById: async (id: string): Promise<Destination> => {
    return apiClient.get<Destination>(`/destinations/${id}`);
  },
};
