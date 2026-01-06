/**
 * src/types/index.ts
 * Fichier de types global pour le projet Mispa
 */

// --- UTILISATEUR & AUTHENTIFICATION ---
export type UserRole = 'ROLE_USER' | 'ROLE_ADMIN' | 'ROLE_EMPLOYEE';

export interface User {
  id: number;
  email: string;
  roles: UserRole[];
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: string;
  createdAt?: string;
}

// --- CATALOGUE (SERVICES & PRODUITS) ---
export interface ServiceBeauty {
  id: number;
  name: string;
  description: string;
  price: number;
  duration: string; // ex: "45 min" ou "01:00"
  image?: string;
  category?: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  category?: string;
}

// --- GESTION DES RENDEZ-VOUS ---
export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Appointment {
  id: number;
  userId: number;
  serviceId: number;
  serviceName: string; // Pour affichage rapide sans jointure côté front
  date: string; // Format ISO: YYYY-MM-DD
  time: string; // Format: HH:mm
  status: AppointmentStatus;
  price: number;
  notes?: string;
}

// --- COMMERCE ÉLECTRONIQUE (PANIER & COMMANDES) ---
export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  price: number; // Prix au moment de l'achat
}

export type OrderStatus = 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: number;
  userId: number;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  shippingAddress: string;
}

// --- INTERACTIONS (REVIEWS & CONTACT) ---
export interface Review {
  id: number;
  userId: number;
  userName: string;
  rating: number; // 1 à 5
  comment: string;
  targetId: number; // ID du produit ou du service
  targetType: 'product' | 'service';
  createdAt: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}