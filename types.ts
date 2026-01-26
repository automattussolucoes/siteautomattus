
export enum SolutionType {
  AUTOMATION = 'Automação',
  SYSTEM = 'Sistemas',
  AI = 'Agentes de IA',
  ENERGY = 'Energia',
  PARTNER = 'Parceiros',
  CONSULTING = 'Consultoria',
}

export interface Solution {
  id: string;
  name: string;
  category: string; // Sub-categoria (ex: CRM, Chatbot, Solar)
  type: SolutionType; // Categoria Principal (Menu)
  targetAudience: string;
  description: string;
  features: string[];
  imageUrl: string;
  slug: string;
  link?: string; // Link externo ou interno específico
  buttonText?: string; // Texto personalizado do botão
  sortOrder: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  affiliateLink: string;
  marketplace: 'Amazon' | 'Mercado Livre' | 'Outro';
  productType: string;
}

export interface StoreService {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface StoreProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  stock: number;
  features: string[];
  linkedServiceId?: string;
}

export interface ProductCategory {
  id: string;
  name: string;
}

export interface CartItem extends StoreProduct {
  quantity: number;
}

export type LeadStatus = 'Cliente Novo' | 'Contato' | 'Avaliação' | 'Negociação' | 'Finalizado' | 'Travado' | 'Perdido';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  date: string;
  status: LeadStatus;
  notes?: string;
}

export interface TaskCategory {
  id: string;
  name: string;
  color: string; // Tailwind color class ex: 'bg-red-500'
}

export interface Task {
  id: string;
  title: string;
  categoryId: string;
  completed: boolean;
  dueDate?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  date: string;
  tags: string[];
  status: 'Rascunho' | 'Publicado';
  linkedProductIds?: string[];
  views?: number;
  clicks?: number;
  ctr?: number;
  lastOptimized?: string;
  performanceScore?: 'Alta' | 'Média' | 'Baixa';
}

export interface SiteSettings {
  logoUrl: string;
  siteName: string;
  instagramHandle: string;
  instagramApiUrl?: string;
}

export interface AdminStats {
  totalLeads: number;
  totalProducts: number;
  totalPosts: number;
  recentLeads: Lead[];
}

export interface OptimizationSuggestion {
  postId: string;
  originalTitle: string;
  suggestedTitle: string;
  originalCTA: string;
  suggestedCTA: string;
  reasoning: string;
}

export interface ContentStrategyItem {
  productId: string;
  productName: string;
  priority: number;
  suggestedHook: string;
  reasoning: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  instagramLink: string;
  sortOrder: number;
}
export interface Favorite {
  id: string;
  userId: string;
  productId: string;
}

export interface Order {
  id: string;
  userId: string;
  date: string;
  status: 'Pendente' | 'Pago' | 'Enviado' | 'Entregue' | 'Cancelado';
  total: number;
  items: OrderItem[];
  trackingCode?: string;
  shippingAddress?: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  imageUrl?: string;
}

export interface CustomerProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  avatarUrl?: string;
}
