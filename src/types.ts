export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description?: string;
  price: number;
  mrp?: number;
  stock: number;
  image: string; // compatibility with existing components
  images: { url: string; alt: string; is_primary: boolean }[];
  category: { id: string; name: string; slug: string };
  category_id: string;
  is_active: boolean;
  is_featured: boolean;
  is_bestseller: boolean;
  is_new: boolean;
  specs?: Record<string, string | number>;
  created_at: string;
}

export type SortOption = 'popular' | 'price-low' | 'price-high' | 'newest';
