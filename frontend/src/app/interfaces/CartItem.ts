import Product from "./Product";

interface CartItem {
  id: number;
  product: number;
  product_name: string;
  product_image: string;
  product_price: string;
  discount_price: string | null;
  quantity: number;
  subtotal: string;
  added_at: string;
  // UI state
  _pendingQty: number;
  _updating: boolean;
  _removing: boolean;
}

export default CartItem;