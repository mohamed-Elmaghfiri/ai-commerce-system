interface Product {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  price: string;
  discount_price: string | null;
  stock: number;
  image: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  category_id: number | null;
}

export default Product;