import Product from "./Product";

interface CartItem {
  id: number;
  product: Product;
  quantity: number;
  unit_price: string;
  subtotal: string;
  discount_amount: string;
  added_at: string;
  product_image: string;
  updated_at: string;
  // local UI state (not from API)
  _pendingQty: number;
  _updating: boolean;
  _removing: boolean;
}

export default CartItem;