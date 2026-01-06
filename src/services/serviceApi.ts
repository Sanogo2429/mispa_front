import { api } from '../lib/api';
import { ServiceBeauty } from '../types';

/**
 * Service gérant les appels API pour les prestations de l'institut
 */
export const beautyService = {
  /**
   * Récupère la liste complète des soins depuis Symfony
   */
  getAll: async (): Promise<ServiceBeauty[]> => {
    try {
      const response = await api.get<ServiceBeauty[]>('/services');
      return response.data;
    } catch (error) {
      console.error("Erreur lors de la récupération des services:", error);
      throw error;
    }
  },

  /**
   * Récupère un soin spécifique par son ID
   */
  getById: async (id: number): Promise<ServiceBeauty> => {
    try {
      const response = await api.get<ServiceBeauty>(`/services/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération du service ${id}:`, error);
      throw error;
    }
  }
};