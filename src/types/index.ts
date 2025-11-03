import { ReactNode } from 'react';

export type Category = 'discount' | 'intro' | 'free';
export type Theme = 'light' | 'dark';

export interface Deal {
  id: string;
  vendor: string;
  title: string;
  discount: string;
  category: Category;
  date: string;
  image: string;
  description?: string;
}

export interface NavItem {
  path: string;
  label: string;
  icon: ReactNode;
}

export interface ProfileMenuItem {
  label: string;
  icon: ReactNode;
  onClick?: () => void;
  showChevron?: boolean;
}

export interface ProfileSection {
  title: string;
  items: ProfileMenuItem[];
}