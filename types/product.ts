export interface Product {
  id: string;
  name: string;
  price: string;
  imageUri?: string;
  timestamp: number;
}

export type ProductContextType = {
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'timestamp'>) => void;
  removeProduct: (id: string) => void;
  maxProducts: number;
};
