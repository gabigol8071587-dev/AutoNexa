export interface Produto {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  in_stock: boolean;
  stock_quantity: number;
  featured: boolean;
}
