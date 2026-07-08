// src/types/product.ts

export interface ProductImage {
  id: number;
  documentId?: string;
  url: string;
  name: string;
  width?: number;
  height?: number;
  alternativeText?: string;
}

export interface Category {
  id: number;
  documentId?: string;
  name: string;
  slug: string;
  image?: ProductImage[];
  products?: Product[];
}

export interface Product {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  price: number;
  description: string;
  image: ProductImage[];
  category?: Category;
  stock: number;
  featured: boolean;
}