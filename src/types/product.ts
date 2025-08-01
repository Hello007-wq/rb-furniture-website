export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  material: string;
  dimensions: string;
  color: string;
  rating: number;
  inStock: boolean;
  featured?: boolean;
}