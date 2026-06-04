export type UserRole = 'marcell' | 'budi' | 'andi' | 'siti';

export interface User {
  id: string;
  name: string;
  roleName: string;
  role: UserRole;
  description: string;
  avatar: string;
  allowedMenus: string[];
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
}

export interface Freezer {
  id: string;
  name: string;
  owner: string;
  toroStock: number;
  mochiStock: number;
  lastReported?: string;
}

export interface MutationLog {
  id: string;
  timestamp: string;
  type: 'distribusi' | 'sales' | 'retur' | 'system';
  message: string;
  user: string;
  quantity: number;
  badgeColor: string;
}
