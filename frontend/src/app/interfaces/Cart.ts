import CartItem from "./CartItem";

export default interface Cart {
  id: number;
  items: CartItem[];
  total: string;
  total_items: number;
  created_at: string;
  updated_at: string;
}