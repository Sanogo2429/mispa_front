import api from '../lib/api';
import { User } from '../types';

export const authApi = {
  // Envoi des identifiants au Back-end
  login: async (credentials: { email: string; password: string }) => {
    const response = await api.post<{ token: string; user: User }>('/login_check', credentials);
    return response.data;
  },
  // Création d'un nouveau compte
  register: async (userData: Partial<User>) => {
    const response = await api.post<User>('/register', userData);
    return response.data;
  },
  // Récupération du profil (utilisé dans Profile.tsx)
  getMe: async () => {
    const response = await api.get<User>('/me');
    return response.data;
  }
};