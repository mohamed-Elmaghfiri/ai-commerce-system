import CartItem from "./CartItem";

export default interface Cart {
  id: number;
  items: CartItem[];
  total_items: number;
  total_price: string;
  total_discount: string;
  final_price: string;
  created_at: string;
  updated_at: string;
}