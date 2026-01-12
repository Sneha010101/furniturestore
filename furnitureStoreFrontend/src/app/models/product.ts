export interface Product {
  id: string;              // frontend id (mapped from _id)
  name: string;
  description?: string;

  price?: number;
  salePrice?: number;
  originalPrice?: number;

  pictureUrl: string;      // mapped from backend "image"
  category?: string;

  rating?: number;
  onSale?: boolean;

  createdAt?: string;
}
