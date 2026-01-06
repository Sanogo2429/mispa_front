import { api } from '../lib/api';
import { Product } from '../types';

export const productApi = {
  /** Récupère tous les produits de l'institut */
  getAll: async (): Promise<Product[]> => {
    try {
      const response = await api.get<Product[]>('/products');
      return response.data;
    } catch (error) {
      console.error("Erreur boutique Symfony:", error);
      throw error;
    }
  },

  /** Récupère un produit par son ID (pour la page détail) */
  getById: async (id: number): Promise<Product> => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  }
};